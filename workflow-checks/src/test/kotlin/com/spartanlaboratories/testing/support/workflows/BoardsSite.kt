package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import com.sun.net.httpserver.HttpExchange
import com.sun.net.httpserver.HttpServer
import java.io.Closeable
import java.io.File
import java.net.InetAddress
import java.net.InetSocketAddress
import java.util.Collections
import java.util.concurrent.Executors
//endregion

/**
 * The website for the time of a test: a web server on the loopback address over a folder. It lists a folder without
 * an `index.html`, answers `301` for a folder's address without its last slash, and `404` for what is not there.
 *
 * @property root the folder it serves.
 */
class BoardsSite(val root: File) : Closeable {
    private val workers = Executors.newFixedThreadPool(8)
    private val server = HttpServer.create(InetSocketAddress(InetAddress.getLoopbackAddress(), 0), 0).apply {
        executor = workers
        createContext("/", ::answer)
        start()
    }

    /** Its address without a slash at the end, as `SITE_URL` holds it. */
    val address: String = "http://127.0.0.1:${server.address.port}"

    /** What it was asked, each as method, path and query. */
    val asked: MutableList<String> = Collections.synchronizedList(mutableListOf())

    /** What it answers in place of what is in the folder: a status and a body for a path, or null for no change. */
    @Volatile
    var instead: (path: String) -> Pair<Int, ByteArray>? = { null }

    /** The paths it gives no answer for: it closes the connection. */
    @Volatile
    var silent: (path: String) -> Boolean = { false }

    /** The paths whose answer breaks off: it names the whole length, sends half of the body and closes the connection. */
    @Volatile
    var breaksOff: (path: String) -> Boolean = { false }

    /** The paths it answers for without naming the length of the body. */
    @Volatile
    var withoutLength: (path: String) -> Boolean = { false }

    private fun answer(exchange: HttpExchange) = exchange.use {
        val path = exchange.requestURI.path
        asked += "${exchange.requestMethod} ${exchange.requestURI}"
        if (silent(path)) return@use
        val file = root.resolve(path.trimStart('/'))
        val folder = path.endsWith("/")
        val (status, body) = instead(path) ?: when {
            file.isDirectory && folder -> 200 to (file.resolve("index.html").takeIf { it.isFile }?.readBytes() ?: "a listing".toByteArray())
            file.isDirectory -> 301 to ByteArray(0)
            file.isFile && !folder -> 200 to file.readBytes()
            else -> 404 to "nothing here".toByteArray()
        }
        // The server sends no length of its own for HEAD.
        if (exchange.requestMethod == "HEAD") {
            if (!withoutLength(path)) exchange.responseHeaders.set("Content-Length", body.size.toString())
            exchange.sendResponseHeaders(status, -1)
        } else {
            // A length of 0 asks for a body in chunks, and -1 for none.
            exchange.sendResponseHeaders(status, if (withoutLength(path)) 0 else if (body.isEmpty()) -1 else body.size.toLong())
            exchange.responseBody.write(body, 0, if (breaksOff(path)) body.size / 2 else body.size)
            exchange.responseBody.flush()
        }
    }

    override fun close() {
        server.stop(0)
        workers.shutdownNow()
    }
}
