package com.spartanlaboratories.testing.integration.workflows.boards

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.testing.support.workflows.BoardsSite
import com.spartanlaboratories.testing.support.workflows.Fault
import com.spartanlaboratories.testing.support.workflows.FtpsStandIn
import com.spartanlaboratories.testing.support.workflows.ScriptRun
import com.spartanlaboratories.testing.support.workflows.ScriptRunner
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.file.Files
import java.security.MessageDigest
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import kotlin.test.AfterTest
import kotlin.test.Test
import kotlin.test.assertContains
import kotlin.test.assertEquals
import kotlin.test.assertFalse
import kotlin.test.assertNotEquals
import kotlin.test.assertTrue
//endregion

/**
 * Runs `upload-folder.mjs` against an FTP server and a web server over one folder, with every step refused and cut in
 * turn. The login reaches the whole site, so after every run each file outside the uploaded folder must be as it was,
 * and each command must be one of the few that cannot lead elsewhere.
 */
class UploadFolderTest {
    private val runner = ScriptRunner().apply { needs("node") }
    private val home = runner.root.resolveSibling("host").apply { mkdirs() }
    private val siteFolder = home.resolve("site").apply { mkdirs() }
    private val boards = siteFolder.resolve("boards")
    private val site = BoardsSite(siteFolder)
    private val server = FtpsStandIn(home.toPath())

    private val allowed = setOf(
        "AUTH", "USER", "PASS", "PBSZ", "PROT", "FEAT", "TYPE", "STRU", "OPTS", "EPSV", "PASV", "STOR", "MKD", "DELE", "RMD",
        "RNFR", "RNTO", "QUIT",
    )
    private val withPath = setOf("STOR", "MKD", "DELE", "RMD", "RNFR", "RNTO")

    private val first = mapOf(
        "index.html" to "the page",
        "docs/plans/a.html" to "a",
        "docs/plans/b.html" to "b",
        "docs/plans/deep/er/c.html" to "c",
    )

    /** `a.html` keeps its size, so that asking the site for sizes alone does not show which version stands there. */
    private val second = mapOf(
        "index.html" to "the page",
        "docs/plans/a.html" to "A",
        "docs/plans/new/d.html" to "d",
    )

    init {
        siteFolder.resolve("index.html").writeText("the front page")
        siteFolder.resolve("staging").mkdirs()
        siteFolder.resolve("staging/index.html").writeText("staging")
        siteFolder.resolve(".ftp-deploy-sync-state.json").writeText("{}")
    }

    @AfterTest
    fun close() {
        server.close()
        site.close()
        runner.close()
    }

    // ---- What a case is made of

    private fun hash(file: File): String? = file.takeIf { it.isFile }?.let {
        MessageDigest.getInstance("SHA-256").digest(it.readBytes()).joinToString("") { byte -> "%02x".format(byte) }
    }

    private fun quoted(text: String?) = text?.let { "\"$it\"" } ?: "null"

    private fun standing(folder: File): Map<String, String> = folder.walkTopDown().filter { it.isFile }
        .associate { it.relativeTo(folder).invariantSeparatorsPath to it.readText() }.minus("record.json").toSortedMap()

    private fun prepare(folder: File, files: Map<String, String>) {
        folder.deleteRecursively()
        folder.mkdirs()
        files.forEach { (path, text) -> folder.resolve(path).apply { parentFile.mkdirs() }.writeText(text) }
    }

    private fun writePlan(name: String, action: String, record: String?, resend: String, boardsDir: String, index: String?) {
        runner.work.mkdirs()
        runner.work.resolve("plan.json").writeText(
            //language=JSON
            """{"boardsDir": "$boardsDir", "made": "2026-12-30T08:23:41Z", "pageMaker": "maker", "index": ${quoted(index)}, "resend": "$resend",
                "repositories": [{"owner": "Org", "name": "$name", "action": "$action", "record": ${quoted(record)},
                "branch": "main", "commit": "c1", "plans": "t1", "dashboards": null}]}""",
        )
    }

