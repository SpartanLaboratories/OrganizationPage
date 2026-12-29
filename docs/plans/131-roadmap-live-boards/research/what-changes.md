# What live boards change in the two repositories

## Question

Which places in the designs, issues, contract, library, code, workflows and documents of this repository and of
`.dashboards` do live boards, the website as the library's first reader, and the end of the planned local server make
untrue, incomplete or unneeded? An answer names each place, what it has to say or do instead, and what comes first.

Read on 29 December 2026: the [design of `.dashboards`][design] and that repository's `main` at `b65e83a`, its unmerged
branch `feat/issue-12-js-tooling` at [`9c68b05`][built], this repository at `63e4d88`, and the open issues of both.

## Bottom line

- **The first reader cannot run the library's release as planned.** The one built file of module 1 is CommonJS for Node
  and loads `node:` modules. The package exports no drawing, and the preview's page needs `node:crypto`. A browser file
  that exports a drawing has to land before release 0.1.0 (`.dashboards` issue 13), or 0.1.0 gives the website nothing
  it can run.
- **The design has no step for the boards' own look in JavaScript.** Its nearest follow-up, F4, waits for F3 (the
  templates move into the library), which waits for F2. The website's drawing must not wait for F3.
- **The design is out of date well beyond the local server.** "Nothing that exists changes", "no public site", "no
  retirement of the HTML boards", "no Kotlin/JS reader is served", "nothing changes in the website's repository" and
  "no unit changes another repository" all stop being true. So does the place of the web-address store: it sits in the
  closed web application, and the desktop applications need it too.
- **Two waits fall away and few are new.** Units 28 and 29 (issues 31 and 32) stop waiting for issue 30, which is
  closed. New: issue 13 waits for the browser file, and issue 32 waits for the website to serve the web application.
  Issue 43 is the natural home for one revision of the design, so that nothing is filed twice.
- **In this repository the block is policy and upload, not page code.** Board data changes the live site with no staging
  and no approval, which `CLAUDE.md` and `docs/DEPLOYMENT.md` allow for `docs/` alone. The upload action refuses a folder
  with no `index.html` and silently leaves out `node_modules`, so it cannot carry a Node.js application as it stands.

## Findings

How each is established: *read* (the file at the commit above), *tried* (run in a scratch folder), *listed* (GitHub's
API on 29 December 2026).

### 1. The library cannot yet be run by a web page as it will be released (read, tried)

- `dashboards-js/scripts/built-file.js`, `builtFile` ([branch][built]) writes `require("node:…")`, `module.exports` and
  `require.main`. The design's issue 12 is built on that branch and not merged. Its record says the unit holds no
  browser form and no release holds the file yet.
- `dashboards-js/src/index.js` exports constructors, `validate` and the registry. `drawBody`, `numberDocument` and
  `STYLE` of `src/preview/` are internal.
- `src/preview/script.js` imports `node:crypto`, and `page.js` imports it. The other modules of the preview's drawing,
  and all of `src/elements/`, `src/kinds/` and `src/boards/`, import nothing of Node and run in Chrome unbuilt.
- The preview draws every Tab at once and writes an action in words. Only its links act.
- A board cut to what a public board shows makes a document that says "no Rows yet" and "none yet" (`plan-board` kind,
  `tiles.js`, `design.js`). It says nothing exists where something is held back.
- No test set and no workflow of `.dashboards` loads the library in a browser.

### 2. The design of `.dashboards`, place by place (read)

The cause column names one of these facts. **No local server:** it is dropped and the web application is checked on
the website. **First reader:** the website runs the library before the desktop applications. **Live:** running boards are
sent to a service of the website. **Public cut:** a public board shows only progress facts until the work lands.
**Looks:** the library draws the boards' own look, which open and state boards take by themselves. **Kotlin:** the
website runs the Kotlin version once built, and the boards' scripts move to JavaScript and then to Kotlin. **Same
data:** both desktop applications draw from the same addresses. **Org board:** it is kept current. Kinds: U untrue,
I incomplete, N unneeded.

