# Plan: link the published boards from the site footer

- **Covers:** SpartanLaboratories/OrganizationPage#14, "Link the published boards from the site footer".
- **Architecture:** none; a single self-contained change inside the `web` module.
- **Branch:** `feat/issue-14-link-boards-from-footer`, cut from `main` at `c4baa2e`.
- **Status:** planning only. The build's version (0.1.0) does not move: nothing is published from this repository.

The site footer gains a `Boards` link to the documents landing page, https://spartanlaboratories.org/OrganizationPage/docs/, which indexes the organization work board, the repository work board and the state boards. The link shares a row with the copyright line and opens in a new tab.

## 1. Requirements

1. The footer has one new link, labelled `Boards`, to `https://spartanlaboratories.org/OrganizationPage/docs/`. The trailing slash is part of the address: without it the host answers 301.
2. The link carries that full address, held in one named constant in `web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`, beside `SiteFooter`. The footer link uses the constant. The one link therefore reaches the one published copy from production, from staging (`/staging/`), from the site the Ktor server serves (`./gradlew :server:run`, or the full-stack shape in the README) and from the frontend dev server.
3. The constant and the documents publish name the same address. An integration test reads the default of `DOCS_URL` from `.github/workflows/publish-docs.yml` and checks that the served bundle carries it, so a change to the constant or to that default alone fails the build. The test holds no copy of the address of its own.
4. The link opens in a new tab, drawn with the existing `ExternalLink` (`target="_blank"`, `rel="noopener noreferrer"`), as every other link of the site to a full address is.
5. The label and the address live in `web`, in `Layout.kt`, as the header's `API docs` link does. `shared` (the copy in `OrganizationContent.kt`, the `Organization` model and `/api/organization`), `server`'s code and the deployment do not change; `server/build.gradle.kts` gains only the workflow file as an input of the server's tests (6.4).
6. The copyright line and the link share one row, the link after the line. Where the two do not fit on one line, the link wraps onto a line of its own. The link takes the look of the page's other text links, those of the cards: the accent colour, semibold, an underline on hover only, at the footer's 14 px. It reads as a link without being hovered. At 1280, 700, 390 and 320 px the footer shows one row where both fit and the link on its own line where they do not, and nothing overflows or is clipped.
7. Scope is this one link. The header, the project cards, the contact section, `docs/index.html`, `docs/DEPLOYMENT.md`, `README.md` and the workflows do not change. `CHANGELOG.md` gains an `Added` entry (section 7).
8. Integration tests read the served bundle for the label and for the address (requirement 3). How the footer draws the link, the new tab, the layout and the link's accessibility (that it reads as a link without hovering, its focus ring, its contrast) are checked by eye on the built page and on staging (section 8).
9. Done means the build and the tests pass, and the change has been staged and viewed there at desktop and phone widths, with the link confirmed to reach the landing page from staging and from the server-served page. Production follows the repository's normal path (`docs/DEPLOYMENT.md`).

## 2. Current state

Baseline `main` at `c4baa2e`. `OrganizationPage CI` passed on that commit (push, 2026-12-21, read with `gh run list`), so the tree builds and its tests pass.

