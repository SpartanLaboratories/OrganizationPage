package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.ScriptRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
//endregion

/**
 * Runs `report.sh` over plans and results. The failure of the run is the only notice anyone gets of trouble, so each
 * kind must fail it, and nothing else may.
 */
class ReportScriptTest {
    private val runner = ScriptRunner()

    @AfterTest
    fun close() = runner.close()

    private fun quoted(text: String?) = text?.let { "\"$it\"" } ?: "null"

    private fun trouble(kind: String?, message: String = "about $kind") =
        if (kind == null) "null" else """{"kind": "$kind", "message": "$message"}"""

    private fun entry(
        action: String,
        state: String? = "public",
        trouble: String? = null,
        name: String = "One",
        message: String = "about $trouble",
        unconverted: String = "[]",
    ) = """{"owner": "Org", "name": "$name", "state": ${quoted(state)}, "action": "$action", "commit": "0123456789abcdef",
        "files": 3, "bytes": 1200000, "unconverted": $unconverted, "trouble": ${trouble(trouble, message)}}"""

    private fun plan(vararg entries: String, troubles: String = "[]", notice: String? = null) {
        runner.work.deleteRecursively()
        runner.work.resolve("results").mkdirs()
        runner.work.resolve("plan.json").writeText(
            //language=JSON
            """{"notice": ${quoted(notice)}, "troubles": $troubles, "repositories": [${entries.joinToString()}]}""",
        )
    }

    private fun result(result: String, trouble: String? = null) = runner.work.resolve("results/copy-One.json")
        .writeText("""{"name": "One", "result": "$result", "trouble": ${trouble(trouble)}}""")

    private fun report(status: String = "success", index: String? = null): ScriptRun =
        runner.run("report.sh", mapOf("JOB_STATUS" to status) + if (index == null) emptyMap() else mapOf("INDEX" to index))

    private fun assertPasses(row: String, run: ScriptRun = report()) {
        assertEquals(0, run.exitCode, run.output)
        assertFalse("::error::" in run.output)
        assertContains(run.summary, row)
    }

    private fun assertFails(message: String, row: String, run: ScriptRun = report()) {
        assertEquals(1, run.exitCode, run.output)
        assertEquals(1, run.output.lines().count { it.startsWith("::error::") }, run.output)
        assertContains(run.output, message)
        assertContains(run.summary, row)
    }

    @Test
    fun showsEachStateAndFailsOnTrouble() {
        fun row(state: String, action: String, trouble: String = "") = "| Org/One | $state | $action |  | 0123456789 | 3 | 1.2 MB | $trouble |"
        plan(entry("none"))
        assertPasses(row("public", "none"))
        plan(entry("none", state = "private-or-gone"))
        assertPasses(row("private-or-gone", "none"))
        listOf("moved" to "moved", "blocked" to "blocked", "unanswered" to "unanswered", "public" to "refused-file", "public" to "fetch")
            .forEach { (state, kind) ->
                listOf("keep", "none").forEach { action ->
                    plan(entry(action, state, kind))
                    assertFails("One: about $kind", row(state, action, "about $kind"))
                }
            }
        listOf("refused-name", "site").forEach { kind ->
            plan(entry("keep", state = null, trouble = kind))
            assertFails("One: about $kind", row("not asked", "keep", "about $kind"))
        }
    }

    @Test
    fun showsEachResultAndFailsOnTrouble() {
        fun row(action: String, result: String, trouble: String = "") = "| public | $action | $result | 0123456789 | 3 | 1.2 MB | $trouble |"
        plan(entry("publish"))
        result("published")
        assertPasses(row("publish", "published"), report(index = "success"))
        plan(entry("remove"))
        result("removed")
        assertPasses(row("remove", "removed"), report(index = "success"))

        plan(entry("remove", state = "private-or-gone", trouble = "private"))
        result("removed")
        assertFails("One: about private", "| private-or-gone | remove | removed |", report(index = "success"))

        plan(entry("publish"))
        result("published", "site")
        assertFails("One: about site", row("publish", "published", "about site"), report(index = "success"))
        listOf("failed" to "upload", "withheld" to "withheld").forEach { (outcome, kind) ->
            result(outcome, kind)
            assertFails("One: about $kind", row("publish", outcome, "about $kind"), report(index = "success"))
            result(outcome)
            assertFails("One: Its upload is $outcome.", row("publish", outcome, "Its upload is $outcome."), report(index = "success"))
        }
    }

    @Test
    fun failsOnAPlannedCopyWithoutAResult() = listOf("publish", "remove").forEach { action ->
        plan(entry(action), entry("none", name = "Two"))
        assertFails("One: It was not finished", "| public | $action | no result |", report(index = "success"))
    }

    @Test
    fun failsWhenTheIndexWasNotSent() {
        plan(entry("none"))
        listOf("failure", "skipped", "cancelled", "").forEach { assertFails("The index was not sent", "| Org/One |", report(index = it)) }
        assertPasses("| Org/One |", report(index = "success"))
    }

    @Test
    fun saysFirstThatAnEarlierStepFailed() {
        plan(entry("keep", trouble = "fetch"))
        assertFails("::error::An earlier step failed (the job is at failure). One: about fetch", "| Org/One |", report(status = "failure"))
        runner.work.resolve("plan.json").delete()
        assertFails("There is no plan", "There is no plan", report(status = "failure"))
    }

    @Test
    fun showsATroubleOfTheRunAndItsNotice() {
        plan(entry("none"), troubles = "[${trouble("limit")}]")
        assertFails("::error::about limit", "- **about limit**")
        plan(notice = "Nothing is live yet.")
        assertPasses("Nothing is live yet.")
    }

    @Test
    fun listsTheDocumentsThatWereNotConverted() {
        plan(entry("publish", unconverted = """["docs/plans/a.md", "docs/plans/<b>.md"]"""))
        result("published")
        assertPasses("- One: docs/plans/a.md\n- One: docs/plans/&lt;b>.md", report(index = "success"))
    }

    @Test
    fun escapesTextFromOutside() {
        plan(entry("keep", trouble = "fetch", message = """a | b <img src=x>\n::set-output name=x::y\r\n##[group]100%"""))
        val run = report()
        assertFails(
            "a | b <img src=x> ::set-output name=x::y # #[group]100%25",
            "| a &#124; b &lt;img src=x> ::set-output name=x::y # #[group]100% |",
            run,
        )
        assertEquals(1, run.output.trim().lines().size, "a line break got through")
    }
}