| Section or heading | Says today | Kind | Has to say instead | Cause |
|---|---|---|---|---|
| 1, "What is built" 1 | JavaScript is for the HTML boards and their scripts, in follow-ups | I | The website takes it first, and it draws the boards' look | First reader, Looks |
| 1, "Nothing that exists changes" | Boards, templates, scripts stay as they are | U | Today's pages change to follow live data, and the scripts move | Live, Kotlin |
| 1, "Live" | Data that changes on the machine changes on screen | I | Also data that changes at a web address | Live |
| 1, acceptance 4 | A browser served by the local server; the project site shows fixtures | U | The website serves the web application over live boards; no other host is asked | No local server |
| 1, acceptance 6 and 9 | What the first release meets; the scripts' checks unchanged | I | Release 0.1.0 carries a form a browser runs; acceptance 9 holds for the units alone, not for later moves of the scripts | First reader, Kotlin |
| 3, A7 | Reading and remaking the largest board is well under the seconds between events | I | Also in a browser on a phone; the largest data file is 2.58 MB | First reader, Live |
| 3, A15 | A browser without WasmGC is not served | I | What such a visitor sees once the Kotlin version takes over | Kotlin |
| 3, A16 | Re-reading an index over loopback is cheap; the local server may push | N, U | A statement about the website's store, or none | No local server |
| 3, A17 | "the web application and the local server wait" | N | Drop the local server | No local server |
| 4, first non-goal | No change to today's scripts, boards or rules | I | True of units 1 to 32 alone; today's pages change outside them | Live |
| 4, "No retirement of the HTML boards" | A committed board opens from disk | U | Holds until F14, which the revision adds (issue 43) | Looks |
| 4, "No finding, watching or serving of boards in JavaScript" | Kotlin alone follows a machine's boards | I | Who follows on the web: the website, in JavaScript, and a Node.js service | Live, First reader |
| 4, "No Kotlin/JS target" | Such a reader, the website's front end, is not served | U or I | The website is a reader. Which form serves it in Kotlin | First reader, Kotlin |
| 4, "No public site over the organization's own boards" | Machine and fixtures only; F12 | U | The website is that site | First reader, Live |
| 4, "No board is written from Kotlin" | F9 waits for a consumer | I | The boards' scripts are that consumer, after their move to JavaScript | Kotlin |
| 5, layout | `app-compose-server/`; "and the local server beside them" | N | Drop both | No local server |
| 6, introduction | A store is what the local server answers and a static host serves | I | And what the website's service holds | No local server, Live |
| 6.1, `board-index/1`, store layout | Boards of checkouts; places on the machine; "behind the local server" | U | A store at a web address, with no `file:` place; a way to order updates and tell age | Live |
| 6.2, Preview and Tooling; the note of 25 December | Preview runs in Node alone; one built file | I | A browser-safe drawing and a browser file; a system that draws the boards' look | First reader, Looks |
| 6.3, "It has no web module" | The Web shell is the one reader of a store over the web | U | Desktop applications read the same web addresses, so the reading belongs in the library | Same data |
| 6.3, Settings | Shared by both desktop applications and the local server | N | Drop the local server | No local server |
| 6.4, projects, table, closing line | Four projects; Local server row | N | Three projects; no row | No local server |
| 6.4, Web shell | Store at its own address; a file is named by its place on the machine | I | Store at a given address; where a file leads on a website | First reader, Live |
| 6.5 | Module 4 reads through `dashboards-desktop` | I | It can also read the website's store | Same data |
| 7, diagram, both tables, sequence diagram | `csrv` and its edges; "Local server and a browser"; "`app-compose-server`'s build" | N | Remove them; show the website, its store and its reader | No local server, First reader |
| 7, "The order across repositories"; closing line | No website in it | I | The website waits for releases of module 1 | First reader |
| 8.1, "How they meet"; adoption table | Nothing of the scripts moves; templates: F3 then F4 | I | Temporary changes to today's pages; F2 is needed early; F4 no longer waits on F3 for the website | Live, Looks, Kotlin |
| 8.3, "The web application is served" | From the local server and the project site, and no other place | U | From the project site and the website | No local server |
| 8.6, last sentences | The website reads no board through the library. "Nothing there changes" | U | The website is the first reader | First reader |
| 8.6, note of 26 December | How the org board follows runs is open, settled with unit 14 | I | How it is kept current | Org board |
| 8.7, table | `app-compose-server` takes an application convention | N | Drop it | No local server |
| 8.8, version lines, releases, names | Four projects; the zipped local server; `boards.md` gains "the local server" | N | Drop all three | No local server |
| 8.8, "Nothing goes to npm … one built file" | A consumer takes the file | I | Which file a browser consumer takes | First reader |
| 9, table and bullets | A row for the local server's addresses; the contract graduates after Compose draws it | N, I | Drop the row; state tiers for the drawing and the web reading, and what the website's use binds | No local server, First reader |
| 10, three entries on the local server (makes the trees; inside the desktop application; in JavaScript) | Alternatives for a server on the machine | N | Drop, or keep as superseded | No local server |
| 10, "Changes pushed to the browser" | Argued for a server of files on the machine | I | Argued for the website's store, or dropped | No local server |
| 10, "A Kotlin/JS target"; "One Kotlin source, compiled to JavaScript" | "a reader this work does not have"; wins "if the JavaScript module were to be retired" | U, I | The website is that reader; say whether module 1 has an end once all is Kotlin | First reader, Kotlin |
| 11, units table and order | Unit 27; 28 waits "25 to 27"; 29 waits "21 to 28" and ships the server; "lines meet in units 25 to 27"; "no unit changes anything in another repository" | N, U | No unit 27; 25 and 26; 29's acceptance needs the website | No local server |
| 11, F1 | State boards in the library, when wanted | I | Needed before a state board is drawn from data and takes a new look | Looks |
| 11, F4 | HTML renderer of trees, after F3 | I | The website needs a renderer with the boards' look first | Looks, First reader |
| 11, F7 | Sound, progress notes, Source Tab: in the applications | I | Today's pages have them. Before they are replaced, each is built or given up | Looks |
| 11, F11 | Waits for "a second reader in a browser, such as" the website | I | That wait is met. The web store is needed; the Kotlin/JS target depends on how the website runs Kotlin | First reader, Kotlin |
| 11, F12 | A public site through the web application, from committed data | N | Replaced by the website's copies and live pages | First reader, Live |
| 11, follow-ups | No step takes drawn boards out of repositories | I | F14 (issue 43) | Looks |
| 12, "A server on the machine"; "Something fetched from another host" | Risks of the local server and of a fallback font | N, I | Drop the first; the second stays | No local server |
| 12, "Performance shape", "Concurrency", "R-126" | Data read on a machine | I | A public website draws the data: size on a phone, untrusted input, what may show | Live, Public cut |
| 12, "Cross-repository", `OrganizationPage` | "nothing changes" | U | The website takes releases, serves the web application and runs the service | First reader |

