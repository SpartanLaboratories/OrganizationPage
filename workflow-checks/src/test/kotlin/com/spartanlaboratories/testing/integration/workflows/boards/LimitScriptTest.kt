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
import kotlin.test.assertNotEquals
//endregion

/**
 * Runs `limit.sh` over prepared copies. The host's space is shared with the site, so nothing is sent past the limit,
 * and nothing at all while no limit is set.
 */
class LimitScriptTest {
    private val runner = ScriptRunner()

    @AfterTest
    fun close() = runner.close()

    private fun entry(name: String, action: String) = """{"owner": "Org", "name": "$name", "action": "$action",
        "files": null, "bytes": null, "unconverted": [], "trouble": null}"""

    /** Leaves a plan with these actions, copies that stand with these sizes, and a copy of 600,000 bytes for each to publish. */
    private fun prepare(actions: Map<String, String>, standing: Map<String, Long> = emptyMap(), stale: Boolean = false, index: String? = "a hash") {
        runner.work.mkdirs()
        runner.work.resolve("plan.json").writeText(
            """{"index": ${index?.let { "\"$it\"" }}, "indexStale": $stale, "troubles": [], "repositories": [${actions.map { (name, action) -> entry(name, action) }.joinToString()}],
                "live": [${standing.map { (name, bytes) -> """{"name": "$name", "bytes": $bytes}""" }.joinToString()}]}""",
        )
        val published = actions.filterValues { it == "publish" }.keys
        published.forEach { name ->
            val folder = runner.work.resolve("copies/$name/docs/plans").apply { mkdirs() }
            folder.resolve("a.html").writeBytes(ByteArray(599_990))
            folder.resolve(".b").writeBytes(ByteArray(10))
        }
        // The page maker's own counts are of no weight: what is sent is what is counted.
        runner.work.resolve("pages.json").writeText(
            """{"copies": [${published.joinToString { """{"name": "$it", "files": 1, "bytes": 1, "unconverted": ["docs/plans/x.md"]}""" }}]}""",
        )
    }

    private fun limit(megabytes: String): ScriptRun =
        runner.run("limit.sh", mapOf("MAX_MB" to megabytes)).also { assertEquals(0, it.exitCode, it.output) }

    private fun actions(): String = runner.json("[.repositories[].action] | join(\" \")")

    @Test
    fun countsWhatIsSentAndLetsItPass() {
        prepare(mapOf("One" to "publish"))
        val run = limit("1")
        assertEquals("publish", actions())
        assertEquals("2 600000 [\"docs/plans/x.md\"]", runner.json(".repositories[0] | \"\\(.files) \\(.bytes) \\(.unconverted)\""))
        assertEquals("[]", runner.json(".troubles"))
        assertEquals("true", run.outputs["work"])
    }

    @Test
    fun sendsNothingWithoutALimit() {
        prepare(mapOf("One" to "publish"))
        val run = limit("")
        assertEquals("none", actions())
        assertEquals("limit", runner.json(".troubles[].kind"))
        assertContains(runner.json(".troubles[].message"), "0.6 MB")
        assertContains(runner.json(".troubles[].message"), "SPACESHIP_BOARDS_MAX_MB is not set")
        assertEquals("2 600000", runner.json(".repositories[0] | \"\\(.files) \\(.bytes)\""), "a rehearsal shows the figures")
        assertEquals("false", run.outputs["work"])
    }

    @Test
    fun sendsNothingPastTheLimit() {
        prepare(mapOf("One" to "publish", "Two" to "publish"))
        val run = limit("1")
        assertEquals("none none", actions())
        assertContains(runner.json(".troubles[].message"), "1.2 MB")
        assertContains(runner.json(".troubles[].message"), "allows 1 MB")
        assertEquals("false", run.outputs["work"])
    }

    @Test
    fun countsTheCopiesThatStayAndNotThoseThatAreReplaced() {
        prepare(mapOf("One" to "publish", "Two" to "none"), standing = mapOf("One" to 9_000_000, "Two" to 1_400_000))
        limit("2")
        assertEquals("publish none", actions(), "0.6 and 1.4 MB are the limit itself")

        prepare(mapOf("One" to "publish", "Two" to "none"), standing = mapOf("One" to 9_000_000, "Two" to 1_400_001))
        limit("2")
        assertEquals("keep none", actions())
    }

