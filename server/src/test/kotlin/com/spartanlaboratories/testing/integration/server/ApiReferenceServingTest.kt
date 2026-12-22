package com.spartanlaboratories.testing.integration.server

//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.server.module
//endregion

//region 2. Intended Function
import io.ktor.client.request.get
import io.ktor.client.statement.bodyAsText
import io.ktor.http.ContentType
import io.ktor.http.HttpStatusCode
import io.ktor.http.contentType
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import io.ktor.server.testing.ApplicationTestBuilder
import io.ktor.server.testing.testApplication
import kotlin.test.Test
import kotlin.test.assertEquals
import kotlin.test.assertTrue
//endregion

/**
 * Integration: the web distribution packaged on the server's classpath carries the API reference
 * at /docs/api/ and the organization logo, and no longer carries the old favicon; the home page and
 * the bundle reference the logo and the reference link. The bundle also carries the text of both
 * links of the project cards, `View project →` and `API docs →`, and the footer's `Boards` link with
 * the default address that `.github/workflows/publish-docs.yml` gives `DOCS_URL`.
 */
class ApiReferenceServingTest {
    private fun testApp(block: suspend ApplicationTestBuilder.() -> Unit) = testApplication {
        application { module() }
        block()
    }

    /**
     * The address the documents are published to: the default of `DOCS_URL` in
     * `.github/workflows/publish-docs.yml`, at which the publish confirms each upload. Gradle runs a
     * module's tests from the module's folder, so the repository root is one level up.
     *
     * @return the address quoted after `||` on the one line of the workflow that sets `DOCS_URL:`.
     * @throws java.io.FileNotFoundException when the workflow file is not there.
     * @throws IllegalStateException when no line or more than one sets `DOCS_URL:`, or that line has no
     *   quoted default.
     */
    private fun publishedDocumentsAddress(): String {
        val lines = File("../.github/workflows/publish-docs.yml").readLines()
            .filter { it.trimStart().startsWith("DOCS_URL:") }
        val line = checkNotNull(lines.singleOrNull()) { "publish-docs.yml sets DOCS_URL ${lines.size} times." }
        // Takes the single-quoted fallback after `||` in the workflow's `DOCS_URL` expression.
        val quoted = Regex(
            //language=RegExp
            """\|\| '([^']+)'""",
        ).find(line)
        return checkNotNull(quoted) { "publish-docs.yml gives DOCS_URL no quoted default: $line" }.groupValues[1]
    }

    @Test
    fun referenceIndexIsServed() = testApp {
        val response = client.get("/docs/api/")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Text.Html))
        assertTrue(response.bodyAsText().contains("styles/dokka-styles.css"))
    }

    @Test
    fun moduleIndexIsServed() = testApp {
        val response = client.get("/docs/api/shared/index.html")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Text.Html))
        assertTrue(response.bodyAsText().contains("styles/dokka-styles.css"))
    }

    @Test
    fun themeStylesheetIsServed() = testApp {
        val response = client.get("/docs/api/styles/dokka-styles.css")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Text.CSS))
    }

    @Test
    fun logoIsServedInsideTheReference() = testApp {
        val response = client.get("/docs/api/images/spartan-laboratories-logo.png")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Image.PNG))
    }

    @Test
    fun logoIsServedAtTheSiteRoot() = testApp {
        val response = client.get("/spartan-laboratories-logo.png")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Image.PNG))
    }

    @Test
    fun oldSvgFaviconIsNotServed() = testApp {
        assertEquals(HttpStatusCode.NotFound, client.get("/favicon.svg").status)
    }

    @Test
    fun navigationFragmentIsServed() = testApp {
        assertEquals(HttpStatusCode.OK, client.get("/docs/api/navigation.html").status)
    }

    @Test
    fun pageUnderADashPrefixedFolderIsServed() = testApp {
        val response = client.get("/docs/api/shared/com.spartanlaboratories.shared.model/-organization/index.html")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.contentType()!!.match(ContentType.Text.Html))
    }

    @Test
    fun unknownPathUnderTheReferenceIsNotFound() = testApp {
        assertEquals(HttpStatusCode.NotFound, client.get("/docs/api/no-such-page.html").status)
    }

    @Test
    fun theReferenceIsNotUnderTheJsonApi() = testApp {
        assertEquals(HttpStatusCode.NotFound, client.get("/api/docs").status)
    }

    @Test
    fun homePageUsesTheLogoAsFavicon() = testApp {
        val response = client.get("/")
        assertEquals(HttpStatusCode.OK, response.status)
        assertTrue(response.bodyAsText().contains("href=\"spartan-laboratories-logo.png\""))
    }

    @Test
    fun webBundleCarriesTheHeaderLogoAndTheReferenceLink() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        val body = response.bodyAsText()
        assertTrue(body.contains("\"spartan-laboratories-logo.png\""))
        assertTrue(body.contains("\"docs/api/\""))
    }

    @Test
    fun webBundleCarriesTheProjectCardsLinks() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        val body = response.bodyAsText()
        // The bundle keeps the arrow as a literal character, so the header's "API docs", which has none,
        // cannot satisfy the match. The quotes pin each match to a whole string literal.
        assertTrue(body.contains("\"View project →\""))
        assertTrue(body.contains("\"API docs →\""))
    }

    @Test
    fun webBundleCarriesTheFooterBoardsLink() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        // The quotes pin the match to a whole string literal, so a longer string that merely contains the
        // label cannot satisfy it.
        assertTrue(response.bodyAsText().contains("\"Boards\""))
    }

    @Test
    fun webBundleCarriesTheAddressTheDocumentsArePublishedTo() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        // The address is the workflow's default for DOCS_URL, read rather than copied here, so a change to the
        // footer link or to that default alone fails this test; a change to the repository variable that
        // overrides it is not caught. The quotes pin the match to a whole string literal.
        val address = publishedDocumentsAddress()
        assertTrue(
            response.bodyAsText().contains("\"$address\""),
            "web.js has no string literal \"$address\", the DOCS_URL default in publish-docs.yml.",
        )
    }
}
