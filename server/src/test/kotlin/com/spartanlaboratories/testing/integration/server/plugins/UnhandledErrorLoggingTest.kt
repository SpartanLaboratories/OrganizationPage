package com.spartanlaboratories.testing.integration.server.plugins

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.server.module
import com.spartanlaboratories.server.plugins.ApiError
import com.spartanlaboratories.shared.api.ApiJson
//endregion

//region 2. Intended Function
import io.ktor.client.request.get
import io.ktor.client.statement.bodyAsText
import io.ktor.http.HttpStatusCode
import io.ktor.server.routing.get
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import ch.qos.logback.classic.Level
import ch.qos.logback.classic.Logger
import ch.qos.logback.classic.spi.ILoggingEvent
import ch.qos.logback.core.read.ListAppender
import org.slf4j.LoggerFactory
// 4.3 Testing
import io.ktor.server.testing.testApplication
import kotlin.test.Test
import kotlin.test.assertEquals
//endregion

/**
 * Integration: an exception a route throws is answered 500 with the JSON error body, and reaches the logging
 * backend as one ERROR record that carries the exception and is logged by the server's HTTP setup.
 */
class UnhandledErrorLoggingTest {
    @Test
    fun unhandledErrorIsLoggedAndAnswered500() {
        val root = LoggerFactory.getLogger(Logger.ROOT_LOGGER_NAME) as Logger
        val appender = ListAppender<ILoggingEvent>().apply { start() }
        root.addAppender(appender)
        try {
            testApplication {
                application { module() }
                routing { get("/unhandled-error") { throw IllegalStateException("thrown by the test route") } }
                val response = client.get("/unhandled-error")
                assertEquals(HttpStatusCode.InternalServerError, response.status)
                assertEquals(
                    ApiError("Internal server error"),
                    ApiJson.decodeFromString(ApiError.serializer(), response.bodyAsText()),
                )
            }
        } finally {
            root.detachAppender(appender)
        }

        // The root logger receives other records too, so this one is picked by its message.
        val event = appender.list.single { it.formattedMessage == "Unhandled error" }
        assertEquals(Level.ERROR, event.level)
        // The handler receives a copy of the thrown exception under the test JVM, so the cause is compared by
        // class and message, not identity.
        assertEquals(IllegalStateException::class.java.name, event.throwableProxy.className)
        assertEquals("thrown by the test route", event.throwableProxy.message)
        // The name kotlin-logging gives the file-level logger of Http.kt.
        assertEquals("com.spartanlaboratories.server.plugins.Http", event.loggerName)
    }
}
