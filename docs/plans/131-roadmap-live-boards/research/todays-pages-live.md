# What today's board pages need to follow live data on the website

## Question

What has to change in today's board pages so that they follow live data on the website, until the
library draws the boards? An answer has to cover an issue's board, a tracking issue's board, a
repository's work board and the organization's work board, keep their look, hold back what may not
show before the work lands, and be as small as it can.

## Bottom line

- **Make one page for each kind of board, which takes the board to show from its address.** The
  website builds it from a committed board page with its data blocks emptied, and adds one script
  and a few style rules of its own. The boards' own scripts, kept outside these repositories, need
  no change. Three pages are enough: issue and tracking boards share one. A tried version showed
  all four kinds following a change within seconds, with no script error.
- **Do not lay live data over the committed copy, and do not make a page for each board.** A new
  issue has no copy. Cut data laid over a copy removed its 8 design rows, while its Source Tab still
  showed the whole plan, which the page carries apart from its data. A page made for each board is
  new site code for every piece of work, which staging and approval do not fit.
- **Widening the page's own condition is not enough.** The page then says false things where data is
  held back ("No rows yet", "planned · no units yet", "No tracking issue is open"). The organization's
  board made 46 failing requests within 12 s and said "LIVE · data unavailable".
- **The website's script has seven jobs:** fetch the document with revalidation, write the live
  mark, redraw, lead links to the right place, say "Held back until the work lands.", load the page
  again or hand over when the work lands, and, for the organization's board, take its one document
  whole.
- **The largest pages work on a phone's width but freeze while they redraw.** On a CPU slowed 4
  times, one redraw took 1.3 to 2.7 s for the largest issue board and for the organization's board.
  No page scrolled sideways. A public running issue board is small (7 KB), so the organization's
  board is the one to watch.

## Findings

"Tried" means run in headless Chrome 159 at a host name that is not the local machine, on
29 December 2026, with committed boards and rough public cuts of their data. "Read" means read in the
committed page.

### F1. What decides that a page is live today (read)

| Page | Condition | Also needed |
|---|---|---|
| Issue and tracking | `LIVE_LOCAL` (file or this machine) | `runLive()`: not landed, not cancelled; no newer copy |
| Repository work | `LIVE_LOCAL` | `live` in the data (`isLive()`) |
| Organization work | `LOCAL` (file only) | `live` in the data |