Sections 2.6, 8.7 and 12 are also stale for another reason: the build framework's first release has landed, its issue 15
is open, and a JVM application convention now has an issue there (67).

### 3. The contract and the library (read)

| Place | What changes |
|---|---|
| `contract/schema/board-index/1.schema.json`, `$defs/board` and `$defs/document` | `html` and `file` are required and must be `file:` addresses. A web store has neither. The contract is Experimental, so this changes under major 1, with fixtures and both lists in `test/gating/contract/` |
| same, `$defs/revision`, `live`, `description` | A SHA-256 has no order; `live` is a flag with no time heard; "a set of checkouts" |
| same, `kind`; `src/kinds/ids.js` | Three kinds. State boards are none of them (F1) |
| `contract/README.md`, "The documents under one address" | Names machines, a project site and a server on the machine as hosts. Keys are `<owner>/<repository>/…` in lower case with `!`; the copies stand at `/boards/<repository>/docs/…`. One rule must relate them |
| `contract/README.md`, "The rule for versions" | Graduation waits for the Compose applications; the website uses the contract first |
| `board-elements/1`, `openFile` and `openBoard` | Unchanged. The website needs a rule for where each leads, also before work lands. Nothing marks a held-back part |
| `src/index.js`, `src/preview/script.js`, `page.js` | No drawing exported; `node:crypto` in the page |
| `src/boards/plan-board/` | Reads no counts of open questions or findings that a cut document would carry, and says "none" where data is held back. Draws no Source Tab, sound or progress notes (F7) |
| `src/boards/links.js`, `repositoryPath` | Reads `.live/` and `file:` addresses; stays. Issue 53 is its known break for a live work board |
| `work-board/runs.js` `LIVE_LEDE`; `work-board/header.js`; `org-work-board/` header and `repositories.js` | Say "live view", "worktrees", "checkout's live data", "never committed". Each needs checking against what is sent and saved |
| `scripts/built-file.js` and its tests (branch); `package.json` `engines` | A Node floor alone. A browser floor is stated nowhere, while the source uses `toSorted`, `findLast` and `isWellFormed` |
| `test/`, `.github/workflows/ci.yml` | No case runs in a browser |
| `README.md`, `CONTRIBUTING.md` (module 3 rows and version lines) | Name `app-compose-server` |
| State boards and `docs/plans/board.json` | Mention the local server; a landing restates them |

