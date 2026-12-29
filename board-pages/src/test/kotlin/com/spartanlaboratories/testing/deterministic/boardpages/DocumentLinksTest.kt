package com.spartanlaboratories.testing.deterministic.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.DocumentLinks
import com.spartanlaboratories.boardpages.percentEncodePath
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** A document becomes a page one level deeper, so each kind of address it can hold is settled by a rule of its own. */
class DocumentLinksTest {
    private val github = "https://github.com/SpartanLaboratories/WebTools"

    private fun assertRewritten(
        vararg cases: Pair<String, String>,
        document: String = "docs/plans/8-docs/plan.md",
        repository: String = "WebTools",
        branch: String = "master",
    ) {
        val links = DocumentLinks("SpartanLaboratories", repository, branch, document)
        cases.forEach { (written, wanted) -> assertEquals(wanted, links.rewrite(written), "'$written' in $document") }
    }

    @Test
    fun leavesHeadingsSchemesAndHostsAlone() {
        listOf("#a-heading", "https://example.org/a.md", "mailto:a@example.org", "//example.org/a", "ftp://example.org/a", "?plain=1", "")
            .forEach { assertRewritten(it to it) }
    }

    @Test
    fun leadsOneLevelDeeperInsideTheTwoFolders() = assertRewritten(
        "dashboard.html" to "../dashboard.html",
        "dashboard.html?tab=tests#row" to "../dashboard.html?tab=tests#row",
        "./data/a.json" to "../data/a.json",
        "../9-other/" to "../../9-other/",
        "../../dashboards/index.html" to "../../../dashboards/index.html",
        "../../plans" to "../../",
        "./" to "../",
        ".." to "../../",
        "diagram.png" to "../diagram.png",
    )

    @Test
    fun leadsToADocumentInItsSlashForm() = assertRewritten(
        "consequences.md" to "../consequences.md/",
        "consequences.md#follow-ups" to "../consequences.md/#follow-ups",
        "plan.md#design" to "../plan.md/#design",
        "research/README.MD" to "../research/README.MD/",
        "../8-docs-v2/plan.md" to "../../8-docs-v2/plan.md/",
    )

    @Test
    fun leadsToGithubOutsideTheTwoFolders() = assertRewritten(
        "../../../README.md" to "$github/blob/master/README.md",
        "../../../server/src/Main.kt#L12" to "$github/blob/master/server/src/Main.kt#L12",
        "../../DEPLOYMENT.md#policy" to "$github/blob/master/docs/DEPLOYMENT.md#policy",
        "../../../shared/" to "$github/tree/master/shared/",
        "../../plans-old/a.md" to "$github/blob/master/docs/plans-old/a.md",
        "../../.." to "$github/tree/master/",
        "../../../logo.png" to "$github/blob/master/logo.png",
    )

    @Test
    fun countsFromTheRootAfterOneSlash() = assertRewritten(
        "/docs/plans/9-other/plan.md#a" to "../../9-other/plan.md/#a",
        "/README.md" to "$github/blob/master/README.md",
        "/" to "$github/tree/master/",
    )

    @Test
    fun staysAtTheRootAboveIt() = assertRewritten(
        "../../../../../../README.md" to "$github/blob/master/README.md",
        "/../docs/dashboards/" to "../../../dashboards/",
    )

    @Test
    fun keepsTheEncodingOfAPath() {
        assertRewritten(
            "a%20b/c%23.md" to "../a%20b/c%23.md/",
            "%2e%2e/9-other/" to "../../9-other/",
            "100%.html" to "../100%.html",
            "a+b.html" to "../a+b.html",
        )
        assertRewritten(
            "../../../x.kt" to "$github/blob/work/a%23b/x.kt",
            "b.md" to "../b.md/",
            document = "docs/plans/a folder/plan.md",
            branch = "work/a#b",
        )
    }

    @Test
    fun knowsRepositoriesThatStartWithADot() = assertRewritten(
        "../../README.md" to "https://github.com/SpartanLaboratories/.dashboards/blob/main/README.md",
        document = "docs/dashboards/notes.md",
        repository = ".dashboards",
        branch = "main",
    )

    @Test
    fun encodesEachPartOfAPath() {
        assertEquals("docs/a%20b/%23%25%3F%2A%2B/%C3%BC.md", percentEncodePath("docs/a b/#%?*+/ü.md"))
    }
}
