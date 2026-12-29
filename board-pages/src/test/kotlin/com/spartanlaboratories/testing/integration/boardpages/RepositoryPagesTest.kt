package com.spartanlaboratories.testing.integration.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.command
import com.spartanlaboratories.boardpages.run
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createDirectories
import kotlin.io.path.createParentDirectories
import kotlin.io.path.fileSize
import kotlin.io.path.invariantSeparatorsPathString
import kotlin.io.path.isDirectory
import kotlin.io.path.readBytes
import kotlin.io.path.readText
import kotlin.io.path.relativeTo
import kotlin.io.path.walk
import kotlin.io.path.writeText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/** The command `pages` over a small repository, from its committed files to the whole folder of its copy. */
class RepositoryPagesTest {
    @TempDir
    lateinit var work: Path

    // More table cells than the parser takes, so that this document does not convert.
    private val tooManyCells = "|a".repeat(1_100) + "\n" + "|-".repeat(1_100) + "\n" + ("|<b>".repeat(1_100) + "\n").repeat(1_000)

    private val committed = mapOf(
        "docs/plans/index.html" to "<html><body>board</body></html>\n",
        "docs/plans/8-docs/plan.md" to "# Plan\n\n[next](../9-next/plan.md#a) [code](../../../src/a.kt)\n",
        "docs/plans/8-docs/dashboard.html" to "<body>issue</body>",
        "docs/plans/8-docs/data & more/a b.json" to "{\"a\": \"</body>\"}",
        "docs/plans/8-docs/.gitkeep" to "",
        "docs/plans/9-next/plan.md" to "```mermaid\nflowchart TD\n  a --> b\n```\n",
        "docs/dashboards/broken.md" to tooManyCells,
    )

    private fun entry(name: String, action: String) =
        //language=JSON
        """{"owner":"O","name":"$name","state":"public","action":"$action","record":null,"branch":"main","commit":"0123456789abcdef",
            "plans":"p","dashboards":"d","trouble":null}"""

    private fun plan(vararg repositories: String): Path = work.resolve("plan.json").apply {
        writeText(
            //language=JSON
            """{"commit":"c","made":"2026-12-30T08:23:41Z","pageMaker":"m","boardsDir":"/site/boards/","index":null,"indexStale":false,
                "resend":"","notice":null,"troubles":[],"repositories":[${repositories.joinToString()}],"live":[]}""",
        )
    }

    private fun prepare(plan: Path, out: String = "copies"): Path {
        val arguments = listOf(
            "pages", "--plan", "$plan", "--source", "${work.resolve("source")}", "--out", "${work.resolve(out)}",
            "--report", "${work.resolve("$out.json")}",
        )
        run(command(arguments).getOrThrow()).getOrThrow()
        return work.resolve(out)
    }

    private fun writeSource(name: String) = committed.forEach { (path, text) ->
        work.resolve("source/$name/$path").createParentDirectories().writeText(text)
    }

    private fun filesOf(folder: Path): Map<String, ByteArray> =
        folder.walk().associate { it.relativeTo(folder).invariantSeparatorsPathString to it.readBytes() }

    @Test
    fun writesTheWholeFolder() {
        writeSource("Tools")
        val copy = prepare(plan(entry("Tools", "publish"), entry("Other", "keep"))).resolve("Tools")
        val files = filesOf(copy)

        assertEquals(
            setOf(
                "index.html", "docs/index.html", "docs/plans/index.html", "docs/plans/8-docs/index.html",
                "docs/plans/8-docs/plan.md/index.html", "docs/plans/8-docs/dashboard.html",
                "docs/plans/8-docs/data & more/a b.json", "docs/plans/8-docs/data & more/index.html", "docs/plans/8-docs/.gitkeep",
                "docs/plans/9-next/index.html", "docs/plans/9-next/plan.md/index.html",
                "docs/dashboards/index.html", "docs/dashboards/broken.md/index.html",
            ),
            files.keys,
        )
        val script = "<script src=\"/boards/_site/links.js\"></script>"
        assertEquals("<html><body>board$script</body></html>\n", files.getValue("docs/plans/index.html").decodeToString())
        listOf("docs/plans/8-docs/data & more/a b.json", "docs/plans/8-docs/.gitkeep").forEach {
            assertContentEquals(committed.getValue(it).toByteArray(), files[it], it)
        }
        assertFalse(work.resolve("copies/Other").isDirectory())

        val bytes = copy.walk().sumOf { it.fileSize() }
        assertEquals(
            //language=JSON
            """{"copies":[{"name":"Tools","files":${files.size},"bytes":$bytes,"unconverted":["docs/dashboards/broken.md"]}]}""",
            work.resolve("copies.json").readText(),
        )
    }