- **The footer.** `SiteFooter(name)` (`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt:76-83`) draws `Footer(footer) > Div(container) > Text("© <year> $name. Built with Kotlin, Ktor and Compose HTML.")`. `App.kt:31` calls it. None of `Layout.kt`'s declarations carries KDoc except `PageSection` (line 19).
- **The header, for comparison.** `SiteHeader` (`Layout.kt:28-46`) puts `Div({ classes(AppStylesheet.container, AppStylesheet.headerInner) })` around a brand and a `Nav`. Its `API docs` link is relative on purpose (`Layout.kt:41-42`): it points at the API reference that ships inside the site.
- **External links.** `ExternalLink(href, vararg classNames, content)` (`Layout.kt:67-74`) draws an `A` with `target="_blank"` and `rel="noopener noreferrer"`. Every link of the site to a full address goes through it (`web/.../components/Sections.kt:94,108,132`); in-page anchors, `mailto:` and the header's relative `API docs` are plain anchors.
- **Styles** (`web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt`). `container` (45-52): 1080 px wide at most, 24 px side padding, 16 px at 640 px and below. `headerInner` (63-69): a flex row, centred, space between, 16 px gap. `navLink` (105-110): muted, 15 px, no underline, the text colour on hover. `cardBody` (235-239): muted. `cardLink` (241-245): semibold, no underline, an underline on hover, its colour left to the global `a` style; every text link of the cards uses it (`web/.../components/Sections.kt:94,108,146`). `cardLinks` (247-252): a wrapping flex row with `gap(8.px, 20.px)`, the two-value gap that Compose HTML 1.12.1 has. `footer` (281-286): 32 px vertical padding, 14 px, muted, a top border. The global `a` style (33-35) gives every anchor the accent colour, inside the muted footer too; `a:focus-visible` (36-39) draws the focus ring for every anchor, a 2 px accent outline 3 px out. `Palette` (5-13) holds the page background `#0b1120`, the text colour `#e2e8f0`, the muted `#94a3b8` and the accent `#f59e0b`. The footer sets no background of its own, so it sits on the page's.
- **Hosting** (`docs/DEPLOYMENT.md`, Hosting table at lines 138-140; Policy rule 10, in `CLAUDE.md` and `docs/DEPLOYMENT.md`). Production is at the site root, staging at https://spartanlaboratories.org/staging/, and the documents at https://spartanlaboratories.org/OrganizationPage/docs/. The documents are published from `docs/` on `main` only and never appear under `/staging/`. `/docs/` at the site root is the API reference folder, not the documents. Checked with `curl` on 2026-12-21: `/OrganizationPage/docs/` answers 200, `/OrganizationPage/docs` answers 301 to it, `/staging/OrganizationPage/docs/` answers 404, and `/docs/` answers 200 with the host's directory listing of the API reference folder.
- **The landing page.** `docs/index.html:17-19` links the organization work board, the repository work board and the state boards.
- **The publish workflow.** `.github/workflows/publish-docs.yml:24-25` defaults `DOCS_REMOTE_DIR` and `DOCS_URL` to that folder and that address, line 25 reading `DOCS_URL: ${{ vars.SPACESHIP_DOCS_URL || 'https://spartanlaboratories.org/OrganizationPage/docs/' }}` under `env:`; no other line of the file starts with `DOCS_URL:`. Each publish confirms its upload at `DOCS_URL`: it fetches `publish-info.json` from there and fails unless that is the file it uploaded (`publish-docs.yml:116-133`), so the default address is the one the documents are served at. The repository sets neither `SPACESHIP_DOCS_REMOTE_DIR` nor `SPACESHIP_DOCS_URL` (`gh variable list`, 2026-12-21). A fixed address in the bundle does not follow those variables.
- **Serving.** The server serves only the jar's `static` folder (`server/src/main/kotlin/com/spartanlaboratories/server/routes/Routing.kt:15-21`): the web distribution with the API reference in it, not the documents. The dev server (`:web:jsBrowserDevelopmentRun`, port 3000) serves the web resources and proxies `/api`.
- **The bundle tests.** `server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt` (integration set): class KDoc at 15-20; `webBundleCarriesTheHeaderLogoAndTheReferenceLink` at 98-105 matches `"\"docs/api/\""`; `webBundleCarriesTheProjectCardsLinks` at 107-116 matches quoted string literals, and its comment says why the quotes are there. `server/build.gradle.kts` registers `integrationTest` (62-69), which runs the `testing.integration` package alone; `test` runs every server test. The server's `processResources` packages the web production distribution, so the server's tests build the bundle and the API reference (Dokka runs with `failOnWarning`). Beyond their classpath, which carries the packaged site, the server's test tasks take no input from the repository.
- **Tests that read the workflows.** `workflow-checks` reads `.github/workflows/deploy-spaceship.yml` as text, relative to the module's folder, which Gradle runs a module's tests from (`workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/support/workflows/DeployWorkflow.kt:5-20`). Its build declares the workflows folder an input of its test tasks, its comment saying that without it Gradle would treat a changed workflow as up to date and skip them (`workflow-checks/build.gradle.kts:15-21`). Gradle reports a test task up to date, and skips it, when its declared inputs have not changed; with the build cache on (`gradle.properties:2`) it can take the task's result from the cache instead. A test that reads a file Gradle does not know of therefore does not run again when only that file changes.
- **Test sources.** `web` has no test source set, no test task and no browser test setup. `shared` runs its tests on the JVM and on Node (`shared/build.gradle.kts:10-17`), and its per-set tasks, `gatingTest` and `componentTest` (`shared/build.gradle.kts:29-41`), run the JVM side. `web` targets JavaScript alone, in the browser, and declares only `jsMain` dependencies (`web/build.gradle.kts:9-39`).
- **Precedent.** `docs/plans/13-project-api-docs-links/plan.md` is the same kind of change (a link row in `web`, a bundle test) and measured the layout in headless Chrome at 1280, 700, 390 and 320 px.

