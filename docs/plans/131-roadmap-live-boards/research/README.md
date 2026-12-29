# Research: live boards on the website

[Issue 130](https://github.com/SpartanLaboratories/OrganizationPage/issues/130) puts copies of every
repository's committed boards on the website, at
`https://spartanlaboratories.org/boards/<repository>/docs/…`. This roadmap covers what comes after
the copies: boards that follow a piece of work while it goes on. Its parts stand in this repository
and in [`.dashboards`](https://github.com/SpartanLaboratories/.dashboards), whose library draws
boards from their data.

- **Updates.** Whoever changes a board sends its whole changed documents to a small service, each
  with a counter. The service checks the sender's token and nothing else, and ignores a document
  older than the one it holds. It starts as a Node.js application on the present hosting and moves to
  a server of its own later, behind the same addresses.
- **What a public board shows before its work lands.** The steps, the stages, each review's outcome,
  and the numbers of open questions and of review findings. Beside them: the repository, the issue's
  number and title, its status and branch, the times, and the number, title and status of the issues
  that its own is tied to. Why one issue waits for another is held back, and an issue of a private
  repository is never named. Everything else appears when the work lands, and a board whose work has
  landed keeps showing its design.
- **The full data.** Only the copy sent to the website is trimmed. The whole of a running board's
  data is saved at each update in a private repository that holds board data and nothing else, and
  is committed when the work lands.
- **Drawing, in three stages**, each as soon as it becomes available:
  1. today's board pages, fed by the service;
  2. the JavaScript library's plain drawing of the same live data, on a page of its own beside them.
     It replaces no board page. It tries the library on live data: reading it, making a board of it,
     and following its changes;
  3. the boards' own look, drawn by the library, which then takes over from today's pages.

  The library's Kotlin version follows once it is built.
- **One seam for the drawings in Kotlin.** There are three of them: web pages, Compose, and SpartanUI
  once it can run in a browser. They stand behind one seam of the website, on the same data and at the
  same addresses, and one setting of the site says which is in use. To change the drawing is to change
  that setting, and never to build the live boards again. It changes as the site's code does, by way
  of staging and a person's approval, and every visitor sees the same drawing. The website starts its
  Kotlin version with web pages, because find in page, copying, links and printing work there.
  Compose follows, and then SpartanUI, each once it can run there. Today's pages and the two drawings
  in JavaScript stand behind the same seam only where that makes nothing harder.
- **A new look.** An open board and a state board take it by themselves. A closed board keeps the
  look it has until its repository accepts the new one.
- **One form of data.** The Compose application and the SpartanUI application for the desktop can each
  draw the same boards too, with no change to the data or to the service.
- **The organization's work board** is kept current as the other boards are.
- **Later,** accounts for this site, whose administrators and developers see the whole of a live
  board.

The service and the live pages are code of this site, so they go to staging first and to the live
site when a person approves them. The board data sent to the service does neither.

## What existing findings already answer

- **The copies of committed boards.** The research of issue 130, as it landed at commit
  [`1a208f6`](https://github.com/SpartanLaboratories/OrganizationPage/tree/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/research),
  settles where each copy and each document's page stands, how the links of a copied board are led
  ([`document-addresses-and-links.md`](https://github.com/SpartanLaboratories/OrganizationPage/blob/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/research/document-addresses-and-links.md)),
  and how one repository's copy is uploaded, kept or removed without touching the others
  ([`uploading-many-sets.md`](https://github.com/SpartanLaboratories/OrganizationPage/blob/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/research/uploading-many-sets.md)).
  The second also gives the hosting account's limits.
- **The upload action.** What its record holds, what it deletes, and what a run cut off partway
  leaves:
  [`ftp-deploy-nested-sync.md`](../../8-docs-only-deploy-skip/research/ftp-deploy-nested-sync.md).
- **Files the web server would execute or obey:**
  [`host-executable-files.md`](../../8-docs-only-deploy-skip/research/host-executable-files.md).
- **A build that needs a download.** Package registries have refused this repository's runs, and what
  a build does about it is settled in
  [the research on builds that outlast a registry outage](../../12-untracked-yarn-lock/research/README.md).
- **How a set of boards is indexed and served.** One `index.json` at the root of an address, each data
  document under the key `<owner>/<repository>/<its path>`, served as `application/json` and asked for
  again with `cache: "no-cache"`:
  [`index-name-and-keys.md`](https://github.com/SpartanLaboratories/.dashboards/blob/b65e83a3050db62e4a8888bd3b4b689331ee3958/docs/plans/1-contract-and-dashboards-js/5-contract/research/index-name-and-keys.md).
- **What a browser can bear in one page:** nesting, text, numbers and the features that are safe to
  use:
  [`page-limits.md`](https://github.com/SpartanLaboratories/.dashboards/blob/b65e83a3050db62e4a8888bd3b4b689331ee3958/docs/plans/1-contract-and-dashboards-js/7-js-preview/research/page-limits.md).
- **What the library is and will be.** The
  [design of `.dashboards`](https://github.com/SpartanLaboratories/.dashboards/blob/1d849568d6240700d25ffe0e16268984b3dc5c8d/docs/plans/1-contract-and-dashboards-js/architecture.md)
  gives its systems, its contract, its units, what follows them (its section 11, F1 to F13), and the
  outside facts it rests on, Kotlin/Wasm and Compose for the web among them (its section 2.7, read on
  19 December 2026).

## What measurements settle

Made on 29 December 2026, with the committed boards of the public repositories and the library at
commit `b65e83a`, which is not released.

**Today's board pages at a web address.** A board page follows its data only when it is opened from
disk or from the machine itself. One condition in the page decides that. At any other address the
page says that it is not live, and never asks for its data again. With that condition widened, an
issue's board and a repository's board each showed a change in their data within 8 seconds, with no
error. The repository's board also needs its data to say that it is live. The organization's work
board was not tried. It reads the folders of the other repositories beside its own, which a website
does not have.

**A board cut to what it may show.** An issue's board page draws such data without an error, and the
upper part of the board is right. In the place of the design it says that there are no rows yet, as
if none existed, and its Tabs are empty. The board of
[issue 33](../../33-java-floor/dashboard.html), as it stood in the middle of its work, holds 85 KB of
data, 48 KB with the design but without the texts of questions, findings and notes, and 5 KB with only
what a public board shows.

**The library in a browser.** Its modules run in Chrome as they are, without a build. A trial page
followed a change in a board's data within 4 seconds. Making the board and putting it into the page
took 20 to 70 milliseconds for the cut board, about 0.2 seconds for the whole one, and 0.7 seconds for
a tracking issue's board with 516 KB of data. The library draws plainly: each element by its kind
alone, without the boards' look.

**Sizes.** The largest data file of a board is 2.58 MB, 159 KB compressed (KotlinBottools, issue 3).
The next largest is 0.67 MB. The organization's work board is 1.06 MB, 107 KB compressed. The library
makes a tree of about 0.9 million characters of a whole issue board, and a page of 2 MB.

**What today's pages are made of.**

| Board | Lines of styles | Lines of script |
|---|---:|---:|
| An issue | 1,597 | 3,936 |
| A repository's work | 575 | 1,260 |
| The organization's work | 557 | 1,209 |
| A repository's state | 818 | 2,012 |

**Pace.** From 22 to 28 December 2026 the boards changed about 320 times a day, and 520 times on the
busiest day.

**What is public already.** Eight finished pieces of work in this repository and in `.dashboards` were
looked at. In three, the board's data stood on the public branch between 8 and 28 hours before the
work landed. In the other five it stood there for 3 to 73 minutes.

**The hosting account.** 29.24 MB used of 20 GB, 1,135 of 300,000 files, 20 entry processes, 2 GB of
memory. That was read before the copies of issue 130 went up, which added 249.4 MB in 1,463 files.
Its control panel offers Node.js applications, and none exists yet. The live host sends no
`Cache-Control` header with a file.

## What has landed since the findings were read

Issue 130 and `.dashboards` issue 12 were still being built when the findings were read. Both landed
on 29 December 2026, and stand in this repository at commit `1a208f6` and in `.dashboards` at commit
`1d84956`. The findings files keep what was true at the commits they name. What stands here and in the
summary below is what holds.

**The copies (issue 130).** Its
[plan](https://github.com/SpartanLaboratories/OrganizationPage/blob/1a208f67adc8a33fe535d10adea899a0a33aab34/docs/plans/130-publish-repository-boards/plan.md#12-interfaces-with-sibling-units)
names what others may rely on: the addresses `/boards/`, `/boards/<repository>/` and
`/boards/<repository>/docs/…`, a document at its path followed by `/`, and the call that starts the
workflow. For live boards these points matter besides:

- **The copies are live.** The first publish ran on 29 December 2026 from 16:42 to 16:56 UTC: 11
  repositories, 1,463 files and 249.4 MB, under a limit of 1,000 MB. The documents page of this
  repository links to them. Issue 130 stays open until a run that the timer started has been seen.
- **Only this repository's landings start a publish.** The other repositories wait for the timer. It is
  set for twice an hour, and GitHub starts such runs late or leaves some out. So a board that lands in
  another repository can reach its copy well after its landing.
- **Each copy has a record.** `/boards/record.json` names every copy with its commit.
  `/boards/<repository>/record.json` lists every file of one copy with its size and its SHA-256. A page
  can learn from them that a landed board's copy is there, and at which path, without loading the
  board.
- **A copied `.json` file goes out uncompressed** and without a `Cache-Control` header. The
  organization's board is 1.06 MB that way. The script of the next point does go out compressed.
- **One script leads the links between copies,** `/boards/_site/links.js`, which every copied board
  loads. A link to work that has not landed leads to GitHub. To lead it to a live board instead is a
  change to that script.
- **Two publications skip staging and approval:** `docs/`, and everything under `/boards/`. `CLAUDE.md`
  and `docs/DEPLOYMENT.md` say "and nothing else", so the board data sent to the service has to be
  named there as a third.
- **There is a second uploader,** `.github/scripts/boards/upload-folder.mjs`. It names every target by
  an absolute path and confirms each file at its web address. The site, staging and `docs/` still go
  up by the older action.
- **The organization's board has one more reader.** The workflow takes its list of repositories from
  that board's data and reads the form `org-work-board/2` alone. A new form stops every publish until
  the workflow can read it.
- **`/OrganizationPage/docs/` stays as it is.** [`what-changes.md`](what-changes.md) expected it to go.

**The library's built file (`.dashboards` issue 12).** `npm run build` makes
`dashboards-js/dist/dashboards-js.cjs`: one CommonJS file of 1.28 MB for Node 22.12 or later, with the
commands `elements` and `preview`.

- **It is the file of the first release,** and no web page can load it. It exports neither the plain
  drawing nor the library's version.
- **The same source gives the same bytes on every system,** so a released file can be made again and
  compared by its hash.
- **The build takes three forms of `import` and `export`,** and refuses a dynamic import, a circle of
  imports and `import.meta`. A second file, for a browser, can come from the same source and the same
  script.
- **It made a document of each of the 12 committed boards** of `.dashboards` and `.github`. The boards
  of the organization's other repositories are still to be run.
- **Its pages have been looked at since,** which gave `.dashboards` issues 63 and 65 to 69. In the plain
  drawing words cover a figure, a list beside a wide drawing is squeezed until it cannot be read, texts
  on the timeline lie over one another, and bars of one scale differ in width; and some words of the
  issue boards say what the data does not. Issue 62 adds a form that the board of a roadmap uses and
  the library refuses, beside issue 55.

## Questions

### 1. What can a small Node.js application on the present hosting be relied on for, and what has to be tried there first?

The options worth comparing:

- the application takes the updates only, and stores each document as a file that the web server
  serves by itself, so that no reader waits for the application;
- the application takes the updates and answers the readers as well;
- a small PHP script in its place, should a Node.js application not fit;
- no service: each update uploaded over FTPS.

An answer has to establish:

- how the hosting starts, stops, restarts and limits such an application: Node.js versions, idle
  stop, several processes of it at once, memory, connections, and the largest body and longest time
  of a request;
- where it may keep files, whether it can write into the folder the web server serves, and what
  becomes of its files at a restart and at an upload of new code;
- how its code is brought there and restarted by this repository's own upload, with a staging copy
  that shares nothing with the live one;
- where its token is kept, so that no upload, log or web address shows it;
- what has to be tried on the account before anything depends on it, in which order, and what each
  failure would mean for the choice above.

The documentation of the control panel, of the web server and of the hosting company settles most of
this. What only the account itself can tell belongs on the list of trials.

Findings: [`node-hosting.md`](node-hosting.md)

### 2. How does a board's data stand at its web addresses, and how does an open page learn of a change within seconds?

The options worth comparing:

- one index for all boards, one for each repository, or one for each board;
- documents under a fixed name that is overwritten, or under a name made from their content, with
  only the index changing;
- the page asking again on a timer, or the service telling it: server-sent events, a held request, a
  WebSocket.

An answer has to meet these:

- a JavaScript page, a Compose application in a browser and a desktop application read the same
  addresses in the same way;
- a reader never sees an index and a document that disagree, nor half a document;
- a page shows how old its data is, and says so when nothing has been heard of a running piece of
  work for some time;
- it holds with many boards open, with a page in a hidden tab or on a phone that wakes, and with the
  largest documents;
- it holds on the present hosting and on a later server alike;
- the organization's work board follows each repository's boards, either as one document that is sent
  whole or as a page that reads the repositories' own documents;
- what has to change in the library's `board-index/1` is named. Today it knows three kinds of board,
  gives a document a revision that has no order, and places a board only on a machine's disk.

Findings: [`published-store.md`](published-store.md)

### 3. How does an update reach the service so that it arrives once, is never refused for what it says, and never puts older data in place of newer?

The options worth comparing:

- each whole document put under its own key, with a counter;
- one request that carries every document a change touches;
- a request that carries only the difference;
- the conditions HTTP itself offers for replacing a resource.

An answer has to meet these:

- the service checks the token and the counter, and judges nothing else;
- one change can touch several documents: an issue's board, the boards of the tracking issues above
  it, the repository's board, and the organization's;
- the sender may be cut off, may try again, may restart without its memory, and may overlap with a
  second sender;
- a running board that has not changed can still say that it is alive;
- a live board ends: its work lands and the committed copy is current, its work is given up, or its
  repository becomes private;
- a token can be replaced without a gap;
- the service can move to another server without a change in the sender.

Findings: [`write-interface.md`](write-interface.md)

### 4. Which addresses stay the same when the service moves, when a board's work lands, and when people sign in?

The options worth comparing:

- the service and the live data under a path of the present site, or under a name of their own
  (`live.spartanlaboratories.org`);
- one address for a board through its whole life, or a live address that hands over to the committed
  copy when the work lands.

An answer has to meet these:

- the copies stand under `/boards/<repository>/docs/…`, and the upload that brings them can empty or
  remove a repository's whole folder, so nothing the service writes may stand in one;
- everything under `/boards/` goes live at once, while the live pages go to staging first;
- a new issue's board stands on no default branch until its work lands, so there is no copy of it;
- the later move is a change of where a name leads, not of an address in a page, in the sender or in
  an application;
- a link can name a board and what is open on it, and the same link serves every application that
  draws the board;
- the page that tries the library on live data has a place beside the boards, open to everyone or on
  the staging site alone, and is never taken for a board;
- a later sign-in works for the live data and the pages alike.

Findings: [`addresses.md`](addresses.md)

### 5. How does the website take a released version of the library, and draw each board with the version that belongs to it?

The library's first release is one self-contained JavaScript file attached to a release on GitHub. It
stands in no package registry. The options worth comparing:

- the file committed here, at a named version and with its hash;
- the file fetched and checked while the site is built;
- a package registry;
- for several versions: every released version kept on the site side by side, or a frozen drawing of
  each closed board.

An answer has to meet these:

- a visitor's browser asks no other site for anything, and the build outlasts an outage of the place
  the file comes from;
- open boards and state boards move to a new version by themselves, and a closed board does not until
  its repository accepts it;
- it is known which version drew a board, and which versions can read its data;
- a correction can reach every board, closed ones included, when it has to;
- the questions of
  [`.dashboards` issue 43](https://github.com/SpartanLaboratories/.dashboards/issues/43) on versions
  have an answer or a place: how a repository obtains the version that draws its boards, and what
  becomes of a board that no released version draws as it was.

Findings: [`library-releases.md`](library-releases.md)

### 6. How is the boards' look drawn from an element tree in a browser, and how large is its first part?

The options worth comparing:

- text of HTML made from the tree and put in place whole, elements made and then changed in place, or
  a small library for one or the other;
- today's styles carried over to new markup, or markup made so that today's styles fit it.

An answer has to meet these:

- it stands in the library, which has no dependency at run time, ships as one file, and takes its
  colours from the contract's tokens;
- light and dark, a phone's width, the keyboard and a screen reader all work;
- a change in the data leaves open what the reader opened, and keeps the place and the focus;
- the first part is what a public live board shows: the header with the repository, the issue, its
  status and branch, the steps, the stages, each review's outcome, the two numbers, the times, and the
  mark that says whether the board is live;
- the first part never stands in for a whole board: a landed board keeps showing its design, so a page
  that cannot draw it yet leaves that board to the page that can;
- its size is given in things that can be counted: kinds of element, rules of style, functions, lines,
  against the whole look and against what the library already has;
- what the library's plain drawing has to have shown on live data, before the look takes over from
  today's pages, is named.

Findings: [`drawing-the-look.md`](drawing-the-look.md)

### 7. Where is a running board's full data saved at each update, and what becomes of it when the work is given up?

The options worth comparing:

- commits on the work's own branch;
- a branch that holds board data alone, in the same repository or in a repository of its own;
- git's own places outside branches (other refs, notes);
- files attached to a release, or kept by a workflow run;
- a storage service;
- the hosting account, outside the folder the web server serves.

An answer has to meet these:

- it holds the whole data of every update, at 320 to 520 updates a day, and is written within seconds;
- it outlives the computer or the cloud machine the work runs on;
- the work can be taken up again from it on another machine;
- nothing of it is reachable from the website until there are accounts, and it can be read by the site
  once there are;
- a cloud session can neither rewrite nor delete a branch, so whatever stands on one only grows;
- work that is given up leaves a record that can be found, and nothing that is taken for work in
  progress;
- the commit at landing stays the record of a finished board.

Findings: [`saving-the-full-data.md`](saving-the-full-data.md)

### 8. What does a reader gain and lose when a Kotlin application draws the live boards, and what does the website have to provide for it?

The options worth comparing:

- the Compose web application that `.dashboards` plans, which draws to a canvas;
- the library's Kotlin code in this site's own kind of page, which is Kotlin/JS and draws HTML;
- the JavaScript drawing kept for reading, with the Compose application beside it.

An answer has to establish:

- how finding text in the page, copying, opening a link in a new tab, translation, a screen reader, a
  phone and an older browser each fare today, and what the first visit loads;
- which media types and headers the web server has to send, and whether anything is fetched from
  another site;
- which versions of Kotlin and Compose each side needs, given Kotlin 2.4.20 and Compose 1.12.1 here
  and Kotlin 2.5.0 and Compose 1.13.0 in the design of `.dashboards`;
- what has to be true before the Kotlin version takes over from the JavaScript one.

The design of `.dashboards` holds part of this in its sections 2.7 and 8.3. Its facts are to be
brought up to date, not found again.

Findings: [`kotlin-in-the-browser.md`](kotlin-in-the-browser.md)

### 9. Which parts of each kind of board's data may show before its work lands, and how does a reader know that something is held back?

The options worth comparing:

- a document of the same form with the rest left out;
- the same, with a mark that says what is held back;
- a smaller form of its own for the public.

An answer has to meet these:

- it goes through every field of the data of an issue's board, a tracking issue's board, a
  repository's work board and the organization's work board;
- it is a list of what may show, so that a field added later is held back until someone adds it;
- today's pages and the library's definitions both accept the document, and neither says that there is
  nothing where something is held back;
- the numbers of open questions and of review findings are in the document as numbers, never as texts
  to be counted;
- a name, a title, a branch or a link can give away what the rest holds back, and each such case is
  named;
- a check shows that nothing outside the list has left.

Findings: [`public-version.md`](public-version.md)

### 10. What has to change in today's board pages so that they follow live data on the website?

These changes serve until the library draws the boards, so the smallest change that works is the best
one. The options worth comparing:

- one page for each kind of board, which takes the board to show from its address;
- a page made for each board as its work starts;
- the committed copy of a board with the live data laid over it.

An answer has to establish, for an issue's board, a tracking issue's board, a repository's work board
and the organization's work board:

- what decides that a page is live, and what its mark says while the board is live, when nothing has
  been heard of it for some time, and once its work has landed;
- what the page asks for that a website does not have, and which of its links lead nowhere before the
  work lands;
- what each part of the page says when its data is held back;
- how the organization's work board gets its data without the folders of a machine;
- how a page behaves with the largest documents, and on a phone.

Findings: [`todays-pages-live.md`](todays-pages-live.md)

### 11. What is still missing before a state board can be drawn from its data?

A state board describes a system as it is, and changes only when work lands. Its content already
stands in data files beside it. The options worth comparing:

- a kind of board in the library for a system's board and one for the board of several systems, as the
  work boards have;
- the drawn pages kept and served as copies.

An answer has to establish:

- which data files a state board has, what each part of the board takes from which, and what still
  stands only in the page or its script;
- which parts can be made of the contract's 31 kinds of element, and which need something new;
- how the work divides into pieces that can each land, and what each piece waits for;
- how a state board reaches a new look by itself, when nothing about its system has changed.

Findings: [`state-boards-data.md`](state-boards-data.md)

### 12. What in the present designs, documents and code of the two repositories do live boards change?

An answer has to list, for this repository and for `.dashboards`, each place that a live board, the
website as the library's first reader, or the end of the planned local server makes untrue, incomplete
or unneeded:

- the design of `.dashboards`: its requirements, assumptions, non-goals, systems, alternatives, units,
  follow-ups and risks, the wait of one unit for another among them;
- its open issues, whose text or links change;
- its contract, its tooling and its tests;
- this repository's modules, workflows, checks and documents.

For each place it says what changes, what stays, and what has to be there first. It also names what
already exists and could serve a live board as it is.

Findings: [`what-changes.md`](what-changes.md)

### 13. Through what one seam can the website hold the drawings of a live board, so that one setting of the site changes the drawing?

The seam has to hold three kinds of drawing, on the same data and at the same addresses:

- web pages by the library's Kotlin code, compiled to JavaScript, which draw HTML;
- the Compose application, compiled to WebAssembly, which draws to a canvas;
- SpartanUI, once it can run in a browser.

It takes the library's two drawings in JavaScript and today's three board pages only where that does
not make it more complicated. Today's pages are whole documents with scripts and styles of their own.
The options worth comparing:

- one page of the site that owns the address, the live data and all that the drawings share, and
  starts the chosen drawing as a module in an element it gives it;
- the same page, with each drawing as a page of its own inside a frame;
- each drawing as a page of its own, with the site's setting choosing which one an address shows.

An answer has to establish:

- what one page can hand to each of the three kinds of program and get back, and what the languages
  and tools allow and promise for it;
- how the files of such a drawing find one another when another page starts them: the WebAssembly, the
  faces, the styles;
- what becomes of finding text, copying, links, printing, zoom, the keyboard, a screen reader, the back
  button and a phone's scrolling under each option;
- what is written once for all drawings, and what each has to write again;
- how today's three pages can be shown at one address, and which of them and of the two drawings in
  JavaScript fit the seam as it is;
- what happens in a browser that cannot run the chosen drawing;
- how the setting is kept, and how a change of it and the way back go through staging;
- that a drawing not written yet, such as SpartanUI in a browser, can join with no change to the seam.

Findings: [`one-seam-for-the-drawings.md`](one-seam-for-the-drawings.md)

## What the outside claims rest on

The findings files rest on 202 claims about things outside these repositories, each with its source.
Read again at the source on 29 December 2026, 193 of them hold. Four did not hold as they were
written, and five cannot be settled from here. The files now say what holds and mark what is unclear.
No approach below rests on a claim that did not hold.

| Did not hold as written | What was wrong | What holds |
|---|---|---|
| [`node-hosting.md`](node-hosting.md), 5 | The code that was cited does not show that an idle application is stopped after 300 seconds. | The time is a setting of the web server. The configuration that OpenLiteSpeed ships says 300 seconds, its documentation gives "not stopped" as the default, and the value on this host is unknown. |
| [`published-store.md`](published-store.md), 9 | The quotation left out the last clause of the rule. | A page under another host name cannot read the `Date` header by default. It can once the server sends `Access-Control-Expose-Headers: Date`. |
| [`write-interface.md`](write-interface.md), 15 | The sentence is not in the file that was cited. | It stands in the product's documentation, and what it says is true. |
| [`saving-the-full-data.md`](saving-the-full-data.md), 12 | The sentence is not on the page that was cited. | It stands on another page of the same documentation, and what it says is true. |

| Unclear | Why | What rests on it |
|---|---|---|
| [`node-hosting.md`](node-hosting.md), 1, 7 and 22 | The hosting company's pages refuse a direct read. Only a search engine's text of them shows the sentences. | How the host runs a Node.js application, that a process of its own is forbidden, and that a firewall stands in front. The trials on the account settle each as far as the design needs it. |
| [`saving-the-full-data.md`](saving-the-full-data.md), 2 | The documentation speaks of requests to GitHub's API, not of `git push`. | That the sender of board updates can save into a second repository. Only a trial settles it. |
| [`saving-the-full-data.md`](saving-the-full-data.md), 16 | The hosting terms refuse a direct read. | One of several reasons against the hosting account as the place of the full data. The others stand without it. |

Some claims hold and say less than they seem to:

- **The firewall.** The limit of 128 KB for a JSON body belongs to ModSecurity's own engine.
  LiteSpeed has another engine, so the limit is not shown for this host. The newest OWASP rule set
  (4.32.0, 22 December 2026) agrees with the older one that was read: neither lets a `PUT`, a
  `Content-Encoding` header or a gzip body through by default. Whether this host runs those rules is
  unknown.
- **Requests for files.** OpenLiteSpeed limits them for no address unless it is told to. This host's
  setting is unknown.
- **GitHub's 10 GB** for a repository is a recommended maximum, not a hard limit.
- **A private repository** is read by the organization's owners and security managers in any case, and
  by its other members as far as the organization's base permission lets them.
- **Compose for the web is still Beta**, also in the newest release (1.13.0), while Kotlin/Wasm itself
  is Stable.
- **An error out of Kotlin/Wasm** reaches JavaScript as an error only in a browser that has
  `WebAssembly.JSTag`: Chrome 115, Firefox 129, Safari 18.4, or a newer one. So the page can count
  whatever a drawing throws as a failure, and read nothing from it.
- **Kotlin/JS makes ES modules only when it is told to.** The build of each drawing has to say so.
- **Compose changes its defaults between versions.** In 1.14.0-alpha01 a test for WebGL2 is gone, and
  the tree that a screen reader uses is built only once the reader asks for it. A drawing by Compose is
  therefore checked again as a whole whenever it moves to another version of Compose.

## What the findings say

### The whole in short

1. The sender of board updates takes a change, saves the whole data, makes the public documents from
   a closed list of what may show, and sends each document to the service with a counter.
2. The service checks the token and the counter, and stores the document as a file beside an index.
   The web server hands both out by itself.
3. An open page asks for the index every few seconds and fetches only the documents that changed.
4. Today's board pages draw this data first, driven by one script of the website. The library's plain
   drawing reads the same data on a page of its own. The boards' look, drawn by the library, then
   takes over from today's pages, board by board, wherever it can draw everything the board shows.
5. A board has one address for its whole life. When its work has landed, that address leads to the
   committed copy, as soon as the copy is there.
6. The three drawings in Kotlin stand behind one seam of the website, and one setting says which is in
   use. The look in JavaScript stands behind it too, because that costs little. The same addresses and
   the same data serve every drawing, the desktop applications, and later a server of its own.

### The service on the present hosting

Findings: [`node-hosting.md`](node-hosting.md)

**What was found.** The documentation supports a small application that takes updates. The host may
stop it at any time, and may run more than one copy of it at once. The largest risk is a firewall in
front of it, which may turn away some forms of request. Nothing has been tried on the account.

**Approach.** The application takes updates only. Each document becomes a file that the web server
hands out by itself, so no reader waits for the application, and none takes one of the account's 20
entry processes. It keeps nothing in memory and uses no package. While it writes, it holds a lock made
of numbered file names, writes the document aside and renames it into place. In a trial on one machine
with several processes, some of them killed as they wrote, this never let an older document replace a
newer one. Of the five other ways tried, only a lock on a socket did as well, and the name of such a
socket may be shared with other accounts on the host.

The token stands in a file outside every served folder. Staging has its own folders and its own token.
New code goes up from a workflow of this repository, as an artifact of its own. Neither of the two
uploaders carries it as it is. The older one refuses a folder without an `index.html`. The one of issue
130 is held to `/boards/` and confirms each file at a web address, which the service's files do not
have. The application ends itself when an uploaded marker changes, because the documented way to restart
it has been reported to fail.

**What does not fit.** An application that also answers the readers: each of them would wait for it
and may hold an entry process. An upload over FTPS for each update: it cannot refuse an older
document, and its password can write the whole site.

**If it does not work.** A PHP script with a file lock does the same, and stands behind the same
firewall. Eleven trials, in order, show which of the two it is. The first three decide between Node.js
and PHP and find the form of request that gets through. If no form does, this host cannot carry the
service.

### The live data

Findings: [`published-store.md`](published-store.md)

**What was found.** Of seven ways to store an index and its documents, one never showed a reader the
two in disagreement: each document stands under a name made from its content, and a replaced one is
kept for a while. A browser may also show an old file without asking for a newer one, because the host
sends no `Cache-Control`.

**Approach.** One `index.json` for all live boards, and each document as `d/<sha256>.json`. The service
puts the document in place first and the index after it, each by a rename, and writes the index at most
once a second. Replaced documents go after ten minutes. A page asks for the index every few seconds
while it can be seen, always checking with the server. That costs 139 bytes when nothing has changed,
and less than 3 KB a minute. A hidden page stops, and asks at once when it is seen again. The index
states the pace, so that the service can slow its readers down.

The library's `board-index/1` gains the times, the pace, the place of each document, the issue's number,
the address of the committed page and the end of a board, and two of its fields become optional. The
contract is Experimental and no code reads an index yet, so this is best done before the first reader
is written.

**How old the data is** follows from times that the service writes, held against the server's own time
in the `Date` header. The data stands under another host name than the page, so the server has to
expose that header. The visitor's clock is not used.

**The organization's work board** lists its own document and names the repositories' documents that it
also reads. A change then costs 9 to 31 KB instead of 100 KB. Until the library reads several documents
for one board, it is sent whole, which today's page needs in any case. What is sent for a repository
leaves out the names of private repositories, as the committed board does.

**What does not fit.** Server-sent events, held requests and WebSockets each need an open connection
for every reader, in an application that is always running, and still need the asking page when a
connection drops. A notice that says "look again" can be added on a later server without changing the
rest.

### How an update is sent

Findings: [`write-interface.md`](write-interface.md)

**Approach.** Each whole document is sent under its own key with a counter, and is applied only if its
counter is greater than the stored one. An update that is ignored still gets a success as its answer,
which says what is stored.

- **The counter** is the number the service last reported for the document plus one, fixed before the
  data is read. A search through every order of events between two senders found no case where this
  rule let older data win. Every rule that used the sender's clock failed once two clocks differed. The
  rule needs a source that never gives older data on a later read, so a cached address does not serve.
- **One change to several documents** is several requests, the lowest board first, so that no board
  points to one that is not there yet.
- **A quiet board** stays live through one small request every five minutes that names every running
  board. A board that nothing has been heard of for 15 minutes is called silent.
- **A board that nobody ends** is removed after seven days without a word, and comes back when its
  sender does.
- **A repository that becomes private** is closed as a whole. Everything of it is removed at once, and
  what arrives late is ignored. Only the sender notices the change. While no sender runs, the documents
  stay readable until a person removes them or the seven days have passed.
- **The token** can be replaced without a gap, because the service accepts two for as long as that
  takes.
- **One table of cases**, kept as data, tests the Node.js service and the later Kotlin one alike.

**The form of the request** is a `PUT` with a compressed body if the host lets it through. Otherwise it
is a `POST` that carries the document as a file. The trial picks one before the sender is written.

**What does not fit.** One request for all documents of a change: it needs all or nothing across
several files and is the largest body to get past the firewall. A request that carries only the
difference: the service would have to understand the boards. HTTP's own conditions: they compare for
equality and cannot tell which of two documents is newer.

### The addresses

Findings: [`addresses.md`](addresses.md)

**What was found.** On shared hosting, a path of the main site cannot be handed on to another server.
A name of its own can, by changing where it leads.

**Approach.**

- **The service and the live data** stand at `live.spartanlaboratories.org`, and the staging service at
  `live-staging.spartanlaboratories.org`. `data/` is readable from every page and `write/` is for the
  sender. `full/` and `auth/` are kept free for accounts.
- **A board's page** is `spartanlaboratories.org/view/?repo=<repository>&issue=<number>` from its first
  day on. Without an issue it is the repository's work board, and without a repository the
  organization's. What is open on the board stands behind the `#`, and today's forms stay accepted.
- **After the landing** the page leads to the committed copy only when the live data says that the work
  has landed, the copy's data is at least as new, and the copy's page answers. The copy's
  `record.json` names its commit and lists its files, so the page learns this without loading the
  board. Until then it goes on showing the landed data, design included.
- **The page that tries the library** stands at `/try/dashboards-js/`: open to everyone, linked from
  nowhere and kept out of search engines. A page on staging alone does not fit the rule that the live
  site gets exactly what was staged, and the page holds nothing that may not show.
- **The form of a link** belongs in the library's contract, with fixtures, because the desktop
  applications use it too.
- **Staging** shares the live site's address today. It needs a host name of its own before the first
  sign-in.

**What does not fit.** A status, a folder or a title in an address: each changes during the life of a
board. Anything of this work under `/boards/`, where an upload can empty a folder.

### The full data

Findings: [`saving-the-full-data.md`](saving-the-full-data.md)

**Approach.** A private repository of the organization that holds board data and nothing else, with
`board-data` as its draft name. The data stands on a branch of its own beside `main`, because a change
to a repository's default branch goes through a pull request. Each update is one commit, and a push
follows at most every ten seconds. Git stores differences, so an update costs about 5 KB, and a month
50 to 80 MB. GitHub advises less than 1 GB for a repository, which is one to two years. A new one can
then be started and the old one kept.

- **When the work lands,** the commit that lands it is the record. The issue's folder leaves `live/`,
  and the history keeps it.
- **When the work is given up,** its last version is marked as given up and its folder moves to
  `given-up/`. This needs only the stored copy, so it works when the machine is gone.
- **When the work is taken up on another machine,** the newest data is read from `live/`.
- **Saved and sent are reported apart.** If saving fails, readers still get the update, and the sender
  says since when nothing has been saved.

**What does not fit.** The work's own branch: it shows on GitHub what the board holds back, starts a
build of this repository at every update, and has no place for the organization's board. A branch for
data in a public repository: public as well. Releases, workflow artifacts, caches and packages: limited
in number or time. The hosting account: the machine that serves the public copy would also hold what
that copy leaves out.

**If the sender cannot save into a second repository,** which only a trial can show, a private bucket at
a storage service takes its place. It needs an account and a key, and stores whole copies, 0.76 GB a
month.

### What a public board holds

Findings: [`public-version.md`](public-version.md)

**What was found.** Today's pages and the library both accept a document with parts left out, and then
say things that are not true, such as "No rows yet" or "0 of 10 units landed".

**Approach.** The public document keeps the form of the full one. It is built new from a closed list of
the fields that may show, and never by deleting from a copy, so a field added later is held back until
someone lists it. A mark, `heldBack`, says on each trimmed part which fields are not told, and
`openQuestions` gives the number of questions put during the work that have no answer yet. Before a
document leaves, it is checked against the same list. Tests plant marked texts in full data and show
that none comes out.

- **A review's outcome** includes how many reviews the work may have and how many findings were put
  right on the spot. Both show, although the tables in the file still hold them back. The parts inside a
  stage stay held back.
- **Tied issues show** by their number, title and status: the tracking issue, the issue that a fix
  belongs to, what the work waits for, and what waits for it. The tables in the file mark these fields
  "Held +", and they join the list of what may show. Why one waits for another stays held back, and an
  issue of a private repository is never named.
- **A tracking issue lands part by part.** Its units show whole once its architecture is on the default
  branch, and only a running unit is trimmed.
- **Stage names show.** 34 of 428 in the committed boards read like the name of a class or a file. Only
  a rule for naming stages, where they are written, can change that.
- **The list governs what is sent, not what is committed.** A board that stands on a default branch
  while its work goes on is public in full, on GitHub and among the copies.

**What does not fit.** A smaller form of its own: every board would need a second definition, in two
languages. The rest left out without a mark: the pages then say what is not true.

### Today's pages on live data

Findings: [`todays-pages-live.md`](todays-pages-live.md)

**Approach.** Three pages, made from committed board pages with their data emptied: one for issues and
tracking issues, one for a repository's work, one for the organization's. One script of the website
drives them, with a few rules of style. In a trial, all four kinds of board followed a change within
seconds, without a script error and without a change to the pages' own scripts.

The script fetches the data, writes the mark that says whether the board is live, redraws, rewrites the
links so that they lead to the right place, writes "Held back until the work lands." where the data says
so, takes the organization's board as one document, and hands over at landing. It relies on the service
for the order of documents, because the page's own check drops a document whose time inside is older. A
visitor reads "Waiting" where the board says "Waiting on you".

The organization's board is the one to watch. A redraw took 1.6 to 2.7 seconds on a processor slowed
four times. It should be redrawn at most once in some seconds and not while it is hidden, which has not
been tried.

**What does not fit.** Live data laid over the committed copy: a new issue has no copy, and a copied
page carries the whole plan. A page for each board: new site code for every piece of work. Only
widening the condition in the page that makes it live: the organization's board then sent 46 failing
requests in 12 seconds. A `<base>` element: the first press on a Tab replaced the page's address.

### The library's versions on the website

Findings: [`library-releases.md`](library-releases.md)

**Approach.** Each released file is committed in this repository under its version, beside a list with
its hash, the forms of data it reads, and which version replaces which. All versions stay on the site
side by side. A new one goes live as site code does: a pull request, staging, a person's approval.

- **Open boards, work boards and state boards** are drawn by the current version.
- **A closed board** carries the version that was current when it landed. A repository accepts a newer
  look with one committed line, which moves all its closed boards. A board with neither is shown by its
  committed page.
- **A correction** is written in the list: this version is now drawn by that one. It reaches closed
  boards too.
- **Before a version goes live,** it has to read every committed board. Pictures of old and new are made
  in the same run and compared, since a change of style shows in no text.

The library reads all 83 closed boards and all 6 repository work boards of today. It refuses one of 11
open issue boards and the organization's board, so both have to be put right first. The closed boards
carry 37 different looks, which no release can reproduce, so their committed pages stay until their
repositories accept a version.

**The file for a browser** comes in a release of its own after the first one, which goes out with its
one file for Node.js. It gives the plain drawing as a public function and the library's version as a
text. That release comes before the first piece of this site that loads the library. GitHub's immutable
releases were off in `.dashboards` on 29 December 2026. They have to be on before that release is
published, so that nobody can change its file afterwards.

**What does not fit.** Fetching the file while the site is built: in a trial, the build failed when its
cache was empty and the source gave no answer. A package registry: there is none, and it adds a second
way to release.

### The plain drawing, and the boards' look

Findings: [`drawing-the-look.md`](drawing-the-look.md)

**Approach.** The library makes text of HTML from the element tree, and the page is then changed in
place, element by element. In a trial this kept the reader's focus, selection and open parts, and
putting the text in whole lost all of them. The look gets a drawing layer of its own beside the plain
one, one stylesheet, and its colours from the contract.

**The size of the first part,** which is what a public live board shows: 14 of the 31 kinds of element,
213 of today's 1,358 rules of style, and 98 of 465 functions. The plain drawing already draws all 14
kinds. The first part can be built now. Before it comes the piece that changes a page in place, which
the plain drawing uses as well. Five pieces follow it, each of which can land alone: the design with its
inspector, the timeline, the decisions with what was built and the tests, the tracking board's Tabs, and
the work boards.

**When the look takes over.** The library says of each document whether it can draw all of it. At first
that is a running board whose design is held back, as the mark `heldBack` tells. Every other board stays
on today's page. A board whose work has landed is taken over only when the look also draws its design,
its later Tabs and its Source Tab.

**What the plain drawing has to have shown on live data before that:**

1. Every published document, of every kind of board, was accepted, and a refusal left the last drawing
   standing and was seen.
2. Every change showed, in each state of a piece of work, given up among them.
3. A script found every fact of today's page in the library's tree, for each kind of board and each
   state.
4. No part was reported as impossible to draw.
5. The largest documents drew and changed on a phone, with the time written down.
6. Focus, place and selection survived a change.
7. It ran in Chrome, Edge, Firefox and Safari, and on iOS and Android.

**What a reader of the trial page meets besides.** The faults that `.dashboards` issues 63 and 65 to 69
describe show there until they are put right. They are faults of the plain drawing and of some words,
and none keeps the page from trying the library on live data.

**What does not fit.** A user interface library: it would put foreign code into the one file and rewrite
the drawing in its terms.

### State boards

Findings: [`state-boards-data.md`](state-boards-data.md)

**What was found.** The content of all 18 public state boards is already data. Missing are the
architecture model as JSON, a schema's name in two of the files, and a written form of the third.

**Approach.** One kind of board in the library, `state-board`. All 31 kinds of element stay, and the
contract only gains fields. A page of the website draws a state board from the data in the copies, with
the library version the site holds, so a new version redraws every state board with no commit anywhere.
Until then the copies are shown. The data and the definition in JavaScript wait for no release. The
page waits for a release that holds them, and it takes over once the look is there.

**What does not fit.** Two kinds of board, although all state boards share one form of data. Keeping the
drawn copies for good: a new look would then need a commit in every repository.

### Kotlin on the website

Findings: [`kotlin-in-the-browser.md`](kotlin-in-the-browser.md)

**What was found.** A Compose application draws to a canvas. There a reader finds text in the page
poorly or not at all, and loses real links, printing, translation and the browser's text size. Copying
needs extra work. A published application of this kind sends about 5.4 MB on a first visit. This site's
own code is 221 KB.

**Approach.** The website gets three drawings in Kotlin, one after the other, and its setting chooses
among them.

- **Web pages in Kotlin come first,** so that a reader keeps what a canvas loses. The library's Kotlin
  code makes the same HTML as the JavaScript drawing, with the same stylesheet. That needs a small
  drawing module, a JavaScript target in the library's core, and the build framework's plugin for
  libraries of several targets, which does not exist yet.
- **Compose joins** when its web application is built, and **SpartanUI** when it can run in a browser.
  The file has Compose as an extra at an address of its own, which is less than the website needs.
- **When Kotlin takes over from JavaScript** is said by nine conditions, each of which can be checked.
  A canvas cannot meet the fourth, which asks for all that a reader can do on a web page. What a drawing
  has to meet before it can be chosen is therefore one list, and what a reader loses by it is another,
  named when the choice is made.

**One form of data** holds either way: the Compose and the SpartanUI applications read the same
documents at the same addresses.

### One seam for the drawings

Findings: [`one-seam-for-the-drawings.md`](one-seam-for-the-drawings.md)

**What was found.** All three kinds of drawing in Kotlin can stand behind one seam. A small program in
Kotlin/JS and one in Kotlin/Wasm kept the same contract, in an element of the page and in a frame. A
published Compose application ran in both places. A Kotlin/JS program that draws with WebGL2 stood in
for SpartanUI, which has no code for a browser. The library has no Compose application yet, so none of
its own could be tried.

**Approach.** The website has one page for a board, at `/view/`. That page owns the address, the data
and its pace, the mark that says whether the board is live, the history, the links, the choice of a
drawing, and the hand-over at landing. A drawing is a folder of built files under its name and version,
with a short description of itself and one ES module, and the page starts it.

- **What a drawing is given:** an element to draw into, the board it is asked for, a function that
  gives it the index and the documents as the page last read them, the addresses its links lead to, and
  what is open on the board. It reports what a reader opens, and says so when it cannot go on. Only
  texts, numbers, truth values and functions cross, so the contract holds no type of any language.
- **What it gives back:** a way to say that the data has changed, a way to open something, and a way to
  end it. It gives back nothing when it cannot draw the board whole.
- **Where it draws.** HTML goes into an element of the page. A canvas goes into an element of a frame
  that the page makes, by the same code. In the page itself the tried Compose application looked for its
  files beside the page and wrote into the page's address. The page reaches into the frame only while
  both have the same origin, so the drawings' folders stand on the site's own host name.
- **How it is chosen.** The setting is a list of drawings with their versions, in order. The drawing
  that a closed board carries goes before the list. The first one that draws this kind of board, reads
  its data and runs in this browser is used, and when it fails the next one is.
- **What stands in when none can draw a board:** today's page while it exists, then the committed copy,
  then a sentence. For a board whose work has landed the committed copy comes first.

**Two lists decide whether a drawing can be chosen.** Every drawing has to meet the first: it answers
every call; it draws each kind of board it names whole, in light and dark, and says what is held back;
it changes nothing outside its element; it takes its data from the page and nothing from another host;
it follows a change and keeps what the reader has open; it leaves nothing behind at its end; and the
keyboard's focus can leave it. The second names what a drawing may lack, and the setting repeats each
lack where the drawing is chosen: finding text, copying, a link in a new tab, printing, translation, the
browser's text size, a screen reader, use by keyboard, a narrow screen.

**What stands outside.** Today's pages and the plain drawing are not made to fit the contract, because
each would need a wrapping that serves nothing else. They use the same parts of the website for the
address, the data, the live mark and the hand-over. The look in JavaScript fits as it is planned,
because it draws a tree into an element that it is given.

**What Compose has to show before it can be chosen.** In the trial the keyboard's focus went into the
application and did not come out again. Either Compose lets it go, or the page offers a key that takes
it back, and neither has been tried. The library's own application has to run behind the seam, in a
frame, with its own faces and with no fallback font from another host.

**Two rules the file leaves open.** A closed board keeps the drawing it closed with when the setting
turns to another, because a closed board changes its look only when its repository accepts a new one. A
drawing that cannot be used by keyboard may be chosen, with that lack named like the others. Without
that, SpartanUI could never be chosen, since its plan has no use by keyboard.

**Where the contract stands.** In the library's `contract/`, with a page there that tries a drawing on
the library's fixtures, because the library must not depend on the website. The page and the setting
stand in the website. The contract stays Experimental until two drawings have used it.

**What does not fit.** Each drawing as a page of its own: every one would repeat how the data is
followed, and a change of the setting would change the address or need a rule of the web server. Every
drawing in a frame: a board of 91 printed pages then printed as one.

### What changes in the two repositories

Findings: [`what-changes.md`](what-changes.md)

**In `.dashboards`.** The design changes in its requirements, systems, units, follow-ups and risks. One
revision under issue 43 carries all of it, with the replaced version kept under `superseded/`. The
first release, issue 13, goes out as designed and does not wait for it. Issue 30, the local server, is
closed, and what waited for it no longer does. The boards' look is taken out of the chain in which it
waits for the scripts and the templates to move into the library.

The seam asks that revision for four things: the contract of a drawing, with a page to try one on; a
JavaScript target for the library's core; a module that draws HTML from Kotlin; and a Compose web
application that another page can start. The design's sentence that its Kotlin modules have no
JavaScript in or behind them gives way to the second.

Issue 43 itself asks when and how the drawn boards leave the repositories, so that a repository keeps
only its boards' data. That comes last, one change in each repository, once every kind of board is drawn
from its data. Until then each committed page stays, and a closed board needs it until its repository
accepts a version.

**In this repository.** The board data changes the live site without staging and without approval.
`CLAUDE.md` and `docs/DEPLOYMENT.md` allow that for `docs/`, for everything under `/boards/`, and for
nothing else, so both have to name it. One option of the deployment empties the staging folder, so
nothing of the service may stand there. The Ktor server is not used until the later move.

### Where the findings differ

| Point | What the files say | What holds, and why |
|---|---|---|
| When a board counts as silent | 5 minutes in [`published-store.md`](published-store.md), 15 in [`write-interface.md`](write-interface.md) | 15 minutes, which is three missed signs of life. A sign comes every 5 minutes, so the shorter time would call quiet boards silent. "No change for n minutes" is another message. The service states the figure, and no page holds it. |
| How often a page asks | 3 seconds in [`published-store.md`](published-store.md), 5 in [`todays-pages-live.md`](todays-pages-live.md) | Either is within seconds. The index states the pace. |
| What becomes of an ended board's data at the service | removed in [`write-interface.md`](write-interface.md), kept in [`addresses.md`](addresses.md) | Kept, and marked as landed or given up. The hand-over needs it, given-up work has no committed copy, and a desktop application has no copy to go to. Only what belongs to a private repository is removed. The index lists boards that ended lately, so an older one needs a way to be found by its number. |
| Who reads the mark `heldBack` | today's pages in [`public-version.md`](public-version.md); the boards' own scripts change nothing in [`todays-pages-live.md`](todays-pages-live.md) | The script that this website adds to today's pages reads the mark and `openQuestions`, and writes the sentence and the number. In the library, its definitions read both. The boards' own scripts and templates, kept outside these repositories, read neither. |
| Whether the library has to read the mark before it draws a trimmed board | yes in [`public-version.md`](public-version.md); in [`library-releases.md`](library-releases.md) the page that tries the library uses the first release, which does not read it | The look does not start before the library reads the mark. The page that tries the plain drawing may start with the first release that holds a file for a browser. As long as the library does not read the mark, that page says in a line of its own that parts are held back. |
| When the library's file for a browser comes | before the first release, in [`library-releases.md`](library-releases.md) and [`what-changes.md`](what-changes.md) | After it, in a release of its own. The first release serves scripts on Node.js, and nothing of the website loads the library before the page that tries it. |
| Where the Compose web application stands | at an address of its own beside the boards, in [`kotlin-in-the-browser.md`](kotlin-in-the-browser.md) | Behind the seam, at the boards' own addresses, once it meets what every drawing has to meet. What the file says of a canvas and of HTML stands. |
| Where the versions of a drawing stand | `lib/dashboards-js/<version>/` and `versions.json` in [`library-releases.md`](library-releases.md); `drawings/<name>/<version>/` and one setting in [`one-seam-for-the-drawings.md`](one-seam-for-the-drawings.md) | One layout and one setting for all of them, under `drawings/`, because the Kotlin drawings have versions too. What a closed board carries names the drawing as well as the version. |
| What reads the live data for a drawing in Kotlin | a store of the library's own, in [`kotlin-in-the-browser.md`](kotlin-in-the-browser.md); the page, in [`one-seam-for-the-drawings.md`](one-seam-for-the-drawings.md) | The page, once for every drawing. A drawing asks it for a document. |
| Whether the website first moves to Kotlin 2.5.0 | yes in [`kotlin-in-the-browser.md`](kotlin-in-the-browser.md), no in [`one-seam-for-the-drawings.md`](one-seam-for-the-drawings.md) | No. The website takes each drawing as a folder of built files and compiles none of it. |
| What becomes of the script for today's pages | plain JavaScript that is thrown away, in [`todays-pages-live.md`](todays-pages-live.md) | That holds for the part that reaches into today's pages. How the address is read, the data followed, the live mark set and the board handed over is written apart from it and stays. |
| Who takes the board from the address and leads the links | the boards' own scripts in [`addresses.md`](addresses.md), the website's script in [`todays-pages-live.md`](todays-pages-live.md) | The website's script. These pages are thrown away once the library draws the boards. |
| One page or three | one address in [`addresses.md`](addresses.md), three pages in [`todays-pages-live.md`](todays-pages-live.md) | One address. What it asks for decides which of the three pages is shown there, and no link names one of them. |
| Where the documents stand on the account | in the site's folder in [`node-hosting.md`](node-hosting.md), under a name of its own in [`addresses.md`](addresses.md) | Under a name of its own. Where that name's folder may stand is one of the trials. |

### What waits for what

- **For nothing:** the trials on the hosting account; the revision of the design of `.dashboards`; the
  additions to its contract for the index, the public documents, the mark and the form of a link; the
  first part of the look, up to the number of open questions, which waits for the form of the public
  documents; the data form of the state boards; `.dashboards` issues 53, 55 and 62.
- **For the private repository to be made:** saving a running board's full data.
- **For the trials:** the service and the sender.
- **For the service:** today's pages on live data.
- **For the library's first release, `.dashboards` issue 13:** the release that adds the file for a
  browser.
- **For that release and the service:** the page that tries the library.
- **For the revision of that design:** the contract of a drawing.
- **For that contract and the look:** the setting, and the part of the page that chooses and starts a
  drawing. Frames, and the tests of what a browser can run, wait for the first drawing on a canvas.
- **For the seven points above:** the look, as it takes over from today's pages.
- **For every kind of board to be drawn from its data:** taking the drawn boards out of the
  repositories.
- **For the build framework's issue 15,** its plugin for libraries of several targets: all of the
  library's Kotlin code, and with it every drawing in Kotlin. The web pages in Kotlin also need a
  JavaScript target in that plugin, and wait for the look, whose markup and stylesheet they share. The
  drawing by Compose waits for the library's Compose application.
- **For SpartanUI to run in a browser:** a drawing by it on the website.
- **Later, with a server of its own:** accounts.

Links from a live board to a committed one, the hand-over at landing, and state boards drawn from the
copied data need the copies of issue 130, which are there.

## What is still open

**What has to be done by hand on an account:**

- the private repository made, and the sender let into it;
- GitHub's immutable releases switched on in `.dashboards`, before the release that adds the file for a
  browser;
- in the hosting account, the two host names, the Node.js application and its token.

**What only a trial can settle:**

- **The hosting account:** the eleven trials of [`node-hosting.md`](node-hosting.md); whether the two
  host names can be made, each with a certificate; whether an application can stand beside plain files
  under one name; whether response headers can be set for files; whether JSON is sent compressed, which
  a file of 1 MB was not on 29 December 2026; and any limit on requests for one address.
- **GitHub:** whether the sender can save into a second repository.
- **Browsers:** Firefox, Safari, a real phone and a screen reader. All trials ran in Chrome.
- **Kotlin:** a build of the library's core for the browser, and its size.
- **The seam:** the library's own Compose application behind it, in a frame and in an element; a way out
  of it for the keyboard's focus; a board drawn with Compose HTML; and what the Gradle builds make for
  each target, since only the compiler has been run.
- **State boards:** how a large diagram looks when a renderer, and not the page, routes its lines.