    private val login: Map<String, String>
        get() = mapOf(
            "SITE_URL" to site.address, "FTP_SERVER" to "127.0.0.1", "FTP_PORT" to "${server.port}", "FTP_USERNAME" to "user",
            "FTP_PASSWORD" to "a-password", "FTP_PROTOCOL" to "", "FTP_TIMEOUT" to "10000", "WAITS" to "0 0",
        )

    /** Starts the uploader and holds whatever it did to the folder it was started for. */
    private fun upload(copy: String, variables: Map<String, String> = emptyMap()): ScriptRun {
        val own = if (copy.isEmpty()) listOf("index.html", "record.json", "record.json.new", "_site") else listOf(copy)
        fun outside() = home.walkTopDown()
            .filter { file -> own.none { file.startsWith(boards.resolve(it)) } && file != boards && !(copy.isEmpty() && file == boards) }
            .associate { it.path to hash(it) }
        val before = outside()
        server.commands.clear()
        val run = runner.run("upload-folder.mjs", login + (if (copy.isEmpty()) emptyMap() else mapOf("COPY" to copy)) + variables)
        assertEquals(before, outside(), "something outside the folder changed:\n${run.output}")

        assertEquals(emptySet(), server.commands.map { it.substringBefore(' ') }.toSet() - allowed)
        val paths = server.commands.filter { it.substringBefore(' ') in withPath }.map { it.substringAfter(' ') }
        val strays = paths.filterNot { path ->
            path == "/site/boards" || own.any { path == "/site/boards/$it" || path.startsWith("/site/boards/$it/") }
        }
        assertEquals(emptyList(), strays, "paths outside the folder")
        assertTrue(paths.none { path -> path.split('/').any { it == "." || it == ".." } }, "$paths")
        assertFalse("a-password" in run.output, "the password was printed")
        return run
    }

    private fun publish(
        files: Map<String, String>,
        name: String = "One",
        resend: String = "",
        variables: Map<String, String> = emptyMap(),
    ): ScriptRun {
        prepare(runner.work.resolve("copies/$name"), files)
        writePlan(name, "publish", hash(boards.resolve("$name/record.json")), resend, "/site/boards/", null)
        return upload(name, variables)
    }

    private fun remove(name: String = "One", variables: Map<String, String> = emptyMap()): ScriptRun {
        writePlan(name, "remove", hash(boards.resolve("$name/record.json")), "", "/site/boards/", null)
        return upload(name, variables)
    }

    private fun result(name: String = "One"): String =
        runner.json("\"\\(.result) \\(.trouble.kind)\"", runner.work.resolve("results/copy-$name.json"))

    private fun trouble(): String = runner.json(".trouble.message", runner.work.resolve("results/copy-One.json"))

    private fun record(filter: String, name: String = "One"): String = runner.json(filter, boards.resolve("$name/record.json"))

    private fun stored(): List<String> = server.commands.filter { it.startsWith("STOR ") }.map { it.substringAfter("STOR /site/boards/") }

    private fun assertWhole(files: Map<String, String>, run: ScriptRun, name: String = "One") {
        assertEquals(0, run.exitCode, run.output)
        assertEquals("published null", result(name))
        assertEquals(files.toSortedMap(), standing(boards.resolve(name)))
        assertEquals("true ${files.size}", record("\"\\(.complete) \\(.files | length)\"", name))
        assertEquals("true", record("all(.files[]; .sha256 != null)", name))
    }

    /** A fault that happens the first time a command matches, or every time. */
    private fun fault(lasting: Boolean, what: Fault, matches: (String) -> Boolean) {
        var happened = false
        server.fault = { command ->
            if (matches(command) && (lasting || !happened)) {
                happened = true
                what
            } else {
                null
            }
        }
    }

    // ---- Ordinary runs

