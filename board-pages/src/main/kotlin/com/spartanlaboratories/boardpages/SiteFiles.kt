package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createDirectories
import kotlin.io.path.createParentDirectories
import kotlin.io.path.writeBytes
import kotlin.io.path.writeText
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.Serializable
//endregion

private const val LINKS = "links.js"
private const val COPIES_PLACEHOLDER = "/* copies */ []"

// The files every page shares, as they stand in the resources. links.js is written apart, with its list.
private val sharedFiles = listOf(
    "pages.css",
    "theme.js",
    "diagrams.js",
    "$MERMAID_FOLDER/mermaid.min.js",
    "$MERMAID_FOLDER/LICENSE",
    "$MERMAID_FOLDER/package.json",
)

// The repository whose copy holds the organization's work board.
private const val OWN_REPOSITORY = "OrganizationPage"

/** One repository as `links.js` knows it. */
@Serializable
private data class LinkedCopy(val owner: String, val name: String, val branch: String)

/**
 * Puts the list of copies into the script that settles links between them. Pure.
 *
 * @param template the script, in which the list's place is marked.
 * @param copies the copies that stand. One without a commit is left out, because nothing may lead to it.
 * @return the script with the owner, name and default branch of each copy.
 * @throws IllegalStateException unless the template marks the place exactly once.
 */
internal fun linksScript(template: String, copies: List<LiveCopy>): String {
    check(template.split(COPIES_PLACEHOLDER).size == 2) { "$LINKS has to hold '$COPIES_PLACEHOLDER' exactly once." }
    val linked = copies.mapNotNull { copy -> copy.branch?.takeIf { copy.commit != null }?.let { LinkedCopy(copy.owner, copy.name, it) } }
    return template.replace(COPIES_PLACEHOLDER, planJson.encodeToString(linked))
}

/**
 * Writes what stands at `/boards/` itself: the index, and under `_site/` the files every page shares. It writes into
 * no copy's folder. The same copies give the same bytes.
 *
 * @param copies the copies that stand. One without a commit is named nowhere.
 * @param out the folder to write into. It is made when it is missing, and nothing in it is deleted.
 * @return success, or the failure when a file cannot be written.
 * @throws IllegalStateException when one of the module's own resources is missing or broken.
 */
internal fun writeSite(copies: List<LiveCopy>, out: Path): Result<Unit> {
    val links = linksScript(resource(LINKS).decodeToString(), copies)
    val shared = sharedFiles.associateWith(::resource)
    return runCatching {
        out.createDirectories().resolve("index.html").writeText(index(copies))
        val site = out.resolve("_site").createDirectories()
        site.resolve(LINKS).writeText(links)
        shared.forEach { (name, bytes) -> site.resolve(name).createParentDirectories().writeBytes(bytes) }
    }
}

private fun resource(name: String): ByteArray =
    checkNotNull(Plan::class.java.getResourceAsStream("/site/$name")) { "The resource site/$name is missing." }.use { it.readBytes() }

private fun index(copies: List<LiveCopy>): String {
    val named = copies.filter { it.commit != null }.sortedWith(byCopyName)
    val workBoard = named.find { it.name == OWN_REPOSITORY && it.plans != null }
        ?.let { link("/boards/${it.name}/docs/plans/org-work-board/", "Organization work board") }
    val ways = listOfNotNull(
        workBoard,
        link("/OrganizationPage/docs/", "OrganizationPage documents"),
        link("/", "Spartan Laboratories site"),
    )
    return page(
        "Boards of every repository",
        """
        |<h1>Boards of every repository</h1>
        |<p>These are copies of the boards and documents that the repositories of Spartan Laboratories keep under
        |<code>docs/plans/</code> and <code>docs/dashboards/</code>, each from the commit named beside it.</p>
        |<table>
        |<thead>
        |<tr><th>Repository</th><th>Plans</th><th>State boards</th><th>Commit</th><th>Copied</th></tr>
        |</thead>
        |<tbody>
        |${named.joinToString("\n", transform = ::row)}
        |</tbody>
        |</table>
        |<p>${ways.joinToString(" · ")}</p>
        """.trimMargin(),
    )
}

private fun row(copy: LiveCopy): String {
    val folder = "/boards/${copy.name}/"
    val commit = copy.commit.orEmpty()
    val cells = listOf(
        link(folder, copy.name),
        if (copy.plans == null) "" else link("${folder}docs/plans/", "Plans"),
        if (copy.dashboards == null) "" else link("${folder}docs/dashboards/", "State boards"),
        link("https://github.com/${copy.owner}/${copy.name}/commit/$commit", commit.take(7)),
        copy.made?.let { escapeHtml(shownTime(it)) }.orEmpty(),
    )
    return cells.joinToString("", "<tr>", "</tr>") { "<td>$it</td>" }
}
