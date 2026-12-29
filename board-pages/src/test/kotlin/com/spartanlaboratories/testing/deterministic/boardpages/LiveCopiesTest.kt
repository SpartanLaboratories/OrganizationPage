package com.spartanlaboratories.testing.deterministic.boardpages

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.boardpages.Action
import com.spartanlaboratories.boardpages.CopyResult
import com.spartanlaboratories.boardpages.LiveCopy
import com.spartanlaboratories.boardpages.Outcome
import com.spartanlaboratories.boardpages.Plan
import com.spartanlaboratories.boardpages.PlannedCopy
import com.spartanlaboratories.boardpages.liveCopiesAfter
import com.spartanlaboratories.boardpages.planJson
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertFailsWith
//endregion

/** The list of copies the index's record gets is what the next run believes to stand on the site. */
class LiveCopiesTest {
    private val former = LiveCopy("O", "Tools", "main", "old", "p1", "d1", "maker-1", 3, 30, "2026-12-29T00:00:00Z")
    private val uncertainFormer = LiveCopy("O", "Tools", null, null, null, null, "maker-1", 3, 30, null)
    private val sent = LiveCopy("O", "Tools", "main", "new", "p2", null, "maker-2", 5, 50, "2026-12-30T08:23:41Z")
    private val uncertainSent = LiveCopy("O", "Tools", null, null, null, null, "maker-2", 5, 50, null)

    private fun planOf(action: Action, live: List<LiveCopy>, name: String = "Tools") = Plan(
        commit = "c", made = "2026-12-30T08:23:41Z", pageMaker = "maker-2", boardsDir = "/site/boards/", index = null,
        indexStale = false, resend = "", notice = null, troubles = emptyList(),
        repositories = listOf(PlannedCopy("O", name, "public", action, null, "main", "new", "p2", null, 5, 50, trouble = null)),
        live = live,
    )

    private fun after(action: Action, outcome: Outcome?, vararg live: LiveCopy): List<LiveCopy> =
        liveCopiesAfter(planOf(action, live.toList()), listOfNotNull(outcome).associate { "Tools" to CopyResult("Tools", it, null) })

    @Test
    fun publishedCopyGetsANewEntry() {
        assertEquals(listOf(sent), after(Action.PUBLISH, Outcome.PUBLISHED, former))
        assertEquals(listOf(sent), after(Action.PUBLISH, Outcome.PUBLISHED))
    }

    @Test
    fun unfinishedUploadKeepsTheFormerEntryOrLeavesOneWithoutACommit() {
        listOf(Outcome.FAILED, null).forEach { outcome ->
            assertEquals(listOf(former), after(Action.PUBLISH, outcome, former), "$outcome")
            assertEquals(listOf(uncertainSent), after(Action.PUBLISH, outcome), "$outcome")
        }
    }

    @Test
    fun withheldCopyKeepsWhatItHad() {
        assertEquals(listOf(former), after(Action.PUBLISH, Outcome.WITHHELD, former))
        assertEquals(emptyList(), after(Action.PUBLISH, Outcome.WITHHELD))
    }

    @Test
    fun removedCopyIsGone() {
        assertEquals(emptyList(), after(Action.REMOVE, Outcome.REMOVED, former))
    }

    @Test
    fun unfinishedRemovalLeavesAnEntryWithoutACommit() {
        listOf(Outcome.FAILED, Outcome.WITHHELD, null).forEach { assertEquals(listOf(uncertainFormer), after(Action.REMOVE, it, former), "$it") }
    }

    @Test
    fun copyThatIsNotTouchedKeepsWhatItHad() {
        listOf(Action.KEEP, Action.NONE).forEach { action ->
            assertEquals(listOf(former), after(action, null, former), "$action")
            assertEquals(emptyList(), after(action, null), "$action")
        }
    }

    @Test
    fun entryEqualsTheOneReadFromTheCopysOwnRecord() {
        // What compare.sh makes of the record of this copy: the same fields, and the count and sum of its files.
        //language=JSON
        val read = """{"owner":"O","name":"Tools","branch":"main","commit":"new","plans":"p2","dashboards":null,
            "pageMaker":"maker-2","files":5,"bytes":50,"made":"2026-12-30T08:23:41Z"}"""
        assertEquals(listOf(planJson.decodeFromString<LiveCopy>(read)), after(Action.PUBLISH, Outcome.PUBLISHED, former))
    }

    @Test
    fun copiesAreOrderedByNameWithoutRegardToCase() {
        val live = listOf("webTools", ".scripts", "Alpha", "beta").map { former.copy(name = it) }
        val names = liveCopiesAfter(planOf(Action.NONE, live, "Alpha"), emptyMap()).map { it.name }
        assertEquals(listOf(".scripts", "Alpha", "beta", "webTools"), names)
    }

    @Test
    fun resultThatWasNotPlannedIsAnError() {
        assertFailsWith<IllegalStateException> { after(Action.PUBLISH, Outcome.REMOVED, former) }
        assertFailsWith<IllegalStateException> { after(Action.REMOVE, Outcome.PUBLISHED, former) }
    }
}