## 3. Assumptions

- **The documents stay at `https://spartanlaboratories.org/OrganizationPage/docs/`.** If they move by a change to `DOCS_URL`'s default, the address check fails until the constant follows. If they move any other way, the link is dead until the constant changes, and no check notices (section 9).
- **The publish workflow's variables stay unset.** If `SPACESHIP_DOCS_URL` or `SPACESHIP_DOCS_REMOTE_DIR` were set, the documents would be published or confirmed elsewhere while the link keeps the default, and the address check, which reads the workflow file, would not see it; the constant would change with them.
- **The footer's text is about 70 characters at 14 px**, so the row is expected to hold the link at 1280 and 700 px and to wrap it at 390 and 320 px. This is an estimate from the text length, not a measurement. The requirement does not depend on it: where the two fit they share a line, and where they do not the link wraps. S2 records what is seen.
- **The widths seen on one machine's fonts** differ by a few pixels elsewhere; the row wraps rather than overflows whatever the font.

## 4. Non-goals

- A test source set for `web`, on Node or in a browser, which is #76's. The footer's gating and nonfunctional tests are deferred to it (section 8). Until then the integration tests pin the label and the address in the served bundle, and the layout and the link's accessibility are checked by eye.
- An automated check that the published address still answers.
- Reading the address from the documents publish's variables at build time.
- A check of the repository variables `SPACESHIP_DOCS_URL` and `SPACESHIP_DOCS_REMOTE_DIR`. They live in the repository's settings, not in its files, and the address check reads the workflow file only.
- KDoc on the file's other public declarations, which have none today: only what this change writes or changes carries KDoc.
- A link from the header, the project cards or the contact section, and any change to `docs/index.html`, `docs/DEPLOYMENT.md` or `README.md`.
- The neighbouring issues: #67 (contact card email off a narrow screen), #68 (header navigation shrinking on a phone), #75 (`staging.spartanlaboratories.org` does not lead to the staging site), #34 (import grouping in every Kotlin file), and #12 and #58 (the untracked `kotlin-js-store/yarn.lock` a local JS build leaves).

## 5. Design

The footer is responsible for the copyright line and for pointing at where the organization's boards are published. The change adds no seam: one private constant, a new body for `SiteFooter`, and two new public members of `AppStylesheet`, which are public like the stylesheet's others; on the test side, two bundle tests, a private helper and one test input. `web` is an application module that publishes no library API, so no stability tier applies. The link attaches to the documents publish only by the address it names, and the address check reads the workflow without changing it; nothing in the deployment changes.

### 5.1 The address

