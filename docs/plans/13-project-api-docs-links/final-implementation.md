# Final implementation: API documentation links on the project cards

**Covers:** [SpartanLaboratories/OrganizationPage#13](https://github.com/SpartanLaboratories/OrganizationPage/issues/13),
"Link other projects' API documentation from the project cards".
**Plan:** [`plan.md`](plan.md). **What it leaves behind:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `50bdfb5`. **Version:** no bump; `version` stays `0.1.0`.

## What was built

- **The model.** `Project` has the optional `apiDocsUrl`, null by default, directly after `url`, and the
  KDoc [planned](plan.md#61-the-model-projectapidocsurl).
- **The copy.** The WebTools entry carries the address of its API reference; its description is unchanged.
  MyGameTools is the third entry in `projects`, with its repository and its reference.
- **The card.** `ProjectCard` draws `View project →` and `API docs →` in one `cardLinks` row, the new
  wrapping flex style in `AppStylesheet`. A project with neither address draws no row.
- **The tests.** New: `ProjectTest` (component) and `ProjectApiDocsTest` (gating), both in `shared`, 3 tests
  each. Extended: `OrganizationContentTest.allLinksAreHttps` covers `apiDocsUrl`, and
  `ApiReferenceServingTest` (integration, `server`) gains `webBundleCarriesTheProjectCardsLinks`, which holds
  the text of both links ([deviation 1](#deviations)).
- **The test tasks.** `shared/build.gradle.kts` registers `gatingTest` and `componentTest`, which run the
  module's gating and component tests on the JVM ([deviation 2](#deviations)).

## State of the build

| Check | Result |
|---|---|
| `./gradlew :shared:check` | Passes: 10 tests on the JVM and the same 10 on Node, none skipped. `OrganizationContentTest` 4, `ProjectTest` 3, `ProjectApiDocsTest` 3 |
| `./gradlew :server:test` | Passes: 17 tests, none skipped. `ApplicationTest` 4, `ApiReferenceServingTest` 13. The production bundle and the API reference build with it |
| `./gradlew :shared:gatingTest :shared:componentTest` | Passes: `gatingTest` runs `ProjectApiDocsTest` alone, 3 tests, and `componentTest` runs `ProjectTest` alone, 3 tests; none skipped. Both work with the configuration cache |
| The served page in a browser, at 1280, 700, 390 and 320 px | Both links on one line on WebTools and MyGameTools, `View project →` only on OrganizationPage, nothing overflowing |

The automated tests show that the text of both links is in the served bundle, not that a card draws them.

## Deviations

1. **The bundle test holds both links.** [Section 6.7](plan.md#67-new-tests) plans
   `webBundleCarriesTheProjectCardsReferenceLink` in `ApiReferenceServingTest`, looking for `API docs →` only.
   The test is named `webBundleCarriesTheProjectCardsLinks` and also looks for `View project →`, and the class
   KDoc names both texts. Reason: `ProjectCard` draws the project link in a new way too, and no test held its
   text.
2. **`shared` has a task per test set.** The plan changes no build file ([section 6](plan.md#6-file-by-file-changes)).
   `shared/build.gradle.kts` registers `gatingTest` and `componentTest`, each filtered to its set's package and
   run on the JVM; `check` does not depend on them, because it already runs the same tests on the JVM and on
   Node. Reason: `ProjectApiDocsTest` and `ProjectTest` are the module's first classes in packages of the test
   sets, which the other modules bind to a task each.