    @Test
    fun publishesACopyForTheFirstTime() {
        val run = publish(first)
        assertWhole(first, run)
        assertEquals(
            "2026-12-30T08:23:41Z maker Org One main c1 t1 null",
            record("\"\\(.made) \\(.pageMaker) \\(.owner) \\(.name) \\(.branch) \\(.commit) \\(.plans) \\(.dashboards)\""),
        )
        assertEquals("1 ${hash(boards.resolve("One/docs/plans/a.html"))}", record(".files[] | select(.path == \"docs/plans/a.html\") | \"\\(.size) \\(.sha256)\""))
        assertEquals("One/record.json.new", stored().first())
        assertEquals("One/record.json.new", stored().last())
        assertContains(run.output, "certificate would have failed")
        assertTrue(site.asked.size == site.asked.toSet().size, "two requests share an address")
    }

    @Test
    fun sendsOnlyTheRecordWhenNothingChanged() {
        publish(first)
        val run = publish(first)
        assertWhole(first, run)
        assertEquals(listOf("One/record.json.new", "One/record.json.new"), stored())
    }

    @Test
    fun sendsOnlyTheChangedFile() {
        publish(first)
        val changed = first + ("docs/plans/a.html" to "z")
        assertWhole(changed, publish(changed))
        assertEquals(listOf("One/record.json.new", "One/docs/plans/a.html", "One/record.json.new"), stored())
    }

    @Test
    fun sendsEveryFileAgainWhenAsked() {
        publish(first)
        boards.resolve("One/docs/plans/a.html").writeText("x")
        assertWhole(first, publish(first, resend = "Two").also { assertEquals(2, stored().size) }.let { publish(first, resend = "One") })
        assertEquals(first.size + 2, stored().size)
        assertWhole(first, publish(first, resend = "all"))
        assertEquals(first.size + 2, stored().size)
    }

    @Test
    fun removesACopy() {
        publish(first)
        publish(first, name = "Two")
        val run = remove()
        assertEquals(0, run.exitCode, run.output)
        assertEquals("removed null", result())
        assertFalse(boards.resolve("One").exists())
        assertEquals(first.toSortedMap(), standing(boards.resolve("Two")))
    }

    @Test
    fun removesWhatIsGoneWithoutALogin() {
        val run = remove()
        assertEquals(0, run.exitCode, run.output)
        assertEquals("removed null", result())
        assertEquals(emptyList<String>(), server.commands)
    }

    private fun index(files: Map<String, String>, copies: String, index: String? = hash(boards.resolve("record.json"))): ScriptRun {
        prepare(runner.work.resolve("index"), files)
        writePlan("One", "none", null, "", "/site/boards/", index)
        runner.work.resolve("copies.json").writeText(copies)
        return upload("")
    }

    @Test
    fun publishesTheIndexBesideTheCopies() {
        publish(first)
        val files = mapOf("index.html" to "all boards", "_site/links.js" to "l", "_site/mermaid-1/m.js" to "m")
        //language=JSON
        val copies = """[{"name": "One", "commit": "c1"}]"""
        val run = index(files, copies)
        assertEquals(0, run.exitCode, run.output)
        val record = boards.resolve("record.json")
        assertEquals("true 3 One c1", runner.json("\"\\(.complete) \\(.files | length) \\(.copies[0].name) \\(.copies[0].commit)\"", record))
        files.forEach { (path, text) -> assertEquals(text, boards.resolve(path).readText()) }

        assertEquals(0, index(files - "_site/links.js", copies).exitCode)
        assertFalse(boards.resolve("_site/links.js").exists())
        assertFalse(runner.work.resolve("results/copy-.json").exists())
    }