The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`, held in a private constant `BOARDS_URL` in `Layout.kt`. The documents are published once, outside the site, and the same copy is wanted from every place the site runs. Each shorter form is ruled out by what it does somewhere:

- **A relative address**, as the header's `API docs` link is, resolves against the page it is on. `OrganizationPage/docs/` reaches the landing page from production, but from staging it asks for `/staging/OrganizationPage/docs/`, which answers 404, because the documents are not published under the staged site; `docs/` is the API reference folder in both places.
- **A host-relative address** (`/OrganizationPage/docs/`) works on production and on staging, which share a host, but not from the page the Ktor server serves on `localhost:8080` or from the dev server on port 3000: there it asks the local server for a path that it does not serve.
- **`/staging/`-aware addresses** would need the bundle to know where it is deployed, which it does not, and `/staging/OrganizationPage/docs/` answers 404 anyway.

The full address reaches the one published copy from all four places. A page on staging, on the server or on the dev server therefore links to production's documents by design: the boards exist once, and a staged site has no copy of them. A comment on the constant says why it is a full address.

The address is also `DOCS_URL`'s default in `.github/workflows/publish-docs.yml:25`, where the documents publish shows it and confirms each upload at it. A test keeps the two copies in step: it reads that default from the workflow file and checks that the served bundle carries it as a string literal, so a change to the constant or to the default alone fails the build (6.4). It holds no copy of the address of its own, so the address is written in two places only, the constant and the workflow's default. The check sits with the server's bundle tests, not with the workflows' tests in `workflow-checks`:

- **It checks what a reader follows.** It looks at the address the built bundle carries, not at how the constant is written in `Layout.kt`. A check in `workflow-checks` would have to find the constant in Kotlin source text, so a rename or a move that changes nothing a reader sees would fail it, and it would tie that module, whose tests need none of the site's build, to `web`'s sources.
- **It costs a slower run.** It runs where the server's tests run, after the production bundle is built, as the bundle tests already do.
- **Gradle must know of the workflow file.** The server's test tasks take it as an input, as `workflow-checks` takes the workflows folder for its own tests (6.4). Without that, a change to the workflow alone would leave the tasks up to date, or take their result from the build cache, and the check would not run.

### 5.2 The link and the footer row

- **Placement.** The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68).
- **The new tab.** The link is drawn with `ExternalLink`, so it opens in a new tab with `rel="noopener noreferrer"` as every other link to a full address of the site does. A plain same-tab anchor would be the one link of the site to a full address that replaces the page, and the landing page's own link back leads to production's home page, not to the staged or server-served page the reader came from.
- **The row.** The footer's inner `Div` takes a new class `footerInner` next to `container`, as the header's inner `Div` takes `headerInner`. It is a wrapping flex row with `gap(8.px, 20.px)`, the pattern `cardLinks` uses. The copyright text moves into a `Span`, so it is one flex item that wraps its own text and the link is the second item. On a screen too narrow for both, the link moves to a line of its own, 8 px below.
- **The look.** The new class `footerLink` gives the link the look of the cards' links (`cardLink`): the accent colour the global `a` style gives every anchor, semibold, no underline at rest and an underline on hover. It sets no font size, so the link keeps the footer's 14 px. The footer keeps its own style as it is, and the focus ring comes from the global `a:focus-visible` rule.
  - The page's other text links, all of them on the cards, read as links by their accent colour and their weight, and the footer's link reads the same way, at every width and without hovering. A phone has no hover, so the look at rest is the one that counts.
  - The header's look, muted with no underline, does not carry over. The header's links read as links because they sit in the navigation bar; in the footer the same look leaves `Boards` reading as the last word of the copyright line.
  - Against the muted copyright text the accent differs more in hue than in lightness (about 1.2:1), so a reader who cannot tell the two hues apart tells the link by its weight.
  - A muted link underlined at rest would read as a link too, but no other link of the page is underlined at rest. The text colour at rest differs from the muted text by about 2.1:1, too little to set the link apart without a second cue.

### 5.3 Failures and logging

Nothing in the site can fail or log. The address and the label are constants, `SiteFooter` reads only its argument and the clock, and there is no `Result`, no exception and no event to record. A dead address is a content fault outside this repository, not a failure of this code (section 9). In the tests, the address check's helper throws when the workflow file is missing or its `DOCS_URL:` line is not in the form it reads, which fails the test with a message naming what it found (6.4).

## 6. File-by-file changes

### 6.1 The constant and the footer: `Layout.kt`

`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`: add the constant directly above `SiteFooter`, and replace `SiteFooter`. Add the import `org.jetbrains.compose.web.dom.Span`, between `Section` and `Text`.

```kotlin
// The full address, not a relative one: the documents are published once, outside the site, so the
// same address serves production, staging and the site the Ktor server serves.
private const val BOARDS_URL = "https://spartanlaboratories.org/OrganizationPage/docs/"

/**
 * The page footer: the copyright line for [name], then a `Boards` link to the published state and
 * work boards, which opens in a new tab.
 *
 * @param name the organization's name, shown in the copyright line.
 */
