package com.spartanlaboratories.testing.e2e.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.BoardsRun
import com.spartanlaboratories.testing.support.workflows.BoardsSite
import com.spartanlaboratories.testing.support.workflows.Committed
import com.spartanlaboratories.testing.support.workflows.FtpsStandIn
import com.spartanlaboratories.testing.support.workflows.GithubAnswer
import com.spartanlaboratories.testing.support.workflows.GithubStandIn
import com.spartanlaboratories.testing.support.workflows.JobRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotNull
import kotlin.test.assertNull
import kotlin.test.assertTrue
//endregion

/**
 * Carries out whole runs of the boards workflow, from the list of repositories to what the site serves, with GitHub, the
 * site and the FTP server stood in for. The uploader and the page maker are the real ones, and each part gets what the
 * part before it left, so a name or a path that two parts read differently shows here.
 */
class BoardsRunTest {
    private val runner = ScriptRunner().apply { needs("node") }
    private val github = GithubStandIn(runner)
    private val host = runner.standInFile("host/site/index.html").apply { writeText("the site") }.parentFile.parentFile
    private val boards = host.resolve("site/boards")
    private val site = BoardsSite(host.resolve("site"))
    private val server = FtpsStandIn(host.toPath())
    private val main = runner.standInFile("main/gradlew").parentFile
    private val workflow = BoardsRun(
        runner,
        main,
        vars = mapOf(
            "SPACESHIP_PRODUCTION_URL" to site.address, "SPACESHIP_REMOTE_DIR" to "/site", "SPACESHIP_STAGING_REMOTE_DIR" to "/site/staging",
            "SPACESHIP_BOARDS_MAX_MB" to "50", "SPACESHIP_FTP_PORT" to "${server.port}",
        ),
        secrets = mapOf("SPACESHIP_FTP_SERVER" to "127.0.0.1", "SPACESHIP_FTP_USERNAME" to "user", "SPACESHIP_FTP_PASSWORD" to "a-password"),
        extra = mapOf("WAITS" to "0 0", "JAVA_HOME" to System.getProperty("java.home")),
    )
    private val one = "Org/One"
    private val two = "Games/Two"
    private val three = "Games/Three"

    @AfterTest
    fun close() {
        server.close()
        site.close()
        runner.close()
    }

    // ---- What stands for this repository

    private fun git(vararg arguments: String): String {
        val process = ProcessBuilder(listOf("git", "-c", "user.name=A Tester", "-c", "user.email=tester@example.invalid") + arguments)
            .directory(main).redirectErrorStream(true).start()
        val output = process.inputStream.bufferedReader().readText().trim()
        check(process.waitFor() == 0) { "git ${arguments.joinToString(" ")}: $output" }
        return output
    }

    private fun write(path: String, text: String) = main.resolve(path).apply { parentFile.mkdirs() }.writeText(text)

    /** The committed workflow parts and, in place of a build, the page maker that was built before the test. */
    private fun makeTheRepository() {
        val built = File("../board-pages/build/install/board-pages").canonicalFile
        check(built.isDirectory) { "The page maker is not built: there is no $built." }
        git("init", "--quiet", "--initial-branch=main", ".")
        File("../.github").copyRecursively(main.resolve(".github"))
        write(".gitignore", "build/\n")
        write("board-pages/Main.kt", "the page maker's source")
        write("gradle/libs.versions.toml", "the versions")
        write(
            "gradlew",
            """
            #!/usr/bin/env bash
            [[ "${'$'}*" == :board-pages:installDist ]] || exit 1
            mkdir -p board-pages/build/install && cp -r '$built' board-pages/build/install/
            """.trimIndent() + "\n",
        )
        main.resolve("gradlew").setExecutable(true)
    }

    /** Commits a list with [one] under `repositories` and, when any is given, repositories of `Games` under an organization. */
    private fun commitTheList(vararg ofGames: String) {
        val entries = ofGames.joinToString { """{"owner": "Games", "name": "${it.substringAfter('/')}"}""" }
        val games = if (ofGames.isEmpty()) "" else """{"owner": "Games", "repositories": [$entries]}"""
        write(
            "docs/plans/org-work-board/board.json",
            //language=JSON
            """{"schema": "org-work-board/2", "repositories": [{"owner": "Org", "name": "One"}], "organizations": [$games]}""",
        )
        git("add", "--all")
        git("commit", "--quiet", "-m", "the list")
    }

    // ---- What a run left

    private fun outside(): Map<String, String> = host.walkTopDown().filter { it.isFile && !it.startsWith(boards) }
        .associate { it.relativeTo(host).invariantSeparatorsPath to it.readText() }

    /** Carries out one run, which must leave every file outside the boards folder as it was and pass unless [fails]. */
    private fun start(inputs: Map<String, String> = emptyMap(), fails: Boolean = false): Pair<JobRun, JobRun?> {
        val before = outside()
        server.commands.clear()
        val jobs = workflow.start(inputs)
        assertEquals(before, outside(), "something outside the boards folder changed")
        if (!fails) jobs.toList().filterNotNull().forEach { assertFalse(it.failed, it.log + it.summary) }
        return jobs
    }

