package com.spartanlaboratories.testing.integration.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.LiveCopy
import com.spartanlaboratories.boardpages.withLinksScript
import com.spartanlaboratories.boardpages.writeSite
import com.spartanlaboratories.testing.support.boardpages.Chrome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createParentDirectories
import kotlin.io.path.writeBytes
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import org.junit.jupiter.api.io.TempDir
//endregion

/** A board in a browser, as published: its links lead to the copies, or to GitHub for what is not copied. */
class LinksScriptTest {
    @TempDir
    lateinit var root: Path

    private fun copy(owner: String, name: String, branch: String) =
        LiveCopy(owner, name, branch, "c", "p", "d", "m", 1, 1, "2026-12-30T08:23:41Z")

    /** Opens a board that holds a link for each case, [script] run after the links script, and compares where they lead. */
    private fun assertLeads(cases: List<Pair<String, String>>, script: String = "", links: String? = null) {
        Chrome.require()
        val copies = listOf(copy("SpartanLaboratories", "Tools", "main"), copy("SpartanLabsGaming", ".dots", "work/a b"))
        writeSite(copies, root.resolve("boards")).getOrThrow()
        val anchors = links ?: cases.joinToString("\n") { (written, _) -> "<a href=\"$written\">a</a>" }
        val board = "<!DOCTYPE html><html><body>$anchors</body></html>"
        // The added line stands last in the body, so the test's own script comes after it.
        val published = withLinksScript(board.toByteArray()).decodeToString().replace("</body>", "<script>$script</script></body>")
        root.resolve("boards/Tools/docs/plans/8-docs/index.html").createParentDirectories().writeBytes(published.toByteArray())
        val shown = Chrome.open(root, "/boards/Tools/docs/plans/8-docs/")
        assertEquals(cases.joinToString("\n") { it.second }, shown.select("a, area").joinToString("\n") { it.attr("href") })
    }

    @Test
    fun whatIsNotCopiedLeadsToGithub() = assertLeads(
        listOf(
            "../../../README.md#top" to "https://github.com/SpartanLaboratories/Tools/blob/main/README.md#top",
            "../../../server/src/" to "https://github.com/SpartanLaboratories/Tools/tree/main/server/src/",
            "/boards/.dots/docs/DEPLOYMENT.md" to "https://github.com/SpartanLabsGaming/.dots/blob/work/a%20b/docs/DEPLOYMENT.md",
            "../../plans-old/a.html?b=c" to "https://github.com/SpartanLaboratories/Tools/blob/main/docs/plans-old/a.html?b=c",
        ),
    )

    @Test
    fun whatACopyHoldsLeadsToTheCopy() = assertLeads(
        listOf(
            "https://github.com/SpartanLaboratories/Tools/blob/main/docs/plans/9-x/plan.md#a" to "/boards/Tools/docs/plans/9-x/plan.md#a",
            "https://github.com/spartanlabsgaming/.DOTS/tree/work/a%20b/docs/dashboards" to "/boards/.dots/docs/dashboards",
            "https://github.com/SpartanLaboratories/Tools/tree/main/docs/plans/" to "/boards/Tools/docs/plans/",
        ),
    )

    @Test
    fun everythingElseStays() = assertLeads(
        listOf(
            "#a", "dashboard.html", "../9-x/plan.md#a", "../../dashboards/", "/boards/", "/boards/Tools/", "/boards/Tools/index.html",
            "/boards/Tools/docs/", "/boards/Tools/docs/index.html", "/boards/Unknown/README.md", "/OrganizationPage/docs/",
            "mailto:a@example.org", "https://example.org/blob/main/docs/plans/a", "http://[broken",
            "https://github.com/SpartanLaboratories/Tools",
            "https://github.com/SpartanLaboratories/Tools/blob/main/docs/plans/9-x/plan.md?plain=1",
            "https://github.com/SpartanLaboratories/Tools/blob/main/docs/plans/9-x/plan.md#L12",
            "https://github.com/SpartanLaboratories/Tools/blob/work/docs/plans/9-x/plan.md",
            "https://github.com/SpartanLaboratories/Tools/blob/main/README.md",
            "https://github.com/SpartanLaboratories/Unknown/blob/main/docs/plans/a.md",
            "https://github.com/Another/Tools/blob/main/docs/plans/a.md",
            "https://github.com/SpartanLaboratories/Tools/issues/8",
        ).map { it to it },
    )

    @Test
    fun linksAddedOrChangedAfterLoadAreSettledToo() = assertLeads(
        listOf(
            "" to "https://github.com/SpartanLaboratories/Tools/blob/main/changed.md",
            "" to "https://github.com/SpartanLaboratories/Tools/blob/main/area.md",
            "" to "/boards/.dots/docs/plans/added.md",
        ),
        links = "<a id=\"first\" href=\"#\">a</a><map><area href=\"../../../area.md\"></map><div id=\"box\"></div>",
        script = """setTimeout(() => {
            document.getElementById('first').href = '../../../changed.md';
            document.getElementById('box').innerHTML =
              '<p><a href="https://github.com/SpartanLabsGaming/.dots/blob/work/a%20b/docs/plans/added.md">b</a></p>';
          }, 500);""",
    )
}
