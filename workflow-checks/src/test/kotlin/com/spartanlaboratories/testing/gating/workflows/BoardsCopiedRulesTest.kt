package com.spartanlaboratories.testing.gating.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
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

    @Test
    fun theRefusedNamesAreThoseOfTheDocumentsPublish() {
        //language=RegExp
        val list = Regex("""find \S+ \\\( \\\n(.*?)-o -type l \\\)""", RegexOption.DOT_MATCHES_ALL)
        //language=RegExp
        val names = Regex("""-iname '[^']+'""")
        val (original, copy) = listOf("workflows/publish-docs.yml", "scripts/boards/refuse.sh").map { file ->
            val found = list.find(text(file)) ?: error("$file holds no list of refused names.")
            names.findAll(found.value).map { it.value }.toList()
        }
        assertTrue(original.size > 10, "the list was not found whole: $original")
        assertEquals(original, copy)
    }

    @Test
    fun foldersAreResolvedAsInTheSiteDeployment() {
        val (original, copy) = listOf("workflows/deploy-spaceship.yml", "scripts/boards/common.sh").map { file ->
            val lines = text(file).lines()
            val start = lines.indexOfFirst { it.trim() == "resolve() {" }
            check(start >= 0) { "$file has no function resolve." }
            val indent = lines[start].takeWhile { it == ' ' }
            lines.drop(start).take(lines.drop(start).indexOf("$indent}") + 1).joinToString("\n") { it.removePrefix(indent) }
        }
        assertTrue(original.lines().size > 5, "the function was not found whole:\n$original")
        assertEquals(original, copy)
    }

    private fun text(file: String) = github.resolve(file).readText().replace("\r\n", "\n")
}
