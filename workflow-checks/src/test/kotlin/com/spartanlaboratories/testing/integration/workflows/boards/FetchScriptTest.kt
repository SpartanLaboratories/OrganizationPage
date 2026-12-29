package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.Committed
import com.spartanlaboratories.testing.support.workflows.GithubStandIn
import com.spartanlaboratories.testing.support.workflows.ScriptRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue
//endregion

/**
 * Runs `fetch.sh` over plans and repositories. What it writes is published as it is, so the bytes must be the
 * committed ones, and a repository with one file that must not be published is held back whole.
 */
class FetchScriptTest {
    private val runner = ScriptRunner()
    private val github = GithubStandIn(runner)
    private val one = "Org/One"
    private val two = "Org/Two"

    @AfterTest
    fun close() = runner.close()

    //language=JSON
    private fun entry(repository: String, commit: String) = """{"owner": "${repository.substringBefore('/')}",
        "name": "${repository.substringAfter('/')}", "state": "public", "action": "publish", "record": null,
        "branch": "main", "commit": "$commit", "plans": null, "dashboards": null, "files": null, "bytes": null,
        "unconverted": [], "trouble": null}"""

    /** Runs the script over a plan that publishes these commits. */
    private fun start(vararg commits: Pair<String, String>, standing: List<String> = emptyList(), stale: Boolean = false): ScriptRun {
        runner.work.mkdirs()
        runner.work.resolve("plan.json").writeText(
            //language=JSON
            """{"indexStale": $stale, "troubles": [], "live": [${standing.joinToString { """{"name": "$it"}""" }}],
                "repositories": [${commits.joinToString { (repository, commit) -> entry(repository, commit) }}]}""",
        )
        return runner.run("fetch.sh", mapOf("GH_TOKEN" to "a-token"))
    }

    /** Runs the script and holds it to an ordinary end. */
    private fun fetch(vararg commits: Pair<String, String>, standing: List<String> = emptyList(), stale: Boolean = false): ScriptRun =
        start(*commits, standing = standing, stale = stale).also { assertEquals(0, it.exitCode, it.output) }

    private fun decided(name: String = "One"): String =
        runner.json(".repositories[] | select(.name == \"$name\") | \"\\(.action) \\(.trouble.kind)\"")

    private fun written(name: String = "One"): Map<String, File> {
        val folder = runner.work.resolve("source/$name")
        return folder.walkTopDown().filter { it.isFile }.associateBy { it.relativeTo(folder).invariantSeparatorsPath }.toSortedMap()
    }

    @Test
    fun writesTheTwoFoldersByteForByte() {
        val files = mapOf(
            "docs/plans/index.html" to Committed("one\r\ntwo\n"),
            "docs/plans/.board" to Committed("a dot file"),
            "docs/plans/a/deep folder/x.plan.md" to Committed("name, but no Perl"),
            "docs/plans/#1 50% [a]&'\".txt" to Committed("an awkward name"),
            "docs/dashboards/image.png" to Committed(ByteArray(256) { it.toByte() }),
            "docs/dashboards/empty" to Committed(""),
            "docs/dashboards/run" to Committed("may be executed", mode = "100755"),
        )
        val around = mapOf(
            ".gitattributes" to Committed("* text eol=crlf ident export-ignore\n"),
            "docs/plans/.gitattributes" to Committed("* export-ignore\n"),
            "docs/other.md" to Committed("not one of the two folders"),
            "README.md" to Committed("nor this"),
        )
        val run = fetch(one to github.publish(one, files + around))
        val expected = files + around.filterKeys { it.startsWith("docs/plans/") }
        assertEquals("publish null", decided(), run.output)
        assertEquals(expected.keys.toSortedSet(), written().keys)
        written().forEach { (path, file) -> assertContentEquals(expected.getValue(path).content, file.readBytes(), path) }
        assertEquals("true", run.outputs["work"])
    }

    @Test
    fun usesWhatTheComparisonFetched() {
        val commit = github.publish(one, mapOf("docs/plans/a.html" to Committed("a"), "docs/plans/b.html" to Committed("a")))
        fetch(one to commit)
        assertEquals(2, runner.calls.count { " fetch " in it }, "the commit, then the files' contents")
        runner.forgetCalls()
        fetch(one to commit)
        assertEquals(1, runner.calls.count { " fetch " in it }, "the files' contents alone, in one request")
        assertEquals(setOf("docs/plans/a.html", "docs/plans/b.html"), written().keys)
    }

    @Test
    fun leavesNothingForARepositoryWithoutTheFolders() {
        fetch(one to github.publish(one, mapOf("README.md" to Committed("x"))))
        assertEquals(emptySet(), written().keys)
        assertEquals("publish null", decided())
    }

    @Test
    fun takesTheCommitOfThePlanAndNoLaterOne() {
        val commit = github.publish(one, mapOf("docs/plans/a.html" to Committed("then")))
        github.publish(one, mapOf("docs/plans/a.html" to Committed("now")))
        fetch(one to commit)
        assertEquals("then", written().getValue("docs/plans/a.html").readText())
    }

