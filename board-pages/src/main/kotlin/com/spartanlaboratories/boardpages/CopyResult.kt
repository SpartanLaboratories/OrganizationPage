package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.isDirectory
import kotlin.io.path.listDirectoryEntries
import kotlin.io.path.readText
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable
//endregion

/**
 * What became of one copy in the upload. The uploader writes each as `copy-<repository>.json`. Immutable.
 *
 * @property name the repository's name.
 * @property result how the upload or the removal ended.
 * @property trouble what went wrong, or null.
 */
@Serializable
internal data class CopyResult(val name: String, val result: Outcome, val trouble: Trouble?)

/** How the upload or the removal of one copy ended. In a result file each stands as its name in lower case. */
@Serializable
internal enum class Outcome {
    /** Everything was sent. */
    @SerialName("published")
    PUBLISHED,

    /** Nothing of the copy is left on the site. */
    @SerialName("removed")
    REMOVED,

    /** Nothing was sent, because GitHub no longer showed the repository as public. */
    @SerialName("withheld")
    WITHHELD,

    /** The upload or the removal did not finish. Part of it may have happened. */
    @SerialName("failed")
    FAILED,
}

/**
 * Reads the results of a run's uploads.
 *
 * @param folder the folder of the result files, `copy-<repository>.json` each. It may be missing.
 * @return the results by the repository's name. A copy without a file has no entry. A file that cannot be read or
 *   decoded is a failure, because the index would otherwise say something false about that copy.
 */
internal fun readResults(folder: Path): Result<Map<String, CopyResult>> = runCatching {
    if (!folder.isDirectory()) return@runCatching emptyMap()
    folder.listDirectoryEntries("copy-*.json")
        .map { planJson.decodeFromString<CopyResult>(it.readText()) }
        .associateBy { it.name }
}
