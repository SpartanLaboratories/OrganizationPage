package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.readText
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
//endregion

/**
 * How the files between the parts of the boards publish are read and written: JSON in UTF-8, every key written,
 * null included. A key that is not known fails the reading, because it means that two parts of one run disagree.
 */
internal val planJson = Json { encodeDefaults = true }

/**
 * What one run of the boards publish has decided to do. It is written by the workflow's scripts as
 * `build/boards/plan.json`; this module only reads it. Immutable.
 *
 * @property commit the commit of this repository's default branch the run works from.
 * @property made when the run compared, as an ISO 8601 time in UTC. The only time the pages show.
 * @property pageMaker what identifies this version of the module; a copy another version wrote is made again.
 * @property boardsDir the folder of the boards as the FTP login sees it, with a closing slash.
 * @property index the SHA-256 of the index's record as the site served it, or null when there was none.
 * @property indexStale whether the index has to be sent although no copy changes.
 * @property resend empty, the name of the repository whose copy is sent again whole, or `all`.
 * @property notice what the run's summary says beside its table, or null.
 * @property troubles what is wrong with the run as a whole.
 * @property repositories every listed repository, and every copy that stands although its repository is off the list.
 * @property live the copies that stood on the site when the run compared.
 */
@Serializable
internal data class Plan(
    val commit: String,
    val made: String,
    val pageMaker: String,
    val boardsDir: String,
    val index: String?,
    val indexStale: Boolean,
    val resend: String,
    val notice: String?,
    val troubles: List<Trouble>,
    val repositories: List<PlannedCopy>,
    val live: List<LiveCopy>,
)

/**
 * What a run does about one repository's copy. Part of `plan.json`. Immutable.
 *
 * @property owner the GitHub account the repository belongs to.
 * @property name the repository's name, which is also the name of the copy's folder.
 * @property state what GitHub showed of the repository, or null when it was not asked.
 * @property action what becomes of the copy.
 * @property record the SHA-256 of the copy's record as the site served it, or null when there was none.
 * @property branch the repository's default branch; null unless the repository was read.
 * @property commit the commit the copy is made from; null unless the repository was read.
 * @property plans the git tree id of `docs/plans` at [commit], or null when there is no such folder.
 * @property dashboards the git tree id of `docs/dashboards` at [commit], or null when there is no such folder.
 * @property files how many files the prepared copy holds, once it is prepared.
 * @property bytes how many bytes those files hold, once the copy is prepared.
 * @property unconverted the documents published as their source, because they could not be converted.
 * @property trouble what is wrong with this copy, or null.
 */
@Serializable
internal data class PlannedCopy(
    val owner: String,
    val name: String,
    val state: String?,
    val action: Action,
    val record: String?,
    val branch: String?,
    val commit: String?,
    val plans: String?,
    val dashboards: String?,
    val files: Int? = null,
    val bytes: Long? = null,
    val unconverted: List<String> = emptyList(),
    val trouble: Trouble?,
)

/** What a run does about a copy. In the plan each stands as its name in lower case. */
@Serializable
internal enum class Action {
    /** The copy is made and sent. */
    @SerialName("publish")
    PUBLISH,

    /** The copy is deleted from the site. */
    @SerialName("remove")
    REMOVE,

    /** The copy stays as it is because of a trouble. */
    @SerialName("keep")
    KEEP,

    /** There is nothing to do. */
    @SerialName("none")
    NONE,
}

/**
 * Something that is wrong and fails the run. Immutable.
 *
 * @property kind one word that says which part of the publish it concerns.
 * @property message what is wrong, for whoever reads the run's summary. It can hold text from outside.
 */
@Serializable
internal data class Trouble(val kind: String, val message: String)

/**
 * Reads a run's plan.
 *
 * @param file the plan, JSON in UTF-8 as the workflow's scripts write it.
 * @return the plan, or the failure when the file cannot be read or does not have exactly the expected shape.
 */
internal fun readPlan(file: Path): Result<Plan> = runCatching { planJson.decodeFromString<Plan>(file.readText()) }
