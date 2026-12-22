# Final implementation: the site footer links the published boards

**Covers:** [SpartanLaboratories/OrganizationPage#14](https://github.com/SpartanLaboratories/OrganizationPage/issues/14),
"Link the published boards from the site footer".
**Plan:** [`plan.md`](plan.md). **What it leaves behind:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `c4baa2e`. **Version:** no bump; `version` stays `0.1.0`.

## What was built

- **The footer.** `SiteFooter` (`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`)
  draws the copyright line in a `Span` and, after it, a `Boards` link drawn with `ExternalLink`, so the link
  opens in a new tab with `rel="noopener noreferrer"`. Both sit in the footer's inner `Div`, which takes
  `footerInner` beside `container`. The signature is unchanged, and the KDoc is the one
  [section 6.1](plan.md#61-the-constant-and-the-footer-layoutkt) gives.
- **The address.** The private constant `BOARDS_URL`, directly above `SiteFooter`, holds
  `https://spartanlaboratories.org/OrganizationPage/docs/`. Its comment says why the address is a full one,
  that it is the default of `DOCS_URL` in `.github/workflows/publish-docs.yml`, and that the server's
  `ApiReferenceServingTest` keeps the two in step ([deviation 1](#deviations)).
- **The styles.** `AppStylesheet` gains `footerInner`, a wrapping flex row with an 8 px gap between lines
  and a 20 px gap between items, and `footerLink`, the look of the cards' links: semibold, no underline at
  rest, an underline on hover. `footerLink` sets no colour, so the link takes the accent colour the page
  gives every anchor, and no size, so it keeps the footer's 14 px. `footer` is unchanged.
- **The tests.** `ApiReferenceServingTest` (integration, `server`) gains two tests.
  `webBundleCarriesTheFooterBoardsLink` finds the label `Boards` as a whole string literal in the served
  `/web.js`. `webBundleCarriesTheAddressTheDocumentsArePublishedTo` reads the default of `DOCS_URL` from the
  publish workflow through the private helper `publishedDocumentsAddress()` and finds it as a whole string
  literal in the served `/web.js`; the test holds no copy of the address. The class KDoc names the footer's
  link and that address ([deviation 1](#deviations)).
- **The test input.** `server/build.gradle.kts` makes `.github/workflows/publish-docs.yml` an input of
  every test task of the server, `test` and `integrationTest` alike, under the property name
  `docsPublishWorkflow`, so a change to the workflow alone runs them again.
- **The imports** of `Layout.kt` and `ApiReferenceServingTest.kt` are grouped under region markers
  ([deviation 2](#deviations)).

`shared`, the server's main code, the workflows, the deployment, `README.md`, `docs/DEPLOYMENT.md` and
`docs/index.html` are unchanged.

## Acceptance

Against the [requirements](plan.md#1-requirements):

1. The footer has one new link, `Boards`, whose address on the built page is
   `https://spartanlaboratories.org/OrganizationPage/docs/`, the trailing slash included.
2. The link's address is `BOARDS_URL`, in `Layout.kt` beside `SiteFooter`. It is a full address, so it is
   the same from every place the site runs.
3. `webBundleCarriesTheAddressTheDocumentsArePublishedTo` holds the constant and the workflow's default
   together: a change to either alone fails it ([measurements](#measurements)). The test holds no copy of
   the address.
4. On the built page the link carries `target="_blank"` and `rel="noopener noreferrer"`.
5. The label and the address live in `Layout.kt`. `shared`, the server's main code and the deployment are
   unchanged; `server/build.gradle.kts` gains the test input alone.
6. The copyright line and the link share a row at 1280 and 700 px, and the link takes a line of its own at
   390 and 320 px; at none of the four widths is the page wider than the screen. At rest the link is in the
   accent colour, semibold and not underlined, at 14 px, beside the copyright text in the muted colour.
   Hovered, it is underlined ([measurements](#measurements)).
7. The header, the project cards, the contact section, `docs/index.html`, `docs/DEPLOYMENT.md`, `README.md`
   and the workflows are unchanged.
8. The two integration tests find the label and the address in the served bundle. On the built page the
   footer draws the link, lays out and looks as the [measurements](#measurements) give.
9. The server's tests pass and the API reference builds with no warning. Staging is viewed at deployment,
   as [section 11](plan.md#11-staging-and-release) lists.

## Measurements

| Check | Result |
|---|---|
| `./gradlew :server:test` | Passes: 19 tests, none skipped. `ApplicationTest` 4, `ApiReferenceServingTest` 15. The production bundle and the API reference build with it |
| `./gradlew :server:integrationTest` | Passes: `ApiReferenceServingTest`, 15 tests, none skipped |
| One character added to the `DOCS_URL` default in `publish-docs.yml`, nothing else changed | `:server:integrationTest` runs rather than being reported up to date, and `webBundleCarriesTheAddressTheDocumentsArePublishedTo` fails |
| One character added to `BOARDS_URL`, nothing else changed | `webBundleCarriesTheAddressTheDocumentsArePublishedTo` fails |
| Both put back | `:server:integrationTest` passes |
| `./gradlew dokkaGeneratePublicationHtml` | The API reference builds with no warning, with `failOnWarning` set. It has pages for `SiteFooter`, with its new description, and for `footerInner` and `footerLink` |

The built page, as the server packages it, in a Chromium browser on Windows:

| Width | Copyright line | `Boards` link |
|---|---|---|
| 1280 px | One line, 447.2 px wide | On the same row, 20 px after the line |
| 700 px | One line, 447.2 px wide | On the same row, 20 px after the line |
| 390 px | Two lines, 358 px wide | On a line of its own, 8 px below |
| 320 px | Two lines, 288 px wide | On a line of its own, 8 px below |

The link is 43.5 by 22.4 px. The footer is 87.1 px tall at 700 px and 139.9 px at 390 and 320 px, where
the copyright line takes two lines and the link a third; the link's line and its gap add 30.4 px. At each
width the page is no wider than the screen. At rest the link's colour is `#f59e0b`, its weight 600, its
size 14 px, and it has no underline; the copyright text is `#94a3b8`. Hovered, the link is underlined and
keeps its colour. With focus on it, it draws the page's focus ring, a solid 2 px outline in `#f59e0b`.
What no automated test covers is in [`consequences.md`](consequences.md#known-gaps).

## Changes from the plan's first version

Three points of the [plan's first version](superseded/plan-2026-12-21.md) differ from the plan the build
follows:

1. **The link's look.** The first version gave the link the footer's muted look, with no underline and the
   text colour on hover, at the footer's 14 px
   ([its section 5.2](superseded/plan-2026-12-21.md#52-the-link-and-the-footer-row)). As built, the link
   has the look of the cards' links: the accent colour, semibold, and an underline on hover only, at the
   footer's 14 px ([section 5.2](plan.md#52-the-link-and-the-footer-row)). In the muted look, `Boards`
   reads as the last word of the copyright line until it is hovered, and a phone has no hover.
2. **How the address is kept in step.** The first version kept the constant in step with the documents
   publish's default address by hand ([its section 5.1](superseded/plan-2026-12-21.md#51-the-address)). As
   built, an integration test reads the default of `DOCS_URL` from the publish workflow and checks that the
   served bundle carries it ([section 5.1](plan.md#51-the-address);
   [section 6.4](plan.md#64-the-address-check-apireferenceservingtestkt-and-serverbuildgradlekts)).
3. **What the bundle test checks.** In the first version the bundle test pinned the address, so a change to
   the constant alone failed the build
   ([its section 6.3](superseded/plan-2026-12-21.md#63-the-bundle-test-apireferenceservingtestkt)). As
   built, the label test checks the label alone, and the address check holds no copy of the address: a
   change to the constant or to the workflow's default alone fails the build
   ([section 6.3](plan.md#63-the-label-test-apireferenceservingtestkt);
   [section 6.4](plan.md#64-the-address-check-apireferenceservingtestkt-and-serverbuildgradlekts)). A copy
   of the address in the test would let a change to the workflow's default alone pass.

## Deviations

1. **The comments say more than the planned text.**
   - [Section 6.1](plan.md#61-the-constant-and-the-footer-layoutkt) gives the comment on `BOARDS_URL` as
     one sentence saying why the address is a full one. As built it adds: "It is the default of `DOCS_URL`
     in `.github/workflows/publish-docs.yml`; the server's `ApiReferenceServingTest` keeps the two in step."
   - [Section 6.3](plan.md#63-the-label-test-apireferenceservingtestkt) ends the class KDoc of
     `ApiReferenceServingTest` with "the address that `.github/workflows/publish-docs.yml` publishes the
     documents to". As built it ends with "the default address that `.github/workflows/publish-docs.yml`
     gives `DOCS_URL`".
   - [Section 6.4](plan.md#64-the-address-check-apireferenceservingtestkt-and-serverbuildgradlekts) gives
     the address test's line comment as saying the address is read from the documents publish, so that a
     change to the footer link or to the publish alone fails the test. As built it says the address is the
     workflow's default for `DOCS_URL`, so that a change to the footer link or to that default alone fails
     the test, and that a change to the repository variable that overrides it is not caught.
   - Section 6.4 gives the helper's pattern on one line. As built a line comment above it reads "Takes the
     single-quoted fallback after `||` in the workflow's `DOCS_URL` expression", and the `Regex` call takes
     four lines, with a `//language=RegExp` hint above the pattern. The pattern is unchanged.

   Reasons: the test reads the workflow's default, which a repository variable can override, so the
   comments name it as the default, as [section 5.1](plan.md#51-the-address) does, and say what the check
   does not catch, as [section 8](plan.md#8-test-plan) and the [known gaps](consequences.md#known-gaps) do.
   The comment on the constant points a reader of `Layout.kt` at the other copy of the address and at what
   holds the two together. The line comment on the pattern says what it takes, and the hint marks the
   literal as a regular expression for an editor. None of it changes what the code does. The planned text rests on the
   [documentation impact](plan.md#7-documentation-impact), which follows the organization's
   [documentation page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md).
2. **The imports of the two edited files are grouped.**
   [Section 6.1](plan.md#61-the-constant-and-the-footer-layoutkt) adds `org.jetbrains.compose.web.dom.Span`
   to `Layout.kt` between `Section` and `Text` and changes nothing else in the file, and
   [section 6.4](plan.md#64-the-address-check-apireferenceservingtestkt-and-serverbuildgradlekts) adds
   `java.io.File` to `ApiReferenceServingTest.kt` between `io.ktor.server.testing.testApplication` and
   `kotlin.test.Test`. As built, both files group their imports under region markers, in the groups and
   the order the organization's
   [Commenting page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/commenting.md)
   sets. In `Layout.kt`, `Span` sits between `Section` and `Text` in the "Intended Function" group, which
   follows the "Organization Internal" group holding `AppStylesheet`; in the test, `java.io.File` sits alone
   in the "Utility / Catch-all" group, under "Java Standard library". Reason: a file the change edits
   follows the organization's import conventions. The plan left the grouping to #34, which covers every
   Kotlin file of the repository ([section 4](plan.md#4-non-goals)); the repository's other Kotlin files are
   still left to it.
