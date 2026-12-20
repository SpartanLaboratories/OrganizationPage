# Consequences: the project cards link to other projects' API documentation

What this change does to its surroundings and what it leaves behind. The design is in [`plan.md`](plan.md) and what was built in [`final-implementation.md`](final-implementation.md).

## Published artifacts

None changes and no version moves: nothing is published from this repository. With the next deployment the site shows three project cards instead of two, and its own API reference shows `Project` documented, with the new property. The server jar and the Docker image carry the same site.

## Blast radius

- **Code that builds a `Project`.** Outside the tests only `OrganizationContent.kt` does, with named arguments, so a new property between `url` and `status` breaks no caller.
- **`/api/organization`.** Two projects gain the key `apiDocsUrl`. The web client is the only reader in this repository and shares the model. A client from before the change ignores the key, and JSON from before the change reads as a project without an address. The live site is static and serves no `/api/organization` at all.
- **The cards.** The links of every project card, the OrganizationPage card included, move into a row of their own, so the clickable area is the link's text and no longer the card's whole width. The focus, subsidiary and contact cards are drawn as before.
- **The stylesheet.** One class is added and none changes.
- **Tests and test tasks.** `shared` gets its first tests in the packages of the test sets, gating and component, and a Gradle task for each of the two sets, `gatingTest` and `componentTest`, which runs that set's tests on the JVM. `check` does not depend on them: it runs the module's tests on the JVM and on Node as it did, so CI and the deploy build, which run it, run the new tests too. Renaming the text of either link on the project cards, `View project →` or `API docs →`, now means changing the integration test that looks for both in the bundle.
- **Documentation.** `CHANGELOG.md` gets an entry. `README.md` and `docs/DEPLOYMENT.md` stay as they are, and so does the way a change reaches production.
- **Other repositories.** No repository uses this one's modules, and WebTools and MyGameTools need no change. But this site now depends on two of their addresses: moving the reference away from `/api/` on either project site breaks a link here ([known gaps](#known-gaps)).

## Adoption

The new field replaces nothing. Where it could apply:

| Place | Uses the field | Why |
|---|---|---|
| WebTools card | yes | It publishes a reference and had only a GitHub link |
| MyGameTools card (new) | yes | It publishes a reference and had no card |
| OrganizationPage card | no | The site header links its reference, with an address that also works on staging |
| Spartan Gaming card | no | It stands for a company; its projects carry their own addresses |
| KotlinBottools | not yet | It has no card ([follow-up](#follow-ups)) |

No other repository of the two organizations serves a reference at its project site's `/api/` (checked 2026-12-20).

## Sibling units

None: this is the only unit of the work.

## Neighbouring issues

- **#65**, the WebTools card describes three artifacts, but WebTools publishes five. It is about the description in the entry that gains an address here. This change leaves that text alone. The two can land in either order; the second may have a small merge to make.
- **#66**, two test classes sit outside the packages of the test sets: `OrganizationContentTest`, which this change extends where it is, and `ApplicationTest`. Moved into the gating or the component package, `OrganizationContentTest` runs with the task this change gives `shared` for that set; a move into another set's package needs a task for that set as well.
- **#14**, a link to the boards in the site footer. It changes the footer and no card, so the two do not meet.
- **#34**, grouped imports in every Kotlin file. The two new test files follow the convention from the start; the existing files this change edits are left to that issue.
- **#37**, JVM tests on JUnit 5. The tests this change adds use only `kotlin.test`, so they need nothing more when the tasks move. Its proposed fix names the `Test` tasks of `server` and `workflow-checks`. `shared`'s tests run on the JVM through the same JUnit 4 binding, in `jvmTest` and now in `gatingTest` and `componentTest` too, so the move has these three tasks to cover as well.
- **#12** and **#58**, the JavaScript lock file, which #12 finds a local build leaves untracked and #58 would commit. This change carries no lock file.

## Follow-ups

Both stay open after the build.

- **A KotlinBottools card.** Its reference is online at https://spartanlaboratories.github.io/KotlinBottools/api/ (checked 2026-12-20), but the library is not released: its build is `1.0.0-SNAPSHOT` and nothing is published. The card is due at the library's first release, which is SpartanLaboratories/KotlinBottools#16. It takes one entry in `OrganizationContent.kt` with its `apiDocsUrl`, and its address in `ProjectApiDocsTest`. No issue is open for it in this repository.
- **Two test classes outside the test sets**, `OrganizationContentTest` in `shared` and `ApplicationTest` in `server`, which the [plan](plan.md#4-non-goals) leaves where they are: #66 ([neighbouring issues](#neighbouring-issues)).

## Outcome of the plan's assumptions

Neither of the [plan's assumptions](plan.md#3-assumptions) failed.

- **The references keep their addresses.** Both answer at their `/api/` address after the build (checked 2026-12-20). Nothing in this repository would notice a later move ([known gaps](#known-gaps)).
- **The measured widths.** On the built page the two links take the width the plan measured and share a line at all four widths. Made wider, with the text at 20 px on a 320 px screen, they wrap onto a second line and no project card overflows ([measurements](final-implementation.md#measurements)).

## Known gaps

- **No automated test draws a card.** Nothing automated checks that a card pairs the right label with the right address, or how its links lay out: `ProjectApiDocsTest` holds the addresses in the copy and the integration test the two texts in the bundle, each on its own, and `web` has no browser test setup. On the built page each label leads to its own address ([acceptance](final-implementation.md#acceptance)); the look at the staged site in [plan section 11](plan.md#11-staging-and-release) covers the pairing and the layout before production.
- **A moved reference goes unnoticed.** The two addresses belong to the project sites of other repositories. If either moves its reference, the card's link is dead until the address in `OrganizationContent.kt` changes, and no automated check notices ([plan, non-goals](plan.md#4-non-goals)).