@Composable
fun SiteFooter(name: String) {
    Footer({ classes(AppStylesheet.footer) }) {
        Div({ classes(AppStylesheet.container, AppStylesheet.footerInner) }) {
            Span { Text("© ${Date().getFullYear()} $name. Built with Kotlin, Ktor and Compose HTML.") }
            ExternalLink(BOARDS_URL, AppStylesheet.footerLink) { Text("Boards") }
        }
    }
}
```

Signature: unchanged (`@Composable fun SiteFooter(name: String)`), so `App.kt:31` does not change. Nothing returns a `Result` or throws. The constant is `private const`, immutable and not part of any consumer's reach. Nothing else in the file changes.

### 6.2 The footer styles: `AppStylesheet.kt`

`web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt`: add two members directly after `footer` (the last member of the object), so the footer's styles stay together. `org.jetbrains.compose.web.css.*` is already imported.

```kotlin
    /**
     * The footer's content row: the copyright line, then the boards link, which wraps onto a line of
     * its own when the two do not fit.
     */
    val footerInner by style {
        display(DisplayStyle.Flex)
        flexWrap(FlexWrap.Wrap)
        gap(8.px, 20.px)
    }

    /**
     * The footer's link, in the look of the cards' links (`cardLink`): the accent colour every anchor
     * takes, semibold, and underlined on hover.
     */
    val footerLink by style {
        fontWeight(600)
        property("text-decoration", "none")
        self + hover style { property("text-decoration", "underline") }
    }
```

`footerLink` sets no colour: the global `a` style gives the link the accent, as it does the cards' links. It repeats `cardLink`'s three rules rather than reusing that class, so the footer has a class of its own, as the header's links (`navLink`), the cards' links and the buttons have theirs, and either look can change without the other. `footer` itself does not change. The two members are immutable `val`s built at start-up; the stylesheet is touched only from the composition's thread.

### 6.3 The label test: `ApiReferenceServingTest.kt`

`server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt`: add the test after `webBundleCarriesTheProjectCardsLinks`, in the shape of the two above it:

```kotlin
    @Test
    fun webBundleCarriesTheFooterBoardsLink() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        // The quotes pin the match to a whole string literal, so a longer string that merely contains the
        // label cannot satisfy it.
        assertTrue(response.bodyAsText().contains("\"Boards\""))
    }
```

The address is not written in this test: the address check (6.4) reads it from the documents publish. The class KDoc's last sentence becomes: "The bundle also carries the text of both links of the project cards, `View project →` and `API docs →`, and the footer's `Boards` link with the address that `.github/workflows/publish-docs.yml` publishes the documents to."

### 6.4 The address check: `ApiReferenceServingTest.kt` and `server/build.gradle.kts`

In `ApiReferenceServingTest.kt`, add the import `java.io.File`, between `io.ktor.server.testing.testApplication` and `kotlin.test.Test`, and add the helper directly after `testApp`:

```kotlin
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
        val quoted = Regex("""\|\| '([^']+)'""").find(line)
        return checkNotNull(quoted) { "publish-docs.yml gives DOCS_URL no quoted default: $line" }.groupValues[1]
    }
```

Add the test directly after `webBundleCarriesTheFooterBoardsLink` (6.3):

```kotlin
    @Test
    fun webBundleCarriesTheAddressTheDocumentsArePublishedTo() = testApp {
        val response = client.get("/web.js")
        assertEquals(HttpStatusCode.OK, response.status)
        // The address is read from the documents publish rather than copied here, so a change to the footer
        // link or to the publish alone fails this test. The quotes pin the match to a whole string literal.
        val address = publishedDocumentsAddress()
        assertTrue(
            response.bodyAsText().contains("\"$address\""),
            "web.js has no string literal \"$address\", the DOCS_URL default in publish-docs.yml.",
        )
    }