    @Test
    fun letsRemovalsAndAStaleIndexGoAhead() {
        listOf("", "0").forEach { megabytes ->
            prepare(mapOf("One" to "publish", "Two" to "remove"), standing = mapOf("One" to 1, "Two" to 1))
            assertEquals("true", limit(megabytes).outputs["work"])
            assertEquals("keep remove", actions())

            prepare(mapOf("One" to "none"), standing = mapOf("One" to 5_000_000), stale = true)
            assertEquals("true", limit(megabytes).outputs["work"])
            assertEquals("[]", runner.json(".troubles"), "there was no copy to send")
        }
    }

    @Test
    fun sendsTheIndexOfAFirstPublishOnlyWithItsCopies() {
        listOf("" to "is not set", "1" to "allows 1 MB").forEach { (megabytes, reason) ->
            val left = mapOf("One" to "none", "Two" to "publish")
            prepare(left, standing = mapOf("One" to 900_000), stale = true, index = null)
            val run = limit(megabytes)
            assertEquals("none none", actions())
            assertContains(runner.json(".troubles[].message"), reason)
            assertEquals("false", run.outputs["work"], "nothing is live, and yet something is sent")

            prepare(left, standing = mapOf("One" to 900_000), stale = true)
            assertEquals("true", limit(megabytes).outputs["work"], "an index that is live is brought up to date")

            prepare(left + ("Three" to "remove"), standing = mapOf("One" to 900_000, "Three" to 1), stale = true, index = null)
            assertEquals("true", limit(megabytes).outputs["work"], "a removal goes ahead")
            assertEquals("none none remove", actions())
        }
        prepare(mapOf("One" to "none", "Two" to "publish"), standing = mapOf("One" to 300_000), stale = true, index = null)
        assertEquals("true", limit("1").outputs["work"])
        assertEquals("true", runner.json(".indexStale"))
    }

    @Test
    fun readsALimitWithLeadingZerosAsDecimal() {
        prepare(mapOf("One" to "publish"))
        limit("010")
        assertEquals("publish", actions())
    }

    private fun assertEndsTheRun(message: String, megabytes: String = "10") {
        val run = runner.run("limit.sh", mapOf("MAX_MB" to megabytes))
        assertNotEquals(0, run.exitCode, run.output)
        assertContains(run.output, "::error::")
        assertContains(run.output, message)
    }

    @Test
    fun endsTheRunOnALimitThatIsNoWholeNumber() {
        prepare(mapOf("One" to "publish"))
        assertEndsTheRun("whole number of megabytes", "1.5")
    }

    @Test
    fun endsTheRunWithoutTheReportOfThePageMaker() {
        prepare(mapOf("One" to "publish"))
        runner.work.resolve("pages.json").writeText("""{"copies": []}""")
        assertEndsTheRun("says nothing about One")
        runner.work.resolve("pages.json").delete()
        assertEndsTheRun("pages.json")
    }

    /** Each stands between a copy and the limit, so a failure must not read as "nothing to hold back". */
    @Test
    fun endsTheRunWhenItCannotCount() {
        listOf(
            Triple("jq", "\"publish\") | .name", 5), Triple("jq", "add // 0", 5), Triple("jq", "any(.repositories[]; .action == \"publish\")", 5),
            Triple("jq", ".indexStale or any", 5), Triple("find", "-type f -printf", 1), Triple("grep", "git-lfs", 2),
        ).forEach { (command, marker, exitCode) ->
            prepare(mapOf("One" to "publish"))
            runner.failsAt(command, marker, exitCode)
            val run = runner.run("limit.sh", mapOf("MAX_MB" to ""))
            assertNotEquals(0, run.exitCode, "$command $marker:\n${run.output}")
            assertFalse("work" in run.outputs, "$command $marker")
            runner.standIn(command, "real \"\$@\"")
        }
    }

    @Test
    fun endsTheRunOnAPreparedFileThatMustNotBePublished() {
        prepare(mapOf("One" to "publish"))
        runner.work.resolve("copies/One/docs/a.php").writeText("x")
        assertEndsTheRun("docs/a.php")
        runner.work.resolve("copies/One").deleteRecursively()
        assertEndsTheRun("cannot be read")
    }
}
