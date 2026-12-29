package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.BoardsSite
import com.spartanlaboratories.testing.support.workflows.Committed
import com.spartanlaboratories.testing.support.workflows.GithubAnswer
import com.spartanlaboratories.testing.support.workflows.GithubStandIn
import com.spartanlaboratories.testing.support.workflows.ScriptRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.security.MessageDigest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.BeforeTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue
//endregion

/**
 * Runs `compare.sh` in a small repository against a site and a GitHub that answer as each case says. What it decides
 * is what a run sends and deletes, so every state of a repository and every answer of the site has a case.
 */
class CompareScriptTest {
    private val runner = ScriptRunner()
    private val github = GithubStandIn(runner)
    private val site = BoardsSite(runner.root.resolveSibling("site").apply { mkdirs() })
    private val one = "Org/One"
    private val two = "Org/Two"
    private val board = mapOf("docs/plans/index.html" to Committed("a board"))
    private lateinit var maker: String

    @BeforeTest
    fun makeTheRepository() {
        file("board-pages/Main.kt").writeText("the page maker")
        file("gradle/libs.versions.toml").writeText("the versions")
        list(one)
        git("init", "--quiet")
        git("add", ".")
        git("-c", "user.name=T", "-c", "user.email=t@example.invalid", "commit", "--quiet", "-m", "x")
        maker = git("rev-parse", "HEAD:board-pages") + "-" + git("rev-parse", "HEAD:gradle/libs.versions.toml")
    }

    @AfterTest
    fun close() {
        site.close()
        runner.close()
    }

    // ---- What a case is made of

    private fun file(path: String): File = runner.root.resolve(path).apply { parentFile.mkdirs() }

    private fun git(vararg arguments: String): String {
        val process = ProcessBuilder(listOf("git") + arguments).directory(runner.root).redirectErrorStream(true).start()
        val output = process.inputStream.bufferedReader().readText().trim()
        check(process.waitFor() == 0) { output }
        return output
    }

    private fun writeList(text: String) = file("docs/plans/org-work-board/board.json").writeText(text)

    private fun entry(repository: String) =
        //language=JSON
        """{"owner": "${repository.substringBefore('/')}", "name": "${repository.substringAfter('/')}", "defaultBranch": "old", "head": "old"}"""

    private fun list(vararg repositories: String) = writeList(
        //language=JSON
        """{"schema": "org-work-board/2", "repositories": [${repositories.joinToString { entry(it) }}], "organizations": []}""",
    )

    private fun compare(vararg variables: Pair<String, String>): ScriptRun = runner.run(
        "compare.sh",
        mapOf(
            "GH_TOKEN" to "a-token",
            "SITE_URL" to site.address + "/",
            "BOARDS_DIR" to "/site/boards/",
            "MAX_MB" to "1000",
            "FIRST_PUBLISH" to "",
            "RESEND" to "",
        ) + variables,
    )

    /** Runs the comparison and holds it to an ordinary end. */
    private fun plan(vararg variables: Pair<String, String>): ScriptRun =
        compare(*variables).also { assertEquals(0, it.exitCode, it.output) }

    private fun assertEndsTheRun(message: String, vararg variables: Pair<String, String>) {
        val run = compare(*variables)
        assertNotEquals(0, run.exitCode, "the run went on:\n${run.output}")
        assertContains(run.output, "::error::")
        assertContains(run.output, message)
        assertFalse(runner.work.resolve("plan.json").exists(), "a run that ended left a plan")
    }

