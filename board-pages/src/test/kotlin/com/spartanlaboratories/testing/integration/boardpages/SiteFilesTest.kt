package com.spartanlaboratories.testing.integration.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.LiveCopy
import com.spartanlaboratories.boardpages.command
import com.spartanlaboratories.boardpages.linksScript
import com.spartanlaboratories.boardpages.planJson
import com.spartanlaboratories.boardpages.run
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createDirectories
import kotlin.io.path.invariantSeparatorsPathString
import kotlin.io.path.readText
import kotlin.io.path.relativeTo
import kotlin.io.path.walk
import kotlin.io.path.writeText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
import kotlin.test.assertFalse
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/** The command `site` over a run's plan and results: the index, the shared files and the new list of copies. */
class SiteFilesTest {
    @TempDir
    lateinit var work: Path

    private val standing = LiveCopy("SpartanLaboratories", "OrganizationPage", "main", "aaaaaaaaaa", "p", "d", "m", 3, 30, "2026-12-29T00:00:00Z")
    private val withoutPlans = LiveCopy("SpartanLabsGaming", "beta", "work/a", "bbbbbbbbbb", null, "d", "m", 3, 30, "2026-12-28T12:34:56Z")
    private val uncertain = LiveCopy("SpartanLaboratories", "HalfSent", null, null, null, null, "m", 3, 30, null)

    //language=JSON
    private val repository = """{"owner":"SpartanLaboratories","name":"WebTools","state":"public","action":"publish","record":null,"branch":"master",
        "commit":"cccccccccc","plans":"p","dashboards":null,"files":7,"bytes":70,"unconverted":[],"trouble":null}"""

    private fun site(live: List<LiveCopy>, result: String?, repository: String = this.repository): Path {
        work.resolve("plan.json").writeText(
            //language=JSON
            """{"commit":"c","made":"2026-12-30T08:23:41Z","pageMaker":"m","boardsDir":"/site/boards/","index":null,"indexStale":false,
                "resend":"","notice":null,"troubles":[],"repositories":[$repository],"live":${planJson.encodeToString(live)}}""",
        )
        result?.let { work.resolve("results").createDirectories().resolve("copy-WebTools.json").writeText(it) }
        val arguments = listOf("site", "--plan", "$work/plan.json", "--results", "$work/results", "--out", "$work/index", "--copies", "$work/copies.json")
        run(command(arguments).getOrThrow()).getOrThrow()
        return work.resolve("index")
    }

    @Test
    fun writesTheIndexAndTheSharedFilesAndNothingElse() {
        val out = site(listOf(standing), """{"name":"WebTools","result":"published","trouble":null}""")
        assertEquals(
            setOf(
                "index.html", "_site/links.js", "_site/pages.css", "_site/theme.js", "_site/diagrams.js",
                "_site/mermaid-11.17.2/mermaid.min.js", "_site/mermaid-11.17.2/LICENSE", "_site/mermaid-11.17.2/package.json",
            ),
            out.walk().map { it.relativeTo(out).invariantSeparatorsPathString }.toSet(),
        )
    }

    @Test
    fun indexNamesEachCopyInOrderWithItsCommit() {
        val index = site(listOf(standing, withoutPlans), """{"name":"WebTools","result":"published","trouble":null}""").resolve("index.html").readText()
        //language=RegExp
        val rows = Regex("<tr><td>.*</td></tr>").findAll(index).map { it.value }.toList()
        assertEquals(
            listOf("beta", "OrganizationPage", "WebTools"),
            rows.map { Regex("/boards/([^/]*)/\"").find(it)?.groupValues?.get(1) },
        )
        assertEquals(
            "<tr><td><a href=\"/boards/WebTools/\">WebTools</a></td><td><a href=\"/boards/WebTools/docs/plans/\">Plans</a></td><td></td>" +
                "<td><a href=\"https://github.com/SpartanLaboratories/WebTools/commit/cccccccccc\">ccccccc</a></td><td>2026-12-30 08:23 UTC</td></tr>",
            rows.last(),
        )
        assertContains(rows.first(), "</a></td><td></td><td><a href=\"/boards/beta/docs/dashboards/\">State boards</a>")
        assertContains(index, "<a href=\"/boards/OrganizationPage/docs/plans/org-work-board/\">")
        assertContains(index, "<a href=\"/OrganizationPage/docs/\">")
        assertContains(index, "<a href=\"/\">")
    }

    @Test
    fun organizationWorkBoardIsLinkedOnlyWhereItsCopyStands() {
        val index = site(listOf(withoutPlans), null).resolve("index.html").readText()
        assertFalse("org-work-board" in index)
    }

    @Test
    fun copyWithoutACommitIsInTheNewListAndNamedNowhereElse() {
        val out = site(listOf(standing, uncertain), """{"name":"WebTools","result":"failed","trouble":{"kind":"upload","message":"x"}}""")
        val copies = planJson.decodeFromString<List<LiveCopy>>(work.resolve("copies.json").readText())
        assertEquals(listOf("HalfSent", "OrganizationPage", "WebTools"), copies.map { it.name })
        assertEquals(uncertain, copies.first())
        assertEquals(LiveCopy("SpartanLaboratories", "WebTools", null, null, null, null, "m", 7, 70, null), copies.last())
        listOf("index.html", "_site/links.js").forEach { file ->
            val text = out.resolve(file).readText()
            assertFalse("HalfSent" in text || "WebTools" in text, file)
            assertContains(text, "OrganizationPage", message = file)
        }
    }

    @Test
    fun linksScriptGetsTheOwnerNameAndBranchOfEachCopy() {
        val script = site(listOf(standing, withoutPlans), null).resolve("_site/links.js").readText()
        assertContains(
            script,
            """const copies = [{"owner":"SpartanLabsGaming","name":"beta","branch":"work/a"},""" +
                """{"owner":"SpartanLaboratories","name":"OrganizationPage","branch":"main"}];""",
        )
    }

    @Test
    fun placeOfTheListHasToBeMarkedOnce() {
        assertFailsWith<IllegalStateException> { linksScript("const copies = [];", emptyList()) }
        assertFailsWith<IllegalStateException> { linksScript("/* copies */ [] /* copies */ []", emptyList()) }
    }

    @Test
    fun unreadableResultFailsTheCommand() {
        assertTrue(runCatching { site(listOf(standing), "{") }.isFailure)
    }
}
