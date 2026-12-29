package com.spartanlaboratories.testing.integration.workflows

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.Bash
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.util.concurrent.TimeUnit
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createTempDirectory
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.BeforeTest
import kotlin.test.Test
import kotlin.test.assertEquals
import org.junit.Assume.assumeTrue
//endregion

/**
 * Runs the action that gives the workflows the site's folders, as committed, with its variables set and unset. What it
 * hands out is where the site, staging, the documents and the boards are uploaded, or what they are kept clear of.
 */
class SiteFoldersTest {
    private val root: File = createTempDirectory("site-folders").toFile()
    private val action = File("../.github/actions/site-folders/action.yml").readText().replace("\r\n", "\n")

    @BeforeTest
    fun requireBash() {
        assumeTrue("Running the step body needs bash.", Bash.executable != null)
    }

    @AfterTest
    fun deleteFixture() {
        root.deleteRecursively()
    }

    /** [text] as one single-quoted bash word, whatever characters it holds. */
    private fun quoted(text: String) = "'" + text.replace("'", "'\\''") + "'"

    /**
     * What the action hands out, by the name of the output. Its few expressions are worked out here: a variable of the
     * step is an input or, when that is empty, the text beside it, and an output is one of the step's own.
     */
    private fun folders(inputs: Map<String, String>): Map<String, String> {
        //language=RegExp
        val variables = Regex("""(?m)^ {8}(\w+): \$\{\{ inputs\.(\w+) \|\| '([^']*)' }}$""").findAll(action)
            .map { it.destructured }.associate { (name, input, default) -> name to inputs.getValue(input).ifEmpty { default } }
        assertEquals(2, variables.size, "the variables of the step were not found")
        val handedOver = root.resolve("github-output.txt").apply { writeText("") }
        val script = root.resolve("site-folders.sh")
        // The variables are assigned in the script, so a runner's own GITHUB_OUTPUT is not written to.
        script.writeText(
            (variables + ("GITHUB_OUTPUT" to handedOver.name)).map { (name, value) -> "$name=${quoted(value)}\n" }.joinToString("") +
                action.substringAfter("      run: |\n").trimIndent(),
        )
        val log = root.resolve("site-folders.log")
        val process = ProcessBuilder(Bash.executable, script.name).directory(root).redirectErrorStream(true).redirectOutput(log).start()
        val finished = process.waitFor(60, TimeUnit.SECONDS)
        if (!finished) process.destroyForcibly()
        check(finished) { "The step did not finish." }
        assertEquals(0, process.exitValue(), log.readText())
        val left = handedOver.readLines().associate { it.substringBefore('=') to it.substringAfter('=') }
        //language=RegExp
        val step = Regex("""(?m)^ {6}id: (\S+)$""").findAll(action).single().groupValues[1]
        //language=RegExp
        return Regex("""(?m)^ {2}(\w+):\n {4}description: .*\n {4}value: \$\{\{ steps\.(\w+)\.outputs\.(\w+) }}$""").findAll(action)
            .map { it.destructured }.associate { (name, from, output) ->
                assertEquals(step, from, "the step that $name is read from")
                name to left.getValue(output)
            }
    }

    @Test
    fun givesTheDefaultForAVariableThatIsNotSet() {
        assertEquals(
            mapOf("production" to "/spartanlaboratories.org", "staging" to "/spartanlaboratories.org/staging"),
            folders(mapOf("production" to "", "staging" to "")),
        )
        assertEquals(
            mapOf("production" to "/elsewhere", "staging" to "/spartanlaboratories.org/staging"),
            folders(mapOf("production" to "/elsewhere", "staging" to "")),
        )
        assertEquals(
            mapOf("production" to "/spartanlaboratories.org", "staging" to "/elsewhere/staging"),
            folders(mapOf("production" to "", "staging" to "/elsewhere/staging")),
        )
    }

    @Test
    fun handsOnAVariableAsItIsWritten() {
        val set = mapOf("production" to "/../../spartanlaboratories.org/", "staging" to "/my site/it's 50% \$HOME = `x`/")
        assertEquals(set, folders(set))
    }
}
