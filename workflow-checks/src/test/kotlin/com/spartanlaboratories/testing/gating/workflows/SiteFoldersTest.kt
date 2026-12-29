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
 * Holds how the workflows use the action that gives them the site's folders: what each use hands in, and which step
 * reads which folder. Two folders exchanged there would send a deployment to the other site. The integration tests'
 * class of the same name runs the action itself.
 */
class SiteFoldersTest {
    private val workflows = File("../.github/workflows").listFiles { file -> file.extension == "yml" }.orEmpty().sortedBy { it.name }
        .associate { file -> file.name to file.readText().replace("\r\n", "\n").lines().filterNot { it.trimStart().startsWith("#") } }

    @Test
    fun everyUseHandsInTheTwoVariables() {
        val expected = """
            - name: Read the site folders
              id: folders
              uses: ./.github/actions/site-folders
              with:
                production: ${'$'}{{ vars.SPACESHIP_REMOTE_DIR }}
                staging: ${'$'}{{ vars.SPACESHIP_STAGING_REMOTE_DIR }}
        """.trimIndent()
        val uses = workflows.mapValues { (_, lines) ->
            lines.indices.filter { "actions/site-folders" in lines[it] }.map { at ->
                val start = (at downTo 0).first { lines[it].startsWith("      - ") }
                lines.drop(start).take(1).plus(lines.drop(start + 1).takeWhile { it.startsWith("        ") }).joinToString("\n").trimIndent()
            }
        }.filterValues { it.isNotEmpty() }
        assertEquals(
            mapOf("deploy-spaceship.yml" to List(2) { expected }, "publish-boards.yml" to listOf(expected), "publish-docs.yml" to listOf(expected)),
            uses,
        )
        // A folder read from its variable in another place would go without the default.
        workflows.forEach { (name, lines) ->
            listOf("vars.SPACESHIP_REMOTE_DIR", "vars.SPACESHIP_STAGING_REMOTE_DIR").forEach { variable ->
                assertEquals(uses[name].orEmpty().size, lines.count { variable in it }, "$variable in $name")
            }
        }
    }

    @Test
    fun everyFolderCheckReadsTheFolderItNames() {
        val production = "PRODUCTION_REMOTE_DIR: \${{ steps.folders.outputs.production }}"
        val staging = "STAGING_REMOTE_DIR: \${{ steps.folders.outputs.staging }}"
        val read = workflows.mapValues { (_, lines) ->
            lines.indices.filter { "steps.folders." in lines[it] }.map { at ->
                (at downTo 0).map { lines[it].trim() }.first { it.startsWith("- name: ") }.removePrefix("- name: ") to lines[at].trim()
            }
        }.filterValues { it.isNotEmpty() }
        assertEquals(
            mapOf(
                "deploy-spaceship.yml" to listOf(
                    "Check staging target" to production, "Check staging target" to staging, "Check production target" to production,
                ),
                "publish-boards.yml" to listOf("Check the boards folder" to production, "Check the boards folder" to staging),
                "publish-docs.yml" to listOf("Check publish target" to production, "Check publish target" to staging),
            ),
            read,
        )
    }
}
