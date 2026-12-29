package com.spartanlaboratories.boardpages

// The committed bytes come back when exactly this is taken out, so it adds no line end of its own.
private val linksLine = "<script src=\"${SHARED_FILES}links.js\"></script>".toByteArray(Charsets.US_ASCII)
private val bodyEnd = "</body>".toByteArray(Charsets.US_ASCII)

/** An ASCII capital letter as its small one; any other byte as it is. */
private fun Byte.lowered(): Byte = if (this in 'A'.code..'Z'.code) (this + ('a' - 'A')).toByte() else this

private fun ByteArray.holdsAt(at: Int, wanted: ByteArray): Boolean = wanted.indices.all { this[at + it].lowered() == wanted[it] }

/**
 * Adds to a committed board the script that settles its links on the site. It works on bytes, so nothing else of the
 * file changes, whatever its encoding. Pure.
 *
 * @param board the committed file.
 * @return the file with one script element before its last `</body>`, in any letter case, or at its end without one.
 */
internal fun withLinksScript(board: ByteArray): ByteArray {
    val at = (board.size - bodyEnd.size downTo 0).firstOrNull { board.holdsAt(it, bodyEnd) } ?: board.size
    return board.copyOfRange(0, at) + linksLine + board.copyOfRange(at, board.size)
}
