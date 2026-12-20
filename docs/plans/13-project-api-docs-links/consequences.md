# Consequences: the project cards link to other projects' API documentation

What this change does to its surroundings and what it leaves behind. The design is in [`plan.md`](plan.md).

## Published artifacts

None changes and no version moves: nothing is published from this repository. With the next deployment the site shows three project cards instead of two, and its own API reference shows `Project` documented, with the new property. The server jar and the Docker image carry the same site.

## Blast radius

- **Code that builds a `Project`.** Only `OrganizationContent.kt` does, with named arguments, so a new property between `url` and `status` breaks no caller.
- **`/api/organization`.** Two projects gain the key `apiDocsUrl`. The web client is the only reader in this repository and shares the model. A client from before the change ignores the key, and JSON from before the change reads as a project without an address. The live site is static and serves no `/api/organization` at all.
- **The cards.** The links of every project card, the OrganizationPage card included, move into a row of their own, so the clickable area is the link's text and no longer the card's whole width. The focus, subsidiary and contact cards are drawn as before.
- **The stylesheet.** One class is added and none changes.
- **Tests.** `shared` gets its first tests in the packages of the test sets, gating and component. Renaming the `API docs →` text on the cards now means changing the integration test that looks for it in the bundle.
- **Documentation.** `CHANGELOG.md` gets an entry. `README.md` and `docs/DEPLOYMENT.md` stay as they are, and so does the way a change reaches production.
- **Other repositories.** No repository uses this one's modules, and WebTools and MyGameTools need no change. But this site now depends on two of their addresses: moving the reference away from `/api/` on either project site breaks a link here, and nothing reports it.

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
- **#14**, a link to the boards in the site footer. It changes the footer and no card, so the two do not meet.
- **#34**, grouped imports in every Kotlin file. The two new test files follow the convention from the start; the existing files this change edits are left to that issue.
- **#37**, JVM tests on JUnit 5. The test added to `server` uses only `kotlin.test`, so it needs nothing more when the module moves.
- **#12** and **#58**, the JavaScript lock file. Until #58 lands, a local build of the site leaves `kotlin-js-store/yarn.lock` untracked, and it has to be kept out of this change too.

## Follow-ups

- **A KotlinBottools card.** Its reference is online at https://spartanlaboratories.github.io/KotlinBottools/api/ (checked 2026-12-20), but the library is not released: its build is `1.0.0-SNAPSHOT` and nothing is published. The card is due at the library's first release, which is SpartanLaboratories/KotlinBottools#16. It takes one entry in `OrganizationContent.kt` with its `apiDocsUrl`, and its address in `ProjectApiDocsTest`. No issue is open for it in this repository.
- **Two test classes outside the test sets.** `OrganizationContentTest` in `shared` and `ApplicationTest` in `server` sit in no set's package, so neither can be run with its set. This change extends the first where it is. Moving them is a change of package alone, and no issue is open for it.