The sources are [an issue's board](../../33-java-floor/dashboard.html), the
[repository work board](../../index.html), the
[organization work board](../../org-work-board/index.html) and the
[tracking board of `.dashboards` issue 1](https://github.com/SpartanLaboratories/.dashboards/blob/b65e83a3050db62e4a8888bd3b4b689331ee3958/docs/plans/1-contract-and-dashboards-js/dashboard.html).

- A live page reloads `plan.js` or `board.js` every `LIVE_POLL_MS` (5 s), with `?t=<now>` on the
  address. Every poll downloads the whole file.
- `dashboardLive()` on an issue or tracking board ignores data whose stamp inside is older.
- `dashboardRedraw()`, `liveChip()`, `dashboardLive()` and the objects `LIVE`, `B` and `ALL_REPOS`
  are reachable from a second script on the page. That is what lets the website change the behaviour
  without changing the page's script (tried).

### F2. Widening the condition alone (tried)

- Issue and tracking boards followed a change within 8 s, with no error.
- The repository work board followed only when its data also said `live`.
- The organization's board did not. Its condition shares a statement with `SIB`, the path to the
  other checkouts. With `LOCAL` true it asked for `board.js` and `index.js` beside each repository:
  46 requests answered 404 within 12 s, and the mark read "LIVE · data unavailable".
- A widened `LIVE_LOCAL` also turns on what belongs to a machine: the sound switch, progress notes
  and the view copy. The page would then not look as it does now. So the condition should stay as
  it is, and the website should drive the page from outside.

### F3. The three ways (tried)

| | One page for each kind | A page for each board | Live data over the committed copy |
|---|---|---|---|
| New issue, nothing on the default branch | Works | Works, once something writes the page | No page to lay it on |
| Cut data | Holds only what it is given | Holds only what the data block is given, if `plandoc` is emptied too | Design rows 8 to 0; the plan stays in `plandoc` (449 KB for issue 33) |
| Staging and approval | Three files, approved like the rest of the site | One new page of about 750 KB for each piece of work | Changes pages under `/boards/`, which go live unstaged |
| A corrected template | Replace three files | Pages already made keep the old one | Comes with each new copy, unapproved |

- The page for each kind started from an empty data block, with the page's script held back until
  the document had arrived. Every Tab and redraw then behaved as on the committed page, and it
  looked the same.
- The sizes were 753 KB for the issue page (249 KB gzipped), 226 KB for the repository's and 221 KB
  for the organization's.
- The issue and tracking pages' scripts are the same template at two versions.
- A `<base>` element, set so that relative links would reach the copies, broke the address bar.
  Clicking a Tab ran `history.replaceState(null,"","#steps")`, which resolved against the base and
  replaced the live page's address with the copy's folder. A reload would then leave the live page.

### F4. The live mark (tried; words are a proposal)

The page's words stay where they exist. Its hover texts name `plan.js`, `embed.js` and checkouts,
and have to be replaced.

| Case | Mark | Hover text |
|---|---|---|
| Live, changing | `● LIVE · updated 12 s ago` | Checked every 5 s. |
| Live, nothing new for 5 min (`LIVE_QUIET_MS`) | `LIVE · no change for 12 min`, dot still | The board has not changed since `<time>`. |
| Sender silent | `LIVE · last heard 14 min ago` | Nothing has been heard of this work since `<time>`. |
| No connection | `LIVE · no connection · last read 40 s ago` | The board shown is the last one read. The page keeps trying. |
| Landed | `not live · as of <time>` | This work has landed. |
| Given up | `not live · as of <time>`; the strip says `Cancelled` | This work was given up. |
| Given up or removed without saying so | `not live · no longer followed · as of <time>` | This board is no longer sent to the website. |

- "Sender silent" cannot be told from "nothing new" out of the data alone. It needs a time of last
  contact from the service.
- With the server answering 503, with a request that never answered (15 s timeout) and with the
  network off, the tried page said "no connection", kept the board, and recovered by itself.
- Data 12 minutes old at load read "no change for 12 min".
- A run that waits on a person shows `Waiting on you` in the strip (`STEP_SPECIAL.halted.label`),
  and `Waiting on you: (not stated)` with the reason held back. A visitor is not the one waited on.
  The script can set the label to `Waiting`.

### F5. What the pages ask for that a website does not have (tried)

| Page, condition unchanged | Requests that fail | What to do |
|---|---|---|
| Issue, tracking | `.live/index.js`, `.live/open/index.js`, `.live/docs/index.js`, `.live/boards.js` | Leave. The page copes. |
| Repository work | `.live/index.js`, `.live/docs/index.js`, `.live/boards.js` | Leave. |
| Organization work | none | Keep `LOCAL` false. |

Progress notes and sound files are asked for only when the condition holds, so never.

### F6. Links that lead nowhere before the work lands (tried, then traced)

| Page | Link | Before landing | What to do |
|---|---|---|---|
| All | Any relative link, from the live page's own address | 404 | Resolve it against the document's folder under `/boards/<repository>/` |
| Issue | Parent's board, in the breadcrumb, `part of` or `fix to`, when the parent's folder is new | 404 | Lead board links to the live page |
| Issue | `plan.md`, `consequences.md` and other documents | Cut data holds none | Nothing |
| Issue, tracking | The board of a system that the work adds | 404 | Leave it as plain text |
| Issue | Repository work board and state board | Work once [issue 130](https://github.com/SpartanLaboratories/OrganizationPage/issues/130) has published them | Nothing |
| Tracking | A unit's board in the chain chip, the StepBar, the strip and the roadmap, when the unit is new | 404 | Lead board links to the live page |
| Repository work | Each running issue's `NN-slug/dashboard.html` | 404 | Lead board links to the live page |
| Organization work | A running board as `github.com/…/blob/<work branch>/…/dashboard.html` | Opens the file's source, not a board | Lead it to the live page |
| Organization work | Boards on a default branch, as GitHub addresses | Shows source without issue 130's `links.js` | Add `links.js` to the live page |

- A live page that the service holds nothing for should go to the committed copy. Then one rule,
  "a board link opens the live page", covers landed and running boards alike.
- Full data brings links to documents that are not copied yet. At landing the page should hand over
  to the committed copy once it exists.
- Links to issues, pull requests and commits lead to GitHub and work.
- The copies under `/boards/` also link boards that they do not hold yet. That is outside these
  pages.

### F7. What each part says when data is held back (tried)

Today's words, with cut data, and what to show instead. "Held" stands for the sentence
`Held back until the work lands.`

| Page and part | Says today | Should show |
|---|---|---|
| Issue: Design | "No rows yet: they are named from the gaps before the research starts." | Held |
| Issue: Decisions | "no options recorded yet" | Held |
| Issue: As built and its sub-Tabs | "No row in this state." | Held |
| Issue: Tests | "No test class added on the branch yet" and zero counts | Held |
| Issue: Timeline KPI tiles | "Rows 0 no rows yet", "Options weighed 0", "Verdicts 0" | Hide the tiles; keep the Timeline tile |
| Issue: Source | Shows the cut data as "the committed file, embedded verbatim" | Held |
| Issue: Roadmap | "No roadmap item claims #33" | Held |
| Issue: Follow-ups; Trail | "None recorded."; "No dated events yet." | Held, without the counts |
| Issue: Inspector | "Click a cell for its detail…" | Hide it |
| Issue: Tabs that data adds (Run record, How it was built, By Row) | Absent | Stay absent |
| Tracking, units kept, design cut: Design | "0 evidence Not yet written." in each cell | Held |
| Tracking, units cut: chip, Design, Roadmap, Landing Order | "planned · no units yet", "0 units", empty | Held; see Gaps |
| Repository work: Roadmap; Unscheduled | "No tracking issue is open."; "Every open issue sits on a roadmap item." | Held |
| Repository work: Runs lede | "Regenerated at each landing, so it may lag" | Drop |
| Organization work: per repository | The same two roadmap sentences | Held |
| Organization work: header, ledes, footer | "on a machine with the checkouts", "read from its live view (`docs/plans/.live/board.json`)" | Drop or reword |

- The header, the strip, the steps, the stages and the review outcomes were right.
- Five style rules hid the issue page's Tab panels and Context cards and wrote the sentence in their
  place. It stayed after a redraw, because the panels themselves are not replaced. The other rows of
  the table were not tried.
- The sentence should follow from a mark in the document that says it is cut, so that a later reader
  who may see everything gets the whole page.

### F8. Landing and giving up on an open page (tried)

- When the full data arrived, the page redrew as landed. The `By Row` sub-Tab did not appear:
  `addDisplayPlaces()` runs only at load. Loading the page again once, when the run ends, fixes it.
- The Source Tab's plan forms come from the `plandoc` block, which is not in `plan.json`. A live
  page never has them. The committed copy does.
- A cancelled run draws `Cancelled` in the strip with no change.

### F9. The organization's board without a machine's folders (tried)

- The service holds the organization's `board.json` as one document. The website's script fetches
  it, assigns it to `B`, refills `ALL_REPOS` and calls `render()`. No line of the page's script
  changes, and `LOCAL` stays false, so `readSiblings()` and `readLiveBoards()` do nothing.
- The committed document already carries each repository's data, its sub-organizations and its map
  of boards, with private names left out by the script that makes it.
- The other way, reading each repository's own `board.json`, means rewriting `readSiblings()` and
  making one request for each repository. It was not tried.

### F10. Large documents and phones (tried)

At 390 by 844, with a change every 3 s and a local server. Times are with the CPU slowed 4 times.
"Opened and drawn" includes at least 0.3 s of waiting by the test.

| Board | Data | Elements | Page height | Opened and drawn | One redraw |
|---|---:|---:|---:|---:|---:|
| Largest issue (KotlinBottools 3, set running) | 2.58 MB | 4,677 | 41,121 px | 2.5 s | 1.3 to 2.7 s |
| Organization | 1.06 MB | 13,443 | 93,778 px | 4.7 s | 1.6 to 2.7 s |
| Tracking (`.dashboards` 1) | 0.52 MB | 1,899 | 17,647 px | 2.0 s | 0.2 to 0.7 s |
| Issue 33 | 0.11 MB | 1,496 | 14,249 px | 2.2 s | 0.2 to 0.4 s |
| Repository work | 0.06 MB | 872 | 8,556 px | 2.3 s | 0.1 to 0.3 s |

- No page scrolled sideways, and no script error occurred.
- A redraw kept the scroll position and the sideways scroll of the Tab bar. It lost a text
  selection, and a disclosure that the page does not remember was closed again.
- Each change downloads the whole document: about 96 KB compressed for the largest issue board and
  93 KB for the organization's in this trial. A check with no change was answered 304.
- The live host answers `If-Modified-Since` with 304 and sends Brotli (two plain requests,
  29 December 2026). It sends no `Cache-Control`, so a plain fetch may be served from the browser's
  cache for a while (C4). The script must ask with `cache: "no-cache"`.
- After 5 minutes hidden, a tab's repeating timers are checked once a minute, and it may be frozen
  (C1, C2). The script should check at once when the tab is shown or the network returns, and should
  not redraw while hidden.

### F11. Where the pages stand in the website's repository (read)

- `deploy-spaceship.yml` builds `:web:jsBrowserDistribution`, uploads that artifact to staging, and
  uploads the same artifact to production after approval. Files under `web/src/jsMain/resources/`
  belong to that artifact. So the three pages, the script and the style belong under it, in a folder
  of their own. This was not built.
- A corrected template reaches them when a newer committed board page is taken, the three pages are
  made from it again, and the change goes through staging and approval. Nothing reaches them by
  itself, and the closed boards under `/boards/` are not touched.
- The step "Mark as staging" writes `[Staging] ` after the first `<title>` on every line of every
  page with a `<head>`. The issue page's script builds SVG `<title>` elements, so some tooltips would
  carry it on staging.
- Staging is a folder of the production host, so a root address `/boards/…` reaches the same copies
  from both.

## How comparable projects do it

- **Phoenix 1.8.1**, the pages its generator writes
  ([`Layouts.flash_group`](https://github.com/phoenixframework/phoenix/blob/v1.8.1/installer/templates/phx_web/components/layouts.ex)):
  on a lost connection they keep the page and show "We can't find the internet" with "Attempting to
  reconnect", and remove it when the connection returns.
- **Uptime Kuma 1.23.16**
  ([`en.json`](https://github.com/louislam/uptime-kuma/blob/1.23.16/src/lang/en.json)): "Cannot
  connect to the socket server" and "Reconnecting...".
- **The boards today:** one mark in the header holds the state and the age (`liveChip()`). Readers
  of these boards know it, so the words above extend it instead of adding a banner.

No standard for the wording of a stale or silent page was found. This is a small sample, and the
words in F4 are a proposal.

## Pitfalls and regrets

- **The data is not the only thing in a page.** An issue page holds its rendered plan in `plandoc`.
  Anything that publishes a committed page for a running board publishes the plan.
- **An empty list reads as a fact.** Every "none yet" sentence becomes false when data is cut.
- **A `<base>` element changes what `#…` means** (F3, C3).
- **The script leans on the page's inner names.** They are not an interface. Take a new page only
  through a change that checks that each name the script uses is still there.
- **A stamp inside the data is not an order.** `dashboardLive()` drops a document whose stamp is
  older, so a correction could be lost. The script should call `dashboardRedraw()` and rely on the
  service's counter.
- **A timer keeps its own function.** `startLive()` hands `liveChip` to `setInterval`. Replacing
  `liveChip` is not enough; `LIVE.tick` has to be cleared too, or the old mark returns each second.
- **A script's text is not a safe place for a new condition to share a line.** A pattern that
  widened `LOCAL` also removed `SIB`, and the organization's page threw `ReferenceError`.
- **Sound** stays off as long as `LIVE_LOCAL` and `LOCAL` stay as they are.

## Recommendation for this repository

Make three pages from committed board pages (issue and tracking, repository work, organization
work) and drive them with one small script of the website. Do not change the boards' own scripts:
all the script needs is reachable from outside, and the change is thrown away with these pages. Do
not overlay the copies, and do not write a page for each board.

The change list. "Both" is the issue and tracking page.

| Change | Both | Repository work | Organization work |
|---|---|---|---|
| Empty the data blocks and hold the page's script until the document is in | `plan`, `plandoc` | `board` | `board` |
| Fetch with `cache: "no-cache"` and a timeout, every 5 s, on showing the tab and on `online` | yes | yes | yes |
| Replace the mark | `liveChip()`, `LIVE.tick` | the same | the same |
| Redraw | `dashboardRedraw()` | `dashboardRedraw()` | assign `B`, refill `ALL_REPOS`, `render()` |
| Resolve relative links against the document's folder | yes | yes, by the document's `base` | few relative links |
| Lead board links to the live page | yes | yes | branch and default-branch addresses |
| Held back (F7) | 5 panels, 3 cards, tiles, Inspector | 2 cards, 1 lede | 2 cards each repository; checkout wording |
| When the run ends | load again, or go to the copy | none | none |
| Load issue 130's `links.js` | yes | yes | yes |

- **Size.** The tried script, without links, hand-over and F7 for the work boards, was about 30 long
  lines and 5 style rules. It changed no line of any page's script.
- **Needed from the service:** each board's document at a readable address, with `Last-Modified` or
  `ETag` and 304; a time of last contact; 404 for a board it does not hold.
- **Needed from issue 130:** the copies and `links.js`.
- **Needed from the boards' own scripts:** nothing for the pages. The repository work board's
  document should be sent as one form, with `base` matching its links.
- **Links.** Rewrite `href` values as they appear, as `links.js` does, and set no `<base>`. The
  rewriting was not tried.
- **Kotlin.** The script is plain JavaScript, since a Kotlin/JS bundle for code that will be thrown
  away buys nothing. If a build step makes the three pages, it is a pure function from a board page
  to a `Result` that fails when a data block or a needed name is missing.

### What it takes, by repository

| Piece | Repository | First needs |
|---|---|---|
| Three pages made from committed board pages, data blocks emptied | the website's (`OrganizationPage`), `web` resources | nothing |
| The script and the held-back style | the website's | the service's addresses; the list of what may show |
| A check that each page still holds the names the script uses | the website's | the pages |
| `links.js` loaded by the live pages | the website's | issue 130 |
| Documents, 304 and the time of last contact | the website's (the service) | the service |
| The organization's and each repository's work documents sent whole at each change | none of these repositories (the sender of board updates) | the service |

## Load-bearing claims

1. **C1.** Chrome checks some timers of a long-hidden page once a minute. "The page has been hidden
   for more than 5 minutes. The chain count is 5 or greater." and "In this case, the browser will
   check timers in this group once per minute."
   [Chrome for Developers](https://developer.chrome.com/blog/timer-throttling-in-chrome-88), Chrome
   88, January 2021.
2. **C2.** A frozen page runs no timers and no fetch callbacks. "In the frozen state the browser
   suspends execution of freezable tasks in the page's task queues until the page is unfrozen. This
   means things like JavaScript timers and fetch callbacks don't run."
   [Page Lifecycle API](https://developer.chrome.com/docs/web-platform/page-lifecycle-api), updated
   16 October 2026.
3. **C3.** `replaceState` reads a relative address against the document's base address, not its
   address. "Set newURL to the result of encoding-parsing a URL given url, relative to the relevant
   settings object of history."
   [HTML Standard, shared history push/replace state steps](https://html.spec.whatwg.org/multipage/nav-history-apis.html),
   read with `Last-Modified` 21 December 2026.
4. **C4.** A cache may reuse a response that states no lifetime. "Since origin servers do not always
   provide explicit expiration times, a cache MAY assign a heuristic expiration time when an explicit
   time is not specified".
   [RFC 9111, section 4.2.2](https://www.rfc-editor.org/rfc/rfc9111.html#section-4.2.2), June 2022.
5. **C5.** `no-cache` always asks the server, and a 304 reuses the stored copy. "If there is a match,
   fresh or stale, the browser will make a conditional request to the remote server. If the server
   indicates that the resource has not changed, it will be returned from the cache."
   [MDN, Request: cache](https://developer.mozilla.org/en-US/docs/Web/API/Request/cache), 23 June
   2025.

## Gaps

- **Whether a tracking issue's units may show before landing.** They are neither stages nor design.
  Held back, the chip, the chain and two Tabs lose their content; kept, each unit needs its number,
  issue, name and state, and the style hides only the design.
- **Titles of other issues** (a repository board's roadmap and unscheduled lists, groups,
  dependencies) were cut here. The list of what may show decides it, and F7 follows it.
- **Which form of a repository's work document is sent.** The live view's links are relative to
  `docs/plans/.live/` and its data says `live`; the committed one differs in both.
- **The addresses** of the live page, its parameter and the documents are not set, so link rewriting
  and the hand-over to the copy were not tried. Nor was the loading of `links.js`: the live host
  answered 404 under `/boards/` on 29 December 2026.
- **The held-back style** was tried on the issue page only.
- **A real phone** was not used. The figures come from Chrome's phone emulation with a slowed CPU
  and no network delay. Freezing and waking were not tried.
- **Redraw cost** could be cut by drawing at most once in some seconds, above all for the
  organization's board. That was not tried.
- **Screen readers and keyboard focus** across a redraw were not checked.
- **A build** with the pages among the web resources was not run.