    @Test
    fun documentPageLeadsBackAndToItsSource() {
        writeSource("Tools")
        val copy = prepare(plan(entry("Tools", "publish"))).resolve("Tools")
        val page = copy.resolve("docs/plans/8-docs/plan.md/index.html").readText()

        assertContains(page, "<a href=\"https://github.com/O/Tools/blob/main/docs/plans/8-docs/plan.md?plain=1\">Source on GitHub</a>")
        assertContains(page, "<a href=\"/boards/Tools/\">Tools</a>")
        assertContains(page, "<a href=\"../\">docs/plans/8-docs</a>")
        assertContains(page, "<h1 id=\"plan\">Plan</h1>")
        assertContains(page, "<a href=\"../../9-next/plan.md/#a\">next</a>")
        assertContains(page, "<a href=\"https://github.com/O/Tools/blob/main/src/a.kt\">code</a>")
        assertContains(page, "<title>plan.md · Tools</title>")
        assertFalse("mermaid" in page)
        assertContains(copy.resolve("docs/plans/9-next/plan.md/index.html").readText(), "/boards/_site/diagrams.js")
    }

    @Test
    fun documentThatDoesNotConvertShowsItsSource() {
        writeSource("Tools")
        val page = prepare(plan(entry("Tools", "publish"))).resolve("Tools/docs/dashboards/broken.md/index.html").readText()
        assertContains(page, "This document could not be converted.")
        assertContains(page, "|&lt;b&gt;|&lt;b&gt;")
        assertFalse("<b>" in page)
    }

    @Test
    fun listingsNameWhatAFolderHolds() {
        writeSource("Tools")
        val copy = prepare(plan(entry("Tools", "publish"))).resolve("Tools")
        val listing = copy.resolve("docs/plans/8-docs/index.html").readText()
        //language=RegExp
        val links = Regex("<li><a href=\"([^\"]*)\">([^<]*)</a></li>").findAll(listing).map { it.groupValues[1] to it.groupValues[2] }.toList()
        assertEquals(
            listOf(
                ".gitkeep" to ".gitkeep", "dashboard.html" to "dashboard.html",
                "data%20%26%20more/" to "data &amp; more/", "plan.md/" to "plan.md",
            ),
            links,
        )
        assertContains(listing, "<a href=\"../\">Up</a>")
    }

    @Test
    fun ownPageNamesTheBoardsTheCommitAndTheTime() {
        writeSource("Tools")
        val own = prepare(plan(entry("Tools", "publish"))).resolve("Tools/index.html").readText()
        assertContains(own, "<a href=\"docs/plans/\">Work board</a>")
        assertContains(own, "<a href=\"docs/dashboards/\">State boards</a>")
        assertContains(own, "<a href=\"https://github.com/O/Tools/commit/0123456789abcdef\">0123456</a>, 2026-12-30 08:23 UTC")

        work.resolve("source/Bare/docs/plans/a.txt").createParentDirectories().writeText("a")
        val bare = prepare(plan(entry("Bare", "publish")), "bare").resolve("Bare/index.html").readText()
        assertContains(bare, "<a href=\"docs/plans/\">Plans</a>")
        assertFalse("State boards" in bare)
    }

    @Test
    fun sameInputGivesTheSameBytes() {
        writeSource("Tools")
        val once = filesOf(prepare(plan(entry("Tools", "publish")), "once"))
        val again = filesOf(prepare(plan(entry("Tools", "publish")), "again"))
        assertEquals(once.keys, again.keys)
        once.forEach { (path, bytes) -> assertContentEquals(bytes, again[path], path) }
        assertTrue(once.values.none { '\r'.code.toByte() in it })
    }

    @Test
    fun makesTheOutputFolderWithNothingToPrepare() {
        assertTrue(prepare(plan(entry("Tools", "remove"))).isDirectory())
        assertEquals("""{"copies":[]}""", work.resolve("copies.json").readText())
    }

    @Test
    fun failsOnAMissingSourceAPlanItDoesNotKnowAndBadArguments() {
        val pages = listOf(
            "pages", "--plan", "$work/plan.json", "--source", "$work/source", "--out", "$work/copies", "--report", "$work/copies.json",
        )
        plan(entry("Tools", "publish"))
        assertTrue(run(command(pages).getOrThrow()).isFailure)
        work.resolve("source/Tools/docs").createDirectories()
        assertTrue(run(command(pages).getOrThrow()).isSuccess)
        work.resolve("plan.json").apply { writeText(readText().replaceFirst("{", "{\"unknown\":1,")) }
        assertTrue(run(command(pages).getOrThrow()).isFailure)
        listOf(pages.dropLast(2), pages.dropLast(1), pages + listOf("--more", "x"), emptyList()).forEach {
            assertTrue(command(it).isFailure, "$it")
        }
    }
}
