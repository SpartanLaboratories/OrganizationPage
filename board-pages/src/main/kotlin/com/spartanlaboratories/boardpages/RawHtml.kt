package com.spartanlaboratories.boardpages

//region 2. Intended Function
import org.commonmark.ext.gfm.tables.TableCell
import org.commonmark.node.Block
import org.commonmark.node.HtmlBlock
import org.commonmark.node.HtmlInline
import org.commonmark.node.Node
import org.jsoup.parser.Parser
//endregion

// The tags a document may use as HTML. Everything else shows as the text its author wrote, a placeholder such as
// <version> included. The first set pairs across the document, the second only within its own block.
private val blockTags = setOf("details", "summary", "ul", "ol", "li", "p")
private val inlineTags = setOf("b", "i", "em", "strong", "code", "kbd", "sub", "sup", "a")

// One opening or closing tag as CommonMark defines it: the slash, the name, the attributes and the closing slash. The
// repeats are possessive, so that a long run of attributes neither backtracks nor recurses.
//language=RegExp
private val tagPattern = Regex(
    """<(/?)([A-Za-z][A-Za-z0-9-]*+)((?:\s++[A-Za-z_:][A-Za-z0-9_.:-]*+(?:\s*+=\s*+(?:"[^"]*+"|'[^']*+'|[^\s"'=<>`]++))?+)*+)\s*+(/?)>""",
)

// One attribute of such a tag: its name, and its value in any of the three ways of writing it.
//language=RegExp
private val attributePattern = Regex(
    """([A-Za-z_:][A-Za-z0-9_.:-]*+)(?:\s*+=\s*+(?:"([^"]*+)"|'([^']*+)'|([^\s"'=<>`]++)))?+""",
)

private sealed interface Piece {
    /** Text between tags. Its character references mean what they mean in HTML. */
    class Text(val source: String) : Piece

    /** A tag that is not on the list, shown as it is written. */
    class Shown(val source: String) : Piece

    /** A tag on the list. [paired] is settled once its counterpart is found; until then it counts as [Shown]. */
    class Tag(val source: String, val name: String, val closing: Boolean, val safe: String, var paired: Boolean = false) : Piece
}

/** An opening tag that waits for its counterpart; [block] is null for one that may be closed in another block. */
private class Waiting(val tag: Piece.Tag, val block: Node?, var given: Boolean = false)

/**
 * Settles what each piece of raw HTML in a document becomes: tags of a short list pass when they are properly paired,
 * comments go, and everything else shows as text. Unpaired tags are not let through because a browser would carry an
 * unclosed one into everything that follows.
 *
 * Pure: the document is not changed.
 *
 * @param document a parsed document.
 * @return for each [HtmlBlock] and [HtmlInline] of the document the HTML that takes its place. Nodes are compared by
 *   identity. The addresses of links are passed on as written; the caller still has to check their schemes.
 */
internal fun rawHtmlReplacements(document: Node): Map<Node, String> {
    val pieces = rawNodes(document).associateWith { node -> cut(literalOf(node)) }
    pair(pieces)
    return pieces.mapValues { (_, parts) -> parts.joinToString("", transform = ::safeForm) }
}

/** The raw HTML nodes in the order they stand in the document. It walks without recursion, whatever the nesting. */
private fun rawNodes(document: Node): List<Node> = generateSequence(document) { node ->
    node.firstChild ?: generateSequence(node) { it.parent }.takeWhile { it !== document }.firstNotNullOfOrNull { it.next }
}.filter { it is HtmlBlock || it is HtmlInline }.toList()

private fun literalOf(node: Node): String = when (node) {
    is HtmlBlock -> node.literal
    is HtmlInline -> node.literal
    else -> error("Not a raw HTML node: ${node::class.simpleName}")
}

/** The block a raw node's inline tags have to be paired in. A table's cells are apart from each other. */
private fun blockOf(node: Node): Node = generateSequence(node) { it.parent }.first { it is Block || it is TableCell }