    /** The copies are outside the index's folder, so [upload] holds them to what they were. */
    @Test
    fun leavesTheCopiesAloneWhateverTheIndexsRecordNames() {
        publish(first)
        val files = mapOf("index.html" to "all boards", "_site/links.js" to "l")
        //language=JSON
        val copies = """[{"name": "One", "commit": "c1"}]"""
        listOf("One/index.html", "docs/x", "../index.html", "_site/../One/index.html").forEach { path ->
            //language=JSON
            val stray = """{"path": "$path", "size": 1, "sha256": "${"0".repeat(64)}"}"""
            boards.resolve("record.json").writeText("""{"complete": true, "files": [$stray], "copies": []}""")
            val run = index(files, copies)
            assertEquals(0, run.exitCode, "$path:\n${run.output}")
            assertFalse(server.commands.any { it.startsWith("DELE") || it.startsWith("RMD") }, "$path: ${server.commands}")
            assertEquals(files.size + 2, stored().size, "the rest of a record that names $path was believed")
        }
    }

    @Test
    fun sendsNoIndexThatHoldsAFileOfACopy() {
        publish(first)
        listOf("One/index.html", "docs/x", "record.json").forEach { path ->
            val run = index(mapOf("index.html" to "all boards", path to "x"), """[{"name": "One", "commit": "c1"}]""")
            assertEquals(1, run.exitCode, "$path:\n${run.output}")
            assertContains(run.output, "Not a file to publish")
            assertEquals(emptyList<String>(), server.commands, path)
        }
    }

    @Test
    fun sendsNoIndexWhileNothingWasEverPublished() {
        val run = index(mapOf("index.html" to "nothing"), """[{"name": "One", "commit": null}]""")
        assertEquals(0, run.exitCode, run.output)
        assertEquals(emptyList<String>(), server.commands)
    }

    // ---- Changes of shape

    @Test
    fun turnsAFileIntoAFolderAndBack() {
        val file = mapOf("index.html" to "i", "docs/plans/turn" to "a file", "docs/plans/other/x.html" to "x")
        val folder = mapOf("index.html" to "i", "docs/plans/turn/index.html" to "a folder", "docs/plans/other" to "a file")
        publish(file)
        assertWhole(folder, publish(folder))
        assertWhole(file, publish(file))
    }

    @Test
    fun deletesAFolderBesideOneWhoseNameBeginsAlike() {
        val both = mapOf("index.html" to "i", "docs/plans/8-docs/a.html" to "a", "docs/plans/8-docs-v2/a.html" to "b", "docs/plans/8-docs.html" to "c")
        publish(both)
        val left = both - "docs/plans/8-docs/a.html"
        assertWhole(left, publish(left))
        assertFalse(boards.resolve("One/docs/plans/8-docs").exists())
    }

    @Test
    fun takesAwkwardNamesAndEmptyFiles() {
        val files = mapOf("index.html" to "i", "docs/plans/.gitkeep" to "", "docs/plans/.a/b" to "b", "docs/plans/50% of #1 & more.html" to "x")
        assertWhole(files, publish(files))
        assertWhole(files - "docs/plans/50% of #1 & more.html", publish(files - "docs/plans/50% of #1 & more.html"))
    }

    // ---- A step refused

    /** The steps of the second publish, or of a first one, by which a run is refused or cut in turn. */
    private fun assertMendsItself(what: Fault, matches: (String) -> Boolean, label: String, before: Map<String, String>?) {
        fun start() {
            server.fault = { null }
            boards.resolve("One").deleteRecursively()
            if (before != null) publish(before)
        }
        start()
        fault(lasting = false, what, matches)
        assertWhole(second, publish(second).also { assertEquals(0, it.exitCode, "$label, once:\n${it.output}") })

        start()
        fault(lasting = true, what, matches)
        val broken = publish(second)
        assertNotEquals(0, broken.exitCode, "$label, lasting")
        assertContains(broken.output, "::error::One: ")
        assertNotEquals("null", trouble())
        if (boards.resolve("One/record.json").exists() && before == null) assertEquals("false", record(".complete"), label)
        server.fault = { null }
        assertWhole(second, publish(second))

        // The same when the source went back to the version before in between. The run ends with its first attempt, as
        // one that is stopped does, so no later attempt corrects what the record says.
        if (before == null) return
        start()
        fault(lasting = true, what, matches)
        publish(second, variables = mapOf("WAITS" to ""))
        server.fault = { null }
        assertWhole(before, publish(before))
    }