`tokens/`, the vocabulary copy, `board-elements/1` itself and the three kinds' reading of committed data stay.

### 4. This repository (read, tried)

| Place | What changes | First |
|---|---|---|
| `CLAUDE.md` rules 1, 2, 3, 10; `docs/DEPLOYMENT.md`, "Policy" | Board data sent to the service changes the live site with no staging and approval. An exemption must name exactly it, beside issue 130's `/boards/`. The service and live pages keep the full path | issue 130's wording |
| `docs/DEPLOYMENT.md`, "Workflow", "Deploy mechanism", "Hosting", "Secrets", "Operating it" | A Node.js application with a staging instance; where its data and token are; how it is rolled back; how a live board is removed. New names the site's build must never contain | the hosting trials |
| `README.md`, "Modules", "Requirements", "Common tasks", "Hosting on Spaceship" | A service and live pages are missing; "two deployment shapes" | the service |
| `CHANGELOG.md`, `.gitignore` | Entries; the service's local files | |
| `.github/actions/spaceship-deploy` | Stops when `local-dir` has no `index.html`. Passes no `exclude`, so `node_modules` is never sent. Fit for live pages, not for the service | |
| `.github/workflows/deploy-spaceship.yml` | `build` stores the `web` output alone. `clean_staging` deletes all of the staging folder, so no staging data or application may stand there. The staging marking prefixed `[Staging] ` into 5 places of a board page (its `<title>` and 4 tooltips in script text) | |
| `.github/workflows/publish-docs.yml` | What is under `docs/` goes live unstaged, so neither the live pages nor the library file may stand there | |
| `.github/workflows/ci.yml` | Builds Gradle only; nothing tests a Node.js service | the service |
| `workflow-checks` | `DeployPushFilterTest` holds four patterns; new steps need their tests (issue 40) | |
| `web/…/components/Layout.kt`, `BOARDS_URL` in `SiteFooter` | Leads to `/OrganizationPage/docs/`. `ApiReferenceServingTest` ties it to `DOCS_URL` of `publish-docs.yml` | issue 130 live |
| `web` module | No test source set (issue 76) for any live page written here | |
| `server`, `shared` | Unchanged while the service is Node.js. No write route, token, store or board type exists (`configureRouting`, `ApiRoutes`) | |
| `docs/dashboards/` (`content.json`, `systems.json`, `workspace.dsl`) | A service, a data path and live pages are missing once built | each landing |

### 5. Open issues (listed)

**`.dashboards`**

