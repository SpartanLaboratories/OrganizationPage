package com.spartanlaboratories.server.plugins

//region 2. Intended Function
import io.ktor.http.HttpHeaders
import io.ktor.http.HttpMethod
import io.ktor.http.HttpStatusCode
import io.ktor.server.application.Application
import io.ktor.server.application.install
import io.ktor.server.plugins.compression.Compression
import io.ktor.server.plugins.compression.deflate
import io.ktor.server.plugins.compression.gzip
import io.ktor.server.plugins.cors.routing.CORS
import io.ktor.server.plugins.defaultheaders.DefaultHeaders
import io.ktor.server.plugins.statuspages.StatusPages
import io.ktor.server.response.respond
//endregion

//region 3. Utility / Catch-all
// 3.2 Kotlin
// 3.2.2 Kotlinx extensions
import kotlinx.serialization.Serializable
//endregion

//region 4. Programming Infrastructure and Support
// 4.1 Logging
import io.github.oshai.kotlinlogging.KotlinLogging
//endregion

private val logger = KotlinLogging.logger {}

/**
 * The body of an error answer: a JSON object with one string field, `message`, written with
 * [com.spartanlaboratories.shared.api.ApiJson]. Immutable, so it can be shared between threads.
 *
 * @property message what went wrong, in words fit for whoever made the request.
 */
@Serializable
data class ApiError(val message: String)

/**
 * Installs the server's HTTP behaviour on the application: the `X-Content-Type-Options` and `Referrer-Policy`
 * response headers, gzip and deflate compression, CORS for the origins that `site.corsOrigins` lists (no CORS
 * when it lists none), and the handling of exceptions. A request that ends in one is answered 500 with
 * `{"message":"Internal server error"}`, and the exception is logged at ERROR with the message `Unhandled error`.
 * The record is written on the request's coroutine, before the answer is sent.
 *
 * A response is compressed only when the request's `Accept-Encoding` accepts gzip or deflate.
 *
 * Call it once per application, and install [configureSerialization] too: the JSON error answer needs it.
 *
 * `site.corsOrigins` is a comma-separated list. Spaces around an entry and blank entries are ignored, an origin
 * without a scheme is taken as `https`, and `*` stands for every origin. A listed origin may send `GET`, `HEAD`
 * and `POST` requests, with a `Content-Type` header of any value.
 *
 * Security: `nosniff` stops browsers from guessing a response's content type, and the referrer policy keeps full
 * addresses from other sites. In a browser, a page of another origin can read the server's answers only when
 * `site.corsOrigins` lists that origin. An error answer never carries the exception's details; only the log does.
 */
fun Application.configureHttp() {
    install(DefaultHeaders) {
        header("X-Content-Type-Options", "nosniff")
        header("Referrer-Policy", "strict-origin-when-cross-origin")
    }

    install(Compression) {
        gzip()
        deflate()
    }

    val corsOrigins = environment.config.propertyOrNull("site.corsOrigins")?.getString()
        ?.split(',')
        ?.map { it.trim() }
        ?.filter { it.isNotEmpty() }
        .orEmpty()
    if (corsOrigins.isNotEmpty()) {
        install(CORS) {
            allowMethod(HttpMethod.Get)
            allowHeader(HttpHeaders.ContentType)
            corsOrigins.forEach { origin ->
                // An entry without a scheme is taken as https.
                val (scheme, host) = origin.split("://", limit = 2).let {
                    if (it.size == 2) it[0] to it[1] else "https" to it[0]
                }
                allowHost(host, schemes = listOf(scheme))
            }
        }
    }

    install(StatusPages) {
        exception<Throwable> { call, cause ->
            logger.error(cause) { "Unhandled error" }
            call.respond(HttpStatusCode.InternalServerError, ApiError("Internal server error"))
        }
    }
}
