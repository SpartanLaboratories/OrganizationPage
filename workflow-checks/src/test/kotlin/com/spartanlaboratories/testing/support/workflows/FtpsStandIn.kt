package com.spartanlaboratories.testing.support.workflows

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.BufferedReader
import java.io.Closeable
import java.io.File
import java.net.InetAddress
import java.net.ServerSocket
import java.net.Socket
import java.nio.file.Files
import java.nio.file.Path
import java.nio.file.StandardCopyOption.REPLACE_EXISTING
import java.security.KeyStore
import java.util.Collections
import javax.net.ssl.KeyManagerFactory
import javax.net.ssl.SSLContext
import javax.net.ssl.SSLSocket
// 3.2 Kotlin
// 3.2.1 Standard library
import kotlin.concurrent.thread
import kotlin.io.path.createTempDirectory
import kotlin.io.path.isDirectory
import kotlin.io.path.outputStream
//endregion

/** What the server does with one command in place of carrying it out. */
sealed interface Fault {
    /**
     * It answers with an error.
     *
     * @property reply the whole line, its code first.
     */
    data class Refusal(val reply: String) : Fault

    /** It closes the connection. */
    data object Cut : Fault
}

/**
 * An FTP server over TLS on the loopback address, for one folder and any login. It knows the commands the uploader may
 * send and no other, and relative paths start at the folder's root. Each closing of it frees its port.
 *
 * @param root the folder the login sees as `/`.
 */
class FtpsStandIn(private val root: Path) : Closeable {
    private val tls = SSLContext.getInstance("TLS").apply {
        val managers = KeyManagerFactory.getInstance(KeyManagerFactory.getDefaultAlgorithm())
        managers.init(keys, PASSWORD.toCharArray())
        init(managers.keyManagers, null, null)
    }
    private val door = ServerSocket(0, 50, InetAddress.getLoopbackAddress())

    /** The port it listens on. */
    val port: Int get() = door.localPort

    /** Every command it was sent, oldest first, the password left out. */
    val commands: MutableList<String> = Collections.synchronizedList(mutableListOf())

    /** What it does to a command, or null to carry it out. Asked for each command as it arrives. */
    @Volatile
    var fault: (command: String) -> Fault? = { null }

    init {
        thread(isDaemon = true) {
            while (!door.isClosed) {
                val visitor = runCatching { door.accept() }.getOrNull() ?: break
                // A visitor that hangs up in the middle is an ordinary case here.
                thread(isDaemon = true) { visitor.use { runCatching { serve(it) } } }
            }
        }
    }

    private fun secured(plain: Socket): SSLSocket =
        (tls.socketFactory.createSocket(plain, null, plain.port, true) as SSLSocket).apply {
            useClientMode = false
            startHandshake()
        }

    private fun at(path: String): Path = root.resolve(path.trimStart('/'))

    private fun serve(visitor: Socket) {
        var line: Socket = visitor
        var input: BufferedReader = line.getInputStream().bufferedReader()
        fun say(reply: String) = line.getOutputStream().run {
            write("$reply\r\n".toByteArray())
            flush()
        }
        fun done(reply: String, change: () -> Unit) = say(if (runCatching(change).isSuccess) reply else "550 not done")
        var passive: ServerSocket? = null
        var from: Path? = null
        say("220 stand-in")
        while (true) {
            val command = input.readLine() ?: return
            val verb = command.substringBefore(' ')
            val argument = command.substringAfter(' ', "")
            commands += if (verb == "PASS") "PASS" else command
            when (val planned = fault(command)) {
                is Fault.Refusal -> {
                    say(planned.reply)
                    continue
                }
                Fault.Cut -> return
                null -> Unit
            }
            when (verb) {
                "AUTH" -> {
                    say("234 go on")
                    line = secured(line)
                    input = line.getInputStream().bufferedReader()
                }
                "USER" -> say("331 password?")
                "PASS" -> say("230 in")
                "FEAT" -> say("211 none")
                "PBSZ", "PROT", "TYPE", "STRU", "OPTS" -> say("200 fine")
                "EPSV" -> {
                    passive?.close()
                    passive = ServerSocket(0, 1, InetAddress.getLoopbackAddress())
                    say("229 here (|||${passive.localPort}|)")
                }
                "STOR" -> {
                    val file = runCatching { at(argument).outputStream() }.getOrNull()
                    if (file == null) {
                        say("553 cannot be written")
                        continue
                    }
                    say("150 send")
                    file.use { out -> passive!!.accept().use { plain -> secured(plain).use { it.inputStream.copyTo(out) } } }
                    say("226 taken")
                }
                "MKD" -> done("257 made") { Files.createDirectory(at(argument)) }
                "DELE" -> done("250 deleted") { require(!at(argument).isDirectory()); Files.delete(at(argument)) }
                "RMD" -> done("250 removed") { require(at(argument).isDirectory()); Files.delete(at(argument)) }
                "RNFR" -> {
                    from = at(argument)
                    say("350 to?")
                }
                "RNTO" -> done("250 renamed") { Files.move(from!!, at(argument), REPLACE_EXISTING) }
                "QUIT" -> {
                    say("221 bye")
                    return
                }
                else -> say("502 unknown")
            }
        }
    }

    override fun close() = door.close()

    private companion object {
        const val PASSWORD = "stand-in"

        /** A key and a certificate nobody trusts, made once for all servers of a test run. */
        val keys: KeyStore by lazy {
            val folder = createTempDirectory("ftps-stand-in").toFile()
            val file = folder.resolve("keys.p12")
            val keytool = File(System.getProperty("java.home"), "bin/keytool").path
            val process = ProcessBuilder(
                keytool, "-genkeypair", "-keyalg", "EC", "-alias", "stand-in", "-dname", "CN=localhost", "-validity", "2",
                "-storetype", "PKCS12", "-storepass", PASSWORD, "-keystore", file.path,
            ).redirectErrorStream(true).start()
            val output = process.inputStream.bufferedReader().readText()
            check(process.waitFor() == 0) { "keytool made no key: $output" }
            KeyStore.getInstance("PKCS12").apply { file.inputStream().use { load(it, PASSWORD.toCharArray()) } }
                .also { folder.deleteRecursively() }
        }
    }
}
