package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.URLDecoder
import java.net.URLEncoder
//endregion

/** The two folders of a repository that are copied to the site. Everything else of it stays on GitHub. */
internal val copiedFolders: List<String> = listOf("docs/plans", "docs/dashboards")

// An address that begins with a scheme: a letter, then letters, digits, "+", "." or "-", up to the first colon.
//language=RegExp
private val withScheme = Regex("""^[A-Za-z][A-Za-z0-9+.-]*:""")

/**
 * Encodes a path part by part, so that every name in it survives in an address. Pure.
 *
 * @param path a path with `/` between its parts.
 * @return the path with everything but letters, digits, `-`, `_`, `.` and the slashes percent-encoded as UTF-8.
 */
internal fun percentEncodePath(path: String): String = path.split('/').joinToString("/") { part ->
    // URLEncoder writes form data, which differs from an address in the space and the asterisk alone.
    URLEncoder.encode(part, Charsets.UTF_8).replace("+", "%20").replace("*", "%2A")
}

/**
 * Whether a file is a Markdown document by its name, whatever the letter case. Pure.
 *
 * @param name the file's name, or a path that ends with it.
 * @return whether it ends with `.md`.
 */
internal fun isDocument(name: String): Boolean = name.endsWith(".md", ignoreCase = true)

/**
 * Rewrites the addresses of one document for the page it becomes. That page stands one level deeper than the document,
 * at the document's path followed by a slash. Pure and immutable.
 *
 * An address with a scheme or a host, and one that only names a heading, stays as it is. One that leads into the two
 * copied folders leads to the copy, a document in its slash form. Every other address leads to the file on GitHub. A
 * path keeps the encoding its author gave it.
 *
 * @param owner the GitHub account the repository belongs to.
 * @param repository the repository's name.
 * @param branch the repository's default branch.
 * @param documentPath the document's path from the repository's root, not percent-encoded.
 */
internal class DocumentLinks(
    private val owner: String,
    private val repository: String,
    private val branch: String,
    documentPath: String,
) : LinkRewrite {
    private val folder = documentPath.split('/').dropLast(1)

    override fun rewrite(address: String): String {
        val path = address.takeWhile { it != '?' && it != '#' }
        if (path.isEmpty() || address.startsWith("//") || withScheme.containsMatchIn(address)) return address
        val rest = address.drop(path.length)
        val target = resolve(path)
        val named = target.map(::decoded).joinToString("/")
        val inside = copiedFolders.any { named == it || named.startsWith("$it/") }
        return if (inside) onSite(target) + rest else onGithub(target) + rest
    }

    /**
     * The parts of the path from the repository's root. A path that names a folder by a closing slash, `.` or `..` ends
     * with an empty part. A `..` at the root stays there.
     */
    private fun resolve(path: String): List<String> {
        val parts = path.split('/')
        val resolved = if (path.startsWith("/")) mutableListOf() else folder.map(::percentEncodePath).toMutableList()
        parts.forEach { part ->
            when (decoded(part)) {
                "", "." -> Unit
                ".." -> resolved.removeLastOrNull()
                else -> resolved += part
            }
        }
        return if (decoded(parts.last()) in setOf("", ".", "..")) resolved + "" else resolved
    }

    private fun onSite(target: List<String>): String {
        val shared = folder.zip(target).takeWhile { (own, other) -> own == decoded(other) }.size
        val up = "../".repeat(folder.size - shared + 1)
        val slash = if (isDocument(decoded(target.last()))) "/" else ""
        return up + target.drop(shared).joinToString("/") + slash
    }

    private fun onGithub(target: List<String>): String {
        val kind = if (target.last().isEmpty()) "tree" else "blob"
        return "https://github.com/$owner/$repository/$kind/${percentEncodePath(branch)}/${target.joinToString("/")}"
    }

    /** A part as the file is named. One that is not properly encoded is taken as it stands. */
    private fun decoded(part: String): String =
        // URLDecoder reads form data, where a plus is a space. In a path it is a plus.
        if ('%' !in part) part else runCatching { URLDecoder.decode(part.replace("+", "%2B"), Charsets.UTF_8) }.getOrDefault(part)
}
