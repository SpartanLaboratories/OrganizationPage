package com.spartanlaboratories.testing.gating.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.page
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
//endregion

/** The settings that keep a document or a diagram from running a script or loading from another host. */
class PageSafetyTest {
    private val diagrams = assertNotNull(javaClass.getResourceAsStream("/site/diagrams.js")).use { it.readBytes() }.decodeToString()

    @Test
    fun diagramsAreDrawnUnderTheStrictLevel() {
        assertContains(diagrams, "securityLevel: 'strict',")
        val secured = assertNotNull(Regex("""secure: \[([^]]*)]""").find(diagrams)).groupValues[1]
        assertEquals(
            listOf(
                "secure", "securityLevel", "startOnLoad", "maxTextSize", "suppressErrorRendering", "maxEdges", "themeCSS",
                "dompurifyConfig",
            ),
            //language=RegExp
            Regex("'([^']*)'").findAll(secured).map { it.groupValues[1] }.toList(),
        )
    }

    @Test
    fun diagramsAreDrawnUnderAnIdNoHeadingHas() {
        assertEquals(listOf("mermaid.render(`mermaidDiagram-"), Regex("""mermaid\.render\(.[A-Za-z]*-?""").findAll(diagrams).map { it.value }.toList())
    }

    @Test
    fun everyPageCarriesThePolicyBeforeAnythingThatLoads() {
        val head = page("A title", "<p>a</p>", "<p>b</p>", hasDiagram = true).substringAfter("<head>\n").substringBefore("</head>")
        assertTrue(
            head.startsWith(
                """
                |<meta charset="utf-8">
                |<meta http-equiv="Content-Security-Policy"
                |      content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'">
                |<meta name="viewport"
                """.trimMargin(),
            ),
            head,
        )
        val order = listOf("viewport", "<title>", "theme.js\"></script>", "pages.css", "links.js\" defer", "mermaid.min.js\" defer", "diagrams.js\" defer")
        assertEquals(order.sortedBy(head::indexOf), order)
        assertTrue(order.all { it in head }, head)
    }

    @Test
    fun titleIsText() {
        assertContains(page("<b>\"a\" & b", ""), "<title>&lt;b&gt;&quot;a&quot; &amp; b</title>")
    }
}
