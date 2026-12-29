package com.spartanlaboratories.testing.component.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.DocumentConverter
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFalse
//endregion

/** Raw HTML in a document may fold, mark up and link. It may not run, nor swallow the rest of the page. */
class RawHtmlTest {
    private fun convert(markdown: String): String = DocumentConverter { it }.convert(markdown).getOrThrow().body.trim('\n')

    private fun assertConverts(markdown: String, html: String) = assertEquals(html, convert(markdown), markdown)

    @Test
    fun pairedTagsPass() {
        assertConverts("a <b>b</b> <kbd>c</kbd><br/>d <sub>2</sub>", "<p>a <b>b</b> <kbd>c</kbd><br>d <sub>2</sub></p>")
        assertConverts("<a href=\"x.html\" onclick=\"y()\" class=\"z\">a</a>", "<p><a href=\"x.html\">a</a></p>")
    }

    @Test
    fun foldsPairAcrossTheDocument() = assertConverts(
        "<details open class=\"x\">\n<summary>More</summary>\n\nText **bold**\n\n</details>\n\nAfter",
        "<details open>\n<summary>More</summary>\n<p>Text <strong>bold</strong></p>\n</details>\n<p>After</p>",
    )

    @Test
    fun unpairedTagsShowAsText() {
        assertConverts("use <b> for bold\n\nnext", "<p>use &lt;b&gt; for bold</p>\n<p>next</p>")
        assertConverts("a </b> b", "<p>a &lt;/b&gt; b</p>")
        assertConverts("an <code> and\n\nthen </code>", "<p>an &lt;code&gt; and</p>\n<p>then &lt;/code&gt;</p>")
        assertConverts("the <details> tag\n\nnext", "<p>the &lt;details&gt; tag</p>\n<p>next</p>")
        assertConverts("<b>a <i>b</b> c", "<p><b>a &lt;i&gt;b</b> c</p>")
    }

    @Test
    fun aTagInOneTableCellDoesNotPairWithOneInAnother() {
        val body = convert("| a | b |\n|---|---|\n| <b>x | y</b> |")
        assertFalse("<b>" in body, body)
    }

    @Test
    fun unlistedTagsShowAsText() {
        assertConverts("set <version> here", "<p>set &lt;version&gt; here</p>")
        assertConverts("<address>\") is a block", "<p>&lt;address&gt;\") is a block</p>")
        assertConverts(
            "<iframe src=\"https://example.org\"></iframe>",
            "<p>&lt;iframe src=\"https://example.org\"&gt;&lt;/iframe&gt;</p>",
        )
        assertConverts("<b/> x", "<p>&lt;b/&gt; x</p>")
    }

    @Test
    fun commentsGo() {
        assertConverts("a<!-- hidden <b> -->b", "<p>ab</p>")
        assertConverts("<!-- a\n\nb -->\n\nc", "<p>c</p>")
    }

    @Test
    fun characterReferencesInABlockKeepTheirMeaning() {
        assertConverts("<p>\na &lt;b&gt; &amp; c\n</p>", "<p>\na &lt;b&gt; &amp; c\n</p>")
    }

    @Test
    fun nothingThatRunsSurvives() {
        val body = convert(
            """
            |<script>alert(1)</script>
            |
            |<a href="javascript:alert(1)">a</a> <a href="java&#115;cript:alert(1)">b</a> <a href='data:text/html,x'>c</a>
            |
            |<img src=x onerror=alert(1)> <svg onload=alert(1)></svg> <p style="background:url(https://example.org)">d</p>
            """.trimMargin(),
        )
        listOf("<script", "<img", "<svg", "href=\"java", "href=\"data", "<p style").forEach { assertFalse(it in body, "$it in $body") }
    }
}
