package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * What one job of a run left.
 *
 * @property outputs what it hands to the job behind it, by name.
 * @property started the names of the steps that were started, in their order.
 * @property failed whether a step failed.
 * @property summary what its steps wrote for the page of the run.
 * @property log everything its steps printed, each step's part under its name.
 */
data class JobRun(val outputs: Map<String, String>, val started: List<String>, val failed: Boolean, val summary: String, val log: String)

/**
 * Carries out the boards workflow as its file says, job after job and step after step, each job in a new, empty folder.
 * What it does not know, be it an expression, a condition or an action, is an [IllegalStateException], so that no part of
 * the workflow is passed over.
 *
 * @param runner starts the steps, with its stand-ins first on their `PATH`.
 * @param repository the git repository a checkout clones, which stands for this one.
 * @param vars the repository variables. One that is not named is empty, as on GitHub.
 * @param secrets the secrets. One that is not named is an error.
 * @param extra variables that every step is given besides what the file says.
 */
class BoardsRun(
    private val runner: ScriptRunner,
    private val repository: File,
    private val vars: Map<String, String>,
    private val secrets: Map<String, String>,
    private val extra: Map<String, String>,
) {
    private var runs = 0

    /**
     * Carries out one run.
     *
     * @param inputs the inputs of a start by hand. One that is not named is empty.
     * @return the job `prepare`, and the job `publish` or null when it was not started.
     */
    fun start(inputs: Map<String, String> = emptyMap()): Pair<JobRun, JobRun?> {
        runs++
        val prepare = checkNotNull(Job("prepare", inputs, emptyMap()).carryOut()) { "The first job was not started." }
        // Without a function like always(), a job is started only when the one it needs has passed.
        return prepare to if (prepare.failed) null else Job("publish", inputs, prepare.outputs).carryOut()
    }

    private inner class Job(private val id: String, private val inputs: Map<String, String>, private val needs: Map<String, String>) {
        private val content = BoardsWorkflow.jobs.getValue(id)
        private val steps = BoardsWorkflow.steps.filter { it.job == id }
        private val ids = steps.mapNotNull { it.value("id") }
        private val folder = runner.standInFile("runs/$runs/$id/.").canonicalFile.apply { mkdirs() }
        private val outputs = mutableMapOf<String, Map<String, String>>()
        private val outcomes = mutableMapOf<String, String>()
        private var failed = false
        private val started = mutableListOf<String>()
        private val summary = StringBuilder()
        private val log = StringBuilder()

        fun carryOut(): JobRun? {
            val condition = content.single { it.startsWith("    if: ") }.substringAfter("if: ")
            if (!holds(condition)) return null
            val shared = entries("env:", BoardsWorkflow.lines) + entries("    env:", content)
            steps.forEach { step -> carryOut(step, shared) }
            val handedOn = entries("    outputs:", content).mapValues { filled(it.value) }
            return JobRun(handedOn, started, failed, summary.toString(), log.toString())
        }

        private fun entries(opening: String, within: List<String>) =
            if (opening in within) BoardsWorkflow.entries(BoardsWorkflow.block(opening, within)) else emptyMap()

        private fun carryOut(step: BoardsWorkflow.Step, shared: Map<String, String>) {
            val condition = step.value("if")
            val goesOnAfterAFailure = condition != null && "!cancelled()" in condition
            val passed = when {
                (failed && !goesOnAfterAFailure) || (condition != null && !holds(condition)) -> null
                step.body != null -> runs(step, shared)
                else -> uses(step)
            }
            if (passed != null) started += step.name
            if (passed == false) failed = true
            step.value("id")?.let { outcomes[it] = mapOf(null to "skipped", true to "success", false to "failure").getValue(passed) }
        }

        private fun runs(step: BoardsWorkflow.Step, shared: Map<String, String>): Boolean {
            val run = runner.runBody(checkNotNull(step.body), folder, (shared + step.environment).mapValues { filled(it.value) } + extra)
            log.append("---- ${step.name}, exit code ${run.exitCode}\n${run.output}")
            summary.append(run.summary)
            step.value("id")?.let { outputs[it] = run.outputs }
            return run.exitCode == 0
        }

        private fun uses(step: BoardsWorkflow.Step): Boolean {
            val with = step.with.mapValues { filled(it.value) }
            when (val action = checkNotNull(step.value("uses")) { "'${step.name}' neither runs nor uses anything." }.substringBefore('@')) {
                "actions/checkout" -> checkOut(with.getValue("ref"), with["sparse-checkout"])
                "./.github/actions/site-folders" -> outputs[checkNotNull(step.value("id"))] = with
                "actions/upload-artifact" -> {
                    val file = folder.resolve(with.getValue("path"))
                    file.copyTo(artifact(with.getValue("name")).resolve(file.name))
                }
                "actions/download-artifact" -> artifact(with.getValue("name")).copyRecursively(folder.resolve(with.getValue("path")))
                "actions/setup-java", "gradle/actions/setup-gradle" -> Unit
                else -> error("'${step.name}' uses an action that is not known here: $action")
            }
            return true
        }

        private fun artifact(name: String) = runner.standInFile("runs/$runs/artifacts/$name/.").canonicalFile

        private fun checkOut(ref: String, sparse: String?) {
            git("clone", "--quiet", "--no-checkout", repository.path, ".")
            if (sparse != null) git("sparse-checkout", "set", sparse)
            git("checkout", "--quiet", ref)
        }

        private fun git(vararg arguments: String) {
            val process = ProcessBuilder(listOf("git") + arguments).directory(folder).redirectErrorStream(true).start()
            val output = process.inputStream.bufferedReader().readText()
            check(process.waitFor() == 0) { "git ${arguments.joinToString(" ")}: $output" }
        }

        private fun holds(condition: String): Boolean = condition.removePrefix("\${{ ").removeSuffix(" }}").split(" && ").all { term ->
            //language=RegExp
            val comparison = Regex("""([\w.-]+) ([!=])= '([^']*)'""").matchEntire(term)
            when {
                term == "!cancelled()" -> true
                comparison != null -> comparison.destructured.let { (name, sign, text) -> (valueOf(name) == text) == (sign == "=") }
                else -> error("A condition that is not known here: $term")
            }
        }

        /** A value of the file with its expressions worked out. */
        private fun filled(value: String): String = Regex("""\$\{\{ (.*?) }}""").replace(value.removeSurrounding("'")) { found ->
            val expression = found.groupValues[1]
            //language=RegExp
            val withDefault = Regex("""(vars\.\w+) \|\| '([^']*)'""").matchEntire(expression)
            if (withDefault == null) valueOf(expression) else withDefault.destructured.let { (name, default) -> valueOf(name).ifEmpty { default } }
        }

        private fun valueOf(name: String): String {
            val parts = name.split(".")
            return when {
                name == "github.ref" -> "refs/heads/main"
                name == "github.token" -> "a-token"
                name == "job.status" -> if (failed) "failure" else "success"
                parts.size == 2 && parts[0] == "vars" -> vars[parts[1]].orEmpty()
                parts.size == 2 && parts[0] == "secrets" -> secrets.getValue(parts[1])
                parts.size == 2 && parts[0] == "inputs" -> inputs[parts[1]].orEmpty()
                parts.size == 4 && name.startsWith("needs.prepare.outputs.") -> needs.getValue(parts[3])
                parts.size == 4 && parts[0] == "steps" && parts[1] in ids && parts[2] == "outputs" ->
                    outputs[parts[1]].orEmpty()[parts[3]].orEmpty()
                parts.size == 3 && parts[0] == "steps" && parts[1] in ids && parts[2] == "outcome" -> outcomes[parts[1]].orEmpty()
                else -> error("An expression that is not known here: $name")
            }
        }
    }
}
