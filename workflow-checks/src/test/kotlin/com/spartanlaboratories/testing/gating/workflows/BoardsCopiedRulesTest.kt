package com.spartanlaboratories.testing.gating.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * What the workflows share is written once, or, where it has to be copied, is the same in each place. A
 * second copy that drifts would send one workflow's files to a folder the others do not know of.
 */
class BoardsCopiedRulesTest {
    private val github = File("../.github")

    @Test
    fun eachFolderDefaultIsWrittenOnce() {
        val texts = github.walkTopDown().filter { it.isFile }.associateWith { it.readText() }
        listOf("'/spartanlaboratories.org'", "'/spartanlaboratories.org/staging'").forEach { default ->
            val places = texts.flatMap { (file, text) ->
                List(text.windowed(default.length).count { it == default }) { file.relativeTo(github).invariantSeparatorsPath }
            }
            assertEquals(listOf("actions/site-folders/action.yml"), places, "where $default is written")
        }
    }
}