    @Test
    fun mendsWhatWasRefused() {
        val refusal = Fault.Refusal("550 not here")
        assertMendsItself(refusal, { it == "MKD /site/boards/One" }, "the copy's folder", before = null)
        assertMendsItself(refusal, { it == "MKD /site/boards/One/docs/plans/new" }, "a folder in it", first)
        assertMendsItself(refusal, { it == "STOR /site/boards/One/record.json.new" }, "the record", first)
        assertMendsItself(refusal, { it == "RNTO /site/boards/One/record.json" }, "the record's rename", first)
        assertMendsItself(refusal, { it == "STOR /site/boards/One/docs/plans/a.html" }, "a file", first)
        assertMendsItself(refusal, { it == "DELE /site/boards/One/docs/plans/b.html" }, "deleting a file", first)
        assertMendsItself(refusal, { it == "RMD /site/boards/One/docs/plans/deep/er" }, "deleting a folder", first)
    }

    @Test
    fun mendsWhatWasCut() {
        assertMendsItself(Fault.Cut, { it == "STOR /site/boards/One/record.json.new" }, "at the record", first)
        assertMendsItself(Fault.Cut, { it == "STOR /site/boards/One/docs/plans/a.html" }, "at the first file", first)
        assertMendsItself(Fault.Cut, { it == "STOR /site/boards/One/docs/plans/new/d.html" }, "at the last file", first)
        assertMendsItself(Fault.Cut, { it == "DELE /site/boards/One/docs/plans/b.html" }, "at a deletion", first)
        assertMendsItself(Fault.Cut, { it == "RMD /site/boards/One/docs/plans/deep" }, "at a folder's deletion", first)
    }

    @Test
    fun failsWhenTheBoardsFolderCannotBeMade() {
        fault(lasting = true, Fault.Refusal("550 no")) { it == "MKD /site/boards" }
        assertEquals(1, publish(first).exitCode)
        assertEquals("failed upload", result())
        assertFalse(boards.exists())
        fault(lasting = false, Fault.Refusal("550 no")) { it == "MKD /site/boards" }
        assertWhole(first, publish(first))
    }

    @Test
    fun saysWhenThereWasNoLogin() {
        fault(lasting = true, Fault.Refusal("530 not you")) { it.startsWith("PASS") }
        val run = publish(first)
        assertEquals(2, run.exitCode, run.output)
        assertEquals("failed upload", result())
        assertEquals(3, server.commands.count { it == "PASS" })

        fault(lasting = false, Fault.Refusal("421 too many")) { it.startsWith("PASS") }
        assertWhole(first, publish(first))
    }

    @Test
    fun finishesARemovalThatBrokeOff() {
        listOf(
            "DELE /site/boards/One/docs/plans/a.html", "RMD /site/boards/One/docs/plans", "DELE /site/boards/One/record.json",
            "RMD /site/boards/One", "STOR /site/boards/One/record.json.new",
        ).forEach { step ->
            listOf(Fault.Cut, Fault.Refusal("550 no")).forEach { what ->
                server.fault = { null }
                publish(first)
                fault(lasting = true, what) { it == step }
                val broken = remove()
                assertEquals(1, broken.exitCode, "$step, $what:\n${broken.output}")
                assertEquals("failed upload", result())
                server.fault = { null }
                assertEquals(0, remove().exitCode, step)
                assertFalse(boards.resolve("One").exists(), step)
            }
        }
    }

    @Test
    fun saysWhatKeepsAFolderFromGoing() {
        publish(first)
        boards.resolve("One/by-hand.txt").writeText("mine")
        val run = remove()
        assertEquals(1, run.exitCode)
        assertContains(trouble(), "What stands in /site/boards/One/ without being in its record has to be deleted on the host.")
        assertEquals(setOf("by-hand.txt"), standing(boards.resolve("One")).keys)
    }