| # | Title | Verdict | Why |
|---|---|---|---|
| 1 | The contract and `dashboards-js` (tracking) | changed | Gains the browser file as a stage |
| 2 | Kotlin library and Compose applications (tracking) | changed | Goal, stages and "Done when" name the local server |
| 3 | SpartanUI application (tracking) | kept | |
| 12 | The tooling and the built file | kept | Its file serves scripts, as scoped |
| 13 | Module 1's first release | wait added | On the browser file |
| 14, 15, 16, 18, 19, 20, 21 | Gradle build to the Kotlin definitions | kept | 20 then reads what issue 55 adds |
| 17 | Board kinds, board source, workspace source | text changed | The org board's note is answered here; the source must fit a web address |
| 22 to 27 | Desktop's boards to Workspace view | kept | |
| 28 | Compose desktop application | kept | Reading the website is a new issue after it |
| 29 | Compose web application | text changed | Also the website; where a file leads; the store's address |
| 30 | The local server | closed | Sub-issue of 2; its links to 31 and 32 go |
| 31 | Module 2's first release | wait taken away, text | Issue 30 |
| 32 | Module 3's first release | wait changed, text | Loses 30, gains the website's hosting of the web application |
| 33, 34, 35 | SpartanUI application's units | kept | A web source reaches 34 through the Workspace source |
| 40, 41, 42 | Drive in `openFile`; inherited properties; square-cost validation | kept | 42 matters more once untrusted data reaches a browser |
| 43 | Add to the design: repositories keep their boards' data | changed | Widen to the whole revision; F14 now waits for the website's drawing and F1, and some of its questions are answered |
| 49, 50, 52 | Repository case; figure's date; "landed with" | kept | Differences a reader would see at the takeover |
| 53, 55 | A live Row opens nothing; a roadmap is refused | kept | The takeover waits for both: under 55, some roadmaps give no document at all |
| 54 | Reviews miscounted | kept | Its two forms are not written by the boards' generator |

**This repository**

| # | Title | Verdict | Why |
|---|---|---|---|
| 130 | Publish committed dashboards | kept | Being built; live work must not write inside `/boards/<repository>/` |
| 131 | This roadmap | kept | |
| 36 | Staging target accepts a containing folder | text changed | Also a data or application folder |
| 132 | Uploads can leave deleted files | kept | Reaches any new upload |
| 75 | `staging.` subdomain does not work | kept | Matters if live data gets a subdomain |
| 93 | Waiting deploy blocks later approvals | kept | The service and pages pass that gate |
| 58, 59, 60, 12 | Lock file and Gradle jobs | kept | 60 gains a download if the library file is fetched by a build |
| 54 | System types on state boards | kept | New systems join its list |
| 76, 40 | `web` has no tests; step runner copies | kept | Both are met by new code |
| 94, 95, 124 | The Ktor server and its image | kept | The server is not deployed; they count for the Kotlin service |
| 35, 37, 38, 55, 56, 65, 66, 67, 68, 118 | Checks, tests, time limits, site text and layout | kept | New jobs should not repeat 35, 38 or 55 |

### 6. Policy texts (read)

| Text | State |
|---|---|
| `nomenclature/boards.md`, "Companions of the boards": a "published copy" is a private claude.ai page that nothing refreshes | Incomplete: the website's copies are public and refreshed, and the term is taken |
| same, "data view": the data file "as the file holds it" | Untrue of a public running board, whose file is cut |
| same, the boards' names | No term for a live or a public board; "the local server" must not be added |
| `documentation/planning-documents.md`: "No open point is committed open" | At risk if each update's full data is committed; depends on where it is saved |
| `documentation/boards.md` | Nothing untrue; silent on where boards are shown |
| `documentation/dokka.md` | Nothing changes |

### 7. What can serve as it is

