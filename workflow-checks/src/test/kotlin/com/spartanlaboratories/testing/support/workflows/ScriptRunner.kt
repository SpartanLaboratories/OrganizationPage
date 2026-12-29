package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.Closeable
import java.io.File
import java.util.concurrent.TimeUnit
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createTempDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.Assume.assumeTrue
//endregion

/**
 * What a script left when it ended.
 *
 * @property exitCode the script's exit code.
 * @property output everything it printed, standard output and errors together.
 * @property outputs what it handed to later steps through `GITHUB_OUTPUT`, by name.
 * @property summary what it wrote for the page of the run.
 */
data class ScriptRun(val exitCode: Int, val output: String, val outputs: Map<String, String>, val summary: String)

/**
 * Starts a committed script of `.github/scripts/boards/` in a temporary folder, with stand-ins for some commands and
 * no other variable than those it is given. Closing it deletes the folder.
 *
 * Constructing it skips the test where `bash`, `jq` or `git` is missing, and fails it there when `CI` is set.
 */
class ScriptRunner : Closeable {
    private val home: File = createTempDirectory("boards-script").toFile()
    private val stand = home.resolve("bin").apply { mkdirs() }
    private val callLog = home.resolve("calls.log").apply { writeText("") }

    /** The folder the scripts are started in, in place of the repository's root. */
    val root: File = home.resolve("root").apply { mkdirs() }

    /** Where the scripts keep their files. */
    val work: File = root.resolve("build/boards")

    /** The calls the stand-ins have written down, oldest first, each as `<command> <what it was asked>`. */
    val calls: List<String> get() = callLog.readLines()

    init {
        listOf("bash", "jq", "git").forEach(::needs)
    }

    /**
     * Skips the test when a command is missing, or fails it when `CI` is set.
     *
     * @param command the command's name, looked for on the `PATH`.
     */
    fun needs(command: String) {
        val found = System.getenv("PATH").split(File.pathSeparator).any { File(it, command).canExecute() }
        check(found || System.getenv("CI") == null) { "$command is missing." }
        assumeTrue("$command is missing", found)
    }

    /**
     * Puts a stand-in first on the scripts' `PATH`.
     *
     * @param command the command it stands in for.
     * @param body its bash. `$home` is a folder it may keep files in, `log <text>` writes a call down, and
     *   `real <argument> ...` starts the command itself in its place.
     */
    fun standIn(command: String, body: String) {
        stand.resolve(command).apply {
            writeText(
                """
                |#!/usr/bin/env bash
                |home='$home'
                |log() { printf '%s\n' "$command ${'$'}*" >> "${'$'}home/calls.log"; }
                |real() { PATH="${'$'}{PATH#*:}" exec $command "${'$'}@"; }
                |
                """.trimMargin() + body.trimIndent() + "\n",
            )
            setExecutable(true)
        }
    }

    /**
     * Makes a command fail in one place, by a stand-in that starts the command itself everywhere else.
     *
     * @param command the command's name.
     * @param marker a text of its arguments there, without an apostrophe.
     * @param exitCode what it ends with there. It prints nothing.
     */
    fun failsAt(command: String, marker: String, exitCode: Int) =
        standIn(command, "[[ \"\$*\" != *'$marker'* ]] || exit $exitCode\nreal \"\$@\"")

    /**
     * A file in the folder the stand-ins keep theirs in.
     *
     * @param path the file's path below that folder.
     * @return the file. The folder it is in exists.
     */
    fun standInFile(path: String): File = home.resolve(path).apply { parentFile.mkdirs() }

    /** Forgets the calls written down so far. */
    fun forgetCalls() = callLog.writeText("")

    /**
     * Starts a script as the workflow does and waits for its end.
     *
     * @param script the script's name in `.github/scripts/boards/`.
     * @param variables the variables it is given, besides `PATH`, `HOME` and the files of a step.
     * @param arguments its arguments.
     * @return what it left.
     * @throws IllegalStateException when it has not ended after 60 seconds. It is stopped then.
     */
    fun run(script: String, variables: Map<String, String> = emptyMap(), arguments: List<String> = emptyList()): ScriptRun {
        val file = File("../.github/scripts/boards/$script").canonicalFile
        val command = if (file.extension == "mjs") "node" else "bash"
        return start(script, listOf(command, file.path) + arguments, root, variables)
    }

    /**
     * Runs the body of a step as the runner does, with `bash -e <file>`, and waits for its end.
     *
     * @param body the text under `run:`.
     * @param folder the job's folder, in which it is started.
     * @param variables the variables it is given, besides `PATH`, `HOME` and the files of a step.
     * @return what it left.
     * @throws IllegalStateException when it has not ended after 60 seconds. It is stopped then.
     */
    fun runBody(body: String, folder: File, variables: Map<String, String>): ScriptRun {
        val file = home.resolve("body.sh").apply { writeText(body + "\n") }
        return start(body, listOf("bash", "-e", file.path), folder, variables)
    }

    private fun start(name: String, command: List<String>, folder: File, variables: Map<String, String>): ScriptRun {
        val outputs = home.resolve("output").apply { writeText("") }
        val summary = home.resolve("summary").apply { writeText("") }
        val log = home.resolve("log")
        val builder = ProcessBuilder(command).directory(folder).redirectErrorStream(true).redirectOutput(log)
        builder.environment().apply {
            clear()
            put("PATH", stand.path + File.pathSeparator + System.getenv("PATH"))
            put("HOME", home.path)
            put("GITHUB_OUTPUT", outputs.path)
            put("GITHUB_STEP_SUMMARY", summary.path)
            putAll(variables)
        }
        val process = builder.start()
        if (!process.waitFor(60, TimeUnit.SECONDS)) {
            process.descendants().forEach { it.destroyForcibly() }
            process.destroyForcibly()
            error("$name did not end within 60 seconds:\n${log.readText()}")
        }
        val handedOn = outputs.readLines().associate { it.substringBefore('=') to it.substringAfter('=') }
        return ScriptRun(process.exitValue(), log.readText(), handedOn, summary.readText())
    }

    /**
     * Asks `jq` about a JSON file.
     *
     * @param filter the filter, its result one value.
     * @param file the file; the run's plan when it is left out.
     * @return the result as compact JSON, a string without its quotes.
     * @throws IllegalStateException when the file is no JSON or the filter does not fit it.
     */
    fun json(filter: String, file: File = work.resolve("plan.json")): String {
        val process = ProcessBuilder("jq", "-rc", filter, file.path).redirectErrorStream(true).start()
        val result = process.inputStream.bufferedReader().readText().trim()
        check(process.waitFor() == 0) { "jq $filter: $result" }
        return result
    }

    override fun close() {
        home.deleteRecursively()
    }
}
