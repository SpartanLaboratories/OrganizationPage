package com.spartanlaboratories.boardpages

/** The address of the files every page shares, with a closing slash. */
internal const val SHARED_FILES = "/boards/_site/"

/** The folder of the committed Mermaid release under [SHARED_FILES]. Its name carries the version. */
internal const val MERMAID_FOLDER = "mermaid-11.17.2"

// No other host, no inline script and no form. Styles may be inline because Mermaid writes them into its drawings.
private const val POLICY = "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; " +
    "img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'"

/**
 * Escapes text so that it stands in a page, or in a double-quoted attribute, as it is. Pure.
 *
 * @param text any text.
 * @return the text with `&`, `<`, `>`, `"` and `'` as character references.
 */
internal fun escapeHtml(text: String): String = buildString(text.length) {
    text.forEach { char ->
        when (char) {
            '&' -> append("&amp;")
            '<' -> append("&lt;")
            '>' -> append("&gt;")
            '"' -> append("&quot;")
            '\'' -> append("&#39;")
            else -> append(char)
        }
    }
}

/**
 * A whole page of the boards publish. Pure: the same arguments give the same text. The page policy comes before
 * anything that loads, `theme.js` runs before the first paint, and every other script waits for the document.
 *
 * @param title the page's title, as plain text.
 * @param body the page's content, as HTML that is safe to publish.
 * @param header what stands above the content, as safe HTML, or null. A page with a header is a document's: it gets
 *   more width than the others.
 * @param hasDiagram whether the content holds a diagram, so that the page needs Mermaid.
 * @return the page, with `\n` line ends.
 */
internal fun page(title: String, body: String, header: String? = null, hasDiagram: Boolean = false): String = buildString {
    append("<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n")
    append("<meta charset=\"utf-8\">\n")
    append("<meta http-equiv=\"Content-Security-Policy\"\n      content=\"$POLICY\">\n")
    append("<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n")
    append("<title>${escapeHtml(title)}</title>\n")
    append("<script src=\"${SHARED_FILES}theme.js\"></script>\n")
    append("<link rel=\"stylesheet\" href=\"${SHARED_FILES}pages.css\">\n")
    append("<script src=\"${SHARED_FILES}links.js\" defer></script>\n")
    if (hasDiagram) {
        append("<script src=\"$SHARED_FILES$MERMAID_FOLDER/mermaid.min.js\" defer></script>\n")
        append("<script src=\"${SHARED_FILES}diagrams.js\" defer></script>\n")
    }
    append("</head>\n")
    append(if (header == null) "<body>\n" else "<body class=\"document\">\n<header>\n$header\n</header>\n")
    append("<main>\n${body.trimEnd('\n')}\n</main>\n</body>\n</html>\n")
}
