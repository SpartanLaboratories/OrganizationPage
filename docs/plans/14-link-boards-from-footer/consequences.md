# Consequences: the site footer links the published boards

What this change does to its surroundings and what it leaves behind. The design is in [`plan.md`](plan.md).

## Published artifacts

None changes and no version moves: nothing is published from this repository. With the next deployment the site's footer shows the `Boards` link, and its own API reference documents `SiteFooter` and the two new footer styles. The server jar and the Docker image carry the same site.

## Blast radius

- **The footer.** Its row becomes a wrapping flex row, and the copyright text moves into an element of its own beside the link. On a screen too narrow for both, the footer grows by one line, and nothing sits below it.
- **Code that draws the footer.** Only `App.kt` calls `SiteFooter`, and its signature does not change.
- **The stylesheet.** Two classes are added, `footerInner` and `footerLink`, and none changes. `footerLink` repeats the rules of `cardLink`, the cards' links' class, so a new look for the page's text links is set in both.
- **Tests.** The integration tests gain two. One looks for the label in the served bundle, so renaming the link's text means changing it too. The other looks for the address that `DOCS_URL` defaults to in `.github/workflows/publish-docs.yml`, read from that file, so changing the address means changing the constant and that default together, and the test itself stays as it is. The server's test tasks take the workflow file as an input, so they run again when it changes.
- **Documentation.** `CHANGELOG.md` gets an entry. `README.md`, `docs/DEPLOYMENT.md` and the landing page `docs/index.html` stay as they are, and so does the way a change reaches production.
- **The documents publish.** Nothing in it changes, but the site now names the address it publishes to. The constant in `Layout.kt` repeats the default of `DOCS_URL` in `.github/workflows/publish-docs.yml`, and the address check holds the two together: a change to that default fails the server's tests until the constant follows it. Setting `SPACESHIP_DOCS_URL` or `SPACESHIP_DOCS_REMOTE_DIR` moves the documents away from the link with no check noticing ([known gaps](#known-gaps)).
- **Search engines.** Production's home page now links to the documents, so a crawler can reach the boards from the site. Staged pages carry `noindex, nofollow`, so the staged copy of the link is not followed.
- **Other repositories.** None: the link leads to this repository's own published documents.

## Adoption

The change replaces no mechanism, so nothing moves onto it. Where a link to the boards could stand:

| Place | Links the boards | Why |
|---|---|---|
| Site footer | yes | This change |
| Header navigation | no | It holds the page's sections and its API reference, and it already runs short of room on a phone (#68) |
| Header `API docs` link | unchanged | Its relative address points at the reference that ships inside the site, which staging and the server carry too |
| `README.md` | no | Its Documentation section already points at the boards' folders in the repository |
| `docs/index.html` | not applicable | It is the page the link opens; it links back to the site |

## Sibling units

None: this is the only unit of the work.

## Neighbouring issues

- **#68**, the header navigation shrinks to a narrow strip on a phone. This change leaves the header alone and adds nothing to it.
- **#67**, the contact card's email address runs off a narrow screen at larger text sizes. It concerns the contact section, which this change does not touch; the two can land in either order.
- **#75**, `staging.spartanlaboratories.org` does not lead to the staging site. The staged site is viewed at https://spartanlaboratories.org/staging/, which works, and the link does not depend on the subdomain.
- **#34**, grouped imports in every Kotlin file. The two Kotlin files this change edits, `Layout.kt` and `ApiReferenceServingTest.kt`, group their imports as the organization's Commenting page sets out ([as built](final-implementation.md#deviations)); the repository's other Kotlin files are left to that issue.
- **#37**, JVM tests on JUnit 5. The new tests use `kotlin.test`, like the rest of their class, so they move with the server's other tests.
- **#66**, two test classes outside the test sets' packages. The new tests sit in the integration set's package, and the two classes stay as they are.
- **#12** and **#58**, the JavaScript lock file a local build leaves untracked. This change carries no lock file.
- **#13**, closed, linked the project cards to other projects' API documentation. It changed the cards and no footer, so the two do not meet.

## Follow-ups

- **The footer's tests, deferred to #76.** `web` has no test source set ([plan, non-goals](plan.md#4-non-goals)); #76 gives it one, and the footer's two tests are deferred to it. Both draw the footer, so they also need the page to draw in that #76 leaves to be chosen, a headless browser or a DOM library on Node:
  - a gating test, `web/src/jsTest/kotlin/com/spartanlaboratories/testing/gating/web/components/SiteFooterTest.kt`, which draws `SiteFooter` and checks the text `Boards` and the link's address, run by a `gatingTest` task of `web` like `shared`'s;
  - a nonfunctional test, `web/src/jsTest/kotlin/com/spartanlaboratories/testing/nonfunctional/web/components/SiteFooterLinkTest.kt`, which checks the link's `target`, `rel` and weight 600, run by a task of its own. A check of the contrast would also need `Palette` visible to the tests, which is private to `AppStylesheet.kt` today.

  Until then the integration tests pin the label and the address in the served bundle, and the rest is checked by hand ([plan, test plan](plan.md#8-test-plan)).

What no automated check covers is in the [known gaps](#known-gaps).

## Outcome of the plan's assumptions

None of the [plan's assumptions](plan.md#3-assumptions) failed.

- **The documents keep their address.** The landing page answers 200 at `https://spartanlaboratories.org/OrganizationPage/docs/` (checked 2026-12-21).
- **The publish's variables stay unset.** The repository sets neither `SPACESHIP_DOCS_URL` nor `SPACESHIP_DOCS_REMOTE_DIR` (`gh variable list`, 2026-12-21). Setting either is not checked ([known gaps](#known-gaps)).
- **The footer's widths.** On the built page the copyright line and the link share a row at 1280 and 700 px, and the link takes a line of its own at 390 and 320 px, as estimated; at none of the four widths is the page wider than the screen ([measurements](final-implementation.md#measurements)).
- **One machine's fonts.** The widths were measured in one browser on Windows. At each of them the row wraps rather than overflows.

## Known gaps

- **No automated test draws the footer.** Nothing automated checks that the footer draws the link, that it opens in a new tab, how the row lays out, or whether the link reads as a link, shows its focus ring and keeps its contrast, or how large a target it gives: the integration tests find the label and the address in the bundle, each on its own, and `web` has no test source set ([plan, non-goals](plan.md#4-non-goals)). The tests that would are deferred to #76 ([follow-ups](#follow-ups)). The built page and the staged site are viewed instead ([plan, test plan](plan.md#8-test-plan); [as built, measurements](final-implementation.md#measurements); [plan section 11](plan.md#11-staging-and-release)).
- **The link is a one-line touch target.** It is 43.5 by 22.4 px, one line of the footer's 14 px text; a larger target is not part of this change ([plan, risks](plan.md#9-risks-and-edge-cases); [as built, measurements](final-implementation.md#measurements)).
- **The publish's variables are not checked.** The address check reads the default of `DOCS_URL` from the workflow file, so it catches a change to that default or to the constant alone. Setting the repository variable `SPACESHIP_DOCS_URL` or `SPACESHIP_DOCS_REMOTE_DIR`, or moving the documents outside the repository, leaves the link on the old address until the constant in `Layout.kt` changes, and no automated check notices ([plan, non-goals](plan.md#4-non-goals); [plan, risks](plan.md#9-risks-and-edge-cases)).
