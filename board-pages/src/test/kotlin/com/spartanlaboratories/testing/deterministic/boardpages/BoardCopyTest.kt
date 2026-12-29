package com.spartanlaboratories.testing.deterministic.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.withLinksScript
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContentEquals
import kotlin.test.assertEquals
//endregion

/** A board is published as it is committed but for one line, and that line can be taken out again. */
class BoardCopyTest {
    private val line = """<script src="/boards/_site/links.js"></script>"""

    private fun assertPlaced(board: String, wanted: String) {
        // One byte to a character, so that every byte is compared.
        val bytes = board.toByteArray(Charsets.ISO_8859_1)
        val text = withLinksScript(bytes).toString(Charsets.ISO_8859_1)
        assertEquals(wanted, text)
        assertContentEquals(bytes, text.replaceFirst(line, "").toByteArray(Charsets.ISO_8859_1))
    }

    @Test
    fun standsBeforeTheLastBodyEnd() {
        assertPlaced("<body>a</body></html>\n", "<body>a$line</body></html>\n")
        assertPlaced("var x = '</body>';</body>", "var x = '</body>';$line</body>")
        assertPlaced("<BODY>a</BODY>", "<BODY>a$line</BODY>")
    }

    @Test
    fun standsAtTheEndWithoutABodyEnd() {
        assertPlaced("<p>a", "<p>a$line")
        assertPlaced("", line)
    }

    @Test
    fun keepsEveryOtherByte() {
        val odd = (0..255).map { it.toChar() }.joinToString("") + "\r\n"
        assertPlaced("$odd</body>$odd", "$odd$line</body>$odd")
    }
}