    // ---- What the site serves

    @Test
    fun sendsNothingWhenTheSiteServesAnotherFolder() {
        site.instead = { path -> if (path.startsWith("/boards/One/")) 404 to ByteArray(0) else null }
        val run = publish(first)
        assertEquals(1, run.exitCode)
        assertEquals("failed upload", result())
        assertContains(trouble(), "does not serve the record just sent")
        assertEquals(setOf("One/record.json.new"), stored().toSet(), "files were sent before the site served the record")
        assertEquals(emptyMap(), standing(boards.resolve("One")))
    }

    @Test
    fun saysWhichFileIsNotServedAsSent() {
        site.instead = { path -> if (path.endsWith("/a.html")) 200 to "another size".toByteArray() else null }
        val run = publish(first)
        assertEquals(1, run.exitCode)
        assertEquals("published site", result())
        assertContains(trouble(), "docs/plans/a.html")
        assertEquals("false [\"docs/plans/a.html\"]", record("\"\\(.complete) \\([.files[] | select(.sha256 == null).path])\""))
        assertEquals(3, stored().count { it.endsWith("/a.html") })
        assertEquals(1, stored().count { it.endsWith("/b.html") }, "a file that is served as sent was sent again")

        site.instead = { null }
        assertWhole(first, publish(first))
    }

    /** The first publish, with this file answered for as [answer] says. The run ends with its first attempt. */
    private fun publishOnce(answer: Pair<Int, ByteArray>?): ScriptRun {
        boards.resolve("One").deleteRecursively()
        site.instead = { path -> answer.takeIf { path.endsWith("/a.html") } }
        return publish(first + ("docs/plans/a.html" to "twelve bytes"), variables = mapOf("WAITS" to ""))
    }

    private fun assertNotConfirmed(run: ScriptRun, label: String) {
        assertEquals(1, run.exitCode, "$label:\n${run.output}")
        assertEquals("published site", result(), label)
        assertContains(trouble(), "docs/plans/a.html")
        assertEquals("false [\"docs/plans/a.html\"]", record("\"\\(.complete) \\([.files[] | select(.sha256 == null).path])\""), label)
    }

    @Test
    fun countsAFileWhoseLengthTheSiteDoesNotName() {
        site.withoutLength = { true }
        assertWhole(first + ("docs/plans/a.html" to "twelve bytes"), publishOnce(null))
        assertNotConfirmed(publishOnce(200 to "twelve".toByteArray()), "cut short")
        assertNotConfirmed(publishOnce(200 to ByteArray(0)), "empty")
    }

    @Test
    fun confirmsNoFileTheSiteRefusesToServe() = listOf(404, 403, 503).forEach { status ->
        // The body has the file's own size, so the status alone tells the two apart.
        assertNotConfirmed(publishOnce(status to "twelve bytes".toByteArray()), "$status")
    }

    @Test
    fun takesNoRefusalForAFileThatIsGone() = listOf(403, 503).forEach { status ->
        site.instead = { null }
        boards.resolve("One").deleteRecursively()
        publish(first)
        site.instead = { path -> if (path.endsWith("/b.html")) status to ByteArray(0) else null }
        val run = publish(second, variables = mapOf("WAITS" to ""))
        assertEquals(1, run.exitCode, "$status:\n${run.output}")
        assertEquals("published site", result(), "$status")
        assertContains(trouble(), "docs/plans/b.html")
        assertEquals("false", record(".complete"), "$status")
        assertEquals("null", record(".files[] | select(.path == \"docs/plans/b.html\").sha256"), "$status")

        val removal = remove(variables = mapOf("WAITS" to ""))
        assertEquals(1, removal.exitCode, "$status:\n${removal.output}")
        assertEquals("failed upload", result(), "$status")
        assertContains(trouble(), "docs/plans/b.html")
        assertEquals("false", record(".complete"), "the record went although the site did not show that the files are gone")
    }

