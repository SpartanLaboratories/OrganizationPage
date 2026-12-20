# Plan: link other projects' API documentation from the project cards

- **Covers:** SpartanLaboratories/OrganizationPage#13, "Link other projects' API documentation from the project cards".
- **Architecture:** none; a single self-contained change.
- **Branch:** `feat/issue-13-project-api-docs-links`.
- **Status:** planning only. The build's version (0.1.0) does not move: nothing is published from this repository.

A `Project` gains an optional address of its API reference, the project card shows it as `API docs →` beside `View project →`, WebTools gets its address and MyGameTools gets a card of its own.

## 1. Requirements

1. `Project` has an optional API documentation address, absent by default, so an entry that sets none is unchanged.
2. The card of a project with an address shows `API docs →` beside `View project →`. It opens in a new tab.
3. WebTools links to `https://spartanlaboratories.github.io/WebTools/api/`. Its description is not touched (#65).
4. MyGameTools has a card, the third in the Projects section, with `View project →` to its repository and `API docs →` to `https://spartanlabsgaming.github.io/MyGameTools/api/`.
5. The OrganizationPage card shows no `API docs →`. The Spartan Gaming card, `Subsidiary` and the header link do not change.
6. Both links of a card share one line at 1280, 700, 390 and 320 px, the second link makes no card taller, and the `View project →` links of a row of cards line up.
7. Automated tests cover the new field, both addresses and their HTTPS scheme.

## 2. Current state

Baseline `50bdfb5`. CI (`./gradlew build :server:buildFatJar`) passed on 2026-12-20 on a commit with the identical tree.

- **Model.** `Project` (`shared/.../model/Organization.kt:29-36`) has no KDoc. Only `shared/.../content/OrganizationContent.kt:48-66` builds one, with named arguments.
- **JSON.** `ApiJson` (`shared/.../api/Json.kt:6-10`) has `ignoreUnknownKeys = true`, `encodeDefaults = true` and `explicitNulls = false`: a null address is left out of the JSON, a missing key decodes to null, and an older reader ignores the new key. The server serves the content at `/api/organization`; the web client bundles the same content and shows it when there is no server (`web/.../data/OrganizationRepository.kt`).
- **Card.** `ProjectCard` (`web/.../components/Sections.kt:75-92`, private) draws its one link at lines 88-90 through `ExternalLink` (`web/.../components/Layout.kt:67-74`), which opens a new tab with `rel="noopener noreferrer"`.
- **Stylesheet.** In `web/.../styles/AppStylesheet.kt`, `card` (213-221) is a flex column with a 12 px gap, `cardLink` (241-245) sets only weight and underline, and `tags` (257-264) is a wrapping flex row of `tag` items.
- **Tests.** `allLinksAreHttps` (`shared/src/commonTest/.../shared/OrganizationContentTest.kt:35-41`) lists the URLs it checks by hand, so a new link field goes unchecked until it is added there. `organizationMatchesSharedContent` (`server/src/test/.../server/ApplicationTest.kt:32-39`) compares the API's answer with the content, so it covers the new field as it is. `ApiReferenceServingTest` (`server/src/test/.../testing/integration/server/ApiReferenceServingTest.kt:97-104`) looks for strings in the served `/web.js`, where `View project →` stands with its arrow as a literal character. `web` has no tests and no browser test setup.
- **References.** Both addresses answer 200 (checked 2026-12-20). `/docs/api/` is 404 on both sites: their path differs from this repository's own. The MyGameTools text agrees with [its README](https://github.com/SpartanLabsGaming/MyGameTools); its latest release is 5.1.0, on Maven Central.

### 2.1 How two links lay out on a card

Measured in headless Chrome on Windows, on the built site with the second link and the third card put into the page:

- **With the stylesheet as it is,** a second link is one more item of the card's flex column. The links stack, each on a line of its own, and nothing overflows, down to 320 px. But the card grows by a line (37.6 px). The cards of a row share one height, so the OrganizationPage card's `View project →` then lines up with the others' `API docs →`, and its tags sit a line lower than theirs.
- **In one wrapping flex row** (8 px between lines, 20 px between links) the two links need about 210 px. A card's content is about 281 px wide in a 1280 px window, 248 at 700, 293 at 390 and 230 at 320, so they share a line at all four and the second link adds no height. When the text is enlarged on a narrow screen, the row wraps instead of overflowing.

## 3. Assumptions

- The two references keep their addresses. If one moves, its link is dead until the address in `OrganizationContent.kt` is changed, and nothing in this repository notices (section 9).
- The widths in 2.1 come from one machine's fonts and differ by a few pixels elsewhere. Where the two links did not fit on a line, the row would wrap.

## 4. Non-goals

- The WebTools description, which names three artifacts while WebTools publishes five (#65).
- A KotlinBottools card: its reference is online, but the library is not released ([follow-up](consequences.md#follow-ups)).
- An address on `Subsidiary`.
- The footer link to the boards (#14), the imports of existing files (#34), JUnit 5 (#37), and moving `OrganizationContentTest` into a test set's package.
- A browser test setup for `web`, and an automated check that outside links still answer.

## 5. Design

**One field, on the project.** A company can have several projects, each with its own reference, so the address belongs to a project. One field serves the WebTools and MyGameTools cards alike; a link on the Spartan Gaming card would need a second field, on `Subsidiary`, and could name only one project. The field is a single address rather than a list of labelled links, because the card owns the label and has to know which link is the documentation.

**The address of the reference, not of the project site.** Each link leads to `/api/`, where the reference is, and not to the site's landing page, which is not what the label promises.

**No address for OrganizationPage.** The header already links its reference, with a relative address that works on staging and in production alike. A fixed address on the card would lead from the staging copy to production's reference.

**The links share a row.** A second link works with the stylesheet as it is, but it costs the cards a line and breaks their alignment (2.1). So the stylesheet gains one class, `cardLinks`, which holds `cardLink` items as `tags` holds `tag` items. One side effect: on a project card the clickable area becomes the link's text instead of the card's whole width; its height stays 25.6 px. The subsidiary and contact cards keep their single `cardLink` as it is.

**Failures and logging.** Nothing here can fail: a missing address draws no link, and the addresses are constants that the content tests check. There is no `Result`, no exception and nothing to log.

## 6. File-by-file changes

### 6.1 The model: `Project.apiDocsUrl`

`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt`: add `val apiDocsUrl: String? = null,` directly after `url`, and give `Project` this KDoc:

```kotlin
/**
 * A project of the organization or of one of its companies, shown as a card in the Projects section.
 *
 * Serialized with [com.spartanlaboratories.shared.api.ApiJson]: a property that is null is left out of
 * the JSON, and a key that is missing takes the property's default.
 *
 * @property name the project's name, the title of its card.
 * @property description what the project is, in a sentence or two.
 * @property tags short keywords shown under the description; empty for none.
 * @property url absolute HTTPS address of the project's repository or home page, or null for none.
 * @property apiDocsUrl absolute HTTPS address of the project's published API reference, or null when it
 * publishes none or the site links to it elsewhere.
 * @property status where the project stands.
 */
```

### 6.2 The WebTools address

`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt`, WebTools entry: add `apiDocsUrl = "https://spartanlaboratories.github.io/WebTools/api/",` after `url`. Nothing else in the entry changes.

### 6.3 The MyGameTools card

The same file, a third entry in `projects`, after WebTools:

```kotlin
            Project(
                name = "MyGameTools",
                description = "Kotlin/JVM engine layer for 2D multiplayer games, built by Spartan " +
                    "Gaming: game objects, stats, spatial indexing and UDP networking, published " +
                    "to Maven Central.",
                tags = listOf("Kotlin", "Game engine", "Multiplayer", "UDP"),
                url = "$SPARTAN_GAMING_GITHUB_URL/MyGameTools",
                apiDocsUrl = "https://spartanlabsgaming.github.io/MyGameTools/api/",
                status = ProjectStatus.Active,
            ),
```

The description gives no number of artifacts, because such a number goes stale (#65).

### 6.4 The style: `cardLinks`

`web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt`, directly after `cardLink`. The two-value `gap(rowGap, columnGap)` is in the Compose HTML 1.12.1 the site uses.

```kotlin
    /** The links of a project card: side by side, on further lines when the card is too narrow. */
    val cardLinks by style {
        display(DisplayStyle.Flex)
        flexWrap(FlexWrap.Wrap)
        gap(8.px, 20.px)
    }
```

### 6.5 The card link

`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt`, `ProjectCard`: replace lines 88-90. A project with neither address still draws no element, so the card has no empty row.

```kotlin
        val links = listOfNotNull(
            project.url?.let { it to "View project →" },
            project.apiDocsUrl?.let { it to "API docs →" },
        )
        if (links.isNotEmpty()) {
            Div({ classes(AppStylesheet.cardLinks) }) {
                links.forEach { (url, label) -> ExternalLink(url, AppStylesheet.cardLink) { Text(label) } }
            }
        }
```

### 6.6 The content test: `allLinksAreHttps`

`shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt`: the projects' part of the list becomes `organization.projects.flatMap { listOfNotNull(it.url, it.apiDocsUrl) }`. The tests in 6.7 hold today's two addresses exactly; this one also holds any address added later.

### 6.7 New tests

New files group their imports as `//region 1. Organization Internal` with `// 1.1 Spartan Laboratories`, and `//region 4. Programming Infrastructure and Support` with `// 4.3 Testing`, each closed by `//endregion`, alphabetical inside. A JSON literal carries `//language=JSON`.

- **Component:** `shared/src/commonTest/kotlin/com/spartanlaboratories/testing/component/shared/model/ProjectTest.kt`, with `ApiJson` and `Project.serializer()`:
  - `aProjectWithoutAnAddressLeavesTheKeyOutOfItsJson`: the JSON of `Project(name = "Example", description = "An example")` does not contain `apiDocsUrl`.
  - `jsonWithoutTheKeyDecodesToNoAddress`: `{"name":"Example","description":"An example"}` decodes to a project whose `apiDocsUrl` is null.
  - `anAddressRoundTripsUnderItsKey`: with `apiDocsUrl = "https://example.org/api/"` the JSON contains `"apiDocsUrl":"https://example.org/api/"` and decodes to an equal project.
- **Gating:** `shared/src/commonTest/kotlin/com/spartanlaboratories/testing/gating/shared/content/ProjectApiDocsTest.kt`, over `OrganizationContent.organization.projects`. Each test finds its project by name with `single`, so a missing card fails it:
  - `webToolsLinksItsReference`: `apiDocsUrl` equals the address in 6.2.
  - `myGameToolsLinksItsRepositoryAndItsReference`: `url` equals `https://github.com/SpartanLabsGaming/MyGameTools`, `apiDocsUrl` the address in 6.3.
  - `organizationPageHasNoReferenceLink`: `apiDocsUrl` is null.
- **Integration:** `server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt` gains `webBundleCarriesTheProjectCardsReferenceLink`, in the shape of the test above it: `/web.js` answers OK and its body contains `"API docs →"`, quotes and arrow included, which the header's `"API docs"` does not satisfy. The class KDoc gains: the bundle also carries the project cards' `API docs →` link text. This is the one automated check that reaches `web`'s drawing code. It proves that the text is in the bundle, not that a card draws it.

## 7. Documentation impact

- **Level 1, inline:** KDoc on `Project`, its properties and its wire format (6.1) and on `cardLinks` (6.4); the class KDoc of `ApiReferenceServingTest` (6.7).
- **Level 2, the API reference:** the build regenerates it. Dokka runs with `failOnWarning`, so a KDoc link that does not resolve fails the build; 6.1 therefore names `ApiJson` by its full name.
- **Level 3:** `CHANGELOG.md`, under `## [Unreleased]`, `### Added`: "`API docs →` links on the project cards: the WebTools card and a new MyGameTools card link to the API reference each project publishes. `Project` carries the address in the optional `apiDocsUrl`, which `/api/organization` includes when it is set."
- `README.md` does not change (no command, endpoint or module does), and neither does `docs/DEPLOYMENT.md`.

## 8. Test plan

| Set | Test | What it holds |
|---|---|---|
| gating | `ProjectApiDocsTest` (new, `shared`) | The two exact addresses, and none on OrganizationPage |
| component | `ProjectTest` (new, `shared`) | The JSON of the optional address |
| integration | `ApiReferenceServingTest` (one test added, `server`) | The served bundle carries the cards' `API docs →` |
| in no set's package, as today | `OrganizationContentTest.allLinksAreHttps` (extended, `shared`), `ApplicationTest.organizationMatchesSharedContent` (unchanged, `server`) | Every address is HTTPS; the API serves the new field |
| uat | The staged site, viewed by a person | Section 11 |

`shared`'s tests run on the JVM and on Node. Whether a card draws both links, side by side at each width, cannot be tested automatically while `web` has no browser test setup; it is viewed on the built page (S3) and on staging. `workflow-checks` is untouched, so its tests are not run for this change.

## 9. Risks and edge cases

- The linked sites belong to other repositories. If one moves its reference, the card's link is dead and no automated check notices.
- `API docs →` repeats across cards, as `View project →` does; the card's title gives the context.
- The bundle test relies on the arrow reaching the bundle as a literal character, as the one in `View project →` does today.
- A local JS build leaves an untracked `kotlin-js-store/yarn.lock` (#12, #58).

## 10. Version control

One coherent unit, `feat:`, no version bump, closing #13: the field, the two content entries, the style, the card, the tests and the `CHANGELOG.md` entry. Keep out of it `kotlin-js-store/yarn.lock` and the work-board files under `docs/plans/`, which are updated separately.

## 11. Staging and release

The change takes the repository's normal path (`docs/DEPLOYMENT.md`) and changes nothing about it: staging first, then production from `main` after a person approves it. A manual run of `OrganizationPage Deploy` can stage the branch before it is merged. Every deployment needs the owner's go-ahead. To look at on https://spartanlaboratories.org/staging/:

- On a desktop window, three cards in one row, their `View project →` links level.
- WebTools and MyGameTools: both links on one line, each opening the right address in a new tab.
- OrganizationPage: `View project →` only.
- The Spartan Gaming card and the header's `API docs` link as before.
- On a phone: both links on one line, nothing overflowing.

## 12. Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | The address in the model and the copy | Projects can carry an API reference address; WebTools has one and MyGameTools has a card. | work | model: The model field; copy: The WebTools address and the MyGameTools card; tests: The shared tests |
| S2 | The link on the card | Project cards show an API docs link beside the project link. | work | style: The cardLinks style; card: The card link; bundle: The bundle test |
| S3 | Checks | The tests and builds pass and the cards look right at desktop and phone widths. | check | builds: Tests and builds; view: The built page in a browser; status: Stray files |

S2 needs S1. S3 in detail:

1. `./gradlew :shared:check :server:test`. The server packages the site, so its tests also build the production bundle and the API reference; a KDoc link that does not resolve fails here.
2. `./gradlew :server:run` serves the built page at http://localhost:8080. View it at about 1280, 700, 390 and 320 px: three cards in one row at 1280, and at every width both links on one line and nothing overflowing. This page shows what it fetched from `/api/organization`, so the view also covers the addresses' way through the JSON; staging has no server and shows the bundled content.
3. `git status`: of the source and test files, only those in section 6 have changed. Delete the `kotlin-js-store/yarn.lock` that the build leaves.

## 13. Follow-ups

In [`consequences.md`](consequences.md#follow-ups).

## 14. Considerations

None.
