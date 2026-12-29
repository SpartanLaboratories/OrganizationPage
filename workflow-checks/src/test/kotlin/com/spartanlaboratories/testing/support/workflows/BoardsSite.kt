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

    private fun answer(exchange: HttpExchange) = exchange.use {
        val path = exchange.requestURI.path
        asked += "${exchange.requestMethod} ${exchange.requestURI}"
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
            exchange.responseHeaders.set("Content-Length", body.size.toString())
            exchange.sendResponseHeaders(status, -1)
        } else {
            exchange.sendResponseHeaders(status, if (body.isEmpty()) -1 else body.size.toLong())
            exchange.responseBody.write(body)
        }
    }

    override fun close() {
        server.stop(0)
        workers.shutdownNow()
    }
}
