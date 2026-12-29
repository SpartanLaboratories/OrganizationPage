package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
import java.time.Instant
import java.time.ZoneOffset
import java.time.format.DateTimeFormatter
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createDirectories
import kotlin.io.path.fileSize
import kotlin.io.path.isDirectory
import kotlin.io.path.isRegularFile
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.name
import kotlin.io.path.readBytes
import kotlin.io.path.readText
import kotlin.io.path.walk
import kotlin.io.path.writeBytes
import kotlin.io.path.writeText
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val logger = KotlinLogging.logger {}
private val minutes = DateTimeFormatter.ofPattern("uuuu-MM-dd HH:mm 'UTC'").withZone(ZoneOffset.UTC)

private const val INDEX = "index.html"

/**
 * What a prepared copy holds. Immutable.
 *
 * @property files how many files were written.
 * @property bytes how many bytes those files hold.
 * @property unconverted the paths of the documents that are published as their source, ordered by path.
 */
internal data class Written(val files: Int, val bytes: Long, val unconverted: List<String>)

/**
 * A time as the pages show it. Pure.
 *
 * @param made an ISO 8601 time in UTC.
 * @return the time to the minute, marked as UTC.
 * @throws java.time.DateTimeException when [made] is no such time.
 */
internal fun shownTime(made: String): String = minutes.format(Instant.parse(made))

/**
 * An HTML link. Pure.
 *
 * @param address where it leads. It has to be percent-encoded already.
 * @param text what it says, as plain text.
 * @return the `a` element.
 */
internal fun link(address: String, text: String): String = "<a href=\"${escapeHtml(address)}\">${escapeHtml(text)}</a>"

/**
 * Makes one repository's copy: every committed file as it is, a board with the links script, a document as the page
 * `<name>.md/index.html`, a listing for each folder without an `index.html`, and the repository's own page. A document
 * that cannot be converted is published as its source and does not fail the copy. The same input gives the same bytes.
 *
 * @param copy the planned copy, whose branch and commit are known.
 * @param made when the run compared, as an ISO 8601 time in UTC.
 * @param source the repository's fetched files, `docs/…` below it.
 * @param out the folder to write the copy into. It is made when it is missing, and nothing in it is deleted.
 * @return what was written, or the failure when a file cannot be read or written.
 * @throws IllegalStateException when the plan gives the copy no branch or no commit.
 */
internal fun writeCopy(copy: PlannedCopy, made: String, source: Path, out: Path): Result<Written> {
    val branch = checkNotNull(copy.branch) { "${copy.name} is to be published without a branch." }
    val commit = checkNotNull(copy.commit) { "${copy.name} is to be published without a commit." }
    return runCatching {
        val unconverted = mutableListOf<String>()
        out.createDirectories()
        out.resolve(INDEX).writeText(repositoryPage(copy, commit, made, source))
        writeFolder(Copying(copy, branch, source, out, unconverted), "docs")
        val files = out.walk().toList()
        Written(files.size, files.sumOf { it.fileSize() }, unconverted.sorted())
    }
}

/** What stays the same while one copy is written. [unconverted] gathers the documents that keep their source. */
private class Copying(
    val copy: PlannedCopy,
    val branch: String,
    val source: Path,
    val out: Path,
    val unconverted: MutableList<String>,
)

private fun writeFolder(copying: Copying, folder: String) {
    val entries = copying.source.resolve(folder).listDirectoryEntries().sortedBy { it.name }
    val target = copying.out.resolve(folder).createDirectories()
    entries.forEach { entry ->
        val path = "$folder/${entry.name}"
        when {
            entry.isDirectory() -> writeFolder(copying, path)
            isDocument(entry.name) -> target.resolve(entry.name).createDirectories().resolve(INDEX)
                .writeText(documentPage(copying, path, entry.readText().removePrefix("\uFEFF")))
            entry.name.endsWith(".html", ignoreCase = true) ->
                target.resolve(entry.name).writeBytes(withLinksScript(entry.readBytes()))
            else -> target.resolve(entry.name).writeBytes(entry.readBytes())
        }
    }
    if (entries.none { it.name == INDEX }) target.resolve(INDEX).writeText(listing(copying.copy, folder, entries))
}

private fun documentPage(copying: Copying, path: String, markdown: String): String {
    val copy = copying.copy
    val links = DocumentLinks(copy.owner, copy.name, copying.branch, path)
    val converted = DocumentConverter(links).convert(markdown).getOrElse { problem ->
        // The message could hold the document's text, and that has no place in a log.
        logger.warn { "Not converted: ${copy.name} $path (${problem::class.simpleName})" }
        copying.unconverted += path
        Page("<p class=\"note\">This document could not be converted. Its source is shown.</p>\n<pre>\n${escapeHtml(markdown)}</pre>", false)
    }
    // With the query GitHub shows the source, and links.js leaves the address alone instead of leading back here.
    val onGithub = "https://github.com/${copy.owner}/${copy.name}/blob/${percentEncodePath(copying.branch)}/${percentEncodePath(path)}?plain=1"
    val header = "<nav>${link("/boards/${copy.name}/", copy.name)} / ${link("../", path.substringBeforeLast('/'))}</nav>\n" +
        "<p>${link(onGithub, "Source on GitHub")}</p>"
    return page("${path.substringAfterLast('/')} · ${copy.name}", converted.body, header, converted.hasDiagram)
}

private fun listing(copy: PlannedCopy, folder: String, entries: List<Path>): String {
    val items = entries.joinToString("\n") { entry ->
        val slash = if (entry.isDirectory() || isDocument(entry.name)) "/" else ""
        val shown = if (entry.isDirectory()) "${entry.name}/" else entry.name
        "<li>${link(percentEncodePath(entry.name) + slash, shown)}</li>"
    }
    return page(
        "$folder · ${copy.name}",
        "<h1>${escapeHtml(folder)}</h1>\n<p>${link("../", "Up")} · ${link("/boards/${copy.name}/", copy.name)}</p>\n<ul>\n$items\n</ul>",
    )
}

private fun repositoryPage(copy: PlannedCopy, commit: String, made: String, source: Path): String {
    val plans = source.resolve("docs/plans")
    val boards = listOfNotNull(
        link("docs/plans/", if (plans.resolve(INDEX).isRegularFile()) "Work board" else "Plans").takeIf { plans.isDirectory() },
        link("docs/dashboards/", "State boards").takeIf { source.resolve("docs/dashboards").isDirectory() },
    )
    val github = "https://github.com/${copy.owner}/${copy.name}"
    return page(
        "${copy.name} boards",
        """
        |<h1>${escapeHtml(copy.name)}</h1>
        |<p>The boards and documents this repository keeps, copied from its default branch.</p>
        |<ul>
        |${boards.joinToString("\n") { "<li>$it</li>" }}
        |</ul>
        |<p>Copied from commit ${link("$github/commit/$commit", commit.take(7))}, ${escapeHtml(shownTime(made))}.</p>
        |<p>${link(github, "GitHub repository")} · ${link("/boards/", "Boards of every repository")}</p>
        """.trimMargin(),
    )
}