    private fun assertHeldBack(files: Map<String, Committed>, named: String) {
        val all = files + ("docs/plans/good.html" to Committed("good"))
        val bad = github.publish(one, all)
        val good = github.publish(two, mapOf("docs/plans/good.html" to Committed("good")))
        val run = fetch(one to bad, two to good, standing = listOf("One"))
        assertEquals("keep refused-file", decided(), "$named was accepted")
        assertContains(runner.json(".repositories[0].trouble.message"), named)
        assertFalse(runner.work.resolve("source/One").exists(), "files of a repository that is held back were left")
        assertEquals("publish null", decided("Two"))
        assertEquals("true", run.outputs["work"])
        assertFalse("##[" in run.output, "the runner would read a command")

        val alone = fetch(one to bad)
        assertEquals("none refused-file", decided(), "no copy stands")
        assertEquals("false", alone.outputs["work"])
    }

    @Test
    fun holdsBackASymbolicLink() =
        assertHeldBack(mapOf("docs/plans/link.html" to Committed("good.html", mode = "120000")), "docs/plans/link.html")

    @Test
    fun holdsBackASubmodule() =
        assertHeldBack(mapOf("docs/dashboards/module" to Committed("", mode = "160000")), "docs/dashboards/module")

    @Test
    fun holdsBackAGitLfsStandIn() {
        val standIn = "version https://git-lfs.github.com/spec/v1\noid sha256:${"0".repeat(64)}\nsize 12\n"
        assertHeldBack(mapOf("docs/plans/film.mp4" to Committed(standIn)), "docs/plans/film.mp4")
        fetch(one to github.publish(one, mapOf("docs/plans/about.md" to Committed("What a stand-in holds:\n$standIn"))))
        assertEquals("publish null", decided(), "a document that quotes a stand-in is none")
    }

    @Test
    fun holdsBackANameTheServerWouldNotKeep() = mapOf(
        "docs/plans/Ω.html" to "\\u03a9.html",
        "docs/plans/a\nb.html" to "a\\nb.html",
        "docs/plans/a\\b.html" to "a\\\\b.html",
        "docs/plans/##[group]x" to "# #[group]x",
        "docs/plans/ends /x.html" to "ends /x.html",
        "docs/plans/x.html " to "x.html ",
    ).forEach { (path, named) -> assertHeldBack(mapOf(path to Committed("x")), named) }

    @Test
    fun holdsBackWhatTheServerWouldRun() = listOf(".htaccess", ".user.ini", "a.PHP", "a.php.txt", "a.phtml", "a.cgi", "a.pl", "a.shtml")
        .forEach { assertHeldBack(mapOf("docs/plans/$it" to Committed("x")), "docs/plans/$it") }

    @Test
    fun keepsTheCopyOfARepositoryItCannotFetch() {
        val commit = github.publish(one, mapOf("docs/plans/a.html" to Committed("a")))
        github.gitFails("fetch", 3)
        val run = fetch(one to commit, standing = listOf("One"))
        assertEquals("keep fetch", decided())
        assertEquals("false", run.outputs["work"])
        assertTrue(written().isEmpty())

        github.gitFails("fetch", 2)
        fetch(one to commit)
        assertEquals("publish null", decided(), "the third try succeeded")
    }

    /** The file is a Git LFS stand-in, so a check that fails and is passed over would let it through. */
    @Test
    fun sendsNothingThatACheckCouldNotRead() {
        val commit = github.publish(one, mapOf("docs/plans/a.html" to Committed("version https://git-lfs.github.com/spec/v1")))
        listOf(
            Triple("jq", "split(", 5), Triple("jq", "-Ra", 5), Triple("grep", "git-lfs", 2),
            Triple("head", "a.html", 1),
        ).forEach { (command, marker, exitCode) ->
            runner.failsAt(command, marker, exitCode)
            val run = fetch(one to commit, standing = listOf("One"))
            assertEquals("keep fetch", decided(), "$command $marker:\n${run.output}")
            assertFalse(runner.work.resolve("source/One").exists(), "$command $marker")
            assertEquals("false", run.outputs["work"])
            runner.standIn(command, "real \"\$@\"")
        }
    }

    @Test
    fun endsWhenItCannotReadThePlan() {
        val commit = github.publish(one, mapOf("docs/plans/a.html" to Committed("a")))
        listOf("@tsv", ".indexStale or any").forEach { marker ->
            runner.failsAt("jq", marker, 5)
            val run = start(one to commit)
            assertNotEquals(0, run.exitCode, "$marker:\n${run.output}")
            assertFalse("work" in run.outputs, marker)
        }
    }

    @Test
    fun leavesRemovalsAndAStaleIndexToDo() {
        val run = fetch(stale = true)
        assertEquals("true", run.outputs["work"])
        assertEquals("false", fetch().outputs["work"])
    }
}
