package com.spartanlaboratories.boardpages

//region 2. Intended Function
import org.commonmark.ext.autolink.AutolinkExtension
import org.commonmark.ext.gfm.strikethrough.StrikethroughExtension
import org.commonmark.ext.gfm.tables.TablesExtension
import org.commonmark.ext.task.list.items.TaskListItemsExtension
import org.commonmark.node.AbstractVisitor
import org.commonmark.node.Code
import org.commonmark.node.FencedCodeBlock
import org.commonmark.node.Heading
import org.commonmark.node.HtmlBlock
import org.commonmark.node.HtmlInline
import org.commonmark.node.Image
import org.commonmark.node.Node
import org.commonmark.node.Text
import org.commonmark.parser.Parser
import org.commonmark.renderer.NodeRenderer
import org.commonmark.renderer.html.AttributeProvider
import org.commonmark.renderer.html.HtmlNodeRendererContext
import org.commonmark.renderer.html.HtmlRenderer
import org.jsoup.Jsoup
import org.jsoup.nodes.Document
import org.jsoup.nodes.Element
import org.jsoup.nodes.TextNode
import org.jsoup.safety.Cleaner
import org.jsoup.safety.Safelist
//endregion

/**
 * One document as the content of a page. Immutable.
 *
 * @property body safe HTML, with `\n` line ends.
 * @property hasDiagram whether it holds a diagram, so that its page needs Mermaid.
 */
internal data class Page(val body: String, val hasDiagram: Boolean)

/** Settles where an address of a document leads from the page the document becomes. */
internal fun interface LinkRewrite {
    /**
     * Rewrites one address of a link or an image.
     *
     * @param address the address as the document has it.
     * @return the address for the page.
     */
    fun rewrite(address: String): String
}

// jsoup drops a relative address unless it can be completed with a base address. This one is never written out.
private const val PLACEHOLDER_BASE = "https://placeholder.invalid/"

// Every tag and attribute the renderer can write, and none that runs a script, embeds a page or takes in styles.
private val allowed: Safelist = Safelist()
    .addTags("h1", "h2", "h3", "h4", "h5", "h6", "p", "br", "hr", "em", "strong", "b", "i", "del", "code", "pre", "kbd")
    .addTags("sub", "sup", "blockquote", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "input")
    .addTags("details", "summary", "figure", "a", "img")
    .apply { listOf("h1", "h2", "h3", "h4", "h5", "h6").forEach { addAttributes(it, "id") } }
    .addAttributes("code", "class")
    .addAttributes("figure", "class")
    .addAttributes("ol", "start")
    .addAttributes("th", "align")
    .addAttributes("td", "align")
    .addAttributes("input", "type", "checked", "disabled")
    .addAttributes("details", "open")
    .addAttributes("a", "href", "title")
    .addProtocols("a", "href", "http", "https", "mailto")
    .addAttributes("img", "src", "alt", "title")
    .addProtocols("img", "src", "http", "https")
    .preserveRelativeLinks(true)

private val extensions = listOf(
    TablesExtension.create(),
    AutolinkExtension.create(),
    StrikethroughExtension.create(),
    TaskListItemsExtension.create(),
)

// An address that leads off the site: one with a scheme, or one that begins with "//" and so names a host.
//language=RegExp
private val otherHost = Regex("""^(?:[A-Za-z][A-Za-z0-9+.-]*:|//)""")

/**
 * Turns Markdown, read as GitHub reads it, into the content of a page. Headings get GitHub's anchors, raw HTML passes
 * only as [rawHtmlReplacements] allows, and the result holds nothing that runs. An image whose rewritten address leads
 * to another host becomes a link to it, because the page policy lets no such image load. A code block marked
 * `mermaid` becomes a figure that holds its source.
 *
 * The converter keeps nothing between documents. Used from one thread, as [links] may rest on the document.
 *
 * @param links settles where each address of the document leads.
 */
internal class DocumentConverter(private val links: LinkRewrite) {
    private val parser = Parser.builder().extensions(extensions).build()

