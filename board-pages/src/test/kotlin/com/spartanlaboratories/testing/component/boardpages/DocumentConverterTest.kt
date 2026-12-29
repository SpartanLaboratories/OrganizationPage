package com.spartanlaboratories.testing.component.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.DocumentConverter
import com.spartanlaboratories.boardpages.Page
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/** What GitHub's Markdown becomes on a page, with addresses left as they are written unless a case says otherwise. */
class DocumentConverterTest {
    private fun convert(markdown: String, links: (String) -> String = { it }): Page =
        DocumentConverter(links).convert(markdown).getOrThrow()

    private fun assertConverts(markdown: String, html: String) = assertEquals(html, convert(markdown).body.trim('\n'))

    @Test
    fun drawsTablesWithTheirAlignment() = assertConverts(
        "| a | b |\n|---|--:|\n| `x\\|y` | 1 |",
        "<table>\n<thead>\n<tr>\n<th>a</th>\n<th align=\"right\">b</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n" +
            "<td><code>x|y</code></td>\n<td align=\"right\">1</td>\n</tr>\n</tbody>\n</table>",
    )

    @Test
    fun drawsTaskLists() {
        val body = convert("- [x] done\n- [ ] open").body
        assertEquals(2, Regex("<input type=\"checkbox\"").findAll(body).count(), body)
        assertEquals(1, Regex("checked").findAll(body).count(), body)
        assertEquals(2, Regex("disabled").findAll(body).count(), body)
    }

    @Test
    fun linksBareAddressesAndStrikesText() {
        assertConverts(
            "see https://example.org/a ~~old~~",
            "<p>see <a href=\"https://example.org/a\">https://example.org/a</a> <del>old</del></p>",
        )
    }

    @Test
    fun keepsWhatACodeBlockHolds() {
        assertConverts(
            "```kotlin title\nval a = \"<b>\"  &\n\tx\n```",
            "<pre><code class=\"language-kotlin\">val a = \"&lt;b&gt;\"  &amp;\n\tx\n</code></pre>",
        )
        assertFalse(convert("```kotlin\nx\n```").hasDiagram)
    }

    @Test
    fun keepsADiagramWholeInAFigure() {
        val page = convert("```mermaid\nflowchart TD\n  a[\"<name> <br/> #59; ü\"] --> b & c\n```")
        assertEquals(
            "<figure class=\"diagram\"><pre><code class=\"language-mermaid\">flowchart TD\n" +
                "  a[\"&lt;name&gt; &lt;br/&gt; #59; ü\"] --&gt; b &amp; c\n</code></pre></figure>",
            page.body.trim(),
        )
        assertTrue(page.hasDiagram)
    }

    @Test
    fun givesHeadingsGithubsAnchorsWithoutTheirRawHtml() = assertConverts(
        "# The `plan.md` <version>\n\n## The planmd",
        "<h1 id=\"the-planmd\">The <code>plan.md</code> &lt;version&gt;</h1>\n<h2 id=\"the-planmd-1\">The planmd</h2>",
    )

    @Test
    fun keepsRelativeLinksAndHandsEachAddressToTheRewrite() {
        assertConverts(
            "[a](plan.md#a) [b](#b) [c][c]\n\n[c]: ../x.html \"title\"",
            "<p><a href=\"plan.md#a\">a</a> <a href=\"#b\">b</a> <a href=\"../x.html\" title=\"title\">c</a></p>",
        )
        val body = convert("[a](plan.md) <a href='b.html'>b</a> ![c](c.png)") { it.uppercase() }.body
        listOf("href=\"PLAN.MD\"", "href=\"B.HTML\"", "src=\"C.PNG\"").forEach { assertContains(body, it) }
    }

    @Test
    fun dropsAddressesWithAnotherScheme() {
        listOf("javascript:alert(1)", "data:text/html,x", "ftp://example.org/a", "file:///a", "JavaScript&colon;alert(1)").forEach {
            assertFalse("href" in convert("[a]($it)").body, it)
        }
        assertContains(convert("[a](mailto:a@example.org)").body, "href=\"mailto:a@example.org\"")
        assertFalse("src" in convert("![a](data:image/png;base64,AAAA)").body)
    }

    @Test
    fun turnsAnImageFromAnotherHostIntoALink() {
        assertConverts("![A badge](https://example.org/a.svg)", "<p><a href=\"https://example.org/a.svg\">A badge</a></p>")
        assertConverts("![](//example.org/a.svg)", "<p><a href=\"//example.org/a.svg\">//example.org/a.svg</a></p>")
        assertConverts("[![A badge](https://example.org/a.svg)](b.html)", "<p><a href=\"b.html\">A badge</a></p>")
        assertConverts("![kept](a.svg)", "<p><img src=\"a.svg\" alt=\"kept\"></p>")
    }

    @Test
    fun documentPastALimitIsAFailure() {
        val cells = "|a".repeat(1_100)
        val table = "$cells\n${"|-".repeat(1_100)}\n" + "$cells\n".repeat(1_000)
        assertTrue(DocumentConverter { it }.convert(table).isFailure)
    }
}
