package com.spartanlaboratories.testing.integration.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.DocumentConverter
import com.spartanlaboratories.boardpages.page
import com.spartanlaboratories.boardpages.writeSite
import com.spartanlaboratories.testing.support.boardpages.Chrome
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.writeText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNotNull
import kotlin.test.assertTrue
import org.junit.jupiter.api.io.TempDir
//endregion

/** Opens a page with one diagram of each form the documents use, as published, and looks at which are drawn. */
class DiagramPageTest {
    @TempDir
    lateinit var root: Path

    @Test
    fun drawsEveryDiagramButTheBrokenOne() {
        Chrome.require()
        val markdown = assertNotNull(javaClass.getResourceAsStream("/boardpages/diagrams.md")).use { it.readBytes() }.decodeToString()
        val converted = DocumentConverter { it }.convert(markdown).getOrThrow()
        writeSite(emptyList(), root.resolve("boards")).getOrThrow()
        root.resolve("diagrams.html").writeText(page("Diagrams", converted.body, hasDiagram = converted.hasDiagram))

        val shown = Chrome.open(root, "/diagrams.html")
        val figures = shown.select("figure.diagram")

        assertEquals(listOf("drawn", "drawn", "drawn", "drawn", "failed", "drawn"), figures.map { it.attr("data-state") })
        figures.filter { it.attr("data-state") == "drawn" }.forEach { figure ->
            assertEquals(1, figure.select("> .drawing > svg").size)
            assertEquals("Diagram source", figure.select("> details > summary").text())
        }

        assertEquals("Diagram 0", shown.getElementById("diagram-0")?.text())
        assertContains(figures[1].select(".drawing").text(), "ask; then wait")
        assertContains(figures[1].select("details pre").text(), "A->>B: ask; then wait")

        val broken = figures[4]
        assertEquals("This diagram could not be drawn. Its source is shown.", broken.select("> figcaption").text())
        assertContains(broken.select("> pre").text(), "+String name")
        assertTrue(broken.select("svg").isEmpty())

        assertEquals("bold", figures[5].select(".drawing b").text())
    }
}