```

In `server/build.gradle.kts`, add at the end of the file, after the `integrationTest` registration:

```kotlin
// ApiReferenceServingTest reads the documents' address from the documents publish workflow, so
// that file is a test input: without this, Gradle would treat a changed workflow as up to date and
// skip the tests.
tasks.withType<Test>().configureEach {
    inputs.file(rootDir.resolve(".github/workflows/publish-docs.yml"))
        .withPathSensitivity(PathSensitivity.RELATIVE)
        .withPropertyName("docsPublishWorkflow")
}
```

The helper holds no state: it reads the file when it is called, and only the address test calls it, so the class's other tests do not depend on the file. `withType<Test>().configureEach` reaches both `test` and `integrationTest`; the form is the one `workflow-checks/build.gradle.kts:15-21` uses, which the configuration cache (`gradle.properties:4`) already accepts. `BOARDS_URL` stays private to `web`: the server's tests do not compile against `web`, and the check reads the bundle the build made instead. The workflow file does not change.

`CHANGELOG.md` gains its entry with the change's documentation (section 7).

## 7. Documentation impact

Of the four levels of the organization's [documentation page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md):

- **Level 1, inline:** KDoc on `SiteFooter` (6.1), on `footerInner` and `footerLink` (6.2), on the test helper `publishedDocumentsAddress` (6.4) and the class KDoc of `ApiReferenceServingTest` (6.3); a line comment on `BOARDS_URL` (6.1) saying why the address is a full one, and one on the server's test input (6.4) saying why the workflow file is one. The part touched is the API contract and interface boundary: `SiteFooter`'s KDoc states what the footer draws and its one parameter.
- **Level 2, the API reference:** the build regenerates it, and it gains `SiteFooter`'s description and the two styles. `BOARDS_URL` is private and not in it. Dokka runs with `failOnWarning`; the KDoc above holds no link that can fail to resolve except `[name]`, a parameter reference.
- **Level 3:** `CHANGELOG.md`, under `## [Unreleased]`, `### Added`, as the last item of the list: "`Boards` link in the site footer, to the published state and work boards at https://spartanlaboratories.org/OrganizationPage/docs/. It opens in a new tab and leads to the same address from production, staging and the site the server serves." The landing page `docs/index.html`, `README.md` and `docs/DEPLOYMENT.md` do not change. The organization's [README and CHANGELOG page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/readme-changelog.md) has a README follow a new command, endpoint, module, dependency, build or run step, and this change makes none: the server's new test input changes no command. The hosting those documents describe is unchanged.
- **Level 4:** `web`'s state board and this issue's work board are brought up to date when the change lands, as for every change; no file of theirs is edited by hand in this change. The boards are also what the link points at.

## 8. Test plan

Each set of the organization's [testing page](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md), and what it holds for this change:

| Set | Test | Module and path | What it holds |
|---|---|---|---|
| gating | Deferred to #76 | — | `web` has no test source set yet; until it has one, the integration tests below pin the label and the address (see **Gating, deferred to #76**) |
| component | none | — | Nothing of this change to isolate: the link is fixed and has no branch. The footer's one outside call, the clock read for the copyright year, is as it was before this change |
| integration | `ApiReferenceServingTest.webBundleCarriesTheFooterBoardsLink` (new) | `server`, `server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt` | The served `/web.js` answers OK and contains the string literal `"Boards"` |
| integration | `ApiReferenceServingTest.webBundleCarriesTheAddressTheDocumentsArePublishedTo` (new) | the same file | The served `/web.js` answers OK and contains, as a string literal, the default of `DOCS_URL` read from `.github/workflows/publish-docs.yml` (see **The address check**) |
| integration | The class's other tests | the same file | Unchanged; they run with them and show the bundle and the API reference still build and serve |
| deterministic | none | — | No function maps an input to an output: `SiteFooter` reads the clock, and the two styles are declarations |
| e2e | none | — | No flow crosses the stack: the link leaves the site for documents published apart from it |
| nonfunctional | By hand; the automated test is deferred to #76 | the built page (S2) and the staged site (section 11) | See **Nonfunctional, by hand until #76** |
| uat | The staged site, viewed by a person | https://spartanlaboratories.org/staging/ | Section 11 |

**Gating, deferred to #76.** A gating test of the footer needs a test source set and a test task in `web`, which has neither, and a page to draw the footer in, to check what it draws: `shared`'s per-set tasks run on the JVM, which `web` does not target. These are #76's (non-goal), and the footer's gating test is deferred to it ([consequences, follow-ups](consequences.md#follow-ups)). Until then the integration tests pin the label and the address in the served bundle. S2 runs them with the server's other tests before the work is committed, a run slower than a gating test, because it builds the production bundle and the API reference first.