| Exists | Serves | What it takes |
|---|---|---|
| `contract/fixtures/boards/`, an index and 23 keyed documents | A store for a trial page | Any static host. Its `file:` places are made up |
| `contract/fixtures/expected/` and the schemas | Checking a drawing | Nothing |
| `dashboards-js/src/` in a browser | Reading data and making a board | Nothing for a trial (tried); a built file for a release |
| `drawBody` and `STYLE` of the preview | The plain drawing on live data | Importing internal modules, or exporting them |
| `.github/actions/spaceship-deploy` | Uploading live pages and a library file | An `index.html` in the folder |
| The refusal step of `publish-docs.yml` | Refusing files the server would execute | A second caller |
| `workflow-checks`, `support/workflows/` | Tests of new workflow steps | New cases |
| `shared`, `ApiJson` and the JVM and JavaScript targets | Types of a later Kotlin service | All the types |
| `server` | The later Kotlin service's host | Write route, token, store, issue 94, a deployment. Not usable now |

### 8. What would stand beside its replacement

| Today's way | Beside | Move, stay or go |
|---|---|---|
| `publish-docs.yml` puts this repository's `docs/` at `/OrganizationPage/docs/` | The copy at `/boards/OrganizationPage/docs/` (issue 130) | Go, once `/boards/` refreshes on a push and `BOARDS_URL`, its test and rule 10 have moved |
| Boards that follow `.live/` files from disk | Live pages | Stay: they work with no network |
| Today's pages fed by the service | The library's drawing | Go at the takeover |
| The preview's page | The website's plain-drawing page | Stay; the page uses the drawing, not the file |
| The org board's live view reading sibling folders | The sent org board | Stay for disk use |
| The web application over fixtures on the project site | The same on the website | Stay |
| F12 and the local server | The website | Go |
| Committed drawn boards | Boards drawn from data | Stay until F14 |

## How comparable projects do it

- **One source, a file for each place it runs** (common practice; Chart.js 4.5.1, [`package.json`][chart]). It ships an
  ES module, a CommonJS file and a separate browser file named by `jsdelivr` and `unpkg`. A CommonJS file alone serves
  Node.
