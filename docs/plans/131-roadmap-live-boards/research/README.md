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
  number and title, its status and branch, and the times. Everything else appears when the work
  lands, and a board whose work has landed keeps showing its design.
- **The full data.** Only the copy sent to the website is trimmed. The whole of a running board's
  data is saved somewhere durable at each update, and is committed when the work lands.
- **Drawing, in three stages**, each as soon as it becomes available:
  1. today's board pages, fed by the service;
  2. the JavaScript library's plain drawing of the same live data, on a page of its own beside them.
     It replaces no board page. It tries the library on live data: reading it, making a board of it,
     and following its changes;
  3. the boards' own look, drawn by the library, which then takes over from today's pages.

  The library's Kotlin version follows once it is built.
- **A new look.** An open board and a state board take it by themselves. A closed board keeps the
  look it has until its repository accepts the new one.
- **One form of data.** The Compose application and the SpartanUI application can each draw the boards
  with no change to the data or to the service.
- **The organization's work board** is kept current as the other boards are.
- **Later,** accounts for this site, whose administrators and developers see the whole of a live
  board.

The service and the live pages are code of this site, so they go to staging first and to the live
site when a person approves them. The board data sent to the service does neither.

## What existing findings already answer

- **The copies of committed boards.** The research of issue 130, read at commit
  [`e7402bd`](https://github.com/SpartanLaboratories/OrganizationPage/tree/e7402bddf0238f6b5c04ade2b3196e8cfecad8d1/docs/plans/130-publish-repository-boards/research),
  settles where each copy and each document's page stands, how the links of a copied board are led
  ([`document-addresses-and-links.md`](https://github.com/SpartanLaboratories/OrganizationPage/blob/e7402bddf0238f6b5c04ade2b3196e8cfecad8d1/docs/plans/130-publish-repository-boards/research/document-addresses-and-links.md)),
  and how one repository's copy is uploaded, kept or removed without touching the others
  ([`uploading-many-sets.md`](https://github.com/SpartanLaboratories/OrganizationPage/blob/e7402bddf0238f6b5c04ade2b3196e8cfecad8d1/docs/plans/130-publish-repository-boards/research/uploading-many-sets.md)).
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
  [design of `.dashboards`](https://github.com/SpartanLaboratories/.dashboards/blob/b65e83a3050db62e4a8888bd3b4b689331ee3958/docs/plans/1-contract-and-dashboards-js/architecture.md)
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
memory. Its control panel offers Node.js applications, and none exists yet. The live host sends no
`Cache-Control` header with a file.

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