**The address check.** `webBundleCarriesTheAddressTheDocumentsArePublishedTo` holds the constant and the documents publish together (5.1). It fails when either side changes alone: a new `BOARDS_URL` leaves the bundle without the workflow's address, and a new `DOCS_URL` default asks for an address the bundle does not carry. The server's test tasks take the workflow file as an input (6.4), so a change to the workflow alone runs them again rather than finding them up to date. S2 changes each side alone once, in the working tree, to see the check fail and the task run. It reads the workflow file, not the repository's variables, so setting `SPACESHIP_DOCS_URL` or `SPACESHIP_DOCS_REMOTE_DIR` passes it unnoticed (non-goal).

**Runs.** `./gradlew :server:test` runs the server's tests, whose `processResources` builds the production bundle and the API reference first. `./gradlew :server:integrationTest` runs the integration set alone, the address check included, and is enough while iterating. `shared` and `workflow-checks` are untouched, no file of theirs changing (S2's `git status` shows it), so their tests are not run for this change. CI runs the whole build on the pull request.

**Checked by eye.** The bundle tests prove that the label and the address are in the bundle, not that the footer draws them, that the link opens in a new tab, or how the row lays out at each width. `web` has no browser test setup (non-goal), so these are viewed on the built page (S2) and on staging (section 11), together with the checks below.

**Nonfunctional, by hand until #76.** The automated test of the link's `target`, `rel` and weight is deferred to #76 with the gating test ([consequences, follow-ups](consequences.md#follow-ups)). Until then these are checked by hand:

- **Read as a link.** At each width, `Boards` can be told to be a link without hovering it, by its accent colour and its weight (5.2); a phone has no hover.
- **Focus.** Tabbing to the link with the keyboard draws the focus ring around it.
- **The new tab.** In the browser's developer tools, the link's element carries `target="_blank"` and `rel="noopener noreferrer"`, from `ExternalLink`.
- **Contrast.** Computed from the stylesheet's colours, not measured on the page: the link's accent `#f59e0b` on the page background `#0b1120` is about 8.8:1, above the 4.5:1 that WCAG 2.1 AA asks of text of the footer's size. The focus ring, drawn in the same colour, has the same 8.8:1, above the 3:1 asked of a focus indicator. Against the muted copyright text `#94a3b8` the accent is about 1.2:1 in lightness, so the link's weight is its cue that does not rest on colour.

## 9. Risks and edge cases