private fun cut(literal: String): List<Piece> = buildList {
    var textFrom = 0
    var at = literal.indexOf('<')
    // Whether an end of a comment may still follow. Where none follows one place, none follows a later one, and without
    // this the rest would be searched again for every "<!--".
    var commentsEnd = true
    fun piece(end: Int, piece: Piece?) {
        if (at > textFrom) add(Piece.Text(literal.substring(textFrom, at)))
        piece?.let(::add)
        textFrom = end
    }
    while (at >= 0) {
        val startsComment = literal.startsWith("<!--", at)
        // "<!-->" is a whole comment, so its end is looked for from the first hyphen on.
        val commentEnd = if (startsComment && commentsEnd) literal.indexOf("-->", at + 2) else -1
        if (startsComment && commentEnd < 0) commentsEnd = false
        val tag = if (commentEnd < 0) tagPattern.matchAt(literal, at) else null
        when {
            commentEnd >= 0 -> piece(commentEnd + 3, null)
            tag != null -> piece(tag.range.last + 1, tagOf(tag))
        }
        at = literal.indexOf('<', maxOf(textFrom, at + 1))
    }
    if (textFrom < literal.length) add(Piece.Text(literal.substring(textFrom)))
}

private fun tagOf(match: MatchResult): Piece {
    val (slash, written, attributes, selfClosing) = match.destructured
    val name = written.lowercase()
    val closing = slash.isNotEmpty()
    return when {
        name == "br" && !closing -> Piece.Tag(match.value, name, closing = false, safe = "<br>", paired = true)
        name !in blockTags && name !in inlineTags -> Piece.Shown(match.value)
        closing && attributes.isNotBlank() -> Piece.Shown(match.value)
        closing -> Piece.Tag(match.value, name, closing = true, safe = "</$name>")
        selfClosing.isNotEmpty() -> Piece.Shown(match.value)
        else -> Piece.Tag(match.value, name, closing = false, safe = "<$name${keptAttribute(name, attributes)}>")
    }
}

/** The one attribute a tag may keep: whether `details` is open, and where a link leads. */
private fun keptAttribute(name: String, attributes: String): String {
    val written = attributePattern.findAll(attributes).associateBy { it.groupValues[1].lowercase() }
    val address = written["href"]?.groupValues?.drop(2)?.joinToString("")
    return when {
        name == "details" && "open" in written -> " open"
        name == "a" && address != null -> " href=\"${escapeHtml(Parser.unescapeEntities(address, true))}\""
        else -> ""
    }
}

/**
 * Marks every tag that has its counterpart. A tag left open inside a pair that closes stays unpaired. Each opening tag
 * is put down and taken up once, so the work grows with the number of tags and not with its square.
 */
private fun pair(pieces: Map<Node, List<Piece>>) {
    val waiting = ArrayDeque<Waiting>()
    val byName = mutableMapOf<String, ArrayDeque<Waiting>>()
    pieces.forEach { (node, parts) ->
        val block = blockOf(node)
        parts.filterIsInstance<Piece.Tag>().filterNot { it.paired }.forEach { tag ->
            val sameName = byName.getOrPut(tag.name, ::ArrayDeque)
            if (!tag.closing) {
                Waiting(tag, block.takeIf { tag.name in inlineTags }).let { waiting.addLast(it); sameName.addLast(it) }
                return@forEach
            }
            while (sameName.lastOrNull()?.let { it.given || (it.block != null && it.block !== block) } == true) sameName.removeLast()
            val counterpart = sameName.removeLastOrNull() ?: return@forEach
            counterpart.tag.paired = true
            tag.paired = true
            do {
                val last = waiting.removeLast()
                last.given = true
            } while (last !== counterpart)
        }
    }
}

private fun safeForm(piece: Piece): String = when (piece) {
    is Piece.Text -> escapeHtml(Parser.unescapeEntities(piece.source, false))
    is Piece.Shown -> escapeHtml(piece.source)
    is Piece.Tag -> if (piece.paired) piece.safe else escapeHtml(piece.source)
}