    /** What the plan says of a repository: state, action and the kind of its trouble. */
    private fun decided(name: String = "One"): String =
        runner.json(""".repositories[] | select(.name == "$name") | "\(.state) \(.action) \(.trouble.kind)"""")

    private fun live(filter: String): String = runner.json(".live | $filter")

    private val stale: String get() = runner.json(".indexStale")

    /** The site's file for a record, and the record's hash. */
    private fun serve(path: String, text: String): String {
        site.root.resolve("boards/$path").apply { parentFile.mkdirs() }.writeText(text)
        return MessageDigest.getInstance("SHA-256").digest(text.toByteArray()).joinToString("") { "%02x".format(it) }
    }

    private fun quoted(text: String?) = text?.let { "\"$it\"" } ?: "null"

    /** What a copy came from, as both records write it. */
    private inner class Copy(
        val repository: String = one,
        val commit: String? = "c".repeat(40),
        val plans: String? = "a".repeat(40),
        val dashboards: String? = null,
        val branch: String? = "main",
        val maker: String = this@CompareScriptTest.maker,
    ) {
        private val owner = repository.substringBefore('/')
        val name = repository.substringAfter('/')
        //language=JSON prefix={ suffix=}
        private val from = """"owner": "$owner", "name": "$name", "branch": ${quoted(branch)}, "commit": ${quoted(commit)},
            "plans": ${quoted(plans)}, "dashboards": ${quoted(dashboards)}, "pageMaker": "$maker""""

        /** Two files of 5 and 7 bytes. */
        //language=JSON
        fun record(complete: Boolean = true) = """{"complete": $complete, "made": "2026-12-30T08:23:41Z", $from, "files": [
            {"path": "index.html", "size": 5, "sha256": "${"d".repeat(64)}"},
            {"path": "docs/plans/index.html", "size": 7, "sha256": ${if (complete) quoted("e".repeat(64)) else "null"}}]}"""

        //language=JSON
        fun entry() = """{$from, "files": 2, "bytes": 12, "made": ${quoted(if (commit == null) null else "2026-12-30T08:23:41Z")}}"""
    }

    private fun serveIndex(vararg copies: Copy, complete: Boolean = true, maker: String = this.maker): String = serve(
        "record.json",
        //language=JSON
        """{"complete": $complete, "made": "2026-12-30T08:23:41Z", "pageMaker": "$maker",
            "files": [{"path": "index.html", "size": 3, "sha256": null}, {"path": "_site/links.js", "size": 3, "sha256": null}],
            "copies": [${copies.joinToString { it.entry() }}]}""",
    )

    /** A repository with one board whose copy on the site is up to date, and the index that names it. */
    private fun upToDate(repository: String = one): Copy {
        val commit = github.publish(repository, board)
        return Copy(repository, commit, github.treeOf(repository, "docs/plans")).also(::stands)
    }

    private fun stands(copy: Copy) {
        serve("${copy.name}/record.json", copy.record())
        serveIndex(copy)
    }

    private fun gone(repository: String = one) {
        github.api(repository, GithubAnswer(404))
        github.door(repository, 401)
    }

    // ---- The list of repositories

    @Test
    fun readsBothPlacesOfTheListAndNothingElse() {
        writeList(
            //language=JSON
            """{"schema": "org-work-board/2", "repositories": [${entry(one)}],
                "organizations": [{"owner": "Games", "repositories": [${entry("Games/Three")}]}],
                "notShown": [{"repository": "Org/Hidden"}]}""",
        )
        github.publish(one, board)
        github.publish("Games/Three", board)
        serveIndex()
        plan()
        assertEquals("[\"One\",\"Three\"]", runner.json("[.repositories[].name]"))
        assertEquals("publish", runner.json(".repositories[] | select(.name == \"Three\" and .owner == \"Games\").action"))
    }

    @Test
    fun endsTheRunWhenTheListCannotBeRead() {
        serveIndex()
        listOf(
            """{"schema": "org-work-board/3", "repositories": [${entry(one)}], "organizations": []}""" to "org-work-board/3",
            """{"repositories": [${entry(one)}], "organizations": []}""" to "its format is null",
            """{"schema": "org-work-board/2", "organizations": []}""" to "repositories or organizations is missing",
            """{"schema": "org-work-board/2", "repositories": [${entry(one)}]}""" to "repositories or organizations is missing",
            """{"schema": "org-work-board/2", "repositories": {}, "organizations": []}""" to "is no array",
            """{"schema": "org-work-board/2", "repositories": [${entry(one)}], "organizations": [{}]}""" to "is no array",
            """{"schema": "org-work-board/2", "repositories": [{"name": "One"}], "organizations": []}""" to "no owner or no name",
            """{"schema": "org-work-board/2", "repositories": [{"owner": "Org"}], "organizations": []}""" to "no owner or no name",
            """{"schema": "org-work-board/2", "repositories": [], "organizations": []}""" to "is empty",
            """[]""" to "not one JSON object",
            """{"schema": """ to "not one JSON object",
            "" to "not one JSON object",
        ).forEach { (text, message) ->
            writeList(text)
            assertEndsTheRun(message)
        }
        file("docs/plans/org-work-board/board.json").delete()
        assertEndsTheRun("there is no")
        assertEquals(emptyList(), site.asked, "the site was asked before the list was read")
    }

    @Test
    fun refusesANameThatIsNoFolder() {
        val names = listOf("..", ".", "_site", "index.html", "record.json", "record.json.new", "a b", "a/b", "a\\nb", "Ω")
        writeList(
            //language=JSON
            """{"schema": "org-work-board/2", "organizations": [], "repositories": [${entry(one)}, {"owner": "O/x", "name": "Fine"},
                ${names.joinToString { """{"owner": "Org", "name": "$it"}""" }}]}""",
        )
        github.publish(one, board)
        serveIndex()
        val run = plan()
        assertEquals("publish", runner.json(".repositories[0].action"))
        assertEquals(
            "[\"none refused-name\"]",
            runner.json("[.repositories[1:][] | \"\\(.action) \\(.trouble.kind)\"] | unique"),
        )
        assertEquals("${names.size + 2}", runner.json(".repositories | length"))
        assertEquals("a\\nb", runner.json(".repositories[] | select(.name == \"a\\nb\").name | @json[1:-1]"))
        assertEquals(1, runner.calls.count { "api.github.com" in it }, "GitHub was asked about a refused name:\n${run.output}")
        assertEquals(2, site.asked.size, "the site was asked about a refused name: ${site.asked}")
    }

    @Test
    fun keepsTheCopiesOfTwoListedRepositoriesWithOneName() {
        val copy = upToDate()
        list(one, "Games/ONE")
        val run = plan()
        assertEquals("null keep refused-name", decided())
        assertEquals("null none refused-name", decided("ONE"))
        assertEquals(copy.commit, live(".[0].commit"))
        assertEquals("false", run.outputs["work"])
    }

    @Test
    fun treatsAnotherLetterCaseAsAnotherCopy() {
        upToDate()
        github.publish("Org/one", board)
        list("Org/one")
        plan()
        assertEquals("public publish null", decided("one"))
        assertEquals("null remove null", decided("One"))
    }

    // ---- What GitHub shows

    @Test
    fun publishesARepositoryWithoutACopy() {
        val commit = github.publish(one, board + ("docs/dashboards/a.html" to Committed("a dashboard")))
        serveIndex()
        val run = plan()
        assertEquals("public publish null", decided())
        assertEquals("null main $commit", runner.json(".repositories[0] | \"\\(.record) \\(.branch) \\(.commit)\""))
        assertEquals(github.treeOf(one, "docs/plans"), runner.json(".repositories[0].plans"))
        assertEquals(github.treeOf(one, "docs/dashboards"), runner.json(".repositories[0].dashboards"))
        assertEquals("true", run.outputs["work"])
        assertEquals(git("rev-parse", "HEAD"), run.outputs["commit"])
        assertEquals("${run.outputs["commit"]} $maker /site/boards/", runner.json("\"\\(.commit) \\(.pageMaker) \\(.boardsDir)\""))
        assertTrue(runner.work.resolve("git/One").isDirectory, "the fetched repository was not left for the next script")
    }

    @Test
    fun hasNothingToDoWhenNothingDiffers() {
        val copy = upToDate()
        val run = plan()
        assertEquals("public none null", decided())
        assertEquals("false", stale)
        assertEquals("false", run.outputs["work"])
        assertEquals("true", live(". == [${copy.entry()}]"))
        assertEquals(0, runner.calls.count { " fetch " in it }, "a head that is the recorded commit was fetched")
        assertTrue(site.asked.map { it.substringAfter('?') }.toSet().size == 2, "two requests to the site share an address: ${site.asked}")
    }

    @Test
    fun hasNothingToDoWhenTheTreesAreTheSameUnderANewHead() {
        val copy = upToDate()
        github.publish(one, board + ("README.md" to Committed("another commit")))
        plan()
        assertEquals("public none null", decided())
        assertEquals(copy.commit, runner.json(".repositories[0].commit"))
        assertEquals(1, runner.calls.count { " fetch " in it })
    }

    @Test
    fun publishesWhenAnythingDiffers() {
        val commit = github.publish(one, board)
        val plans = github.treeOf(one, "docs/plans")
        mapOf(
            "the plans" to Copy(commit = "c".repeat(40), plans = "b".repeat(40)),
            "the dashboards" to Copy(commit = "c".repeat(40), plans = plans, dashboards = "b".repeat(40)),
            "the branch" to Copy(commit = commit, plans = plans, branch = "old"),
            "the owner" to Copy("Else/One", commit, plans),
            "the page maker" to Copy(commit = commit, plans = plans, maker = "0".repeat(40) + "-" + "0".repeat(40)),
        ).forEach { (what, copy) ->
            stands(copy)
            plan()
            assertEquals("public publish null", decided(), what)
        }
    }

    @Test
    fun publishesACopyWhoseRecordIsNotComplete() {
        val copy = upToDate()
        val hash = serve("One/record.json", copy.record(complete = false))
        plan()
        assertEquals("public publish null", decided())
        assertEquals(hash, runner.json(".repositories[0].record"))
        assertEquals(copy.commit, live(".[0].commit"), "the index's entry holds while the copy's own record is not complete")
    }

    @Test
    fun publishesACopyOfWhichNothingIsKnown() {
        github.publish(one, board)
        serveIndex()
        val good = Copy().record()
        listOf(
            "no JSON",
            "{}",
            "$good$good",
            good.replace("\"One\"", "\"Other\""),
            good.replace("docs/plans/index.html", "../index.html"),
            good.replace("docs/plans/index.html", "docs/../index.html"),
            good.replace("docs/plans/index.html", "record.json"),
            good.replace("\"size\": 7", "\"size\": -7"),
        ).forEach { text ->
            val hash = serve("One/record.json", text)
            plan()
            assertEquals("public publish site", decided(), text)
            assertContains(runner.json(".repositories[0].trouble.message"), "may still stand in /site/boards/One/.")
            assertEquals(hash, runner.json(".repositories[0].record"))
            assertEquals("null 0 0", live(".[0] | \"\\(.commit) \\(.files) \\(.bytes)\""), text)
            assertEquals("true", stale)
        }
    }

    @Test
    fun removesTheCopyOfARepositoryWithNothingToShow() {
        upToDate()
        github.publish(one, mapOf("README.md" to Committed("no boards")))
        plan()
        assertEquals("public remove null", decided())

        github.emptyRepository(two)
        list(two)
        stands(Copy(two))
        plan()
        assertEquals("public remove null", decided("Two"))
        assertEquals("null", runner.json(".repositories[0].commit"))
    }

    @Test
    fun passesOverARepositoryWithNothingToShow() {
        github.publish(one, mapOf("docs/plans" to Committed("a file of that name")))
        github.emptyRepository(two)
        list(one, two)
        serveIndex()
        val run = plan()
        assertEquals("public none null", decided())
        assertEquals("public none null", decided("Two"))
        assertEquals("false", run.outputs["work"])
    }

    @Test
    fun removesAPrivateRepositorysCopyAtOnce() {
        upToDate()
        github.api(one, GithubAnswer(200, """{"full_name": "$one", "private": true, "default_branch": "main"}"""))
        plan()
        assertEquals("private-or-gone remove private", decided())
        assertEquals(emptyList(), runner.calls.filter { it.startsWith("sleep") || it.startsWith("git") })
    }

    @Test
    fun namesAPrivateRepositoryWithoutACopy() {
        gone()
        serveIndex()
        val run = plan()
        assertEquals("private-or-gone none null", decided())
        assertEquals("false", run.outputs["work"])
        assertEquals(emptyList(), runner.calls.filter { it.startsWith("sleep") }, "there is nothing to confirm")
    }

    @Test
    fun removesARefusedRepositorysCopyAfterThreeRounds() {
        list(one, two)
        github.publish(two, board)
        stands(Copy())
        gone()
        plan()
        assertEquals("private-or-gone remove private", decided())
        assertEquals(listOf("sleep 300", "sleep 300"), runner.calls.filter { it.startsWith("sleep") })
        // Once in the comparison, and once in each round.
        assertEquals(4, runner.calls.count { it.endsWith("repos/$one") })
        assertEquals(4, runner.calls.count { "$one.git/info/refs" in it })
        assertEquals(4, runner.calls.count { it.endsWith("repos/$two") })
        assertEquals(4, runner.calls.count { "ls-remote" in it && two in it })
    }

    @Test
    fun keepsACopyThatIsNotRefusedInEveryRound() {
        list(one, two)
        github.publish(two, board)
        stands(Copy())
        listOf(2, 3, 4).forEach { good ->
            val answers = List(good - 1) { GithubAnswer(404) } + github.publicAnswer(one)
            github.publish(one, board)
            github.api(one, *answers.toTypedArray())
            github.door(one, 404)
            plan()
            assertEquals("unanswered keep unanswered", decided(), "shown again at question $good")
        }
    }

    @Test
    fun keepsACopyWhenTheOtherRepositoryDoesNotAnswer() {
        list(one, two)
        github.publish(two, board)
        github.api(two, github.publicAnswer(two), GithubAnswer(404))
        github.door(two, 404)
        stands(Copy())
        gone()
        plan()
        assertEquals("unanswered keep unanswered", decided())
    }

    @Test
    fun keepsACopyWhenTheOtherRepositoryStopsAnsweringLater() = listOf(1, 2).forEach { rounds ->
        list(one, two)
        github.publish(two, board)
        // The comparison itself asks once, before the first round.
        github.api(two, *Array(rounds + 1) { github.publicAnswer(two) }, GithubAnswer(404))
        github.door(two, 404)
        stands(Copy())
        gone()
        plan()
        assertEquals("unanswered keep unanswered", decided(), "it answered in $rounds of 3 rounds")
    }

    @Test
    fun asksAboutAnotherPublicRepositoryWhenNoListedOneIs() {
        stands(Copy())
        gone()
        github.publish("actions/checkout", board)
        plan()
        assertEquals("private-or-gone remove private", decided())
        assertEquals(3, runner.calls.count { it.endsWith("repos/actions/checkout") })
    }

    @Test
    fun removesABlockedRepositorysCopyOnceConfirmed() {
        list(one, two)
        github.publish(two, board)
        stands(Copy())
        github.api(one, GithubAnswer(403, """{"message": "Repository access blocked"}"""))
        github.door(one, 403)
        plan()
        assertEquals("blocked remove blocked", decided())
        assertEquals(2, runner.calls.count { it == "sleep 300" })

        github.api(one, GithubAnswer(451))
        github.door(one, 451)
        site.root.resolve("boards/One").deleteRecursively()
        serveIndex()
        plan()
        assertEquals("blocked none blocked", decided())
    }

    @Test
    fun keepsTheCopyOfARepositoryThatMoved() {
        upToDate()
        val place = "https://api.github.com/repositories/7"
        github.api(one, GithubAnswer(301, headers = mapOf("location" to place)))
        github.answer(place, github.publicAnswer("Org/New"))
        plan()
        assertEquals("moved keep moved", decided())
        assertContains(runner.json(".repositories[0].trouble.message"), "Org/New")

        github.api(one, github.publicAnswer("Else/One"))
        plan()
        assertEquals("moved keep moved", decided())

        github.answer(place, GithubAnswer(200, """{"full_name": "Org/New", "private": true, "default_branch": "main"}"""))
        github.api(one, GithubAnswer(301, headers = mapOf("location" to place)))
        plan()
        assertEquals("private-or-gone remove private", decided())
    }

    @Test
    fun believesNoAnswerFromAnotherPlaceThanTheApi() {
        upToDate()
        val elsewhere = "https://github.com/$one"
        github.api(one, GithubAnswer(301, headers = mapOf("location" to elsewhere)))
        github.answer(elsewhere, github.publicAnswer(one))
        plan()
        assertEquals("unanswered keep unanswered", decided())
        assertFalse(runner.calls.any { it == "curl $elsewhere" }, "the redirect was followed")
    }

    @Test
    fun keepsACopyWithoutAUsableAnswer() {
        val place = "https://api.github.com/repositories/7"
        github.answer(place, GithubAnswer(500))
        // Without it, no copy would be removed whatever the answers are taken for.
        github.publish("actions/checkout", board)
        mapOf(
            "a refusal that is no block" to GithubAnswer(403, """{"message": "Forbidden"}"""),
            "a refused token" to GithubAnswer(401),
            "a server error" to GithubAnswer(502),
            "no answer" to GithubAnswer(0),
            "no JSON" to GithubAnswer(200, "a page"),
            "no word on who may read it" to GithubAnswer(200, """{"full_name": "$one", "default_branch": "main"}"""),
            "an internal repository" to GithubAnswer(200, """{"full_name": "$one", "private": false, "visibility": "internal", "default_branch": "main"}"""),
            "a disabled repository" to GithubAnswer(200, """{"full_name": "$one", "private": false, "disabled": true, "default_branch": "main"}"""),
            "a new place that does not answer" to GithubAnswer(301, headers = mapOf("location" to place)),
        ).forEach { (what, answer) ->
            upToDate()
            github.door(one, 404)
            github.api(one, answer)
            runner.forgetCalls()
            plan()
            assertEquals("unanswered keep unanswered", decided(), what)
            assertEquals(listOf("sleep 10", "sleep 10"), runner.calls.filter { it.startsWith("sleep") }, what)
        }
    }

    @Test
    fun keepsACopyWhenTheTwoDoorsDisagree() {
        upToDate()
        github.api(one, GithubAnswer(404))
        github.door(one, 200)
        plan()
        assertEquals("unanswered keep unanswered", decided())

        github.api(one, GithubAnswer(451))
        github.door(one, 404)
        plan()
        assertEquals("unanswered keep unanswered", decided())
    }

    @Test
    fun asksAgainWhenAnAnswerIsMissing() {
        upToDate()
        github.api(one, GithubAnswer(503, headers = mapOf("retry-after" to "42")), GithubAnswer(503, headers = mapOf("retry-after" to "61")), github.publicAnswer(one))
        plan()
        assertEquals("public none null", decided())
        assertEquals(listOf("sleep 42", "sleep 10"), runner.calls.filter { it.startsWith("sleep") })
    }

    @Test
    fun doesNotWaitOutTheHourlyLimit() {
        upToDate()
        github.api(one, GithubAnswer(403, """{"message": "API rate limit exceeded"}""", mapOf("x-ratelimit-remaining" to "0")))
        plan()
        assertEquals("unanswered keep unanswered", decided())
        assertEquals(emptyList(), runner.calls.filter { it.startsWith("sleep") })
    }

    @Test
    fun asksGitAgainWhenItFails() {
        upToDate()
        github.publish(one, mapOf("docs/plans/index.html" to Committed("a newer board")))
        github.gitFails("ls-remote", 1)
        github.gitFails("fetch", 1)
        plan()
        assertEquals("public publish null", decided())

        github.gitFails("fetch", 3)
        plan()
        assertEquals("unanswered keep unanswered", decided())
        assertEquals("null", runner.json(".repositories[0].commit"))
    }

    @Test
    fun sendsTheTokenToGithubAlone() {
        upToDate()
        github.api(one, GithubAnswer(404))
        github.door(one, 200)
        val run = plan()
        assertTrue(github.sent.filter { "api.github.com" in it }.all { it.endsWith("Authorization: Bearer a-token") })
        assertTrue(github.sent.filter { "//github.com" in it }.all { "Authorization: basic " in it })
        assertFalse("a-token" in run.output, "the token was printed")
        assertFalse(runner.calls.any { "a-token" in it || "basic" in it }, "the token is an argument")
        assertContains(run.output, "::add-mask::")
    }

    // ---- What the site says

    @Test
    fun removesACopyThatLeftTheList() {
        upToDate()
        list(two)
        github.publish(two, board)
        plan()
        assertEquals("null remove null", decided())
        assertEquals("public publish null", decided("Two"))
        assertFalse(runner.calls.any { one in it }, "GitHub was asked about a repository that is not listed")
    }

    @Test
    fun knowsACopyFromTheIndexAlone() {
        gone()
        github.publish(two, board)
        list(one, two)
        serveIndex(Copy(), Copy("Org/Left"))
        plan()
        assertEquals("private-or-gone remove private", decided())
        assertEquals("null remove null", decided("Left"))
        assertEquals("[\"Left\",\"One\"]", live("[.[].name]"))
        assertEquals("null", runner.json(".repositories[] | select(.name == \"Left\").record"))
    }

    @Test
    fun believesACopysOwnRecordOverTheIndex() {
        val copy = upToDate()
        serveIndex(Copy(commit = "f".repeat(40), plans = "b".repeat(40)))
        val run = plan()
        assertEquals("public none null", decided())
        assertEquals(copy.commit, live(".[0].commit"))
        assertEquals("true", stale)
        assertEquals("true", run.outputs["work"])
    }

    @Test
    fun sendsTheIndexAgainWhenItIsNotUpToDate() {
        val copy = upToDate()
        serveIndex(copy, complete = false)
        plan()
        assertEquals("true", stale, "not complete")

        serveIndex(copy, maker = "0".repeat(40) + "-" + "0".repeat(40))
        plan()
        assertEquals("true", stale, "an earlier page maker's")

        serveIndex()
        plan()
        assertEquals("true", stale, "it leaves out a copy")
        assertEquals("public none null", decided())
    }

    @Test
    fun keepsACopyWhoseRecordTheSiteDoesNotAnswerFor() {
        val copy = upToDate()
        site.instead = { path -> if (path == "/boards/One/record.json") 403 to ByteArray(0) else null }
        plan()
        assertEquals("null keep site", decided())
        assertEquals(copy.commit, live(".[0].commit"))
        assertEquals(emptyList(), runner.calls, "GitHub was asked")

        list(two)
        github.publish(two, board)
        plan()
        assertEquals("null keep site", decided(), "a copy that left the list")

        serveIndex()
        list(one)
        plan()
        assertEquals("null none site", decided())
    }

    @Test
    fun endsTheRunWhenTheIndexsRecordCannotBeUsed() {
        github.publish(one, board)
        val good = serveIndex(Copy()).let { site.root.resolve("boards/record.json").readText() }
        listOf(
            "no JSON",
            "",
            "{}",
            good.replace("\"copies\"", "\"copied\""),
            good.replace("\"One\"", "\"..\""),
            good.replace("_site/links.js", "One/index.html"),
            good.replace("\"bytes\": 12", "\"bytes\": \"12\""),
            good.replace(Copy().entry(), Copy().entry() + "," + Copy().entry()),
        ).forEach { text ->
            val hash = serve("record.json", text)
            assertEndsTheRun("first-publish")
            plan("FIRST_PUBLISH" to "true")
            assertEquals("$hash true", runner.json("\"\\(.index) \\(.indexStale)\""), text)
            assertEquals("public publish null", decided())
            runner.work.deleteRecursively()
        }
    }

    @Test
    fun endsTheRunWhenTheSiteDoesNotAnswerForTheIndex() {
        listOf(403, 301).forEach { status ->
            site.instead = { status to ByteArray(0) }
            assertEndsTheRun("answered $status")
            assertEndsTheRun("answered $status", "FIRST_PUBLISH" to "true")
        }
        assertEndsTheRun("answered 000", "SITE_URL" to "http://127.0.0.1:1")
        assertEquals(emptyList(), runner.calls, "GitHub was asked")
    }

    @Test
    fun takesNoAnswerThatBrokeOffForARecord() {
        val copy = upToDate()
        site.breaksOff = { path -> path == "/boards/record.json" }
        assertEndsTheRun("answered 000")
        assertEndsTheRun("answered 000", "FIRST_PUBLISH" to "true")
        assertEquals(emptyList(), runner.calls, "GitHub was asked")

        site.breaksOff = { path -> path == "/boards/One/record.json" }
        plan()
        assertEquals("null keep site", decided())
        assertContains(runner.json(".repositories[0].trouble.message"), "answered 000")
        assertEquals("null", runner.json(".repositories[0].record"))
        assertEquals(copy.commit, live(".[0].commit"))
        assertEquals(emptyList(), runner.calls, "GitHub was asked")
    }

    // ---- A command that fails itself

    private fun assertDecidesNothing(what: String) {
        val run = compare()
        assertNotEquals(0, run.exitCode, "$what:\n${run.output}")
        assertFalse("work" in run.outputs, what)
    }

    /** Half of the page maker's id would go into every record of the run, and the next run could use none of them. */
    @Test
    fun endsWithoutTheWholeIdOfThePageMaker() = listOf("HEAD:board-pages", "HEAD:gradle/libs.versions.toml").forEach { part ->
        runner.failsAt("git", part, 128)
        val run = compare("MAX_MB" to "")
        assertNotEquals(0, run.exitCode, "$part:\n${run.output}")
        assertFalse(runner.work.resolve("plan.json").exists(), part)
    }

    /** Taken for a broken record, a good one would be begun anew, and the copy that left the list be forgotten. */
    @Test
    fun endsWhenItCannotCheckTheIndexsRecord() {
        github.publish(one, board)
        serveIndex(Copy("Org/Left"))
        listOf(2, 3, 127, 137).forEach { code ->
            runner.failsAt("jq", ".copies | map(.name)", code)
            assertEndsTheRun("The record of the boards index could not be checked.", "FIRST_PUBLISH" to "true")
            assertEndsTheRun("The record of the boards index could not be checked.")
        }
    }

    /** Taken for a broken record, a good one would have the run advise to delete the copy's folder. */
    @Test
    fun endsWhenItCannotCheckACopysRecord() {
        upToDate()
        listOf("usable: true, complete:" to 2, "usable: true, complete:" to 137, ".usable build" to 2).forEach { (question, code) ->
            runner.failsAt("jq", question, code)
            github.publish(one, mapOf("docs/plans/index.html" to Committed("a newer board")))
            val run = compare()
            assertNotEquals(0, run.exitCode, "$question $code:\n${run.output}")
            assertFalse(runner.work.resolve("plan.json").exists(), question)
        }
    }

    @Test
    fun endsWhenItCannotReadItsOwnFiles() {
        upToDate()
        runner.failsAt("jq", "@json | .[1:-1]", 5)
        assertDecidesNothing("the list of what to compare")
        runner.failsAt("jq", ".indexStale or any", 5)
        assertDecidesNothing("whether something is left to do")
    }

    @Test
    fun keepsACopyWhenTheFoldersCannotBeReadFromTheListing() {
        upToDate()
        github.publish(one, mapOf("docs/plans/index.html" to Committed("a newer board")))
        listOf("docs/plans", "docs/dashboards").forEach { folder ->
            runner.failsAt("awk", folder, 2)
            plan()
            assertEquals("unanswered keep unanswered", decided(), folder)
        }
    }

    // ---- The first publish and the limit

    @Test
    fun passesWithANoticeWhileNothingIsLiveAndNoLimitIsSet() {
        val run = plan("MAX_MB" to "")
        assertContains(run.output, "::notice::No boards are live yet")
        assertContains(runner.json(".notice"), "SPACESHIP_BOARDS_MAX_MB")
        assertEquals("[] [] null false", runner.json("\"\\(.repositories) \\(.live) \\(.index) \\(.indexStale)\""))
        assertEquals("false", run.outputs["work"])
        assertEquals(emptyList(), runner.calls, "GitHub was asked")
    }

    @Test
    fun endsTheRunWhenNothingIsLiveAndALimitIsSet() {
        assertEndsTheRun("first-publish")
        assertEquals(emptyList(), runner.calls, "GitHub was asked")
    }

    @Test
    fun publishesForTheFirstTime() {
        github.publish(one, board)
        listOf("1000", "").forEach { limit ->
            val run = plan("FIRST_PUBLISH" to "true", "MAX_MB" to limit)
            assertEquals("public publish null", decided())
            assertEquals("null false [] null", runner.json("\"\\(.index) \\(.indexStale) \\(.live) \\(.notice)\""))
            assertEquals("true", run.outputs["work"])
        }
    }

    @Test
    fun takesUpAFirstPublishThatWasCutOff() {
        upToDate()
        site.root.resolve("boards/record.json").delete()
        val run = plan("FIRST_PUBLISH" to "true")
        assertEquals("public none null", decided())
        assertEquals("true", stale)
        assertEquals("true", run.outputs["work"])
    }

    @Test
    fun saysThatAFirstPublishWasNotNeeded() {
        upToDate()
        val run = plan("FIRST_PUBLISH" to "true")
        assertContains(run.output, "::notice::Boards are live already")
        assertEquals("public none null", decided())
        assertEquals("false", stale)
    }

    @Test
    fun endsTheRunOnALimitThatIsNoWholeNumber() {
        listOf("1.5", "-1", "1 GB", "0x10", "1000000000").forEach { assertEndsTheRun("whole number of megabytes", "MAX_MB" to it) }
        assertEquals(emptyList(), site.asked)
    }

    // ---- Sending again

    @Test
    fun sendsAgainWhatResendNames() {
        list(one, two)
        val copies = listOf(one, two).map(::upToDate)
        serveIndex(*copies.toTypedArray())
        plan("RESEND" to "Two")
        assertEquals("public none null", decided())
        assertEquals("public publish null", decided("Two"))
        assertEquals("Two false", runner.json("\"\\(.resend) \\(.indexStale)\""))

        plan("RESEND" to "all")
        assertEquals("public publish null", decided())
        assertEquals("public publish null", decided("Two"))
        assertEquals("all true", runner.json("\"\\(.resend) \\(.indexStale)\""))
    }

    @Test
    fun endsTheRunOnAResendThatIsNotListed() {
        listOf("Three", "one", "All", "One\n::x").forEach { assertEndsTheRun("resend is", "RESEND" to it) }
        assertEquals(emptyList(), site.asked)
    }

    @Test
    fun neitherResendsNorRemovesWhatIsInTrouble() {
        upToDate()
        github.api(one, GithubAnswer(500))
        plan("RESEND" to "One")
        assertEquals("unanswered keep unanswered", decided())
    }
}
