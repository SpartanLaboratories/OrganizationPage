package com.spartanlaboratories.testing.support.boardpages

//region 2. Intended Function
import com.sun.net.httpserver.HttpServer
import org.jsoup.Jsoup
import org.jsoup.nodes.Document
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.net.InetAddress
import java.net.InetSocketAddress
import java.nio.file.Path
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.io.path.Path
import kotlin.io.path.createDirectories
import kotlin.io.path.createTempDirectory
import kotlin.io.path.extension
import kotlin.io.path.isDirectory
import kotlin.io.path.isExecutable
import kotlin.io.path.isRegularFile
import kotlin.io.path.readBytes
import kotlin.io.path.readText
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.junit.jupiter.api.Assumptions.assumeTrue
//endregion

/** Google Chrome without a window, for what only a browser decides. */
object Chrome {
    private val executable: Path? = System.getenv("PATH").orEmpty().split(java.io.File.pathSeparator)
        .filter { it.isNotEmpty() }.map { Path(it, "google-chrome") }.firstOrNull { it.isExecutable() }

    private val types = mapOf("html" to "text/html; charset=utf-8", "js" to "text/javascript", "css" to "text/css")

    /** Skips the running test where Chrome is missing, but fails it on a build server, which has to have it. */
    fun require() {
        if (executable != null) return
        check(System.getenv("CI") == null) { "google-chrome is not on the PATH." }
        assumeTrue(false, "Opening a page needs google-chrome.")
    }

    /**
     * Opens one address of a folder that a server on the loopback address serves as the site would, and lets the
     * page's scripts and timers run out.
     *
     * @param root the folder to serve.
     * @param address the page's path from the root, with a leading slash.
     * @return the page as it then stands.
     * @throws IllegalStateException when Chrome does not end in time, or ends with a failure.
     */
    fun open(root: Path, address: String): Document {
        val threads = Executors.newCachedThreadPool()
        val server = HttpServer.create(InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0)
        server.executor = threads
        server.createContext("/") { exchange ->
            val asked = root.resolve(exchange.requestURI.path.trimStart('/'))
            val file = if (asked.isDirectory()) asked.resolve("index.html") else asked
            val body = if (file.isRegularFile()) file.readBytes() else null
            exchange.responseHeaders.set("Content-Type", types[file.extension] ?: "application/octet-stream")
            exchange.sendResponseHeaders(if (body == null) 404 else 200, body?.size?.toLong() ?: -1)
            body?.let(exchange.responseBody::write)
            exchange.close()
        }
        server.start()
        val work = createTempDirectory("chrome")
        try {
            val url = "http://127.0.0.1:${server.address.port}$address"
            return Jsoup.parse(printed(work, url), url)
        } finally {
            server.stop(0)
            threads.shutdownNow()
            work.toFile().deleteRecursively()
        }
    }

    private fun printed(work: Path, url: String): String {
        val page = work.resolve("page.html")
        val log = work.resolve("log.txt")
        // The page's timers get 20 seconds of their own clock, which runs ahead and stands still while something loads.
        // Loading is broken off after 30 real seconds, and 90 leave room for the start and the end of Chrome itself.
        val process = ProcessBuilder(
            executable.toString(), "--headless=new", "--no-sandbox", "--disable-gpu", "--no-proxy-server", "--no-first-run",
            "--disable-extensions", "--user-data-dir=${work.resolve("profile").createDirectories()}",
            "--virtual-time-budget=20000", "--timeout=30000", "--dump-dom", url,
        ).redirectOutput(page.toFile()).redirectError(log.toFile()).start()
        val finished = process.waitFor(90, TimeUnit.SECONDS)
        if (!finished) process.destroyForcibly().waitFor()
        check(finished && process.exitValue() == 0) { "Chrome did not open $url: ${log.readText().takeLast(2_000)}" }
        return page.readText()
    }
}
