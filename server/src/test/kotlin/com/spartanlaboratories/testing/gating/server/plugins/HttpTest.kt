package com.spartanlaboratories.testing.gating.server.plugins

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.server.plugins.ApiError
import com.spartanlaboratories.server.plugins.configureHttp
import com.spartanlaboratories.server.plugins.configureSerialization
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
 * Gating: `configureHttp`, installed with only the serialization its error answer needs, answers an exception a
 * route throws with 500 and the JSON error body, and leaves exactly one record, at ERROR, on its file's logger.
 */
class HttpTest {
    @Test
    fun configureHttpAnswers500AndLogsTheException() {
        // The name kotlin-logging gives the file-level logger of Http.kt.
        val logger = LoggerFactory.getLogger("com.spartanlaboratories.server.plugins.Http") as Logger
        val appender = ListAppender<ILoggingEvent>().apply { start() }
        logger.addAppender(appender)
        try {
            testApplication {
                application {
                    configureSerialization()
                    configureHttp()
                }
                routing { get("/unhandled-error") { throw IllegalStateException("thrown by the test route") } }
                val response = client.get("/unhandled-error")
                assertEquals(HttpStatusCode.InternalServerError, response.status)
                assertEquals(
                    ApiError("Internal server error"),
                    ApiJson.decodeFromString(ApiError.serializer(), response.bodyAsText()),
                )
            }
        } finally {
            logger.detachAppender(appender)
        }

        val event = appender.list.single()
        assertEquals(Level.ERROR, event.level)
        assertEquals("Unhandled error", event.formattedMessage)
        // The handler receives a copy of the thrown exception under the test JVM, so the cause is compared by
        // class and message, not identity.
        assertEquals(IllegalStateException::class.java.name, event.throwableProxy.className)
        assertEquals("thrown by the test route", event.throwableProxy.message)
    }
}
