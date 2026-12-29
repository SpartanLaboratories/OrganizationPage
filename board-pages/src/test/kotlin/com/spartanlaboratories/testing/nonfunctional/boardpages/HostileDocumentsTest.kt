package com.spartanlaboratories.testing.nonfunctional.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.DocumentConverter
import com.spartanlaboratories.boardpages.DocumentLinks
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.time.Duration
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertTrue
import org.junit.jupiter.api.assertTimeoutPreemptively
//endregion

/** One document must not hold up a run: each of these either converts or fails, and does so in time. */
class HostileDocumentsTest {
    private val limit = Duration.ofSeconds(20)

    private fun convert(markdown: String) =
        DocumentConverter(DocumentLinks("O", "Tools", "main", "docs/plans/a.md")).convert(markdown)

    @Test
    fun hostileInputEndsInTime() {
        mapOf(
            "nested quotes" to "> ".repeat(50_000) + "a",
            "nested lists" to (0 until 2_000).joinToString("\n") { "  ".repeat(it) + "- a" },
            "open brackets" to "[".repeat(50_000) + "a",
            "emphasis runs" to "*a **b ".repeat(30_000),
            "open tags in one paragraph" to "<b>".repeat(100_000),
            "open tags and other ends" to "<b>".repeat(50_000) + "</i>".repeat(50_000),
            "open folds" to "<details>\n\n".repeat(20_000) + "</p>\n\n".repeat(20_000),
            "open comments" to "<!-- ".repeat(100_000),
            "comments in a block" to "<p>\n" + "<!-- a ".repeat(100_000),
            "attributes without an end" to "<a " + "b ".repeat(200_000),
            "repeated headings" to "# a\n".repeat(20_000),
            "back ticks" to (1..1_000).joinToString(" ") { "`".repeat(it) },
        ).forEach { (name, markdown) -> assertTimeoutPreemptively(limit, name) { convert(markdown) } }
    }

    @Test
    fun documentOf700KilobytesConvertsInTime() {
        val part = "## Part\n\nSome *text* with a [link](plan.md#part), <kbd>raw</kbd> and `code`.\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n" +
            "```mermaid\nflowchart TD\n  a --> b\n```\n\n- [x] item\n\n"
        val markdown = part.repeat(700_000 / part.length + 1)
        assertTimeoutPreemptively(limit) { assertTrue(convert(markdown).isSuccess) }
    }
}