    /** A run whose second job sent something. */
    private fun assertSends(inputs: Map<String, String> = emptyMap()) {
        val (prepare, publish) = start(inputs)
        assertNotNull(publish, "nothing was sent:\n${prepare.log}")
        assertContains(publish.started, "Upload the index")
        assertContains(publish.summary, "# Boards")
    }

    private fun assertHasNothingToDo() {
        val (prepare, publish) = start()
        assertNull(publish, "a second start found something to do:\n${prepare.log}")
        assertContains(prepare.started, "Summary")
        assertEquals(emptyList<String>(), server.commands)
    }

    private fun page(path: String) = boards.resolve(path).readText()

    private fun record(filter: String, path: String = "record.json") = runner.json(filter, boards.resolve(path))

    @Test
    fun publishesOnceAndThenOnlyWhatChanges() {
        makeTheRepository()
        commitTheList(two)
        val document = "# A plan\n\n| a | b |\n|---|---|\n| 1 | 2 |\n\n```mermaid\nflowchart TD\n  a --> b\n```\n\n" +
            "[The other](https://github.com/$two/blob/main/docs/dashboards/index.html)\n"
        val board = "<html><body>a board</body></html>"
        val first = github.publish(
            one,
            mapOf(
                "docs/plans/index.html" to Committed(board),
                "docs/plans/1-first/plan.md" to Committed(document),
                "docs/plans/1-first/.data.json" to Committed("{}"),
            ),
        )
        val other = github.publish(two, mapOf("docs/dashboards/index.html" to Committed(board)))

        assertSends(mapOf("first-publish" to "true"))
        val plan = page("One/docs/plans/1-first/plan.md/index.html")
        assertContains(plan, "<table>")
        assertContains(plan, "flowchart TD")
        assertContains(plan, "https://github.com/$two/blob/main/docs/dashboards/index.html")
        assertEquals("{}", page("One/docs/plans/1-first/.data.json"))
        assertContains(page("Two/docs/dashboards/index.html"), "a board")
        listOf("One", "Two").forEach {
            assertContains(page("index.html"), "/boards/$it/")
            assertEquals("true", record(".complete and all(.files[]; .sha256 != null)", "$it/record.json"))
        }
        assertTrue(boards.resolve("_site/links.js").isFile, "the shared files are missing")
        assertEquals("true One $first Two $other", record("\"\\(.complete) \\([.copies[] | .name, .commit] | join(\" \"))\""))

        assertHasNothingToDo()

        commitTheList()
        val changed = github.publish(one, mapOf("docs/plans/index.html" to Committed("<html><body>another board</body></html>")))
        assertSends()
        assertContains(page("One/docs/plans/index.html"), "another board")
        assertFalse(boards.resolve("One/docs/plans/1-first").exists(), "what left the repository still stands")
        assertFalse(boards.resolve("Two").exists(), "the copy of a repository that left the list still stands")
        assertEquals("true One $changed", record("\"\\(.complete) \\([.copies[] | .name, .commit] | join(\" \"))\""))

        assertHasNothingToDo()
    }

    /** One trouble of each part that finds any: the fetch, the comparison and the upload. */
    @Test
    fun namesEveryTroubleAndPublishesTheRest() {
        fun page(text: String) = "docs/plans/index.html" to Committed("<html><body>$text</body></html>")
        makeTheRepository()
        commitTheList(two, three)
        val before = listOf(one, two, three).associateWith { github.publish(it, mapOf(page("a board"))) }
        assertSends(mapOf("first-publish" to "true"))

        github.publish(one, mapOf(page("another board"), "docs/plans/run.php" to Committed("<?php")))
        val private = GithubAnswer(200, """{"full_name": "$two", "private": true, "default_branch": "main"}""")
        github.api(two, private)
        github.publish(three, mapOf(page("another board")))
        // Public when the run compares, and not any more when its copy is about to be sent.
        github.api(three, github.publicAnswer(three), private.copy(body = private.body.replace(two, three)))

        val (prepare, publish) = start(fails = true)
        assertFalse(prepare.failed, prepare.log)
        assertNotNull(publish, "nothing was sent:\n${prepare.log}")
        assertTrue(publish.failed, "the run passed:\n${publish.log}")
        val error = publish.log.substringAfterLast("::error::")
        listOf(
            "One: $one holds what must not be published (1 in all): \"docs/plans/run.php\"",
            "Two: $two is private, so its copy is removed.",
            "Three: GitHub does not show $three as public any more, so its copy is not sent.",
        ).forEach {
            assertContains(error, it)
            assertContains(publish.summary, it.substringAfter(": "))
        }
        assertFalse(boards.resolve("Two").exists(), "the copy of a private repository still stands")
        listOf("One", "Three").forEach { assertContains(this.page("$it/docs/plans/index.html"), "a board") }
        assertFalse(boards.resolve("One/docs/plans/run.php").exists())
        val index = this.page("index.html")
        listOf("One" to true, "Two" to false, "Three" to true).forEach { (name, named) -> assertEquals(named, "/boards/$name/" in index, name) }
        assertEquals(
            "true One ${before[one]} Three ${before[three]}",
            record("\"\\(.complete) \\([.copies[] | .name, .commit] | join(\" \"))\""),
        )
    }
}
