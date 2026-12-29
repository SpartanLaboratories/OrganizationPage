package com.spartanlaboratories.testing.deterministic.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.Anchors
import com.spartanlaboratories.boardpages.githubSlug
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/** The boards link to headings by GitHub's anchors, so a heading's anchor on a page has to be the same. */
class GithubAnchorsTest {
    private fun anchorsOf(vararg headings: String): List<String> = Anchors().let { anchors -> headings.map(anchors::next) }

    @Test
    fun keepsLettersMarksNumbersConnectorsAndHyphens() {
        listOf(
            "Bottom line" to "bottom-line",
            "7.1 `action.yml` (new)" to "71-actionyml-new",
            "snake_case and kebab-case" to "snake_case-and-kebab-case",
            "Größe: x² & Ünïcode" to "größe-x²--ünïcode",
            "e\u0301te\u0301" to "e\u0301te\u0301",
            "A — B" to "a--b",
            "tab\there" to "tabhere",
            "🚀" to "",
        ).forEach { (heading, slug) -> assertEquals(slug, githubSlug(heading), heading) }
    }

    @Test
    fun numbersRepeats() {
        assertEquals(listOf("tests", "tests-1", "tests-2"), anchorsOf("Tests", "Tests", "tests"))
    }

    @Test
    fun countsOnUntilTheAnchorIsFree() {
        assertEquals(listOf("a", "a-1", "a-2", "a-1-1"), anchorsOf("a", "a-1", "a", "a-1"))
        assertEquals(listOf("a", "a-1", "a-1-1"), anchorsOf("a", "a", "a-1"))
    }
}