- **The address moving.** A change to `DOCS_URL`'s default or to the constant alone fails the address check, so the two move together and the test itself does not change. If the publish's address variables are set, or the documents move outside the repository, the link breaks and no check notices; the constant then changes by hand.
- **The string-literal match.** The tests depend on the compiler keeping both strings as whole literals in `web.js`, as it does for `"docs/api/"` and `"View project →"` today. If a future compiler splits or inlines them differently, the tests fail and their comments say what they hold.
- **The workflow line's form.** The address check takes the address quoted after `||` on the one line that starts with `DOCS_URL:`. If that line is rewritten in another form, or a second such line appears, the check fails with a message naming what it found, rather than passing.
- **The folder the tests run from.** The check reads `../.github/workflows/publish-docs.yml` relative to the folder Gradle runs the server's tests from, as the workflows' tests read theirs. Run from another folder, by a tool set up otherwise, it fails to find the file rather than passing.
- **Production's documents from everywhere.** A page on staging, on the dev server or on the server links to production's documents by design (5.1). A staged page therefore shows boards that the staged change cannot alter, which does not matter for a link.
- **A new tab on a phone.** The landing page opens in a new tab in front, and the site stays open in the tab behind it, as for every other full address `ExternalLink` draws.
- **Touch target.** The link is one line of the footer's 14 px text, about 22 px high at the page's line height, and no other link lies within 20 px of it. A larger target is not part of this change.
- **The link told apart by colour and weight.** Against the muted copyright text the accent differs more in hue than in lightness, so a reader who cannot tell the hues apart relies on the semibold weight, as on the cards. Whether the link reads as a link is checked by eye at each width (section 8).
- **The line of its own.** When the link wraps, the footer grows by one line. It has nothing below it to push.
- **`kotlin-js-store/yarn.lock`.** A local JS build leaves it untracked (#12, #58). It is deleted before the work is committed.

## 10. Version control

The work lands as one coherent unit on the topic branch: `feat:`, no version bump, closing #14. It holds the constant and the footer (6.1), the two styles (6.2), the label test (6.3), the address check with the server's test input (6.4) and the `CHANGELOG.md` entry; the plan documents of this issue's folder ride with it. Keep out of it `kotlin-js-store/yarn.lock` and the work-board files under `docs/plans/`, this issue's board files among them, which are updated separately. Commit messages end with the attribution trailer the repository's guidelines set.

## 11. Staging and release

The change takes the repository's normal path (`docs/DEPLOYMENT.md`) and changes nothing about it: staging first, then production from `main` after a person approves it. A manual run of `OrganizationPage Deploy` can stage the branch before it is merged. Every deployment needs the owner's go-ahead. To look at on https://spartanlaboratories.org/staging/:

- On a desktop window, about 1280 px wide, the footer is one row: the `Boards` link after the copyright line, in the accent colour and semibold like the cards' links, with no underline until it is hovered.
- At about 700, 390 and 320 px, a phone among them, the link follows the copyright line where both fit and is on a line of its own where they do not, and nothing overflows or is clipped.
- At each width, `Boards` can be told to be a link without hovering it.
- Tabbing to the link with the keyboard draws the focus ring around it.
- The link opens https://spartanlaboratories.org/OrganizationPage/docs/ in a new tab, and the page behind it stays.
- On the landing page, the organization work board, the repository work board and the state boards all open.
- The header, the project cards and the rest of the page are as before; the staging mark is still shown.

## 12. Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | The footer link | The footer shows a Boards link to the published documents beside the copyright line, with tests that the served bundle carries the label and the address the documents publish uses. | work | styles: The footer styles; footer: The footer link; bundle: The label test; address: The address check |
| S2 | Checks | The tests and builds pass, the address check fails when either copy of the address changes alone, and the footer looks right at desktop and phone widths. | check | builds: Tests and builds; alone: Each copy changed alone; view: The built page in a browser; status: Stray files |

S1's steps are sections 6.2, 6.1, 6.3 and 6.4, in that order. S2 needs S1. S2 in detail:

1. `./gradlew :server:test`. The server packages the site, so its tests also build the production bundle and the API reference; a KDoc fault fails here. The address check runs with the rest.
2. In the working tree only, add one character to the address inside the quotes of `DOCS_URL`'s default in `.github/workflows/publish-docs.yml:25`, and run `./gradlew :server:integrationTest`: the task runs rather than being reported up to date, and `webBundleCarriesTheAddressTheDocumentsArePublishedTo` fails, its message naming the changed address. Put the line back as it was. Then add one character to the address in `BOARDS_URL` in `Layout.kt` and run the same command: the same test fails. Put the constant back, and run `./gradlew :server:integrationTest` once more: every test passes.
3. `./gradlew :server:run` serves the built page at http://localhost:8080. View the footer at about 1280, 700, 390 and 320 px: the link after the copyright line in one row where both fit, on a line of its own where they do not, and nothing overflowing, clipped or overlapping at any width. At each width, `Boards` can be told to be a link without hovering it. Check that the link has the cards' links' accent colour and weight, no underline at rest and an underline on hover, and, tabbing to the link with the keyboard, the focus ring. In the browser's developer tools, the link's element carries `target="_blank"` and `rel="noopener noreferrer"`. Click the link: the landing page opens in a new tab and the site stays open behind it. Staging is viewed after the deployment (section 11).
4. `git status`: of the source, test and build files, only those in section 6 have changed, `.github/workflows/publish-docs.yml` not among them, and `git diff` shows `BOARDS_URL` as 6.1 gives it. Delete the `kotlin-js-store/yarn.lock` that the build leaves.

## 13. Follow-ups

In [`consequences.md`](consequences.md#follow-ups).

## 14. Considerations

None.
