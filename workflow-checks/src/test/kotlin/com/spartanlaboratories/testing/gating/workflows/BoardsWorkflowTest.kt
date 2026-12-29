package com.spartanlaboratories.testing.gating.workflows

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.BoardsWorkflow
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertTrue
//endregion

/**
 * Holds what only the boards workflow's file says: when it starts, that it works from `main` alone, that its runs queue,
 * who may see the FTP login, and that no text from outside becomes part of a command.
 */
class BoardsWorkflowTest {
    private val text = BoardsWorkflow.text
    private val lines = BoardsWorkflow.lines
    private val jobs = BoardsWorkflow.jobs
    private val steps = BoardsWorkflow.steps

    private val uploads = listOf("Upload the copies", "Upload the index")

    private fun step(name: String) = BoardsWorkflow.step(name)

    private fun block(opening: String, within: List<String> = lines) = BoardsWorkflow.block(opening, within)

    @Test
    fun startsOnTheTimerOnMainsBoardsAndByHand() {
        val on = block("on:")
        assertEquals(listOf("  schedule:", "  push:", "  workflow_dispatch:"), on.filter { it.startsWith("  ") && it[2] != ' ' })
        assertEquals(listOf("    - cron: '23,53 * * * *'"), block("  schedule:", on))
        assertEquals(
            listOf("    branches: [main]", "    paths:", "      - 'docs/plans/**'", "      - 'docs/dashboards/**'", "      - 'board-pages/**'"),
            block("  push:", on),
        )
        val inputs = block("    inputs:", on)
        assertEquals(listOf("      first-publish:", "      resend:"), inputs.filter { it[6] != ' ' })
        assertContains(block("      first-publish:", inputs), "        default: false")
        assertContains(block("      resend:", inputs), "        default: ''")
    }

    @Test
    fun worksFromMainAlone() {
        assertEquals(setOf("prepare", "publish"), block("jobs:").filter { it.startsWith("  ") && it[2] != ' ' }.map { it.trim(' ', ':') }.toSet())
        assertContains(jobs.getValue("prepare"), "    if: \${{ github.ref == 'refs/heads/main' }}")
        assertContains(step("Checkout main").lines, "    ref: main")
        assertContains(jobs.getValue("publish"), "    needs: prepare")
        assertContains(jobs.getValue("publish"), "    if: \${{ needs.prepare.outputs.work == 'true' }}")
        assertContains(step("Checkout the scripts").lines, "    ref: \${{ needs.prepare.outputs.commit }}")
    }

    /** Neither a gate nor a place to look for one: the rules say that the boards go live without either. */
    @Test
    fun declaresNoEnvironment() = assertFalse(lines.any { it.trimStart().startsWith("environment") })

    @Test
    fun limitsTheTimeOfBothJobsAndBothUploads() {
        jobs.forEach { (job, content) ->
            assertContains(content, "    runs-on: ubuntu-24.04", job)
            assertTrue(content.any { Regex("    timeout-minutes: \\d+").matches(it) }, job)
        }
        uploads.forEach { name -> assertTrue(step(name).lines.any { Regex("  timeout-minutes: \\d+").matches(it) }, name) }
    }

    @Test
    fun mayOnlyReadThisRepository() {
        assertEquals(1, lines.count { "permissions:" in it }, "a job sets permissions of its own")
        assertEquals(listOf("  contents: read"), block("permissions:"))
        assertEquals(2, steps.count { "actions/checkout@" in it.lines.joinToString() })
        steps.filter { "actions/checkout@" in it.lines.joinToString() }
            .forEach { assertContains(it.lines, "    persist-credentials: false", it.name) }
    }

    @Test
    fun runsQueueAndNoneIsReplaced() {
        assertEquals(1, lines.count { "concurrency:" in it }, "a job has a group of its own")
        assertEquals(listOf("  group: publish-boards", "  cancel-in-progress: false", "  queue: max"), block("concurrency:"))
    }

    @Test
    fun noValueBecomesPartOfACommand() {
        val bodies = steps.mapNotNull { step -> step.block("run")?.let { step.name to it.joinToString("\n") } }
        assertTrue(bodies.size > 8, "the run bodies were not found: ${bodies.map { it.first }}")
        assertEquals(lines.count { Regex("\\s+(- )?run:.*").matches(it) }, bodies.size)
        bodies.forEach { (name, body) -> assertFalse("\${{" in body, "$name: $body") }
    }

    @Test
    fun onlyTheTwoUploadsSeeTheLogin() {
        val login = step("Upload the copies").block("env").orEmpty()
        assertEquals("&login", login.first())
        val secrets = listOf("FTP_SERVER", "FTP_USERNAME", "FTP_PASSWORD")
        secrets.forEach { assertContains(login, "    $it: \${{ secrets.SPACESHIP_$it }}") }
        // The word itself is counted, because `toJSON(secrets)` and `secrets: inherit` hand over every one of them.
        assertEquals(secrets.size, Regex("""\bsecrets\b""").findAll(lines.joinToString("\n")).count(), "the secrets are read elsewhere")
        assertEquals(listOf("Upload the index"), steps.filter { it.block("env")?.first() == "*login" }.map { it.name })
        assertEquals(1, text.split("*login").size - 1)
    }

