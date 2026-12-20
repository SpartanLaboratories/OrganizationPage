# Final implementation: API documentation links on the project cards

**Covers:** [SpartanLaboratories/OrganizationPage#13](https://github.com/SpartanLaboratories/OrganizationPage/issues/13),
"Link other projects' API documentation from the project cards".
**Plan:** [`plan.md`](plan.md). **What it leaves behind:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `50bdfb5`. **Version:** no bump; `version` stays `0.1.0`.

## What was built

- **The model.** `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc
  of `Project` documents each property; that the properties are read-only and an instance can be shared
  between threads while the list given as `tags` is not changed; and the JSON: a null property is left
  out and every other is written, `name` and `description` must be present when it is read, any other
  missing key takes the property's default, and an unknown key is ignored ([deviation 3](#deviations)).
- **The copy.** The WebTools entry carries the address of its API reference; its description is unchanged.
  MyGameTools is the third entry in `projects`, with its repository and its reference. A line comment on
  each of the two addresses names the repository that publishes it and says the link breaks if the
  reference moves ([deviation 3](#deviations)).
- **The card.** `ProjectCard` draws `View project →` and `API docs →` in one `cardLinks` row, the new
  wrapping flex style in `AppStylesheet`. A project with neither address draws no row.
- **The tests.** New: `ProjectTest` (component) and `ProjectApiDocsTest` (gating), both in `shared`, 3 tests
  each. Extended: `OrganizationContentTest.allLinksAreHttps` covers `apiDocsUrl`, and
  `ApiReferenceServingTest` (integration, `server`) gains `webBundleCarriesTheProjectCardsLinks`, which holds
  the text of both links ([deviation 1](#deviations)).
- **The test tasks.** `shared/build.gradle.kts` registers `gatingTest` and `componentTest`, which run the
  module's gating and component tests on the JVM ([deviation 2](#deviations)).

## Acceptance

Against the [requirements](plan.md#1-requirements):

1. `apiDocsUrl` is optional and null by default. A project without one has no `apiDocsUrl` key in its JSON,
   and JSON without the key reads as a project without one (`ProjectTest`).
2. On the built page the `API docs →` of each card that has an address sits beside its `View project →`,
   and every card link opens in a new tab with `rel="noopener noreferrer"`.
3. The WebTools card's `API docs →` leads to `https://spartanlaboratories.github.io/WebTools/api/`; its
   description is the one from before.
4. MyGameTools is the third card: `View project →` leads to `https://github.com/SpartanLabsGaming/MyGameTools`
   and `API docs →` to `https://spartanlabsgaming.github.io/MyGameTools/api/`.
5. The OrganizationPage card has `View project →` only. `Subsidiary`, the Spartan Gaming card and the
   header's `API docs` link (`docs/api/`) are unchanged.
6. Both links of a card share a line at 1280, 700, 390 and 320 px, the `View project →` links of a row line
   up, and the second link makes no card taller ([measurements](#measurements)).
7. `ProjectTest` covers the field's JSON, `ProjectApiDocsTest` both addresses, and
   `OrganizationContentTest.allLinksAreHttps` their HTTPS scheme.

## Measurements

| Check | Result |
|---|---|
| `./gradlew dokkaGeneratePublicationHtml` | The API reference builds with no warning; its page for `Project` documents `apiDocsUrl` |
| `./gradlew :shared:check` | Passes: 10 tests on the JVM and the same 10 on Node, none skipped. `OrganizationContentTest` 4, `ProjectTest` 3, `ProjectApiDocsTest` 3 |
| `./gradlew :server:test` | Passes: 17 tests, none skipped. `ApplicationTest` 4, `ApiReferenceServingTest` 13. The production bundle and the API reference build with it |
| `./gradlew :shared:gatingTest :shared:componentTest` | Passes: `gatingTest` runs `ProjectApiDocsTest` alone, 3 tests, and `componentTest` runs `ProjectTest` alone, 3 tests; none skipped. Both work with the configuration cache |

The built page in headless Chrome on Windows, its project cards in order:

| Width | Columns | Card heights | Links |
|---|---|---|---|
| 1280 px | 3 | 329.2, 329.2, 329.2 px | One line per card; the three `View project →` level |
| 700 px | 2 | 354.8, 354.8, then 329.2 px | One line per card; the first row's two `View project →` level |
| 390 px | 1 | 245.2, 296.4, 329.2 px | One line per card |
| 320 px | 1 | 270.8, 380.3, 354.8 px | One line per card |

A card's two links take 209.6 px side by side, 20 px apart, and one line 25.6 px tall, as its one link did
before the change. At 390 and 320 px, where the cards are as wide as on the page before the change,
OrganizationPage and WebTools are exactly as tall as they were then. At 1280 px the row of cards is
329.2 px tall against 322 px before: the content of the new MyGameTools card sets it. At these four widths
no project card overflows, and the page is no wider than the screen. With the text at 20 px on a 320 px
screen the two links of a card wrap onto two lines, and no project card overflows. What no automated test
covers is in [`consequences.md`](consequences.md#known-gaps).

## Deviations

1. **The bundle test holds both links.** [Section 6.7](plan.md#67-new-tests) plans
   `webBundleCarriesTheProjectCardsReferenceLink` in `ApiReferenceServingTest`, looking for `API docs →` only.
   The test is named `webBundleCarriesTheProjectCardsLinks` and also looks for `View project →`, and the class
   KDoc names both texts. Reason: `ProjectCard` draws the project link in a new way too, and no test held its
   text. The plan based the test on what the served bundle holds ([section 2](plan.md#2-current-state)) and
   on its [test plan](plan.md#8-test-plan).
2. **`shared` has a task per test set.** The plan changes no build file ([section 6](plan.md#6-file-by-file-changes)).
   `shared/build.gradle.kts` registers `gatingTest` and `componentTest`, each filtered to its set's package and
   run on the JVM; `check` does not depend on them, because it already runs the same tests on the JVM and on
   Node. Reason: `ProjectApiDocsTest` and `ProjectTest` are the module's first classes in packages of the test
   sets, which the other modules bind to a task each, as the organization's
   [testing page](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md) asks where
   the build tool supports it. The plan's [test plan](plan.md#8-test-plan) places the two classes in those
   packages and gives them no task.
3. **The inline documentation says more than the planned text.** [Section 6.1](plan.md#61-the-model-projectapidocsurl)
   gives the KDoc of `Project` word for word, and its one statement on reading is that a missing key takes
   the property's default. As built, the KDoc also says that `name` and `description` must be present when
   the JSON is read, that every property but a null one is written even at its default, and that an unknown
   key is ignored. It adds that the properties are read-only and that an instance can be shared between
   threads while the list given as `tags` is not changed afterwards, and it gives the default of `status`.
   Its line on `apiDocsUrl` ends "or null when there is no address to link to", where the planned one ends
   "or null when it publishes none or the site links to it elsewhere". Reasons: `name` and `description`
   have no default, so JSON without them cannot be read; and the organization's
   [documentation page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md)
   asks a KDoc to state the contract, thread-safety included, and to say what, never how: where the site
   links a reference is not part of `Project`'s contract. The planned sentence rests on what `ApiJson` does
   ([section 2](plan.md#2-current-state)). Beyond [section 7](plan.md#7-documentation-impact), each of the two
   addresses in `OrganizationContent.kt` carries a line comment, which [section 6.2](plan.md#62-the-webtools-address)
   and [section 6.3](plan.md#63-the-mygametools-card) do not show: the addresses belong to other
   repositories, and the comment says where each comes from and that the link breaks if it moves. Each new
   test class carries a short KDoc, and the bundle test a comment on what its match relies on, the arrow
   that [section 9](plan.md#9-risks-and-edge-cases) names as its risk.
