package com.spartanlaboratories.boardpages

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.nio.file.Path
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.Path
import kotlin.io.path.createDirectories
import kotlin.io.path.createParentDirectories
import kotlin.io.path.writeText
import kotlin.system.exitProcess
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.Serializable
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val logger = KotlinLogging.logger {}

private const val USAGE = """Usage:
  board-pages pages --plan <plan.json> --source <folder> --out <folder> --report <pages.json>
  board-pages site --plan <plan.json> --results <folder> --out <folder> --copies <copies.json>"""

/** What the module is asked to do in one start. */
internal sealed interface Command {
    /**
     * Prepare the copies of a run.
     *
     * @property plan the run's plan.
     * @property source the fetched files, one folder for each repository. It may be missing when nothing is published.
     * @property out where the copies go, one folder for each repository.
     * @property report where the counts of what was written go.
     */
    data class Pages(val plan: Path, val source: Path, val out: Path, val report: Path) : Command

    /**
     * Work out which copies stand after a run's uploads, and write the index and the files every page shares.
     *
     * @property plan the run's plan.
     * @property results the folder of the upload results. It may be missing.
     * @property out where the index and `_site/` go.
     * @property copies where the new list of copies goes.
     */
    data class Site(val plan: Path, val results: Path, val out: Path, val copies: Path) : Command
}

/**
 * Reads the command line: a command's name, then its options, each a name and a value, in any order.
 *
 * @param args the arguments the program was started with.
 * @return the command, or the failure when there is no such command, or an option is missing, unknown or given twice.
 */
internal fun command(args: List<String>): Result<Command> = runCatching {
    fun options(vararg names: String): List<Path> {
        val given = args.drop(1).chunked(2)
        require(given.map { it.first() }.sorted() == names.map { "--$it" }.sorted() && given.all { it.size == 2 }) { USAGE }
        return names.map { name -> Path(given.first { it.first() == "--$name" }.last()) }
    }
    when (args.firstOrNull()) {
        "pages" -> options("plan", "source", "out", "report").let { (plan, source, out, report) -> Command.Pages(plan, source, out, report) }
        "site" -> options("plan", "results", "out", "copies").let { (plan, results, out, copies) -> Command.Site(plan, results, out, copies) }
        else -> throw IllegalArgumentException(USAGE)
    }
}

/**
 * Carries out a command. It reads and writes files, and prints nothing but its log.
 *
 * @param command what to do.
 * @return success, also when documents could not be converted, or the failure when a file could not be read or written,
 *   or when the plan contradicts itself.
 */
internal fun run(command: Command): Result<Unit> = when (command) {
    is Command.Pages -> writePages(command)
    is Command.Site -> writeIndex(command)
}

/**
 * The report of `pages`, written as JSON in UTF-8. `limit.sh` reads it: every copy to be sent has to be in it, and the
 * unconverted documents of each go into the plan. The files and bytes `limit.sh` counts for itself.
 */
@Serializable
private data class PagesReport(val copies: List<CopyReport>)

@Serializable
private data class CopyReport(val name: String, val files: Int, val bytes: Long, val unconverted: List<String>)

private fun writePages(command: Command.Pages): Result<Unit> = readPlan(command.plan).mapCatching { plan ->
    val copies = plan.repositories.filter { it.action == Action.PUBLISH }
    logger.info { "Making the pages of ${copies.size} copies." }
    // Made also when there is no copy to write: the workflow packs this folder, and tar fails when it is missing.
    command.out.createDirectories()
    val written = copies.map { copy ->
        val report = writeCopy(copy, plan.made, command.source.resolve(copy.name), command.out.resolve(copy.name)).getOrThrow()
        logger.info { "${copy.name}: ${report.files} files, ${report.bytes} bytes" }
        CopyReport(copy.name, report.files, report.bytes, report.unconverted)
    }
    command.report.createParentDirectories().writeText(planJson.encodeToString(PagesReport(written)))
}

private fun writeIndex(command: Command.Site): Result<Unit> = readPlan(command.plan).mapCatching { plan ->
    val results = readResults(command.results).getOrThrow()
    logger.info { "Writing the index after ${results.size} results." }
    val copies = liveCopiesAfter(plan, results)
    writeCopies(copies, command.copies).getOrThrow()
    writeSite(copies, command.out).getOrThrow()
    logger.info { "The index names ${copies.count { it.commit != null }} copies." }
}

/**
 * The page maker of the boards publish. It turns the boards and documents that the listed repositories commit into the
 * pages under `/boards/` on the site, and it touches neither the site nor GitHub: the workflow's scripts fetch what it
 * reads and upload what it writes.
 *
 * A run starts it for one command and it ends when that is done. `pages` prepares the copies that change, before the
 * run knows whether they fit the size limit; `site` writes the index once the uploads are over. The parts, in the order
 * the work passes through them: [readPlan] reads what the run decided, [writeCopy] makes one repository's folder,
 * [DocumentConverter] makes one document's page, [page] puts the frame around it, [liveCopiesAfter] works out what
 * stands on the site, and [writeSite] writes the index and the files every page shares.
 *
 * It ends with 0 when the command was carried out, 1 when it failed and 2 when the arguments make no command.
 *
 * @param args the command and its options; without them the usage is shown.
 */
fun main(args: Array<String>) {
    val command = command(args.toList()).getOrElse { problem ->
        System.err.println(problem.message)
        exitProcess(2)
    }
    run(command).onFailure { problem ->
        logger.error(problem) { "The command failed." }
        exitProcess(1)
    }
}