    /** `compare.sh`, `fetch.sh` and the upload of the copies ask GitHub; no other step has a use for the token. */
    @Test
    fun onlyTheStepsThatNeedItSeeTheToken() {
        val token = "    GH_TOKEN: \${{ github.token }}"
        assertContains(step("Upload the copies").block("env").orEmpty(), token)
        assertContains(step("Compare with what is live").block("env").orEmpty(), token)
        assertContains(step("Fetch what changed").block("env").orEmpty(), token)
        assertEquals(3, Regex("""\bgithub\.token\b""").findAll(lines.joinToString("\n")).count(), "the token is read elsewhere")
        jobs.forEach { (job, content) -> assertFalse("    env:" in content, "every step of $job is given variables") }
    }

    /** At the limit of a step GitHub ends its shell alone, and what that shell started goes on beside the next steps. */
    @Test
    fun theUploadsEndByThemselvesBeforeTheirLimits() {
        val limits = uploads.map { step(it).value("timeout-minutes")!!.toInt() }
        val lastStart = step("Upload the copies").value("run")!!.substringAfterLast(' ').toInt()
        val script = File("../.github/scripts/boards/publish-copies.sh").readText()
        //language=RegExp
        val each = Regex("""\btimeout (\d+)m\b""").findAll(script).single().groupValues[1].toInt()
        assertTrue(lastStart + each + 4 <= limits.first(), "a copy may be started after $lastStart minutes and take $each")
        val job = jobs.getValue("publish").single { it.startsWith("    timeout-minutes: ") }.substringAfter(": ").toInt()
        assertTrue(limits.sum() < job, "the uploads may take ${limits.sum()} of the $job minutes of their job")
    }

    @Test
    fun checksTheBoardsFolderAgainstAllThreeOthers() {
        assertEquals(
            listOf(
                "",
                "    PRODUCTION_REMOTE_DIR: \${{ steps.folders.outputs.production }}",
                "    STAGING_REMOTE_DIR: \${{ steps.folders.outputs.staging }}",
                "    DOCS_REMOTE_DIR: \${{ vars.SPACESHIP_DOCS_REMOTE_DIR }}",
            ),
            step("Check the boards folder").block("env"),
        )
    }

    /** An input or a limit that does not arrive is empty there, which has a meaning of its own. */
    @Test
    fun theComparisonGetsTheLimitAndBothInputs() {
        assertEquals(
            listOf(
                "",
                "    GH_TOKEN: \${{ github.token }}",
                "    BOARDS_DIR: \${{ steps.target.outputs.boards_dir }}",
                "    MAX_MB: \${{ vars.SPACESHIP_BOARDS_MAX_MB }}",
                "    FIRST_PUBLISH: \${{ inputs.first-publish }}",
                "    RESEND: \${{ inputs.resend }}",
            ),
            step("Compare with what is live").block("env"),
        )
    }

    /** Each job reports what it saw, the first one only where the second does not start. */
    @Test
    fun reportsAlsoAfterAFailure() {
        val summaries = steps.filter { it.name == "Summary" }.associateBy { it.job }
        assertEquals(setOf("prepare", "publish"), summaries.keys)
        assertEquals(
            listOf("\${{ !cancelled() && steps.compare.outcome == 'success' && steps.limit.outputs.work != 'true' }}"),
            summaries.getValue("prepare").block("if"),
        )
        assertEquals(listOf("\${{ !cancelled() }}"), summaries.getValue("publish").block("if"))
        val status = "    JOB_STATUS: \${{ job.status }}"
        // An INDEX in the first job would say that an upload was planned there.
        assertEquals(listOf("", status), summaries.getValue("prepare").block("env"))
        assertEquals(listOf("", status, "    INDEX: \${{ steps.index.outcome }}"), summaries.getValue("publish").block("env"))
        assertContains(step("Upload the index").lines, "  id: index")
    }

    @Test
    fun uploadsWithItsOwnUploaderAlone() {
        val actions = lines.filter { "uses:" in it }.map { it.substringAfter("uses:").trim() }
        assertTrue(actions.size > 5, "$actions")
        assertFalse(actions.any { "spaceship-deploy" in it || "FTP-Deploy-Action" in it }, "the deploy action changes folders on the server")
        assertEquals(listOf("bash .github/scripts/boards/publish-copies.sh 55"), step("Upload the copies").block("run"))
        assertEquals(listOf("node .github/scripts/boards/upload-folder.mjs"), step("Upload the index").block("run"))
    }

    @Test
    fun everyScriptItNamesExists() {
        //language=RegExp
        val named = Regex("""\.github/scripts/boards/[A-Za-z.-]+""").findAll(lines.joinToString("\n")).map { it.value }.toList()
        assertEquals(7, named.distinct().size, "$named")
        named.forEach { assertTrue(File("../$it").isFile, it) }
        assertTrue(File("../.github/actions/site-folders/action.yml").isFile)
        assertContains(step("Read the site folders").lines, "  uses: ./.github/actions/site-folders")
    }
}
