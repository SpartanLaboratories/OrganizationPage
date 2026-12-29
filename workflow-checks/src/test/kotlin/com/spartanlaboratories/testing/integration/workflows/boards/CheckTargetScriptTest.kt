package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertNotEquals
import kotlin.test.assertNull
//endregion

/**
 * Runs `check-target.sh` over folder settings. The boards are uploaded and removed inside the folder it names, so
 * that folder must not be able to reach the site, staging or the documents, however the settings are written.
 */
class CheckTargetScriptTest {
    private val runner = ScriptRunner()
    private val production = "/../../spartanlaboratories.org/"
    private val staging = "/spartanlaboratories.org/staging"

    @AfterTest
    fun close() = runner.close()

    private fun check(production: String, staging: String, documents: String = "") = runner.run(
        "check-target.sh",
        mapOf("PRODUCTION_REMOTE_DIR" to production, "STAGING_REMOTE_DIR" to staging, "DOCS_REMOTE_DIR" to documents),
    )

    private fun assertAccepted(staging: String, documents: String = "") {
        val run = check(production, staging, documents)
        assertEquals(0, run.exitCode, run.output)
        assertEquals("/spartanlaboratories.org/boards/", run.outputs["boards_dir"], "staging '$staging', documents '$documents'")
    }

    private fun assertRefused(production: String, staging: String, documents: String, setting: String) {
        val run = check(production, staging, documents)
        assertNotEquals(0, run.exitCode, "production '$production', staging '$staging', documents '$documents' were accepted")
        assertContains(run.output, "::error::$setting")
        assertNull(run.outputs["boards_dir"], "a refused folder is handed on")
    }

    @Test
    fun namesTheBoardsFolder() = assertAccepted(staging)

    @Test
    fun acceptsADocumentsFolderElsewhere() = assertAccepted(staging, "/spartanlaboratories.org/OrganizationPage/docs")

    @Test
    fun acceptsAFolderWhoseNameBeginsAlike() = assertAccepted("/spartanlaboratories.org/boards-staging")

    @Test
    fun refusesAStagingFolderThatTouchesTheBoards() = listOf(
        "/spartanlaboratories.org/boards",
        "/spartanlaboratories.org/x/../boards//",
        "/spartanlaboratories.org/boards/staging",
        "/spartanlaboratories.org",
        "/",
    ).forEach { assertRefused(production, it, "", "SPACESHIP_STAGING_REMOTE_DIR") }

    @Test
    fun refusesADocumentsFolderThatTouchesTheBoards() = listOf(
        "/spartanlaboratories.org/boards",
        "/spartanlaboratories.org/boards/docs",
        "/spartanlaboratories.org",
    ).forEach { assertRefused(production, staging, it, "SPACESHIP_DOCS_REMOTE_DIR") }

    @Test
    fun refusesTheRootAsProduction() = listOf("/", "//", "/..", "/spartanlaboratories.org/..")
        .forEach { assertRefused(it, staging, "", "SPACESHIP_REMOTE_DIR") }
}
