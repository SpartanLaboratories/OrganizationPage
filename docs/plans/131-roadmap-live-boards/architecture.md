# Systems design: live boards on the website

Covers: [SpartanLaboratories/OrganizationPage#131](https://github.com/SpartanLaboratories/OrganizationPage/issues/131),
"Roadmap for live boards on the website".

This document designs the systems that put running boards on the website, draw boards from their data,
and hold the drawings behind one seam. It says what each system needs from the others, what comes
first, and which issues the work is filed as, each in the repository its work lands in.

Status: systems design — implementation plans to follow.

Related:

- the findings this design rests on: [`research/README.md`](research/README.md);
- the design of `.dashboards` at commit `1d84956`, "the library's design":
  [`architecture.md`](https://github.com/SpartanLaboratories/.dashboards/blob/1d849568d6240700d25ffe0e16268984b3dc5c8d/docs/plans/1-contract-and-dashboards-js/architecture.md);
- the copies of committed boards, issue 130, at commit `1a208f6`:
  [what others may rely on](https://github.com/SpartanLaboratories/OrganizationPage/blob/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/plan.md#12-interfaces-with-sibling-units)
  and [what it leaves to others](https://github.com/SpartanLaboratories/OrganizationPage/blob/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/consequences.md#follow-ups);
- this repository's deployment rules: [`docs/DEPLOYMENT.md`](../../DEPLOYMENT.md).

Code of this repository is cited as `path:line` at `1a208f6`.

## The whole in short

**A board's address.** Every board has one address for its whole life,
`/view/?repo=<repository>&issue=<number>`. While the work runs, the board there follows it within
seconds and shows what a public board may show. Once the work has landed, the address shows the board
with its design, and leads to the committed copy as soon as that copy is there.

**An update.** The sender of board updates judges a change, saves the whole data in a private
repository, builds the public documents from a closed list, and sends each with a counter. The live
service, at `live.spartanlaboratories.org`, checks the token and the counter and stores each document
as a file beside an index. The board's page asks for the index every few seconds.

**What draws the board** changes over time. The address does not.

| When | What draws | Comes from |
|---|---|---|
| first | today's board pages, fed by the service | the website; thrown away later |
| beside them | the JavaScript library's plain drawing, on a page of its own | a release of `.dashboards` |
| then | the boards' look, drawn by the JavaScript library | a release of `.dashboards` |
| then | web pages by the library's Kotlin code | a release of `.dashboards` |
| then | Compose | a release of `.dashboards` |
| then | SpartanUI, once it can run in a browser | other repositories first |

**The seam.** From the look on, a drawing is a folder of built files with a short description of
itself and one function, `start(element, given)`. One file of the site lists the drawings in order.
To change the drawing is to change that file, through staging and a person's approval. Where a
drawing cannot draw a board whole, or a browser cannot run it, the next one draws.

**The order.** The library's first release is under way. Beside it, five things wait for nothing: the
trials on the hosting account, the additions to the library's contract, the revision of its design, the
first part of the look, and the build framework's plugin for a library of several targets. Today's pages
go live as soon as the service stands. The seam arrives with the look, not before.

**The work** is 45 units in three repositories: 27 new issues, and 18 that exist, six of them amended.
Seven more issues of the library are amended and one is closed. Those eight are no units
([section 10](#10-decomposition)). [Section 3](#3-assumptions) lists what the design takes as given.
[Section 12](#12-considerations) holds the two calls that are left for a person.

## 1. Requirements

1. **Live boards.** A small service takes a board's changed documents while work goes on, and pages
   of the website show them within seconds. It starts as a Node.js application on the present hosting
   and moves to a server of its own later, behind the same addresses.
2. **The copies of issue 130 are the base.** They are not redone.
3. **An update** is judged before it is sent. Its whole changed documents then go to the website,
   each with a counter. The service checks the sender's token and nothing else, ignores a document
   older than the one it holds, and never refuses an update for what it says. One sender sends for
   all repositories.
4. **A public board shows, before its work lands:** the steps, the stages with their names, each
   review's outcome, the numbers of open questions and of review findings; the repository, the
   issue's number and title, its status and branch, the times; and the number, title and status of
   the issues its own is tied to. Why one issue waits for another does not show. An issue of a
   private repository is never named. Everything else appears when the work lands.
5. **The design of a board is never lost.** Only the copy sent to the website is trimmed. The whole
   data is saved at each update in a private repository that holds board data and nothing else. A
   landed board keeps showing its design.
6. **The drawings come in the order above.** Today's pages wait for the service alone. The plain
   drawing replaces no board. A landed board is never redrawn plainly.
7. **One seam** holds the three drawings in Kotlin, on the same data and at the same addresses. One
   setting says which is in use. It changes through staging and approval, and every visitor sees the
   same drawing.
8. **The library's first release** goes out as designed, with one file for Node.js. The file for a
   browser comes in a later release, before anything of the website loads the library.
9. **Looks.** Open boards and state boards take a new look by themselves. A closed board keeps its
   look until its repository accepts the new one.
10. **Kotlin in the end,** the boards' scripts among it. They go through the JavaScript library first.
11. **The website comes first.** The desktop applications follow. The library's local server is
    dropped. One form of data serves every application, with no change to the data or the service.
12. **Staging and approval** hold for the service, the live pages, the drawings and the setting. They
    do not hold for the board data sent to the service, nor for the copies.
13. **Later:** a server of its own, and accounts. Nothing built now stands in their way. Accounts are
    not designed here. The organization's work board is kept current as the other boards are.

**Done when:** a change to a running board shows at its address within seconds, in its public form;
the address shows the landed board with its design, and leads to the copy only when the copy is
current; a change of the setting changes the drawing and nothing else; every drawing the setting names
has passed the same checks, and what a reader loses by it stands where it is chosen; a visitor's
browser asks no other site; the whole data of every update is in the private repository; and a state
board is redrawn by a new version of a drawing with no commit in its repository.

## 2. Current state

**Baselines.** OrganizationPage at `1a208f6`, `.dashboards` at `1d84956`.

| What | How it is today |
|---|---|
| The site | One static artifact: `web` builds one page and `web.js` with webpack (`web/build.gradle.kts:9-28`), on Kotlin 2.4.20 and Compose 1.12.1 (`gradle/libs.versions.toml:2-3`). A second build's output already joins it, the API reference under `docs/api/` (`web/build.gradle.kts:55-65`). |
| The deployment | Builds once, uploads to staging, and uploads the same artifact to production after a person approves (`.github/workflows/deploy-spaceship.yml:66-86`, `:192-203`, `:264-301`). The upload action refuses a folder with no `index.html` (`.github/actions/spaceship-deploy/action.yml:66-69`). |
| What skips staging | Two publications, "and nothing else": `docs/`, and everything under `/boards/` (`CLAUDE.md:30-37`, `docs/DEPLOYMENT.md:31-39`). The site's build must never hold a top-level `OrganizationPage`, `staging` or `boards` (`docs/DEPLOYMENT.md:244-246`). |
| Kotlin for Node.js | `shared` compiles for the JVM and for Node.js, and its tests run on both (`shared/build.gradle.kts:8-16`). The Ktor `server` is deployed nowhere. |
| The copies | Live since 29 December 2026: 11 repositories, 1,463 files. Each copy has a `record.json` with every file's size and SHA-256. One script leads the links between copies, and leads a link to work that has not landed to GitHub (`board-pages/src/main/resources/site/links.js:13-37`). A landing in another repository reaches its copy with a timer, set for twice an hour, which GitHub runs late or leaves out (`.github/workflows/publish-boards.yml:11-19`). |
| The library's contract | Experimental. `board-index/1` knows three kinds of board, wants a place on a machine's disk for every board and document, and gives a document a revision that has no order ([`what-changes.md`](research/what-changes.md)). |
| The library's file | One CommonJS file for Node.js. No web page can load it, and it exports neither the plain drawing nor a version ([`library-releases.md`](research/library-releases.md)). |
| The library's design | It has a local server, no JavaScript target for its Kotlin code, and no step that draws the boards' look before the boards' templates have moved into the library. |

**What was measured** ([`research/README.md`](research/README.md)). Driven from outside by one
script, today's four kinds of board followed a change within seconds. The library's modules run in a
browser as they are. A board cut to its public form holds 5 KB where the whole holds 85 KB, and the
largest document is 2.58 MB. The boards change 320 to 520 times a day. A Kotlin/JS and a Kotlin/Wasm
program kept one contract, in an element and in a frame. A published Compose application ran in both,
and the keyboard's focus did not leave it.

**Outside facts.**

| Fact | Findings |
|---|---|
| Nothing has been tried on the hosting account. Its firewall may turn away `PUT`, a compressed body or a large JSON body. The host may stop an application, and may run several copies of it. | [`node-hosting.md`](research/node-hosting.md) |
| A path of the main site cannot be handed on to another server. A host name of its own can. | [`addresses.md`](research/addresses.md) |
| The host sends no `Cache-Control`, and sent a JSON file of 1 MB uncompressed. | [`published-store.md`](research/published-store.md) |
| Kotlin/JS makes ES modules only when told to. `@JsExport` is experimental on both targets, and Kotlin/Wasm exports functions only. | [`one-seam-for-the-drawings.md`](research/one-seam-for-the-drawings.md) |
| Compose for the web is Beta. It fetches fonts from another host unless told not to. Its defaults for WebGL2 and for the tree a screen reader uses change in 1.14.0-alpha01. A first visit loads about 5.4 MB. | [`kotlin-in-the-browser.md`](research/kotlin-in-the-browser.md) |
| GitHub's immutable releases are off in `.dashboards`, and cover only releases published after the switch. | [`library-releases.md`](research/library-releases.md) |
| The build framework has no plugin for a library of several targets. Its [issue 15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) is that plugin, and names the `js` target for the libraries it serves. Its [issue 67](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67) is a convention for an application on the JVM. No issue there covers a program in a browser, or Compose. | read on 29 December 2026 |

## 3. Assumptions

**What the design takes as given.** One list. The right column says what would change if a line
were otherwise.

| # | The design takes as given | If it were otherwise |
|---|---|---|
| | **What visitors see** | |
| 1 | Until there are accounts, the website is sent only what a public board shows. The rest is not hidden on the page; it is not there. | The service would trim, and so judge a board. |
| 2 | The names of stages show, also where one reads like the name of a class or a file (34 of 428 today). | Stages show by number, or a rule for naming them is made where they are written. |
| 3 | How many reviews a piece of work may have, and how many findings were put right on the spot, show too. The parts inside a stage do not. | One line more or less on the list of what shows. |
| 4 | The board of a tracking issue shows its units whole as soon as its design is on the default branch. Only a unit being worked on is trimmed. | The whole chain stays trimmed until its last unit lands, although its design is public on GitHub. |
| 5 | Holding back covers what is sent to the website. A board that stands on a default branch while its work goes on is public in full, on GitHub and among the copies. | The copies of issue 130 would have to trim too. |
| 6 | Work that is given up keeps its trimmed board on the website, marked as given up. Its full record stays in the private repository. | Its address says only that the work was given up. |
| 7 | A board gets a new address, `/view/?repo=…&issue=…`, and keeps it for its whole life. Once the work has landed, that address leads to the committed copy as soon as the copy is there, and shows the landed board with its design until then. The data and the service stand under a new name, `live.spartanlaboratories.org`. | The data stands under a path of the site, and the later move takes the whole site with it or changes an address. |
| 8 | A closed board that a drawing of the library drew when it closed is not led away. It is drawn at its address. Only a closed board with no drawing of its own is led to its committed page. | Such a board would change to the look of its committed page. |
| 9 | A board that nothing has been heard of for 15 minutes says so. A board that nobody ends is taken away after seven days without a word, and comes back when something is heard of it. | Other figures. The service states them, so no page changes. |
| 10 | State boards are drawn from their data within this roadmap and shown as copies until then. They change only when work lands, so they get no updates within seconds. | They stay copies, and a new look needs a commit in every repository. |
| 11 | The library's plain drawing gets a page of its own, open to everyone, linked from nowhere and kept out of search engines. It replaces no board. Each later drawing is tried the same way, at an address of the same kind, before the setting can name it. | A new drawing is seen on live data only on staging. |
| 12 | A live board on the website has no sound and shows no progress notes. Both stay on a developer's own computer. The plan documents of a board's Source Tab are reached as the pages that the copies already have. | Each is built into the look before it takes over. |
| | **The drawings and the setting** | |
| 13 | One setting of the website says which of the three Kotlin drawings the live boards use: web pages first, Compose when its web application is built, SpartanUI when it can run in a browser. It changes through staging and approval, and every visitor sees the same drawing. There is no control for visitors. | A control would put one drawing first for one browser. |
| 14 | The boards' look drawn by the JavaScript library stands behind the same setting, because that costs little. Today's pages and the plain drawing do not, because fitting them would be work that nothing else uses. | The look needs a way of its own to take over board by board. |
| 15 | The setting holds for open boards, work boards and state boards at once. State boards are planned as web pages alone, first in JavaScript and then in Kotlin, so they stay web pages when Compose is chosen. Closed boards keep their look until their repository accepts the new one. Accepting moves all closed boards of that repository together. | State boards in Compose are one more unit in `.dashboards`. Each closed board names its own drawing. |
| 16 | A closed board also keeps the kind of drawing it closed with. When the setting turns to Compose, a board that closed as a web page stays one until its repository accepts otherwise. | Closed boards change their look without their repository's word. |
| 17 | Where pictures show no difference between two drawings, the setting may say that the one now draws the other's boards. That is how closed boards move from the look in JavaScript to the web pages in Kotlin. | The old version stays on the site for the boards it drew. |
| 18 | Where the chosen drawing cannot draw a board whole, or a visitor's browser cannot run it, another drawing stands in for that board or that visitor. So the look takes over board by board, and nobody gets an empty page. | Such a visitor reads a sentence in place of a board. |
| 19 | Compose in a browser cannot offer finding text, links in a new tab, printing, translation and the browser's text size as web pages do, and loads several megabytes on a first visit. It can still be chosen. Whoever approves the choice is told what visitors lose. | It could never be chosen. |
| 20 | The same holds for a drawing that cannot be used by keyboard alone, as SpartanUI is planned. | SpartanUI could not be chosen before it gains use by keyboard. |
| 21 | One thing is a condition for every drawing: the keyboard has to be able to leave it again. In a trial, another project's Compose application kept the keyboard inside. Two ways out are known and not yet tried. | If neither works, that comes back as a question before Compose can be chosen. |
| 22 | That Compose fits behind the setting was tried with another project's application, because the library has none yet. The library's own is tried as soon as there is one: the sample of its Theme. | If it does not fit, the seam is changed, not the requirement. |
| 23 | The roadmap keeps a place for SpartanUI in a browser: its last unit takes SpartanUI as a drawing. Making SpartanUI run there is work of its own in other repositories, and has no issue yet. The Compose and SpartanUI applications for the desktop stay where they are in the plan of `.dashboards`, after the website, and are no units here. They read the same data at the same addresses. | The seam would hold two Kotlin drawings, and SpartanUI would come back as a question of its own. |
| | **The data** | |
| 24 | The whole data of a running board is saved at every update in a new private repository. Somebody has to make it once and give the sender access. `board-data` is a suggested name. | The whole data of a running board would exist only on the machines of the work. |
| 25 | With each document, the sender also states the board's line in the index: its kind, its title, its issue's number and the address of its committed page. The service copies that line and judges none of it. | The service would have to read boards to list them. |
| 26 | The sender can save into that repository from where it runs. Only a trial can show it. | A storage service takes its place. It needs an account and a key. |
| 27 | A board that has ended keeps its last public document at the service until its repository becomes private. That is what its address shows before the copy is there, and what a desktop application reads. | A given-up board has nothing to show. |
| 28 | Only the sender of updates notices that a repository has become private. While it is not running, that repository's boards can stay readable for up to seven days. | The service would have to ask GitHub, which it does not. |
| | **The hosting** | |
| 29 | The service starts on the present hosting. Only the trials show whether the hosting can carry it. | Live boards need the server of their own first, and that comes back as a question. |
| 30 | The service, the live pages, the drawings and the setting go through staging and approval. The board data sent to the service does not. | No board would be live. |
| 31 | The service's working part is written in Kotlin and compiled for Node.js, so that the later server runs the same code. | If the hosting takes only PHP, or does not run the compiled program as it runs a plain one, a small plain program is written and thrown away at the move. |
| 32 | A released drawing is committed in the website's repository. A drawing of more than 5 MB a version, which today means Compose alone, is downloaded when the site is built and checked against a committed hash. | Each Compose version adds about 15 MB to the repository for good. |
| | **The library** | |
| 33 | The library's first release goes out with a file for Node.js alone. The file for a browser follows in a later release, before anything of the website loads the library. | A file for a browser in the first release would hold that release back, and nothing of the website needs it so early. |
| 34 | GitHub's setting that makes releases unchangeable is switched on in `.dashboards` after its first release and before that later one. It takes administrator rights to that repository ([Consideration 1](#12-considerations)). | A released file could be changed after the website has taken it. The committed hash would show it, and the download of a large drawing would fail. |
| 35 | The changes made to today's pages are thrown away when the look has taken over. The parts of the page that read the address, follow the data, show whether the board is live and hand over are written apart, and stay. | They are written twice. |
| 36 | The web pages in Kotlin get version numbers of their own, and Compose for the website is released as soon as its web application is built. Neither waits for the desktop applications ([Consideration 2](#12-considerations)). | Both wait for the Compose desktop application. |
| 37 | The build framework is asked for two things that have no issue yet: a convention for a program that runs in a browser, and one for Compose. Its issue 15 already names the JavaScript target. | The Kotlin drawings wait, and the look in JavaScript goes on drawing. |
| 38 | Once the Kotlin version does everything the JavaScript library does, nothing new uses that library. Retiring it is a later call. Its last versions stay on the site for the closed boards they drew, until the web pages in Kotlin draw those boards the same. | Retired earlier, the library would leave those closed boards with no drawing. |
| | **Later, or not at all** | |
| 39 | The login gives administrators and developers the full live view. Answering the questions of a running piece of work from a board is not part of this roadmap. | Answering from a board needs a way to write, which nothing here has. |
| 40 | The board views on a developer's own computer are neither extended nor removed. The planned local board server is dropped. | With the local server kept, the web application would be checked on a machine, and not on the website. |
| 41 | The scripts in Kotlin, the server of its own, the login and SpartanUI as a drawing get their place and order now, an issue each, and a detailed plan when their turn comes. The roadmap closes only with the last of them. | Without an issue, what is kept free for them now has no place to point at. The roadmap would close sooner. |
| 42 | Repositories go on keeping their drawn boards for now. The revision of the library's design says when and how they stop. Taking the drawn boards out is a change of its own in each repository, after this roadmap. | Taken out earlier, the drawn boards would leave closed boards with no look of their own. |
| 43 | To list boards that were closed before the service existed, a desktop application needs a list of the copies in the library's form. That list is made when the desktop applications are built. | Made now, it would be a change to the publish of issue 130 that nothing on the website uses. |
| | **Beside the units** | |
| 44 | The organization's vocabulary for boards gains the kind `state-board`, and three words for what the website shows: *board copy*, *live board* and *public form* ([7.2](#72-the-work-kept-outside-these-repositories)). It also takes the names that the library's design asks for, without the local server. None of this is an issue here, because the vocabulary belongs to the organization's rules and is changed with them. | The words would differ from one repository to the next. |
| 45 | Each release of the library that a unit here makes is made by hand, when a person says so, as its first release is. There are about a dozen. The unit stays open until its release is out. | A workflow would make the releases. The library has none, and no unit here adds one. |

**What could not be established.**

| # | The design relies on | If it is false |
|---|---|---|
| T1 | The hosting account can make the two host names with certificates, run a Node.js application, let one form of write through, and serve the documents as files, compressed, with the headers of [6.1](#61-the-systems). | By failure: a PHP script; the application answers the readers; or line 29. |
| T2 | The sender can commit and push to a second repository from where it runs. | Line 26. |
| T3 | A Gradle build of a Kotlin/JS module gives ES modules that a page imports with no bundler. Only the compiler has been run. | The lasting parts of the page start as a plain JavaScript module with the same exported names. |
| T4 | The library's own Compose application runs behind the seam in a frame, with its own faces and no font from another host, and focus leaves it by Tab or by a key of the page. | Lines 21 and 22. |
| T5 | A drawing needs nothing from the page beyond the members of [6.3](#63-the-seam-the-contract-of-a-drawing). `theme()`, `follow`, `failed` and `assets` have not been tried in that form. | A member is added. The contract is Experimental. |
| T6 | The web server obeys an `.htaccess` in `drawings/`: `application/wasm`, compression, long caching. | The host is asked. Until it does, no drawing with WebAssembly is served. |
| T7 | Firefox, Safari, a real phone and a screen reader behave as Chrome did in the trials. | The conditions of [10](#10-decomposition) find it, and the unit that takes over waits. |
| T8 | The sender's last write at a landing is the committed data file, byte for byte. | The page reads the copy's data once and compares the landing stamps. |

## 4. Non-goals

- **Accounts are not designed.** The names `full/` and `auth/` on the two new host names stay free
  for them, and public data keeps its open header for good. Accounts change what `read` gives a
  drawing, not the contract of a drawing.
- **No unit for a desktop application,** and no list of the copies in the library's form (line 43).
- **Making SpartanUI run in a browser is no unit here.** That work lies in SpartanGraphics and
  SpartanUI. `spartanui-drawing` waits for it.
- **The drawn boards stay in the repositories.** Their removal comes after this roadmap (7.4).
- **The copies of issue 130 are not redone.** Only their `links.js` changes. `/OrganizationPage/docs/`
  and the footer's link stay as they are.
- **Nothing is pushed to a reader.** A page asks. A notice that says "look again" can be added on a
  later server without changing the store.
- **No control for visitors** over the drawing, no sound and no progress notes on a public board, and
  no rule for naming stages or branches.
- **The website compiles no drawing** and does not move its Kotlin or its Compose for one.
- **The sender of board updates and the boards' own scripts are no units.** They are kept outside
  these repositories. [7.2](#72-the-work-kept-outside-these-repositories) says what is asked of them.

## 5. System inventory

**This repository.** New unless marked.

| System | Where | Responsibility | Owns | Does not own |
|---|---|---|---|---|
| **Live service** | module `live-service`: Kotlin Multiplatform, common code and a host for Node.js | Takes a write from the sender and applies it if its counter is newer. | The counter rule and the records; the lock and the rename; the indexes; the token check; an answer that names its release. | What a board says; trimming; answering a reader. |
| **Write interface** | wire forms in `shared`, package `…shared.live`; the table of cases as a data file in `live-service` | States what the sender sends and what the service answers. | Addresses, headers and outcomes; the cases every implementation passes. | The form of a board's data. |
| **Live store** | files under `live.spartanlaboratories.org/data/` | Holds the indexes and every public document, for any reader. | The files. Their form is the library's contract. | Who may write. |
| **Board view** | module `board-view`: Kotlin/JS, ES modules; served at `/view/` | Is a board's page: reads the address, follows the store, says whether the board is live, and hands over. | The address and the history; the pace; the bar over a board (where the reader is, the live mark, the theme Switch); the hand-over; the sentences for no board. | A board's data beyond the index; any drawing. |
| **Today's pages and their script** (thrown away later) | `board-view`, folder `today/`, plain JavaScript | Shows today's three board pages on live data. | The three pages, made from committed board pages; one script that reaches into their inner names. | Following the data, which it takes from Board view. |
| **Trial pages** | `board-view`, served at `/try/…` | Show a drawing on live data before any board uses it. | `/try/dashboards-js/` for the plain drawing; `/try/<drawing>/` for a drawing that keeps the contract. | Any board's address. |
| **Drawings and the setting** | folder `drawings/` at the repository's root, served at `/drawings/` | Holds every released drawing the site has taken, and says which is used. | `drawings/<name>/<version>/`; the setting, `drawings.json`; the script that takes a release; the checks. | Building a drawing. |
| **Chooser** | `board-view`, package `…boardview.choice` | Picks the drawing for a board and a browser, starts it, and finds what stands in. | The rule of [6.3](#63-the-seam-the-contract-of-a-drawing); the frame; the tests of what a browser can run. | What a drawing draws. |
| **Service deployment** | `.github/workflows/deploy-spaceship.yml`, `.github/actions/spaceship-deploy` | Brings the service's code to staging and, after approval, to production. | An artifact of its own; two uploads; the check that the new release answers. | Board data. |
| **Copies' link script** (existing, changed) | `board-pages`, `links.js` | Leads the links of a copied board. | New: a link to a board that no copy holds leads to that board's address at `/view/`. | Whether that board is live. |

**`.dashboards`.** New unless marked.

| System | Where | Responsibility | Owns | Does not own |
|---|---|---|---|---|
| **Contract of a store at a web address** | `contract/` | States the index, the public forms of a board and the form of a link. | `board-index/1` as changed; one closed schema for each public form; `heldBack` and `openQuestions`; the link form with its fixtures. | The write interface. |
| **Contract of a drawing** | `contract/` | States what a drawing is given, provides and must meet, and tries any drawing the same way. | The host contract; the manifest `board-drawing/1`; the reference frame page; the harness page over the fixture store. | The setting; the page. |
| **Browser file** | `dashboards-js` | Gives the library as one ES module a browser can load. | The plain drawing as a public function; a drawn board changed in place; the version; the schemas it reads. | The look. |
| **The look** | `dashboards-js/src/look/` | Draws an element tree in the boards' own look. | Pure drawing to text; one stylesheet from the contract's tokens; `mount`, `lookCovers`, `start`; its folder. | The plain drawing, which stays plain. |
| **State-board kind** | `contract/`, `dashboards-js/src/boards/state-board/` | Turns a state board's data files into its element tree. | The kind `state-board`; the contract's additions; fixtures and golden trees. | The writers of the data files. |
| **Kotlin library** (planned, changed) | `dashboards-core` | As the library's design has it, with a `js` target beside `jvm` and `wasmJs`. | As designed. | As designed. |
| **Web pages in Kotlin** | new module `dashboards-html`, with its shell | Draws the look's markup from the Kotlin tree. | `start`; the Workspace source over `read`; its folder; a version line of its own. | The stylesheet, which is the look's. |
| **Compose Web shell** (planned, changed) | `app-compose-web` | Runs the Compose Board renderer behind the seam. | `start`; `frame.html`; its faces; its folder. | The bar and the list of the Workspace view. |
| **Data rules and writers** | `dashboards-js`, later `dashboards-core` | Hold what the boards' own scripts hold today. | The rules of a board's data; an event's effect on it; the builder of the public forms and its checks. | Handling a request, which stays with the scripts. |

Outside these repositories stand the sender of board updates, the boards' own scripts and templates,
and the private repository that holds the whole data.

## 6. Interactions

### 6.1 The systems

```mermaid
flowchart LR
  subgraph out["Kept outside these repositories"]
    scripts["The boards' own scripts"]
    sender["The sender of board updates"]
  end
  full[("Private repository<br/>the whole data")]
  repos["Repositories<br/>committed boards"]
  subgraph host["live.spartanlaboratories.org"]
    svc["Live service<br/>write/"]
    store[("Live store<br/>data/: indexes, documents")]
  end
  subgraph site["spartanlaboratories.org"]
    view["Board view<br/>/view/"]
    today["Today's pages<br/>and their script"]
    choose["Chooser<br/>and the setting"]
    draws["Drawings<br/>/drawings/"]
    trial["Trial pages<br/>/try/"]
    copies[("Copies<br/>/boards/")]
  end
  subgraph lib[".dashboards"]
    contract["Contract: store, public forms,<br/>link form, contract of a drawing"]
    js["dashboards-js: definitions,<br/>plain drawing, look"]
    kt["Kotlin: dashboards-core,<br/>web pages, Compose Web shell"]
  end

  scripts --> sender
  sender -- "whole data, every update" --> full
  sender -- "public documents, counters" --> svc
  svc -- "renames into place" --> store
  view -- "asks every few seconds" --> store
  trial --> store
  view --> today
  view --> choose
  choose -- "start(element, given)" --> draws
  view -- "record, data, hand-over" --> copies
  repos -- "the publish of issue 130" --> copies
  js & kt -- "release: a folder" --> draws
  js -- "release: the browser file" --> trial
  sender & svc & view & draws -. "held to" .-> contract
```

**What stands where.**

| Address | Holds | Written by |
|---|---|---|
| `live.…/data/index.json` | The one name a reader knows: running boards, the work boards, and boards that ended in the last seven days. It states the pace, and when a board counts as silent. | the service, at most once a second |
| `live.…/data/d/<sha256>.json` | One file for each revision of a document. A replaced one goes after ten minutes. | the service |
| `live.…/data/ended/<owner>/<repository>.json` | The boards of one repository that have ended, in the index's own form. The main index names these files. | the service, when a board ends |
| `live.…/write/`; `live.…/full/`, `live.…/auth/` | The write interface; and nothing, kept free for accounts. | — |
| `live-staging.…` | The same for the staging service, with folders and a token of its own. | the staging service |
| `spartanlaboratories.org/view/`, `/try/`, `/drawings/` | The board's page, the trial pages, the drawings and the setting. | the site's deployment |

Every answer under `data/` carries `Access-Control-Allow-Origin: *` and
`Access-Control-Expose-Headers: Date`. An index carries `Cache-Control: no-cache`, a document a long
and immutable lifetime. Staging pages read the live store, because board data is not staged. A switch
that works only under `/staging/` reads the staging store.

**What crosses each boundary.**

| Between | What crosses | Kind | Contract |
|---|---|---|---|
| Sender and private repository | the whole data of each changed board, one commit an update | `git push`, at most every ten seconds | none of these repositories |
| Sender and Live service | a whole public document with its counter, its digest and the index line of its board; the end of a board with its reason; a repository closed or opened; a sign of life; the list of what is stored | HTTPS call | the write interface |
| Live service and Live store | a document under its content's name, then the index | file rename | the store's layout, in the library's contract |
| Live store and a reader: Board view, a trial page, later a desktop application | the index; each document whose revision changed | `GET` with revalidation, every `interval` seconds while the page is seen | `board-index/1` |
| Board view and the copies | a copy's `record.json`; a landed board's data; the committed page | `GET`, `location.replace` | the addresses of issue 130 |
| Board view and today's pages | the document, the live state, the board's name | call into the page's inner names | none: a check holds that each name the script uses is still there |
| Board view and a drawing | the seam | call | the contract of a drawing |
| A drawing and its folder | its own files | `fetch`, from that folder alone | `drawing.json` |
| A release of `.dashboards` and `drawings/` | a folder with its hash | a pull request, staging, approval | the release's file name and hash |
| The boards' own scripts and the setting | what a board closing now is stamped with | `GET` | `drawings.json`, `closing` |
| A repository and Board view | the drawing its closed boards accept, one committed file | read from the copy | 6.3 |

**The write interface in short.** Each whole document goes under its own key with a counter, and is
applied only if its counter is greater than the stored one. An ignored write is answered as a success
that says what is stored. The counter is the number the service last reported plus one, and never
comes from a clock. One change to several documents is several requests, the lowest board first. The
service never reads a board: the sender states the board's line in the index, and the service copies
it. The trials pick the form of the request. [`write-interface.md`](research/write-interface.md) has
the addresses, the answers and the cases.

### 6.2 A board's life

```mermaid
stateDiagram-v2
  [*] --> Unknown
  Unknown --> Running: first update
  Running --> Running: update or sign of life
  Running --> Silent: nothing heard for 15 minutes
  Silent --> Running: heard again
  Silent --> Expired: seven days without a word
  Expired --> Running: heard again
  Running --> Landed: the work lands and the full data is sent
  Running --> GivenUp: the work is given up
  Silent --> GivenUp: given up from the saved data
  GivenUp --> Running: the work is taken up again
  Landed --> CopyCurrent: the committed copy is there
  Running --> Private: the repository becomes private
  Landed --> Private: the repository becomes private
  GivenUp --> Private: the repository becomes private
```

| State | At the service | In the private repository | What the address `/view/?repo=…&issue=…` does |
|---|---|---|---|
| Unknown | nothing | nothing | Says that nothing is known of this board yet, links the issue on GitHub, and keeps asking. |
| Running | the trimmed document, live | `live/…`, every update | Draws the board, live. |
| Silent | the same; `heard` grows old | the same | Draws it. The live mark says since when nothing was heard. |
| Expired | the document removed, the counter kept | `live/…`, with an old time | Leads to an older committed copy if there is one. Else it says that the board is no longer followed. |
| GivenUp | the trimmed document, marked, kept | moved to `given-up/` | Draws the trimmed board, marked as given up, for good. |
| Landed | the full document, marked, kept | removed from `live/`; the history keeps it | Draws the landed board, design included. |
| CopyCurrent | the same | the same | A board with no drawing of its own: leads to its committed page, the `#` kept in today's form. A board with a stamp or an acceptance: drawn at the address, from the copy's data. |
| Private | everything of the repository taken away at once | unchanged: none of it is public | Says that there is no board here. |

- **A work board does not land.** `/view/?repo=…` is a repository's work board, and `/view/` the
  organization's. Each is live while anything under it runs, and is drawn from its copy otherwise.
- **The copy is current** when its `record.json` lists the board's data file with the hash that the
  index gives for the landed document, and lists the board's page. The page learns this without
  loading the board. In a repository whose landings do not start the publish, that can take hours.
  The address shows the landed board from the service until then.
- **An old board is found by its number** in three places, in this order: the main index, the ended
  index of its repository, and the copy's record, where an issue's folder begins with its number.
- **Once repositories keep only their boards' data,** there is no committed page to lead to. The
  address then always draws, from the copy's data, with the drawing that the board's stamp or its
  repository's acceptance names. The change that removes the drawn boards is that acceptance (7.4).
- **Work given up** needs only the saved data: its last version is marked, its folder moves to
  `given-up/`, and the trimmed board is sent once more with its end.
- **Work taken up on another machine** starts from the saved data: the documents, and the branch they
  name. Its counters go on from what the service last reported.

### 6.3 The seam: the contract of a drawing

One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the
links, the choice and the hand-over. A drawing is a folder of built files at
`drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls
`start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a
frame that the page makes from the folder's `frame.html`, by the same call.

**What a drawing is given.**

| Member of `given` | Form | Meaning |
|---|---|---|
| `contract` | number | The contract's major version. |
| `assets` | text | The address of the drawing's own folder. |
| `board` | text | The board asked for: the key of its first data document, as the index names it. |
| `read(key)` | text, or `null` | `index.json`, or a document it names, as the page last read it. The index names at least the board asked for. |
| `theme()` | text | `light` or `dark`: what the reader chose on the page, else what the browser asks for. |
| `address(what, value)` | text, empty if nowhere | Where an `openBoard`, `openFile` or `openLink` leads, for a real link. |
| `follow(what, value)` | call | The same for a drawing that has no links: the page goes there. |
| `open` | text | What stands behind the `#` at the start, in the link form. |
| `opened(open, newEntry)` | call | The reader opened something. The page writes the address. |
| `failed(reason)` | call | The drawing cannot go on. The page ends it and takes the next. |

**What a drawing provides.**

| It provides | Form |
|---|---|
| `drawing.json` | The manifest, a `board-drawing/1` document: `drawing`, `version`, `contract`, `entry`, `frame` (yes or no), `height` (`content` or `window`), `exit` (`tab` or `key`: how focus leaves), `needs`, `reads` (schemas), `boards` (kinds), `lacks`. |
| `start(element, given)` | A running drawing, or `null` when it cannot draw this board whole. It may answer with a promise. |
| `update()` | Something that `given` gives has changed: read again. It answers `drawn`; `kept`, when the new data could not be read and the last drawing stands; or `cannot`, when this board can no longer be drawn whole, as at a landing. |
| `show(open)` | The address changed, by the back button or a link. |
| `end()` | Leave nothing behind. |
| `frame.html`, for a drawing in a frame | The frame's page, as the contract's reference has it. It offers a promise that the page waits on. |

- **Only texts, numbers, truth values and functions cross.** The contract holds no type of any
  language and no array: an array from another frame fails in Kotlin/Wasm.
- **Anything a drawing throws counts as a failure.** The page reads nothing from it, because an
  exception out of Kotlin/Wasm can be read only in newer browsers.
- **The frame has the page's own origin.** The page reaches the frame's body only then. So the
  drawings' folders stand on the site's own host name, never under `live.…`, and the frame has no
  `sandbox` that leaves out `allow-same-origin`.
- **A drawing never follows the data and never writes the address.** It reads through `read` when
  `update()` says so, and reports through `opened`.

**How a drawing is chosen.**

| Step | Rule | What stands in |
|---|---|---|
| The setting | `drawings/drawings.json`, a file of the site's build. `known`: every drawing version the site has taken, in the order it went live, with its hash and its `without`. `order`: what is tried, first to last. `closing`: for each kind of board, the drawing and version that a board closing now is stamped with. `replaced`: this version is now drawn by that one. | |
| A closed board | Its stamp and its repository's acceptance each name a drawing and a version. The one that stands later in `known` goes before `order`, after `replaced` is followed. | With neither, or with a name the list does not hold: its committed page. |
| Filter | The board's kind is in `boards`, its documents' schemas are in `reads`, `contract` is one the page speaks, and the page's own test passes for each of `needs`. A need the page does not know fails. | The next one. |
| Start | `start` answers a running drawing. | On `null`, a throw, `failed` or `cannot`: the next one. |
| None left, work running | | Today's page while it exists; else an older committed copy; else a sentence. |
| None left, work landed | | The committed copy's page; until it is there, today's page while it exists; else a sentence. |

- **A change of the setting** is a pull request to that file. Staging shows it, a person approves,
  and production gets the staged artifact. The file is read with revalidation and takes effect at
  the next load. **The way back** is a revert on the same path, or the `production` job of an earlier
  run, which GitHub allows for 30 days
  ([issue 56](https://github.com/SpartanLaboratories/OrganizationPage/issues/56)).
- **The stamp** is one field of a landed board's data. The boards' own scripts write it in the commit
  that lands the work, from `closing`. **The acceptance** is one committed file in a repository. It
  reaches the site with the copies, and moves all closed boards of that repository together.
- **Before a repository accepts,** each of its closed boards can be looked at in a new drawing at the
  trial address, `/try/<drawing>/?repo=…&issue=…`, drawn from the copy's data. A closed board that no
  drawing can draw whole keeps its committed page, also when the others leave the repository. The
  library's definitions read all 83 closed boards of 29 December 2026.
- **A control for visitors** could later put one drawing before `order` for one browser. Nothing in
  the contract or in the setting changes for it. It is not built.
- **Where a taken drawing is kept.** Its folder is committed under `drawings/`, with its hash in the
  setting. A folder of more than 5 MB a version is not committed: the build downloads it from its
  release, which cannot be changed, and checks it against the committed hash. Today that is Compose
  alone, at about 15 MB a version. Every version in `known` is in every build, because the upload
  deletes what a later build lacks.
- **A later release of a drawing the site already has** is taken by one pull request: its folder, its
  hash and its line in the setting, through staging and approval. It is no unit of its own.

**What a drawing has to meet before the setting can name it.** Every drawing must:

| Condition | Checked by |
|---|---|
| Answer the calls above, and answer `null` instead of a part of a board. | the harness page over the fixture store |
| Draw every golden tree of the kinds it names, light and dark, with no element left to the fallback, and say what is held back. | the same, and pictures |
| Change nothing outside its element: styles, ids, the title, the address, the history. | styles and address compared before and after |
| Take all data from `given`, fetch only from its own folder, and ask no other host. | the request log |
| Follow `update()`, and keep what the reader has open and the place. | changed fixture data |
| On `end()`, remove listeners, frames and observers, and release its graphics context. | thirty starts and ends |
| Let the keyboard's focus leave it: by Tab, or by a key that the page offers and names. | by hand |
| Name its needs and what it lacks truthfully. | a test for each need; review |
| Have stood at its trial address on live data, on staging and then live, and be approved. | the deployment |

**A drawing may lack these,** and the setting then names each: `find`, `copy`, `link-in-new-tab`,
`print`, `translate`, `text-size`, `screen-reader`, `keyboard` (using the board by keyboard alone) and
`phone` (a narrow screen). An entry of `known` repeats them as `without`, and a check of the repository
fails when the two differ. A change that adds a loss therefore shows in the pull request that a person
approves. Compose and SpartanUI can be chosen this way. Leaving a drawing by keyboard is not on this
list: it is a condition.

**Which drawings stand behind it, and from when.**

| Drawing | Fit | Written for it | Arrives with |
|---|---|---|---|
| Today's three pages | Outside. The page's last choice writes the document over itself. | The script that is thrown away. | `live-pages`. It waits for nothing of the seam. |
| The plain drawing | Outside, at `/try/dashboards-js/`. It would need a wrapping that serves nothing else. | A page of its own, on the same lasting parts. | `trial-page` |
| The look, in JavaScript | Inside, in the element. | `start` over its `mount(element, tree)`. | `look-takeover`: the manifest, the setting and the choosing come with it. |
| Web pages in Kotlin | Inside, in the element. | A shell: `start`, the Workspace source over `read`, the end. | `web-pages-in-kotlin` |
| Compose | Inside, in a frame. | The Web shell exports `start`; `ComposeViewport(element)`; no routing of its own; `fontFallbackUrl` set to `null`, with its own faces; accessibility set by name; the way out for the keyboard. | `compose-drawing`: the frame and the tests of what a browser can run come with it. |
| SpartanUI | Inside, in a frame. | A shell on its web code; `read` as its store; its context released at the end. | `spartanui-drawing`, once SpartanUI runs in a browser. It joins as a folder and a line. |

**One seam, two compilations.** The Compose application is `wasmJs`. The web pages in Kotlin are
Kotlin/JS, and so is SpartanUI's planned web code. They meet only in the page, which compiles none of
them and stays on its own Kotlin. Each drawing's build sets what the page needs:

- **Kotlin/JS:** an executable whose output is ES modules, which is not the default; an entry that
  exports `start`; every file it needs, the standard library among them, in its folder.
- **Kotlin/Wasm:** the generated `.mjs` beside the `.wasm`, found relative to the module; `start`
  exported as a function, which is all that target exports; the large program loaded inside `start`.
- **Both:** one object made in a line of `js()`, so that no Kotlin export shape is part of the
  contract. A new version of the compiler or of Compose goes through every check again.

**How it sits on the library's design.** The numbers are sections of that design.

| In the library's design | Behind the seam |
|---|---|
| The element tree (6.1, 9) | Never crosses. Each drawing makes the tree itself, with the library's definitions, from documents it reads as text. |
| Board source and Workspace source (6.3, 7) | Unchanged. `read` is the interface through which the Workspace source reaches a workspace: it reads the index and a document, and `update()` is the notice to look again. |
| Who follows the live data | The page, once for every drawing. The Web shell's own store and timer serve only where it runs alone, over the fixtures. |
| Web shell (6.4, 8.3) | The drawing's side: the entry, the Workspace source over `read`, the faces, the settings of Compose, what the browser asks for. It writes no address, and keeps no choice of the reader but the inspector's. |
| Workspace view (6.4) | Its bar is the page's: where the reader is, the live mark, the theme Switch. Its list of repositories is not drawn. What it says in place of a missing board is the page's. |
| Board renderer, Theme, View state (6.3, 6.4) | The drawing's side, whole. The inspector and its Switch belong to the board. |

**How any drawing is tested.** The harness page of the contract starts a folder that it is given, over
the fixture store, and runs the checks of the table above. It is the same page for every drawing, in
`.dashboards`, where drawings are built. On the website, a drawing that has passed it is taken as a
folder, without being named in `order`, and stands at `/try/<drawing>/` on live data. A Compose
application of the library's own first stands behind the harness with the sample of its Theme
(`.dashboards` issue 24). That shows the frame, the faces, the files' addresses, the end, and whether
the keyboard gets out, long before the web application exists. Two ways out are known and neither is
tried: Compose lets the focus go at its edge, or the page takes it back with a key, through a listener
that it sets in the frame.

**The trial pages are open to everyone, linked from nowhere and kept out of search engines.** What is
staged is exactly what goes live, so a page that stood on staging alone would break that rule. A trial
page shows nothing that may not show: it reads the same public data as a board's page.

## 7. Integration with existing systems

### 7.1 What exists, and what adopts the new

| Existing | How they meet | Adoption |
|---|---|---|
| `web` (`web/build.gradle.kts:55-65`) | Its distribution takes `view/`, `try/` and `drawings/` from other builds, as it takes `docs/api/`. Its own page and `web.js` do not change. | In scope: the three folders. Follow-up: the site's own page keeps webpack and is not moved onto ES modules. |
| `shared` (`shared/build.gradle.kts:8-16`) | Gains the wire forms of the write interface, beside `ApiRoutes`. | In scope: `live-service`. |
| `server` | Unused until the service moves. It then takes the write route, the token check and the store. | Follow-up: `own-server`. |
| `board-pages`, `links.js` | A link to a board that no copy holds leads to `/view/`. The page maker does not change. | In scope: `live-pages`. |
| The deployment and its upload action | A second artifact for the service. The action's rule for `index.html` becomes an input. The staging marking keeps to a page's own title. Nothing of the service stands in the staging folder, which a run by hand can empty (`.github/workflows/deploy-spaceship.yml:203`). | In scope: `live-service`, `live-pages`. The uploader of issue 130 is not adopted for the service: it confirms each file at a web address, which the service's files do not have. |
| `publish-docs.yml`, `publish-boards.yml` | Unchanged. Neither carries a live page, a drawing or the service, because both skip staging. | None. |
| `workflow-checks` | Tests of the new steps; a check that the build's top level holds none of the names it must not; the checks of the setting. | In scope, unit by unit. |
| Rule 10 (`CLAUDE.md:30-37`, `docs/DEPLOYMENT.md:31-39`) | Names a third publication: the board documents that the sender writes to the live service, stored under `live.…/data/` and nowhere else. Nothing wider. | In scope: `live-service`. |
| The copies' `record.json` | Read by Board view for the hand-over, for old boards and for state boards. The publish does not change. | In scope: `live-pages`, `state-boards-drawn`. |
| The library's Preview | Stays plain, and becomes callable in a browser. | In scope: `browser-file`. |
| The library's Web shell, Workspace view and Local server | 6.3 and 7.3. The Local server goes. | In scope, through the amended issues of section 10. |
| The index and link types of `dashboards-core`, once it has a `js` target | Board view keeps small types of its own, held to the contract's fixtures. | Follow-up: taking the library's types would tie the site's compiler to the library's. |

### 7.2 The work kept outside these repositories

**What the units need from the sender of board updates.**

| The sender | Needed from |
|---|---|
| Sends in the form the trials pick, to `live.…/write/`, with a token of its own for staging and for the live service. | `hosting-trials` on |
| Builds each public document new from the closed schemas, checks it against them, sends nothing that fails, and sends the board's line in the index with it. | the first real board at `/view/` |
| Numbers each write from what the service last reported, sends the lowest board first, and names every running board every five minutes. | the same |
| Saves the whole data in the private repository at each update, and reports saved and sent apart. | the same |
| Ends a board: at a landing with the committed data file, byte for byte; at giving up, from the saved data. Closes a repository that has become private. | the same |
| Sends the organization's board whole, with no blocker named twice, and each repository's work board in one form. | the same |
| Starts the publish of the copies after a landing in another repository. | the sooner the better; until then the hand-over waits for the timer |
| Writes the stamp into a landed board's data, from `closing`. | `look-takeover` |

**What the units need from the boards' own scripts, kept outside these repositories.** Committed
board pages that hold the inner names the script uses (`live-pages`). A model document, and a schema's
name in each data file of a state board (`state-board-kind`). One committed file in a repository that
accepts a drawing for its closed boards (`look-takeover`). Later, calls into the library where they
hold rules of their own today (`scripts-in-js`).

**What that work needs from the units.** From `hosting-trials`: the form of a write and the two
addresses. From `live-service`: the interface's description, its cases, and a service that answers.
From `store-contract`: the public forms and the form of an index line. From `js-first-release`: the
library's file for Node.js. From `look-takeover`: `closing`, at an address that stays.

**Who reads `heldBack` and `openQuestions`.** On the website, the script that is added to today's
pages: it writes "Held back until the work lands." and the number. In the library, its definitions.
The boards' own scripts and templates read neither.

**What the organization's vocabulary gains.**
[`boards.md`](https://github.com/SpartanLaboratories/.github/blob/main/policy/nomenclature/boards.md) in
`.github` has no kind for a state board, and no word for what the website shows. Before
`state-board-kind` starts, it gains the kind id `state-board` and three words.

| Word | Meaning |
|---|---|
| board copy | A repository's committed board as the website shows it, under `/boards/`. "Published copy" is taken there: it names a private page. |
| live board | A board at its address on the website while its work runs. |
| public form | What a board's data holds for the website before the work lands. |

The names that section 8.8 of the library's design asks for go in with them, without the local server.
No unit changes this file. It belongs to the organization's rules and is changed with them.

### 7.3 The revision of the library's design

One revision, under `.dashboards` issue 43, with the replaced version kept under `superseded/`. The
library's first release does not wait for it. Until it lands, a unit that the two documents describe
differently follows this one. The unit numbers in this table, 1 to 32, are that design's own, not those
of section 10.

| Section of the library's design | Becomes |
|---|---|
| 1, what is built; "Nothing that exists changes"; "Live" | The website is the library's first reader, and module 1 draws the boards' look. Today's pages and scripts change, outside units 1 to 32. A board is also live at a web address. |
| 1, "No JavaScript in or behind the Kotlin modules" | Gives way. `dashboards-core` gains a `js` target, a module draws HTML on Kotlin/JS, and each drawing carries a few hand-written lines: its entry and its frame page. |
| 1, acceptance 4, 6 and 9 | 4: the Compose web application is checked on the website, at its trial address, and over the fixtures through the harness. 6 and 9 hold for units 1 to 32. |
| 3, A7 and A15 to A18 | A7 also on a phone, with 2.58 MB. A15: such a browser gets the next drawing. A16 goes: the store states its pace. A17: three targets, no local server. A18: unit 21 proves the conventions for Compose and for a program in a browser, unit 25 the one for the JVM. |
| 4 | The first non-goal, on the boards' scripts and rules, and "No retirement of the HTML boards" hold for units 1 to 32; F14 ends the second. The non-goals on a Kotlin/JS target, on a public site and on serving in JavaScript go. State boards are scheduled. |
| 5, 6.4, 8.7, 8.8 | `app-compose-server` goes everywhere. `dashboards-html` with its shell, `src/look/` and the contract of a drawing join. There are five version lines: the web pages in Kotlin have their own. What 8.7 asks of the framework has an issue for each part: 15 and 67 there, and the two new ones of [section 10](#10-decomposition). |
| 6 opening, 6.1 | A store is also what the website's service holds. The contract gains the store at a web address, the public forms, the link form, the host contract and `board-drawing/1`. |
| 6.2 | The file for a browser; the plain drawing as a public function; the Look as a system beside the Preview. |
| 6.3 | `dashboards-core` gains `js`. The Workspace source's interface stays. Reading a store at a web address joins the library, for the desktop applications. |
| 6.4, new | Three projects. The Web shell is a drawing behind the seam, and runs alone over the fixtures. The web pages in Kotlin are a module of their own. |
| 6.5, 8.4 | Layout, Realisation and the look of module 4 are common code, so that a browser shell can use them. |
| 7 | The diagrams and tables lose the local server, and gain the website, its store and the seam. |
| 8.1, 8.3, 8.6 | The website is the first reader. F2 comes early. Compose is served from the project site and the website, its accessibility set by name, and checked whole at every move. |
| 9 | Tiers for the contract of a drawing, the store, the public forms and the link form ([section 8](#8-extension-and-stability)). The row of the local server's addresses goes. |
| 10 | The three entries on a local server go. A Kotlin/JS target on `dashboards-core` is taken. Module 3 as Compose HTML stays rejected: the web pages in Kotlin are an addition, and module 3 stays one UI for two platforms. |
| 11, units | Unit 27 goes; 28 and 29 lose it. The desktop's window moves from unit 21 to unit 25. Unit 14 also waits for the contract of a store. Unit 26 also waits for units 16 and 18, because its release has to draw all four boards. Unit 29 becomes the release that adds the desktop application. The new units of [section 10](#10-decomposition) join. |
| 11, follow-ups | F1, F2, F5 and F9 are scheduled. F5 no longer waits for F3: what an event does to a board's data has no part in the page. F4 keeps only the switch of the committed templates: its renderer is the look. F7: sound and progress notes stay on a machine. F11: the `js` target is taken. F12 goes: the website is that site. F14 is added (7.4), and one for module 4 in a browser: the shell that `spartanui-drawing` takes. |
| 12 | "A server on the machine" goes. New: a public website draws the data, so its size on a phone, input from outside and what may show are risks of the library too. |

### 7.4 What repositories keep

Issue 43 asks when and how the drawn boards leave the repositories. They leave after this roadmap:
one change in each repository, once every kind of board is drawn from its data. Until then every
committed page stays, and a closed board needs it until its repository accepts a drawing.

| Question of issue 43 | Answer, or where it gets one |
|---|---|
| How a reader sees a board of a fresh clone, or on GitHub | On the website, at the board's address. Offline, the library's tooling draws a board's data into one file. |
| Where boards are published | On the organization's website alone. |
| How a repository obtains the version that draws its boards, and when it moves | It obtains none: the site holds every drawing. Open boards move with the setting, closed boards with the repository's acceptance. |
| How a closed board keeps its look, and one that no version reproduces | By its stamp, and by the versions the site keeps. A board from before the library keeps its committed page until its repository accepts a drawing. |
| What replaces the links between boards | The form of a link, in the contract. |
| What replaces the checks that read the drawn files | The contract's validation and the check of the public forms, both over data: `scripts-in-js`. |
| Whether a repository's continuous integration checks its boards' data | It can, with the library's file for Node.js. It is set with the removal. |
| What removes the files | The change named above. It is that repository's acceptance. "Equal" means equal content, not equal pictures. |

### 7.5 What a person does by hand

| What | On | Before |
|---|---|---|
| The names `live.` and `live-staging.`: record, subdomain, certificate. The Node.js application for staging, and its token file. | the hosting account and its DNS | `hosting-trials` can run |
| The same application for the live service, with a token of its own. The sender is given both tokens. | the hosting account; the sender's own store of secrets | the last piece of `live-service` |
| The private repository, and the sender's access to it. | GitHub, by an owner | the first real board is sent |
| The name `staging.`, led to a folder of its own, with a certificate that covers it. | the hosting account and its DNS | `staging-host` can land |
| Immutable releases in `.dashboards`. | GitHub, with administrator rights to the repository | the release of `browser-file` ([Consideration 1](#12-considerations)) |
| Each release of `.dashboards` that a unit makes: `browser-file`, `look-drawing`, the pieces of `look-whole-boards`, `state-board-kind`, `look-state-boards`, `html-drawing`, `kotlin-state-boards`, `compose-web-app`. About a dozen. | GitHub, when a person says so | the unit that takes its file |
| The approval of each deployment of the site. Later: the server, and the move of the two names. | GitHub; the hosting | each landing here; `own-server` |

## 8. Extension and stability

| Surface | Open or closed, and how | Tier |
|---|---|---|
| The contract of a drawing: `given`, the running drawing, `board-drawing/1`, the lists of needs and of lacks | Open by substitution: any folder that keeps it is a drawing. The two lists are closed sets that grow by addition. | Experimental until two drawings have used it on the website. It is then placed again, with what they showed. |
| `board-index/1` as changed, the store's layout, the public forms, the link form | Closed, as the library's design has its contract. | Experimental, with the rest of that contract. They change under the present major, with their fixtures, while no released reader exists. |
| The write interface | Closed. One sender and one service, both held to the table of cases. | No library surface. It changes only together with the sender. |
| The addresses `/view/…` and `live.…/data/` | Closed. | Promised for good. `/try/…` is promised to nobody. |
| The setting | Closed. Read by the page, by the checks and by the boards' own scripts. | The site's own. `known`, `closing` and `replaced` keep their meaning, because stamps name their entries. |
| What `board-view` gives today's script | Internal. | Not API. It goes with today's pages, save what the Chooser keeps. |
| The library's new Kotlin modules | The shells are applications, and closed. `dashboards-html` and the `js` target are placed by the revision (7.3). | No surface of the tier Supported Extension is added here, so nothing waits for the organization's marker. |

## 9. Alternatives considered

| Alternative | Why it is not used | It would win if |
|---|---|---|
| Each drawing a page of its own, and the setting chooses which one an address shows | Each would repeat how the data is followed, the live mark and the hand-over. A change of the setting would change the address, or need a rule of the web server. | drawings shared nothing |
| Every drawing in a frame | A board of 91 printed pages then printed as one. | no drawing made HTML |
| Today's pages and the plain drawing behind the seam | Each needs a wrapping that serves nothing else. | they were to stay |
| The service answers the readers too | Every reader would wait for an application that the host may stop. | the application could not write where the web server serves |
| Updates pushed to the page | A connection for every reader in a running application, and the asking page is still needed when one drops. | a second mattered; it can be added on a later server |
| No service: an upload for each update | It cannot refuse an older document, and its password can write the whole site. | never, on this hosting |
| The full data on the work's own branch | It shows on GitHub what the board holds back, and starts a build at every update. | nothing were held back |
| A smaller public form of its own | Every board would need a second definition, in two languages. | the public board were to differ in more than what it leaves out |
| Live data laid over the committed copy | A new issue has no copy, and a copied page carries the whole plan. | every board had a copy from its first day |
| The website compiles the Kotlin drawings | Each release of the library would then move the site's compiler. | the site needed the library for more than drawing |
| A plain JavaScript service | The smallest program now, written again in Kotlin at the move, with a second toolchain to test it. | the hosting does not run the compiled one (line 31) |
| Ended boards removed from the service | The hand-over, given-up work and the desktop applications each need a board's last document. | every reader were a page of the site |
| The contract of a drawing in the website's repository | Drawings are built and tested in the library, which must not depend on the website. | the website built the drawings |

## 10. Decomposition

Each unit is an issue of its own in the repository its work lands in, and lands there as any issue
does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the
tracking issue it belongs to.

- **The number** is a unit's place in one order over the three repositories. Of several units that are
  free, the one with the lowest number goes first. A number alone makes no unit wait.
- **A need** means that the unit cannot land without the other. Only needs are linked on GitHub. What
  another need already brings is not repeated, except where an existing issue has the link.
- **Only after** is order alone, and this document is the one place that holds it.
- A need is met when the other unit has landed, with two exceptions that are marked.
  **(published)**: met only once Maven Central serves a version of
  `io.github.spartanlaboratories:build-catalog` that holds the other unit's work.
  **(file)**: a file of a GitHub release, which Maven Central does not know. A unit that makes a release
  stays open until the release is out, so its closing meets the need. The unit that takes the file first
  checks that the release holds it, with every fix it needs.
- **As filed** means that the issue's text stays as it is. Where such a text says "both targets", every
  target of the revised design is meant, the `js` target among them.

| No. | Unit | Repository | Issue | Scope | Needs | Only after |
|---|---|---|---|---|---|---|
| | **Under way** | | | | | |
| 1 | `js-first-release` | `.dashboards` | 13, kept | As filed: the library's file for Node.js, released. | — | — |
| | **Live boards, in today's pages** | | | | | |
| 2 | `hosting-trials` | OrganizationPage | new | The two host names with their certificates. A Node.js application on the staging name. Which form of write gets through, also from where the sender runs. Files, renames, headers and compression. Restart by upload. Its record says Node.js or PHP, the form of a write, and what serves `data/`. A week of running begins here and goes on beside the next units. | — | — |
| 3 | `store-contract` | `.dashboards` | new | `board-index/1` for a store at a web address. The public forms of the four boards as closed schemas, with pairs of fixtures. The meaning of `heldBack` and `openQuestions`. The form of a link, with fixtures. The rule that relates a key to a copy's address. | — | — |
| 4 | `live-service` | OrganizationPage | new, tracking | The write interface's description and its table of cases. The service with its tests, two processes writing one document among them. Its deployment as an artifact of its own, through staging and approval. The third publication in rule 10, and the documents. It goes live only after the week of running has shown nothing against it. | `hosting-trials`; `store-contract` | — |
| 5 | `live-pages` | OrganizationPage | new, tracking | `/view/`: the lasting parts of a board's page, in a module of their own. Today's three pages on them, driven by one script: the held-back sentence, the two numbers, the links, the organization's board as one document. The hand-over. `links.js` of the copies. | `live-service` | — |
| | **The plain drawing, tried on live data** | | | | | |
| 6 | `browser-file` | `.dashboards` | new | One ES module that a browser loads. The plain drawing as a public function. A drawn board changed in place. The version and the schemas it reads. A test in a browser. The release. | `js-first-release` | — |
| 7 | `trial-page` | OrganizationPage | new | `/try/dashboards-js/`: the plain drawing on live data, on the same lasting parts. The folder of released files, the list of their hashes, and the script that takes a release. It takes the fixes that are in the release, and waits for no other. | `live-pages`; `browser-file` (file) | — |
| | **The boards' look, drawn by the JavaScript library** | | | | | |
| 8 | `design-revision` | `.dashboards` | 43, amended | The whole revision of 7.3, with the answers of 7.4. Documents only. | — | — |
| 9 | `drawing-contract` | `.dashboards` | new | The contract of a drawing in `contract/`: the text of 6.3, `board-drawing/1`, the reference frame page, and the harness page with a small drawing that proves it. | — | `design-revision`; `store-contract`, whose index the harness gives a drawing |
| 10 | `look-first-part` | `.dashboards` | new | The look of a board's upper part: 14 of the 31 kinds of element, 213 of 1,358 rules of style, 98 of 465 functions. Pure drawing to text, one stylesheet, the tokens. | — | — |
| 11 | `held-back-definitions` | `.dashboards` | new | The definitions read `heldBack` and `openQuestions`. No sentence and no figure says "none" where something is held back. | `store-contract` | `js-first-release` |
| 12 | `look-drawing` | `.dashboards` | new | The look as a drawing: `mount`, `lookCovers`, `start`, its manifest, its folder, its first release. | `look-first-part`; `browser-file`; `held-back-definitions`; `drawing-contract` | — |
| 13 | `look-takeover` | OrganizationPage | new, tracking | The setting with its checks, the Chooser with what stands in, the rule for closed boards, the comparison of pictures, the trial address `/try/<drawing>/`, the faces. The record of the seven points below. The look takes over each board that has met them and that it draws whole. | `trial-page`; `look-drawing` (file) | — |
| 14 | `look-whole-boards` | `.dashboards` | new, tracking | The rest of the look, each piece released: the Design Tab with the inspector; the Timeline Tab; Decisions, As built and Tests; the tracking board's Tabs; the Source Tab; the two work boards. | `look-drawing` | `trial-page`, because what it shows can still change the tree |
| 15 | `todays-pages-retired` | OrganizationPage | new | The look draws every running board, landed board and work board. Today's three pages, their script and its check are thrown away. | `look-takeover`; `look-whole-boards` (file); `.dashboards` issues 52, 53, 55, 62, 71 and 73 | — |
| | **State boards from their data** | | | | | |
| 16 | `state-board-kind` | `.dashboards` | new, tracking | The kind `state-board`: the contract's additions, the JavaScript definition part by part, fixtures and golden trees, a release. | — | `js-first-release` |
| 17 | `look-state-boards` | `.dashboards` | new | The state boards' look, released. | `state-board-kind`; `look-drawing` | — |
| 18 | `state-boards-drawn` | OrganizationPage | new | A state board at `/view/?repo=…&state=…`, drawn from the copied data. A board without its model document stays a link to its committed page. | `look-takeover`; `look-state-boards` (file) | — |
| | **Beside the others** | | | | | |
| 19 | `scripts-in-js` | `.dashboards` | new, tracking | The boards' data rules, their writers, the builder of the public forms and its checks move into `dashboards-js`: F2 and F5 of the library's design. The state boards' rules are its last piece, which waits for `state-board-kind`. | `store-contract` | `js-first-release` |
| 20 | `staging-host` | OrganizationPage | 75, amended | Staging on a host name of its own, with its certificate, and not as a redirect. | — | `hosting-trials` |
| | **Web pages in Kotlin** | | | | | |
| 21 | the multiplatform library plugin | SpartanLabsBuildFramework | 15, kept | As filed. | — | — |
| 22 | `framework-browser-programs` | SpartanLabsBuildFramework | new | A convention for a module that is a program in a browser and no library: on Kotlin/JS with ES modules as its output, and on Kotlin/Wasm. | — | issue 15 there |
| 23 | `gradle-build` | `.dashboards` | 14, amended | As filed, with a `js` target on `dashboards-core`. | `design-revision`; SpartanLabsBuildFramework issue 15 (published) | — |
| 24 | `kotlin-elements` | `.dashboards` | 15, kept | As filed. | `gradle-build` | — |
| 25 | `kotlin-view-state` | `.dashboards` | 16, kept | As filed. | `kotlin-elements` | — |
| 26 | `kotlin-board-source` | `.dashboards` | 17, amended | As filed. The Workspace source also reads a store at a web address, through the same interface. | `kotlin-elements`; `store-contract` | — |
| 27 | `kotlin-work-board` | `.dashboards` | 18, kept | As filed. | `kotlin-board-source` | `held-back-definitions`, so that the Kotlin definitions are written once |
| 28 | `kotlin-org-work-board` | `.dashboards` | 19, kept | As filed. | `kotlin-work-board` | — |
| 29 | `kotlin-plan-board-core` | `.dashboards` | 20, kept | As filed. | `kotlin-work-board` | — |
| 30 | `kotlin-plan-board-tabs` | `.dashboards` | 21, kept | As filed. | `kotlin-plan-board-core` | — |
| 31 | `html-drawing` | `.dashboards` | new, tracking | The module that draws the look's markup from Kotlin, with its shell. Released as a folder, on a version line of its own. | `kotlin-view-state`; `kotlin-org-work-board`; `kotlin-plan-board-tabs`; `look-whole-boards`; `framework-browser-programs` (published) | — |
| 32 | `web-pages-in-kotlin` | OrganizationPage | new | The folder is taken and tried at its trial address. Once it meets the list below, the setting names it first, and `replaced` moves closed boards where pictures show no difference. | `look-takeover`; `html-drawing` (file) | `todays-pages-retired` |
| 33 | `kotlin-state-boards` | `.dashboards` | new, tracking | The state boards' Kotlin definition, and their drawing in the web pages in Kotlin, released. | `look-state-boards`; `html-drawing` | — |
| 34 | `scripts-in-kotlin` | `.dashboards` | new, tracking | The same rules and writers in Kotlin: F9 of the library's design. | `scripts-in-js`; `kotlin-plan-board-tabs` | `kotlin-state-boards` |
| | **Compose** | | | | | |
| 35 | `framework-compose` | SpartanLabsBuildFramework | new | A convention for Compose Multiplatform: its Gradle plugin, the compiler plugin at the framework's Kotlin, and its version in the published catalog. | — | issue 15 there |
| 36 | `project-site` | `.dashboards` | 23, kept | As filed. | `gradle-build` | — |
| 37 | `compose-theme` | `.dashboards` | 24, amended | As filed, without the desktop's window, which moves to issue 28. The Theme's sample also stands behind the harness in a frame, and both ways out for the keyboard are tried. | `kotlin-elements`; `drawing-contract`; `framework-browser-programs` and `framework-compose` (both published) | — |
| 38 | `compose-elements` | `.dashboards` | 25, kept | As filed. | `kotlin-view-state`; `compose-theme` | — |
| 39 | `compose-marks` | `.dashboards` | 26, kept | As filed. | `compose-elements` | — |
| 40 | `compose-workspace-view` | `.dashboards` | 27, kept | As filed. | `kotlin-view-state`; `kotlin-board-source`; `compose-elements` | — |
| 41 | `compose-web-app` | `.dashboards` | 29, amended | The Web shell as a drawing: `start`, its frame page, its manifest. Released as a folder that draws all four boards. It also runs alone over the fixtures, where it is checked first. No local server. | `kotlin-work-board`; `kotlin-org-work-board`; `kotlin-plan-board-tabs`; `project-site`; `compose-marks`; `compose-workspace-view` | — |
| 42 | `compose-drawing` | OrganizationPage | new, tracking | Frames in Board view. The tests for WebGL2 and WasmGC. The server's rules for `.wasm`. The checked download of a large folder. The keyboard's way out. What visitors lose, named where it is chosen. | `look-takeover`; `compose-web-app` (file) | `web-pages-in-kotlin` |
| | **Later** | | | | | |
| 43 | `own-server` | OrganizationPage | new, tracking | A server of its own. The service on the `server` module, held by the same cases. The move of the two names. | `live-service` | — |
| 44 | `accounts` | OrganizationPage | new, tracking | A login whose administrators and developers see the whole of a live board. Not designed here. | `own-server`; `staging-host` | — |
| 45 | `spartanui-drawing` | OrganizationPage | new | The folder is taken and tried at its trial address, and the setting can name it once it meets what every drawing must. It also waits for SpartanUI to run in a browser, and for a browser shell of its application in `.dashboards`. Neither has an issue yet. | `compose-drawing`; `.dashboards` issue 35 | — |

**What the units touch in this repository.**

| Unit | Touches |
|---|---|
| `hosting-trials` | a trial program; a workflow started by hand; its record |
| `live-service` | `live-service` (new); wire forms in `shared`; the deployment workflow and the upload action; `workflow-checks`; rule 10, `docs/DEPLOYMENT.md`, README, the state boards |
| `live-pages` | `board-view` (new); `web`, which takes `view/`; `links.js` in `board-pages`; the staging marking; `workflow-checks`; README, the state boards |
| `trial-page` | `board-view` (`try/`); `drawings/` (new); `web`, which takes both; `workflow-checks` |
| `look-takeover` | `board-view` (the Chooser); `drawings/` (the setting); `web` (the faces); `workflow-checks`; `docs/DEPLOYMENT.md` |
| `todays-pages-retired` | `board-view` (`today/` goes); `workflow-checks` |
| `state-boards-drawn` | `board-view` |
| `staging-host` | the workflows' staging folder and address; `board-view` (the switch to the staging store); `docs/DEPLOYMENT.md`, README |
| `web-pages-in-kotlin`, `spartanui-drawing` | `drawings/` |
| `compose-drawing` | `board-view` (the frame); `drawings/` and the build (the download); `web` (an `.htaccess`); `workflow-checks`; `docs/DEPLOYMENT.md` |
| `own-server` | `server`, `shared`, `live-service`; a deployment of the server; the documents |
| `accounts` | `server`, `shared`, `board-view` |

**Issues of the library that change with the list and are no units.**

| Issue of `.dashboards` | What changes |
|---|---|
| 30, the local server | Closed: it is not built. |
| 2, the tracking issue of modules 2 and 3 | Loses issue 30. Gains the `js` target, the web pages in Kotlin and the Web shell as a drawing. |
| 3, the tracking issue of module 4 | Names SpartanLabsBuildFramework issue 67 as what issue 33 waits for. |
| 28, the Compose desktop application | Takes the desktop's window from issue 24. Needs SpartanLabsBuildFramework issue 67 (published). |
| 31 and 32, the first releases of modules 2 and 3 | Lose issue 30. Issue 32 becomes the release that adds the desktop application. The web application is out by then, checked over the fixtures by `compose-web-app` and on the website by `compose-drawing`. |
| 33 and 34, the SpartanUI application | Layout and Realisation are common code, so that a browser shell can use them. Issue 33 needs SpartanLabsBuildFramework issue 67 (published). |

**The order.** A solid arrow is a need. A dotted arrow is order alone. First, the way to the look and to
the state boards.

```mermaid
flowchart LR
  subgraph D[".dashboards"]
    fr["1 js-first-release"] --> bf["6 browser-file"] --> ld["12 look-drawing"]
    sc["3 store-contract"] --> hb["11 held-back-definitions"] & sj["19 scripts-in-js"]
    dr["8 design-revision"] -.-> dc["9 drawing-contract"]
    hb & dc & lf["10 look-first-part"] --> ld --> lw["14 look-whole-boards"]
    fr -.-> hb & sj & sk["16 state-board-kind"]
    sk & ld --> lsb["17 look-state-boards"]
  end
  subgraph O["OrganizationPage"]
    ht["2 hosting-trials"] --> ls["4 live-service"] --> lp["5 live-pages"] --> tp["7 trial-page"] --> lt["13 look-takeover"]
    lt --> tr["15 todays-pages-retired<br/>also needs .dashboards<br/>52, 53, 55, 62, 71, 73"] & sbd["18 state-boards-drawn"]
  end
  sc --> ls
  bf --> tp
  tp -.-> lw
  ld --> lt
  lw --> tr
  lsb --> sbd
```

Then the drawings and the scripts in Kotlin.

```mermaid
flowchart LR
  subgraph F["SpartanLabsBuildFramework"]
    f15["21 issue 15"] -.-> fb["22 framework-browser-programs"] & fc["35 framework-compose"]
  end
  subgraph D[".dashboards"]
    dr["8 design-revision"] --> gb["23 gradle-build"] --> kl["24 to 30: the Kotlin library"]
    lw["14 look-whole-boards"] & kl --> hd["31 html-drawing"]
    lsb["17 look-state-boards"] & hd --> ksb["33 kotlin-state-boards"] -.-> skt["34 scripts-in-kotlin"]
    sj["19 scripts-in-js"] & kl --> skt
    dc["9 drawing-contract"] & kl --> cw["36 to 41: Compose on the web"]
  end
  subgraph O["OrganizationPage"]
    lt["13 look-takeover"] --> wk["32 web-pages-in-kotlin"] & cd["42 compose-drawing"]
    tr["15 todays-pages-retired"] -.-> wk -.-> cd --> su["45 spartanui-drawing<br/>also needs .dashboards 35"]
  end
  f15 --> gb
  fb --> hd & cw
  fc --> cw
  hd --> wk
  cw --> cd
```

Not drawn, to keep the pictures readable: `own-server` needs `live-service`; `accounts` needs
`own-server` and `staging-host`, which comes after `hosting-trials` in order alone; `kotlin-board-source`
needs `store-contract`; and in order alone, `drawing-contract` comes after `store-contract`, and
`kotlin-work-board` after `held-back-definitions`.

**The first live pages wait for the service alone.** The service waits for the trials and for
`store-contract`, which waits for nothing. The contract of a drawing is on no path to them. Neither
are the scripts: they move into the JavaScript library after its first release, and to Kotlin once
the Kotlin definitions have landed.

**What the look has to have learned from the plain drawing.** `look-takeover` records each point with
its evidence from the trial page. It does so for each of the four boards by itself: the issue board, the
tracking board, a repository's work board and the organization's. The look takes a board over only when
all seven hold for it, and its `lookCovers` says no until then. So the boards of running issues can come
first.

1. Every published document of that board was accepted. A refusal left the last drawing standing, and
   was seen.
2. Every change showed, in each state of a piece of work, given up among them.
3. A script found every fact of today's page in the library's tree, for each state.
4. No part was reported as impossible to draw.
5. The largest documents drew and changed on a phone, with the time written down.
6. Focus, place and selection survived a change.
7. It ran in Chrome, Edge, Firefox and Safari, and on iOS and Android.

Six open issues of `.dashboards` stand against the first and the third point: 55, 62 and 73 for a
tracking board, 52 and 53 for a repository's work board, 52 and 71 for the organization's.
`todays-pages-retired` is linked to all six, because every board has to have passed by then.

**What the web pages in Kotlin have to meet** before `web-pages-in-kotlin` names them first, beside
what every drawing must (6.3). For a kind of board they do not name yet, the look in JavaScript stays
next in `order`.

1. The Kotlin definitions make the golden trees on the `js` target, for every kind they name.
2. For every golden tree, pictures of them and of the look in JavaScript show no difference, light
   and dark, wide and at a phone's width.
3. On live data, an update appears as fast; what is open, the focus and the place stay; and what is
   held back reads the same.
4. A reader can find, copy, open every link in a new tab, print, reach every control by keyboard,
   and translate a page that goes on updating. A pass with a screen reader finds no loss.
5. Every address and every link into a board still works, and the oldest browsers served are no
   newer than the look's.
6. Bytes on the wire, and the time to draw the largest board, stay under limits stated beforehand.

**Open issues that bear on a unit and are no unit.**

- OrganizationPage 130: open only until a run that its timer started has been seen.
- OrganizationPage 36: its check should also refuse a staging folder that holds the service's folders.
- OrganizationPage 93, and 132, 134, 135, 137: the approval queue, and flaws of the upload action,
  which also carries the service's code and the drawings.
- OrganizationPage 12 and 58 to 60: what a build downloads. `compose-drawing` adds a download, and
  waits for none of them.
- OrganizationPage 40, 54 and 76: the new steps, systems and module meet them. 94, 95 and 124: the
  Ktor server and its image, which count for `own-server`.
- `.dashboards` 40 to 42: 42 weighs more once data from outside is drawn in a browser.
- `.dashboards` 63 and 65 to 68: flaws of the plain drawing, which the look does not share. 49, 50, 54
  and 74: figures and words of the definitions, none of which loses a fact that today's pages show. No
  unit waits for any of these nine.
- `.dashboards` 1, 22 and 35 stay as filed. The desktop's side is no unit here.

The other open issues of the two repositories bear on no unit.

**The late units.** `scripts-in-kotlin`, `own-server`, `accounts` and `spartanui-drawing` get an issue
now, because something is kept for each today: the builder of the public forms and its checks; the
table of cases and the two names; `full/`, `auth/` and the open header; the place in the seam. The
roadmap stays open until they have landed. `spartanui-drawing` is the furthest. What it waits for lies
in phases of SpartanGraphics and SpartanUI that have no issue, and nothing says yet whether SpartanUI's
web code takes an element or a canvas. Three things are named here and get no issue yet: the removal of
the drawn boards (7.4), the list of the copies in the library's form (line 43), and state boards in
Compose (line 15).

## 11. Risks at the systems level

| Risk | What follows from it, and what limits it |
|---|---|
| The hosting may not carry the service | Nothing has been tried. If no form of write gets through, with PHP either, live boards wait for `own-server`, and the order of those two units comes back as a question. Everything in `.dashboards` stands. So do the seam, the setting and the state boards, which need the copies alone. The trial page and the takeover of running boards wait. |
| Board data skips staging | It cannot change code: the service stores documents and nothing else, the page takes no address of data from a link, and the look writes no text of a document as markup. A fault of the sender shows on the live site at once, so the closed list and its check stand before every write. |
| Something shows early | A stage's name can give a design away. A repository that turns private stays readable until the sender runs, seven days at most. |
| A script on inner names | Today's pages offer no interface. A newer page is taken only through a change whose check finds every name the script uses. |
| Versions pile up | Every version that a closed board names stays in every build, and a build that lacks one deletes it from the server. The check of the setting refuses such a build. |
| Compose is Beta | It changes its defaults between versions. A Compose drawing is checked whole at every move, and the web pages in Kotlin stay next in the list. |
| One sender for all repositories | While it is down, no board is live. The live mark says so by the age of what was last heard. |
| Performance | The organization's board holds 1 MB and takes up to 2.7 seconds to redraw on a slow phone, so today's page redraws it at most once in some seconds and not while hidden. If JSON goes out uncompressed, as in one trial, the largest boards cost a reader megabytes a change. |
| Three repositories, and work kept outside them | The library's contract changes under its present major, which its rule allows while it is Experimental. The write interface changes only together with the sender. A deployment left waiting holds up later approvals, a change of the setting among them (issue 93). |
| The move to a server of its own | It changes where two names lead, and nothing in a page, in the sender or in an application. |
| One issue can be linked to at most 50 others of one kind ([GitHub, August 2025](https://blog.github.com/changelog/2025-08-21-dependencies-on-issues/)) | Issue 131 is *blocked by* each of its 45 units. If more than five join, some go under a tracking issue of their own. |

## 12. Considerations

No part of the requirement is cut down. Two calls are left for a person.

**1. When GitHub's immutable releases are switched on in `.dashboards`.**

- *Facts.* The setting was off on 29 December 2026. It covers only releases published after the
  switch, and it takes administrator rights to the repository to switch it. The website checks every
  file it takes against a committed hash, and downloads the Compose folder at each build. While the
  setting is off, a release whose file went wrong can be deleted and made again under its version. Once
  it is on, that version is used up, and the next one has to go out.
- *Options.* (a) Before the library's first release, issue 13. (b) After it, and before the release of
  `browser-file`, the first one the website takes. (c) Not at all.
- *Recommendation.* (b). Everything the website takes is then protected, and the first release, which
  the website does not take, can still be made again as `0.1.0`.
- *What would change it.* If every drawing were committed and none downloaded, (c) would cost the
  website nothing. Other readers of a release would still be unprotected.

**2. How the Kotlin drawings are released ahead of the desktop applications.**

- *Facts.* In the library's design, the Kotlin library and the Compose applications are first
  released after the Compose desktop application (issues 31 and 32), so that the library is not on
  Maven Central before an application has run it. The website comes first, and it takes a drawing only
  as a released folder. The Compose web application is checked on the website.
- *Options.* (a) The web pages in Kotlin get a version line of their own. The Compose Web shell's
  folder is released when issue 29 lands, as the first release of the Compose applications' line,
  and issue 32 becomes the release that adds the desktop application. (b) Both wait for issues 31
  and 32 as filed, and reach the website only after the desktop application. (c) The library's first
  release moves ahead of the applications, and the web pages in Kotlin take its version. The Compose
  folder is released as in (a).
- *Recommendation.* (a). This design is written to it. The library itself still comes out with issue 31.
  (b) puts the desktop before the website. It also closes a circle: issue 32 would wait for a check on
  the website, and the website for issue 32.
- *What would change it.* If a Kotlin program outside the repository needs the published library early,
  (c) wins.