    /**
     * Converts one document. The same text gives the same page.
     *
     * @param markdown the document's text.
     * @return the page's content, or the failure when the document cannot be converted: a table has more cells than the
     *   Markdown library reads, or it is nested too deeply.
     */
    fun convert(markdown: String): Result<Page> = runCatching {
        val document = parser.parse(markdown)
        val findings = Findings().also(document::accept)
        val rendered = rendererFor(findings.anchors, rawHtmlReplacements(document)).render(document)
        Page(cleaned(rendered), findings.hasDiagram)
        // Only the document's own nesting overflows the stack here. Any other error, such as a lack of memory, says
        // nothing about the document, which must not pass for one that cannot be converted.
    }.onFailure { if (it is Error && it !is StackOverflowError) throw it }

    private fun rendererFor(anchors: Map<Node, String>, rawHtml: Map<Node, String>): HtmlRenderer = HtmlRenderer.builder()
        .extensions(extensions)
        .attributeProviderFactory {
            AttributeProvider { node, _, attributes -> anchors[node]?.takeIf(String::isNotEmpty)?.let { attributes["id"] = it } }
        }
        .nodeRendererFactory { context -> BlockRenderer(context, rawHtml) }
        .build()

    private fun cleaned(html: String): String {
        val document = Cleaner(allowed).clean(Jsoup.parseBodyFragment(html, PLACEHOLDER_BASE))
        document.outputSettings(Document.OutputSettings().prettyPrint(false))
        document.select("a[href]").forEach { it.attr("href", links.rewrite(it.attr("href"))) }
        document.select("img[src]").forEach(::settleImage)
        return document.body().html()
    }

    private fun settleImage(image: Element) {
        val address = links.rewrite(image.attr("src"))
        if (!otherHost.containsMatchIn(address)) {
            image.attr("src", address)
            return
        }
        val words = image.attr("alt").ifBlank { address }
        // A link cannot stand in a link, so an image in one leaves its words alone.
        val inLink = image.closest("a") != null
        image.replaceWith(if (inLink) TextNode(words) else Element("a").attr("href", address).text(words))
    }
}

/** The word after the fence that marks a diagram. */
private const val DIAGRAM = "mermaid"

private fun languageOf(block: FencedCodeBlock): String = block.info.orEmpty().trim().substringBefore(' ')

/** What one walk over a document finds: each heading's anchor, and whether there is a diagram. */
private class Findings : AbstractVisitor() {
    val anchors = mutableMapOf<Node, String>()
    var hasDiagram = false
        private set
    private val handedOut = Anchors()

    override fun visit(heading: Heading) {
        anchors[heading] = handedOut.next(HeadingText().also(heading::accept).text.trim())
    }

    override fun visit(block: FencedCodeBlock) {
        if (languageOf(block) == DIAGRAM) hasDiagram = true
    }
}

/** A heading's words, code included. Raw HTML and images add nothing, as in GitHub's anchors. */
private class HeadingText : AbstractVisitor() {
    private val words = StringBuilder()
    val text: String get() = words.toString()

    override fun visit(text: Text) {
        words.append(text.literal)
    }

    override fun visit(code: Code) {
        words.append(code.literal)
    }

    override fun visit(image: Image) = Unit
}

/** Writes raw HTML in its safe form, and code blocks with a diagram's figure around the source. */
private class BlockRenderer(context: HtmlNodeRendererContext, private val rawHtml: Map<Node, String>) : NodeRenderer {
    private val html = context.writer

    override fun getNodeTypes(): Set<Class<out Node>> =
        setOf(HtmlBlock::class.java, HtmlInline::class.java, FencedCodeBlock::class.java)

    override fun render(node: Node) = when (node) {
        is HtmlInline -> html.raw(rawHtml.getValue(node))
        is HtmlBlock -> block(rawHtml.getValue(node))
        is FencedCodeBlock -> code(node)
        else -> error("Not a node this renderer knows: ${node::class.simpleName}")
    }

    private fun block(replacement: String) {
        html.line()
        // Without a tag of its own the block is text, which would otherwise run into what stands beside it.
        html.raw(if ('<' in replacement || replacement.isBlank()) replacement else "<p>${replacement.trim()}</p>")
        html.line()
    }

    private fun code(block: FencedCodeBlock) {
        val language = languageOf(block)
        val marked = if (language.isEmpty()) "" else " class=\"language-${escapeHtml(language)}\""
        val source = "<pre><code$marked>${escapeHtml(block.literal)}</code></pre>"
        html.line()
        html.raw(if (language == DIAGRAM) "<figure class=\"diagram\">$source</figure>" else source)
        html.line()
    }
}
