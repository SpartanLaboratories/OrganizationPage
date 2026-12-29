package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.GithubAnswer
import com.spartanlaboratories.testing.support.workflows.GithubStandIn
import com.spartanlaboratories.testing.support.workflows.ScriptRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
//endregion

/**
 * Runs `publish-copies.sh` with a stand-in for the uploader that ends as each case says. The script is the last to ask
 * whether a repository is still public, and it decides which copies are tried at all.
 */
class PublishCopiesScriptTest {
    private val runner = ScriptRunner()
    private val github = GithubStandIn(runner)

    init {
        // ends/<name> holds the exit code of the upload; 124 is what `timeout` gives for one it stopped.
        runner.standIn(
            "node",
            """
            log "${'$'}COPY"
            exit "${'$'}(cat "${'$'}home/ends/${'$'}COPY" 2> /dev/null || echo 0)"
            """,
        )
        runner.standIn("timeout", "log \"\$1\"\nshift\nexec \"\$@\"")
    }

    @AfterTest
    fun close() = runner.close()

    private fun ends(name: String, exitCode: Int) = runner.standInFile("ends/$name").writeText("$exitCode")

    private fun isPublic(vararg names: String) = names.forEach { github.api("Org/$it", github.publicAnswer("Org/$it")) }

    /** Runs the script over a plan with these actions, in this order. */
    private fun run(vararg actions: Pair<String, String>): ScriptRun {
        runner.work.mkdirs()
        runner.work.resolve("plan.json").writeText(
            """{"repositories": [${actions.joinToString { (name, action) -> """{"owner": "Org", "name": "$name", "action": "$action"}""" }}]}""",
        )
        return runner.run("publish-copies.sh", mapOf("GH_TOKEN" to "a-token")).also { assertEquals(0, it.exitCode, it.output) }
    }

    private val started: List<String> get() = runner.calls.filter { it.startsWith("node ") }.map { it.removePrefix("node ") }

    private fun result(name: String): String =
        runner.json("\"\\(.name) \\(.result) \\(.trouble.kind)\"", runner.work.resolve("results/copy-$name.json"))

    @Test
    fun removesFirstAndLeavesTheRestAlone() {
        isPublic("One", "Five")
        run("One" to "publish", "Two" to "none", "Three" to "remove", "Four" to "keep", "Five" to "publish", "Six" to "remove")
        assertEquals(listOf("Three", "Six", "One", "Five"), started)
        assertEquals(List(4) { "timeout 30m" }, runner.calls.filter { it.startsWith("timeout") })
    }

    @Test
    fun goesOnAfterACopyThatFailed() {
        isPublic("One", "Two")
        ends("One", 1)
        run("One" to "publish", "Two" to "publish")
        assertEquals(listOf("One", "Two"), started)
    }

    @Test
    fun goesOnAfterACopyThatRanOutOfTime() {
        isPublic("One", "Two")
        ends("One", 124)
        val run = run("One" to "publish", "Two" to "publish")
        assertEquals(listOf("One", "Two"), started)
        assertContains(run.output, "The upload of One took longer than 30 minutes")
        assertFalse(runner.work.resolve("results/copy-One.json").exists(), "an upload that was stopped has no result")
    }

    @Test
    fun triesNoOtherCopyWithoutALogin() {
        isPublic("One", "Two", "Three")
        ends("One", 2)
        run("One" to "publish", "Two" to "publish", "Three" to "publish")
        assertEquals(listOf("One"), started)
    }

    @Test
    fun withholdsACopyThatIsNotPlainlyPublicAnyMore() {
        github.api("Org/Private", GithubAnswer(200, """{"full_name": "Org/Private", "private": true, "default_branch": "main"}"""))
        github.api("Org/Gone", GithubAnswer(404))
        github.api("Org/Moved", GithubAnswer(301, headers = mapOf("location" to "https://api.github.com/repositories/7")))
        github.answer("https://api.github.com/repositories/7", github.publicAnswer("Org/Moved"))
        github.api("Org/Renamed", github.publicAnswer("Org/New"))
        github.api("Org/Silent", GithubAnswer(0))
        github.api("Org/Broken", GithubAnswer(200, "a page"))
        isPublic("Fine")
        val withheld = listOf("Private", "Gone", "Moved", "Renamed", "Silent", "Broken")
        val run = run(*(withheld + "Fine").map { it to "publish" }.toTypedArray())
        assertEquals(listOf("Fine"), started)
        withheld.forEach {
            assertEquals("$it withheld withheld", result(it))
            assertContains(run.output, "::error::$it: ")
        }
    }

    @Test
    fun asksNothingAboutARemoval() {
        run("One" to "remove")
        assertEquals(listOf("One"), started)
        assertFalse(runner.calls.any { it.startsWith("curl") })
    }

    @Test
    fun hasNothingToDoWithoutAPlannedCopy() {
        run("One" to "none")
        assertEquals(emptyList(), runner.calls)
    }
}
