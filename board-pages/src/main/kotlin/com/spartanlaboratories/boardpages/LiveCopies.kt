package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.createParentDirectories
import kotlin.io.path.writeText
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.Serializable
//endregion

/**
 * One copy that stands on the site, as the index's record lists it. Immutable.
 *
 * An entry whose [commit] is null says that a copy, or part of one, may stand at that address, because an upload or a
 * removal broke off or a removal was not started. Its [branch], [plans], [dashboards] and [made] are null too, and no
 * page names it.
 *
 * @property owner the GitHub account the repository belongs to.
 * @property name the repository's name, which is also the name of the copy's folder.
 * @property branch the repository's default branch when the copy was made.
 * @property commit the commit the copy was made from.
 * @property plans the git tree id of `docs/plans` at [commit], or null when there is no such folder.
 * @property dashboards the git tree id of `docs/dashboards` at [commit], or null when there is no such folder.
 * @property pageMaker what identifies the version of this module that made the copy.
 * @property files how many files the copy holds.
 * @property bytes how many bytes those files hold.
 * @property made when the run that sent the copy compared, as an ISO 8601 time in UTC.
 */
@Serializable
internal data class LiveCopy(
    val owner: String,
    val name: String,
    val branch: String?,
    val commit: String?,
    val plans: String?,
    val dashboards: String?,
    val pageMaker: String,
    val files: Int,
    val bytes: Long,
    val made: String?,
)

/** The order of copies wherever they are listed: by name, letter case ignored, then by the exact name. */
internal val byCopyName: Comparator<LiveCopy> = compareBy(String.CASE_INSENSITIVE_ORDER, LiveCopy::name).thenBy(LiveCopy::name)

/**
 * Works out which copies stand on the site once a run has uploaded. Pure.
 *
 * @param plan what the run set out to do, with the copies that stood before.
 * @param results what became of each copy, by name. A copy without a result is one whose upload was not finished.
 *   The result of a copy that was to be neither published nor removed is ignored.
 * @return the copies that stand, whole or in part, ordered by name.
 * @throws IllegalStateException when the plan contradicts itself, or when a copy that was to be published was removed,
 *   or the other way round.
 */
internal fun liveCopiesAfter(plan: Plan, results: Map<String, CopyResult>): List<LiveCopy> {
    val planned = plan.repositories.associateBy { it.name }
    val former = plan.live.associateBy { it.name }
    return (former.keys + planned.keys)
        .mapNotNull { name ->
            val copy = planned[name]
            if (copy == null) former[name] else entryAfter(plan, copy, results[name], former[name])
        }
        .sortedWith(byCopyName)
}

private fun entryAfter(plan: Plan, copy: PlannedCopy, result: CopyResult?, former: LiveCopy?): LiveCopy? = when (copy.action) {
    Action.KEEP, Action.NONE -> former
    Action.PUBLISH -> when (result?.result) {
        Outcome.PUBLISHED -> copy.asLive(plan)
        Outcome.WITHHELD -> former
        Outcome.FAILED, null -> former ?: copy.asLive(plan).uncertain()
        Outcome.REMOVED -> error("${copy.name} was planned to be published, and its result says it was removed.")
    }
    Action.REMOVE -> when (result?.result) {
        Outcome.REMOVED -> null
        Outcome.FAILED, Outcome.WITHHELD, null -> checkNotNull(former) { "${copy.name} is to be removed, and no copy of it stands." }.uncertain()
        Outcome.PUBLISHED -> error("${copy.name} was planned to be removed, and its result says it was published.")
    }
}

private fun PlannedCopy.asLive(plan: Plan) = LiveCopy(
    owner = owner,
    name = name,
    branch = checkNotNull(branch) { "$name is to be published without a branch." },
    commit = checkNotNull(commit) { "$name is to be published without a commit." },
    plans = plans,
    dashboards = dashboards,
    pageMaker = plan.pageMaker,
    files = checkNotNull(files) { "$name is to be published without a count of its files." },
    bytes = checkNotNull(bytes) { "$name is to be published without its size." },
    made = plan.made,
)

private fun LiveCopy.uncertain() = copy(branch = null, commit = null, plans = null, dashboards = null, made = null)

/**
 * Writes the list of copies that stand, from which the uploader makes the index's record.
 *
 * @param copies the copies that stand.
 * @param file the file to write, a JSON array in UTF-8. Its folder is made when it is missing.
 * @return success, or the failure when the file cannot be written.
 */
internal fun writeCopies(copies: List<LiveCopy>, file: Path): Result<Unit> = runCatching {
    file.createParentDirectories().writeText(planJson.encodeToString(copies))
}