    @Test
    fun leavesTheRecordNotCompleteWhenTheSiteFallsSilent() {
        val asked = "GET /boards/One/record.json"
        // Asked once before the first record is sent, and once for that record.
        site.silent = { path -> !path.endsWith("/record.json") || site.asked.count { it.startsWith(asked) } > 2 }
        val run = publish(first, variables = mapOf("WAITS" to ""))
        assertEquals(1, run.exitCode, run.output)
        assertEquals("failed upload", result())
        assertContains(trouble(), "gave no answer")
        assertEquals("false", record(".complete"))
        assertEquals(first.toSortedMap(), standing(boards.resolve("One")), "the site was still answering for the first record")
        site.silent = { false }
        assertWhole(first, publish(first))
    }

    @Test
    fun saysWhichFileIsStillServed() {
        publish(first)
        site.instead = { path -> if (path.endsWith("/b.html")) 200 to "b".toByteArray() else null }
        val run = publish(second)
        assertEquals(1, run.exitCode)
        assertEquals("published site", result())
        assertContains(trouble(), "docs/plans/b.html")
        assertEquals("false", record(".complete"))
        assertEquals("null", record(".files[] | select(.path == \"docs/plans/b.html\").sha256"))
        site.instead = { null }
        assertWhole(second, publish(second))
    }

    @Test
    fun writesTheCompleteRecordOnlyAfterTheLook() {
        val completeAtTheLook = mutableListOf<String>()
        site.instead = { path ->
            if (path == "/boards/One/docs/plans/a.html") completeAtTheLook += record(".complete")
            null
        }
        assertWhole(first, publish(first))
        assertEquals(listOf("false"), completeAtTheLook)
    }

    @Test
    fun stopsWithoutAnAnswerForTheRecord() {
        writePlan("One", "publish", null, "", "/site/boards/", null)
        prepare(runner.work.resolve("copies/One"), first)
        assertEquals(1, upload("One", mapOf("SITE_URL" to "http://127.0.0.1:1")).exitCode)
        assertContains(trouble(), "gave no answer")
        site.instead = { 403 to ByteArray(0) }
        assertEquals(1, upload("One").exitCode)
        assertContains(trouble(), "answered 403")
        assertEquals(emptyList<String>(), server.commands)
    }

    // ---- The record that stands

    @Test
    fun stopsWhenAnotherRecordStandsThanTheRunComparedWith() {
        publish(first)
        prepare(runner.work.resolve("copies/One"), second)
        listOf(null, "0".repeat(64)).forEach { compared ->
            listOf("publish", "remove").forEach { action ->
                writePlan("One", action, compared, "", "/site/boards/", null)
                val run = upload("One")
                assertEquals(1, run.exitCode, run.output)
                assertContains(trouble(), "Something was published after this run compared")
                assertEquals(emptyList<String>(), server.commands)
            }
        }
        assertEquals(1, index(mapOf("index.html" to "x"), "[]", index = "0".repeat(64)).exitCode)
        assertEquals(emptyList<String>(), server.commands)
    }

    @Test
    fun sendsEverythingOverARecordThatIsNone() {
        val hashes = "\"size\": 1, \"sha256\": \"${"0".repeat(64)}\""
        listOf(
            "no JSON",
            """{"complete": true, "files": [{"path": "../../index.html", $hashes}]}""",
            """{"complete": true, "files": [{"path": "docs/../../Two/index.html", $hashes}]}""",
            """{"complete": true, "files": [{"path": "/site/index.html", $hashes}]}""",
            """{"complete": true, "files": [{"path": "record.json", $hashes}]}""",
            """{"complete": true, "files": [{"path": "docs/a\nb", $hashes}]}""",
        ).forEach { text ->
            boards.resolve("One").apply { mkdirs() }.resolve("record.json").writeText(text)
            assertWhole(first, publish(first))
            assertEquals(first.size + 2, stored().size, text)
            boards.resolve("One/record.json").writeText(text)
            val before = standing(boards.resolve("One"))
            assertEquals(1, remove().exitCode, text)
            assertEquals("failed upload", result(), text)
            assertContains(trouble(), "until /site/boards/One/ is deleted on the host")
            assertEquals(emptyList<String>(), server.commands, text)
            assertEquals(before, standing(boards.resolve("One")), text)
            boards.resolve("One").deleteRecursively()
            assertEquals(0, remove().exitCode, text)
            assertEquals("removed null", result(), text)
        }
    }