- **A reversed design decision is kept and marked** (one source's opinion, widely followed; [Nygard][nygard], 2011).
  These repositories already do both forms of it: dated "Noted" lines in the design, and a `superseded/` copy when a
  planning document is replaced.

No Kotlin construct decides any place listed here.

## Pitfalls and regrets

- **Deleting only the local server's lines.** It leaves "nothing changes in the website's repository", "no public site"
  and a web store locked in a closed application.
- **Calling the preview "the drawing".** It acts on no Tab or choice, and it is not exported.
- **Replacing today's pages with less.** The library omits the Source Tab, sound and progress notes, and three open
  defects make its boards differ.
- **Uploading the service with the site's action.** Its dependencies are left behind and the run still succeeds.
- **Data or an application inside the staging folder.** One `clean_staging` run removes it.
- **Two copies of this repository's boards** at two addresses, one refreshed on push and one by another workflow.

## Recommendation for this repository

Revise the design of `.dashboards` once, under issue 43, before unit 10 releases, with the replaced version kept under
`superseded/`. A replaced copy is right here: the changes reach requirements, systems, units and follow-ups, and dated
notes would leave most of the text contradicting itself. Do not file one issue for each place.

Add the browser form as its own small piece before the release, and leave issue 12 as it is. Reopening 12 would hold a
finished piece; a release without the browser form would have no user. Keep the look renderer apart from the preview,
and take it out of the chain F2, F3, F4.

### What it takes, by repository

| Piece | Repository | First |
|---|---|---|
| Revise the design (issue 43, widened) | `.dashboards` | The other findings of this roadmap |
| Close issue 30; edit 2, 13, 17, 29, 31, 32; move the waits | `.dashboards` | The revision |
| A browser file exporting the kinds and the plain drawing, with a browser case (new) | `.dashboards` | Issue 12 |
| Release 0.1.0 (issue 13) | `.dashboards` | The piece above |
| Issues 53 and 55, then 49, 50, 52, 54 | `.dashboards` | Nothing |
| The boards' look drawn from the tree, and what of F7 it keeps (new) | `.dashboards` | The browser file |
| Held-back parts in the kinds (new) | `.dashboards` | The form of the public document |
| `board-index/1` for a web store (new) | `.dashboards` | The store's form |
| Reading a store at a web address, for desktop and web applications (new) | `.dashboards` | Issue 17; the website's store |
| State boards' kinds (F1) | `.dashboards` | Their data form |
| Policy texts of finding 6 | `.github` | The revision |
| Exemption, documents and deployment of the service (new) | this repository | Hosting trials; issue 130's wording |
| Live pages, the library file, the web application's hosting (new) | this repository | The service; issue 13; issue 29 for the last |
| Retire `/OrganizationPage/docs/` (new) | this repository | Issue 130 live |

**Order among the open units.** Unchanged: 9 then 10; 11 (after the build framework's issue 15) then 12; 12 then 13,
14, 21; 14 then 15 and 19; 15 then 16 and 17; 17 then 18; the renderer, view and applications as they are. Gone: unit 27 with its
waits on 19 and 26, and the waits of 28 and 29 on it. New: unit 10 on the browser file, and unit 29 on the website
serving the web application, since acceptance 4 is checked there. Unit 28 gains no direct wait; unit 26 lands over
fixtures as planned.

## Load-bearing claims

1. The upload library leaves out `node_modules` unless told otherwise. "Default excludes, ignores all git files and the
   node_modules folder"; `excludeDefaults = ["**/.git*", "**/.git*/**", "**/node_modules/**"]`.
   [`module.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/module.ts), `ftp-deploy` v1.2.5.
2. The action at the version used here has that default. "`exclude` has the following default value", followed by
   `**/.git*`, `**/.git*/**`, `**/node_modules/**`.
   [README](https://github.com/SamKirkland/FTP-Deploy-Action/blob/v4.4.0/README.md), FTP-Deploy-Action v4.4.0.
3. CommonJS is Node's form, and browsers use another. "CommonJS modules are the original way to package JavaScript code
   for Node.js. Node.js also supports the ECMAScript modules standard used by browsers and other JavaScript runtimes."
   [Node documentation](https://github.com/nodejs/node/blob/v22.12.0/doc/api/modules.md), v22.12.0.
4. A mature library ships a browser file beside its Node file. `"jsdelivr": "./dist/chart.umd.min.js"` and
   `"main": "./dist/chart.cjs"`. [Chart.js `package.json`][chart], v4.5.1.
5. Keeping a reversed decision. "If a decision is reversed, we will keep the old one around, but mark it as
   superseded." [Nygard][nygard], 15 November 2011.

## Gaps

- Where the service, its data, the live pages and a staging instance stand, and whether the upload can reach them, is not
  settled here. The staging rows of finding 4 change with it.
- The website's Kotlin version may be the Compose web application or Kotlin/JS code in the site's own pages. F11's
  Kotlin/JS target and A15 hang on that.
- The form of the public document decides what the kinds and the contract must add.
- Whether staging's pages show live data, and from which instance, is open. Data goes to one sender's one address.
- Open: which of the Source Tab, sound and progress notes the library's drawing must have before it takes over.
- The boards' own scripts were not read; places inside them are not listed.
- The build framework's issues were read as web pages. No issue for a Compose convention or for a browser application
  was found by their titles or a search for "compose", which does not prove that none exists.
- Issue 12's branch may change before it merges. Its built file was read, not run.

[design]: https://github.com/SpartanLaboratories/.dashboards/blob/b65e83a3050db62e4a8888bd3b4b689331ee3958/docs/plans/1-contract-and-dashboards-js/architecture.md
[built]: https://github.com/SpartanLaboratories/.dashboards/blob/9c68b05/dashboards-js/scripts/built-file.js
[chart]: https://github.com/chartjs/Chart.js/blob/v4.5.1/package.json
[nygard]: https://www.cognitect.com/blog/2011/11/15/documenting-architecture-decisions
