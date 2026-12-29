package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * `.github/workflows/publish-boards.yml` read as text, by its own layout, with LF line endings. No YAML parser is on the
 * test classpath. Gradle runs a test from its module folder, so the repository root is one level up.
 */
object BoardsWorkflow {
    /** The whole file, its comments included. */
    val text: String = File("../.github/workflows/publish-boards.yml").readText().replace("\r\n", "\n")

    /** Its lines without those that hold only a comment. */
    val lines: List<String> = text.lines().filterNot { it.trimStart().startsWith("#") }

    /** The lines of each job without the one that opens it, by the job's id. */
    val jobs: Map<String, List<String>> = listOf("prepare", "publish").associateWith { block("  $it:", block("jobs:")) }

    /** The steps of both jobs in the file's order. */
    val steps: List<Step> = jobs.flatMap { (job, content) ->
        val list = block("    steps:", content).map { it.drop(6) }
        list.indices.filter { list[it].startsWith("- ") }.map { start ->
            val own = list.drop(start + 1).takeWhile { !it.startsWith("- ") }
            Step(job, list[start].removePrefix("- name: "), listOf("  " + list[start].drop(2)) + own)
        }
    }

    /**
     * One step of a job.
     *
     * @property job the job's id.
     * @property name the step's `name:`.
     * @property lines its lines, its keys indented by two spaces.
     */
    data class Step(val job: String, val name: String, val lines: List<String>) {
        /**
         * What stands under a key.
         *
         * @param key the key.
         * @return what is on the key's own line, then the lines below it as they are, or null without that key.
         */
        fun block(key: String): List<String>? {
            val start = lines.indexOfFirst { it.startsWith("  $key:") }
            if (start < 0) return null
            val value = lines[start].substringAfter("$key:").trim()
            return listOf(value) + lines.drop(start + 1).takeWhile { it.isBlank() || it.startsWith("    ") }
        }

        /**
         * The value of a key that is written on one line.
         *
         * @param key the key.
         * @return the value, or null without that key.
         */
        fun value(key: String): String? = block(key)?.first()

        /** The body of `run:` as the runner writes it into a file, or null for a step that uses an action. */
        val body: String?
            get() {
                val block = block("run") ?: return null
                val below = block.drop(1)
                return when (val first = block.first()) {
                    "|" -> below.joinToString("\n") { it.drop(4) }
                    ">-" -> below.filter { it.isNotBlank() }.joinToString(" ") { it.trim() }
                    else -> first
                }
            }

        /** The entries of `env:`, an alias followed to its anchor. Empty for a step without any. */
        val environment: Map<String, String>
            get() {
                val own = block("env") ?: return emptyMap()
                val first = own.first()
                if (!first.startsWith("*")) return entries(own.drop(1))
                return entries(steps.mapNotNull { it.block("env") }.single { it.first() == "&" + first.drop(1) }.drop(1))
            }

        /** The entries of `with:`. Empty for a step without any. */
        val with: Map<String, String> get() = entries(block("with").orEmpty().drop(1))
    }

    /**
     * The step with a name.
     *
     * @param name a name that one step of the whole file has.
     * @return the step.
     * @throws RuntimeException when none has it, or more than one.
     */
    fun step(name: String): Step = steps.single { it.name == name }

    /**
     * The lines of a block without the one that opens it, blank ones left out.
     *
     * @param opening the line that opens it, whole.
     * @param within the lines it is looked for in.
     * @return the lines, their indentation kept.
     * @throws IllegalStateException when no line is [opening].
     */
    fun block(opening: String, within: List<String> = lines): List<String> {
        val start = within.indexOf(opening)
        check(start >= 0) { "There is no line '$opening'." }
        val indent = opening.takeWhile { it == ' ' }.length
        return within.drop(start + 1).takeWhile { it.isBlank() || it.takeWhile { c -> c == ' ' }.length > indent }.filter { it.isNotBlank() }
    }

    /**
     * Lines of the form `key: value` as a map.
     *
     * @param lines the lines, whatever their indentation.
     * @return the value by the key, both without the spaces around them.
     */
    fun entries(lines: List<String>): Map<String, String> =
        lines.filter { it.isNotBlank() }.associate { it.substringBefore(':').trim() to it.substringAfter(':').trim() }
}