    // ---- Settings

    private fun assertStops(message: String, copy: String = "One", variables: Map<String, String> = emptyMap()) {
        val run = upload(copy, variables)
        assertEquals(1, run.exitCode, "$copy $variables:\n${run.output}")
        assertContains(run.output, "::error::")
        assertContains(run.output, message)
        assertEquals(emptyList<String>(), server.commands, "$copy $variables")
    }

    @Test
    fun holdsTheLoginToTheRulesOfTheOtherUploads() {
        publish(first)
        writePlan("One", "publish", hash(boards.resolve("One/record.json")), "", "/site/boards/", null)
        listOf("FTP_SERVER", "FTP_USERNAME", "FTP_PASSWORD").forEach { assertStops("must all be set", variables = mapOf(it to "")) }
        assertStops("SPACESHIP_FTP_PROTOCOL", variables = mapOf("FTP_PROTOCOL" to "sftp"))
        listOf("22", "443", "0", "65536", "x", "2 1").forEach { assertStops("SPACESHIP_FTP_PORT", variables = mapOf("FTP_PORT" to it)) }
        assertStops("SPACESHIP_FTP_PORT", variables = mapOf("FTP_PORT" to "22", "FTP_PROTOCOL" to "ftps-legacy"))
        listOf("999", "1.5", "x").forEach { assertStops("SPACESHIP_FTP_TIMEOUT", variables = mapOf("FTP_TIMEOUT" to it)) }
        assertWhole(first, publish(first, variables = mapOf("FTP_PROTOCOL" to "ftp")))
        assertContains(server.commands, "AUTH TLS", "the connection is always encrypted")
    }

    @Test
    fun takesNoOtherFolderForTheBoards() {
        prepare(runner.work.resolve("copies/One"), first)
        listOf("/site/", "/", "", "site/boards/", "/site/boards", "/site/../boards/", "/site//boards/", "/./boards/", "/site/boards/x/").forEach {
            writePlan("One", "publish", null, "", it, null)
            assertStops("Not the boards folder")
        }
    }

    @Test
    fun takesNoNameThatIsNoCopy() {
        listOf("..", ".", "_site", "index.html", "record.json", "record.json.new", "a/b", "a b", "../staging").forEach { name ->
            writePlan(name, "remove", null, "", "/site/boards/", null)
            assertStops("Not the name of a copy", copy = name)
        }
        assertFalse(runner.work.resolve("results").exists(), "a result was written under a name that is none")
    }

    @Test
    fun doesNothingThatIsNotPlanned() {
        prepare(runner.work.resolve("copies/One"), first)
        listOf("none", "keep").forEach { action ->
            writePlan("One", action, null, "", "/site/boards/", null)
            assertStops("Nothing is planned for One")
        }
        writePlan("One", "publish", null, "", "/site/boards/", null)
        assertStops("Nothing is planned for Two", copy = "Two")
    }

    @Test
    fun sendsNothingButTheFoldersOwnFiles() {
        val folder = runner.work.resolve("copies/One")
        writePlan("One", "publish", null, "", "/site/boards/", null)
        listOf("record.json", "other.html", "_site/x.js", "docs/a\u0001b").forEach { path ->
            prepare(folder, first + (path to "x"))
            assertStops("Not a file to publish")
        }
        prepare(folder, first)
        Files.createSymbolicLink(folder.resolve("docs/link").toPath(), siteFolder.resolve("index.html").toPath())
        assertStops("Not a file to publish")
    }
}
