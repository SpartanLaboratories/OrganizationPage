# A live board's data at its web addresses, and how an open page follows it

## Question

How does a board's data stand at its web addresses, and how does an open page learn of a change within seconds?

An answer has to meet these: a JavaScript page, a Compose application in a browser and a desktop application read the
same addresses in the same way; no reader sees an index and a document that disagree, or half a document; a page shows
how old its data is, and says when nothing has been heard of a running piece of work; it holds with many boards open,
in a hidden tab, on a phone that wakes, with the largest documents, on the present hosting and on a later server; the
organization's work board follows each repository's boards; and the changes to `board-index/1` are named.

## Bottom line

- **One store: one `index.json` for every board the service holds, and each document under a name made from its
  content.** The writer puts the document in place first, then the index, each by a rename. A reader reads the index,
  then only the documents it names. In a trial, this was the only layout in which a reader never saw the two disagree.
- **The page asks again, about every 3 seconds while visible, with a conditional request.** An unchanged index costs
  about 140 bytes. A hidden page stops and asks at once when it is seen again. Nothing is pushed: a held connection
  gains at most those seconds and needs a running application for every reader.
- **Two traps have to be closed.** A browser may serve a file that has `Last-Modified` and no `Cache-Control` from its
  cache without asking, so every reader revalidates. The host sends no `ETag`, so two index writes within one second
  can leave a reader stale until the next write, so the index is written at most once a second.
- **Age is measured on the server's clock**: times the service writes into the index, held against the `Date` header of
  the answer. The visitor's clock is not used. When the data stands under another host name than the page, the server has
  to send `Access-Control-Expose-Headers: Date`, or the page cannot read that header.
- **The organization's work board lists its own document and names the repositories' `board.json` documents it also
  reads.** A change in one run then costs 9 to 31 KB, against 100 KB for the whole organization document.
- **`board-index/1` changes while it is still Experimental**: a document may say where its bytes stand (`at`), the two
  `file:` fields become optional, and the index gains a few times, a web page address and the list of further documents.

## Findings

"Measured" means tried for this question on 29 December 2026: Chrome headless, Node 22.24, Python 3.13, JDK 21.0.13,
and a local server answering as the live host does (`Last-Modified`, no `ETag`, no `Cache-Control`, 304, brotli).

### The layout

1. **Fixed names cannot keep an index and a document in step.** Measured, 1,500 paired reads per case, against a writer
   replacing both about every 10 ms, with up to 15 ms between a reader's two requests:

   | Writer | Reader asks | Agree | Document newer | Document older | Half a document | 404 |
   |---|---|---:|---:|---:|---:|---:|
   | writes over the file | index, document | 195 | 823 | 0 | 482 | 0 |
   | rename: document, index | index, document | 249 | 1,251 | 0 | 0 | 0 |
   | rename: document, index | document, index | 970 | 78 | 452 | 0 | 0 |
   | rename: index, document | index, document | 938 | 391 | 171 | 0 | 0 |
   | rename: index, document | document, index | 264 | 0 | 1,236 | 0 | 0 |
   | content names, old removed at once | index, document | 717 | 0 | 0 | 0 | 783 |
   | content names, 50 old kept | index, document | 1,500 | 0 | 0 | 0 | 0 |

   The rates are far above the real pace: the counts show which cases exist, not how often.
2. **APT and The Update Framework solve it the same way**: files named by their hash, put in place before the small
   file that names them (established; claims 7 and 8).
3. **A rename within one file system replaces a file atomically** (established; claim 6). No reader then gets half a
   file.

### Asking again

4. **A browser may not ask at all.** RFC 9111 lets a cache treat a response with `Last-Modified` and no explicit
   freshness as fresh, typically for a tenth of its age (established; claim 1). Measured: a file one hour old was
   replaced, a plain `fetch` gave the old content and no request reached the server, and `fetch` with
   `cache: "no-cache"` gave the new one (claim 2).
5. **The live host** sends `Last-Modified`, no `ETag` and no `Cache-Control`, answers `If-Modified-Since` with 304,
   also for a date later than the file's, and serves HTML with brotli over HTTP/2 (measured on `/index.html`; claim 5).
6. **One-second validators lose changes.** RFC 9110 names the case (established; claim 4). Measured on Python's file
   server: two writes 0.2 s apart with a read between them, and every later conditional request got 304 for the old
   index. With writes 1.0 s apart, the next request got the new one.
7. **A 304 still carries the server's time to the page.** Measured: with `cache: "no-cache"`, the page sees status 200
   from its cache, and the `Date` header moves forward with each 304. Across origins a page can read `Date` only when
   the server exposes it (established; claim 9).
8. **The JDK's `HttpClient` has no cache and decodes nothing.** Measured on JDK 21: two plain requests both fetched the
   whole file, gzip arrived only when asked for and had to be decoded by hand, and a hand-made `If-Modified-Since` got
   304. A desktop reader does these two things itself (claim 19).
9. **Ktor 3.6.0's browser engine, on both `js` and `wasmJs`, can set the fetch `cache` option** (`configureRequest`;
   established from source; claim 18).

### Hidden tabs and phones

10. **Timers in hidden pages are slowed or stopped**: once a minute in Chrome after 5 minutes, no sooner than 15 minutes
    in Firefox for Android, and not at all while a page is frozen (established; claims 10 to 12).
11. **A page brought back from the back/forward cache holds old data** and has to fetch again (established; claim 13).
12. **`performance.now()` may stand still while a machine sleeps** outside Windows (one source, naming three browsers'
    bugs; claim 14). A time counted from before a sleep cannot be trusted until a new answer arrives.

### Being told instead of asking

13. **Server-sent events need care behind proxies and with several tabs**: a comment line about every 15 seconds, and
    HTTP/1.1's per-server connection limit (established, HTML standard; claim 15).
14. **Entry processes count requests that enter the account's environment.** CloudLinux describes them for CGI and PHP,
    and says LiteSpeed counts differently (one vendor's documentation; claim 16). By that description, a file the web server serves
    by itself enters none. Whether an open connection to a Node.js application holds one is not established.
15. **LiteSpeed can delay requests for files beyond a rate per IP address** (established for the server's settings;
    claim 17). Whether this account sets such a rate is not known.

### What an open page costs

Measured as bytes at a TCP proxy between Chrome and an HTTP/2 server over TLS; TCP/IP headers not counted; 1 KB is
1,000 bytes. The index lists 18 boards (8 running issue boards, 9 repository boards, the organization's): 9.3 KB,
1.7 KB compressed. Brotli at quality 4 stands in for the host's compression.

| One exchange | Bytes |
|---|---:|
| poll, unchanged, answered 304 | 139 |
| poll, unchanged, no 304 (the whole index) | 1,840 |
| the changed index | 1,860 |
| issue board cut to what is public (7 KB) | 1,980 |
| largest board (2.58 MB, uncut) | 82,600 |
| organization board as one document (1.06 MB) | 98,200 |
| one repository's `board.json` (37 KB to 179 KB) | 7,300 to 28,800 |

Per minute, asking every 3 s: 20 requests at rest; 23 in a minute of work with 3 changes of one board. The sums are
made from the exchanges above.

| Open page | Opening | Rest, 304 | Rest, no 304 | Work, 304 | Work, no 304 | For comparison: the whole document every 5 s |
|---|---:|---:|---:|---:|---:|---:|
| small board | 3.8 KB | 2.8 KB | 37 KB | 14 KB | 43 KB | 24 KB |
| largest board | 84 KB | 2.8 KB | 37 KB | 256 KB | 284 KB | 990 KB |
| organization, one document | 100 KB | 2.8 KB | 37 KB | 302 KB | 331 KB | 1,180 KB |
| organization, repositories' documents | about 101 KB | 2.8 KB | 37 KB | 30 to 94 KB | 59 to 123 KB | 1,160 KB |

- Opening takes 2 requests (the index and one document), and 11 for the organization's board read from the
  repositories' documents (the index, its own document and 9 boards).
- The organization's document without its copies of the repository boards is 15 KB (2.5 KB compressed). The 9 boards
  in it are 546 KB (96 KB compressed).
- An index of all 96 boards is 52 KB (6.9 KB compressed). Its 304 polls cost the same. Its changes cost four times as
  much.
- 304 saves bytes but the design does not depend on it: even without it a page at rest takes 37 KB a minute.

## How comparable projects do it

- **HTTP Live Streaming** (RFC 8216, 2017): a small playlist over plain files, reloaded on a timer whose length the
  server states in it (`EXT-X-TARGETDURATION`); a reader that finds no change waits half that (§6.3.4). Ended streams
  are marked in the file (`EXT-X-ENDLIST`).
- **Cargo's sparse index**: many small files over plain HTTP, refreshed with `If-None-Match` or `If-Modified-Since`
  (claim 20).
- **APT by-hash** (2016) and **TUF** (specification 1.0.37, 8 October 2026): content-named files under a small mutable
  root (claims 7 and 8).
- **Today's board pages** (`docs/plans/33-java-floor/dashboard.html`: `LIVE_POLL_MS`, `LIVE_QUIET_MS`, `stampOf`,
  `PROG_STALE_MS`): read the whole data every 5 s, go forward only on a newer time, say "no change for n min" after
  5 minutes, and mute a progress note after 20. They count on the viewer's clock, which is right on the machine that
  writes the data and not on a visitor's.

## Pitfalls and regrets

- A plain `fetch` can hide a change for a tenth of the file's age: six minutes for a file one hour old.
- A rewrite within the same second is lost to conditional requests until the next rewrite.
- The host also answers 304 when the file is *older* than what the reader holds. A restored or rolled-back index is
  never seen by open pages unless its modification time is newer.
- Removing a superseded document at once gives 404s to readers that just read the old index.
- Fixed names with a `?v=<revision>` suffix still return the newest file, which may not be the revision asked for.
- An index that lists every board ever made grows without end, and every change sends all of it.
- `Date` is invisible to a page of another origin without `Access-Control-Expose-Headers: Date`. A staging page that
  reads live data is such a page if the data stands on the live site.
- The organization's board leaves private repository names out of the titles it copies, and today's page keeps them
  out when it reads a repository's own board (`keepElided` in `docs/plans/org-work-board/index.html`). Reading the
  repositories' documents keeps this only if what is sent for them is trimmed by the same rule.
- Server-sent events would still need the polling reader as its fallback, so they add a second path and remove none.

## Recommendation for this repository

### The layout

`<live>/` is the store's address (which address is a question of its own).

```
<live>/index.json        the one name a reader knows
<live>/d/<sha256>.json   one file for each revision of a document, never written twice
<live>/.htaccess         Cache-Control: no-cache for index.json; long and immutable for d/;
                         Access-Control-Expose-Headers: Date, for pages under another host name
```

- A change: write `d/<sha256>.json` under a temporary name and rename it; then write the index the same way.
- Write the index at most once a second, gathering changes that fall together, so that each `Last-Modified` is later
  than the one before. One writer at a time.
- Remove a file the index no longer names after 10 minutes. Remove a private repository's files at once.
- The index lists running boards, repository boards, the organization's, and boards that ended lately. Its size follows
  the work going on, not its history. A landed board's lasting form is its copy under `/boards/`.
- One index, not one per repository or board: one poll serves an application with many boards open and the
  organization's board, and at 1.7 KB a change it is small enough for a page that shows one.
- The `.htaccess` headers are a second guard. Readers revalidate without them.
- If the application cannot write into a folder the web server serves, it answers the same addresses itself, with the
  same `Last-Modified`, 304 and `no-cache`. A poll then holds an entry process only while it is answered.

### An example index

Hashes are shortened here to read; the contract holds the full 64 characters.

```json
{ "schema": "board-index/1", "written": "2026-12-29T05:30:07Z", "repositories": [
  { "owner": "SpartanLaboratories", "name": "GeneralTools", "boards": [
    { "kind": "work-board", "title": "GeneralTools · work board", "live": true,
      "changed": "2026-12-29T05:29:40Z", "heard": "2026-12-29T05:30:07Z",
      "documents": [{ "key": "spartanlaboratories/generaltools/docs/plans/board.json",
        "revision": "5b1e…", "at": "d/5b1e….json" }] },
    { "kind": "plan-board", "title": "Make GeneralTools Kotlin Multiplatform", "issue": 7, "live": true,
      "changed": "2026-12-29T05:29:40Z", "heard": "2026-12-29T05:30:07Z",
      "documents": [{ "key": "spartanlaboratories/generaltools/docs/plans/7-kotlin-multiplatform/plan.json",
        "revision": "c04a…", "at": "d/c04a….json" }] } ] },
  { "owner": "SpartanLaboratories", "name": "OrganizationPage", "boards": [
    { "kind": "work-board", "title": "OrganizationPage · work board", "live": true,
      "changed": "2026-12-29T05:12:02Z", "heard": "2026-12-29T05:28:55Z",
      "documents": [{ "key": "spartanlaboratories/organizationpage/docs/plans/board.json",
        "revision": "77d0…", "at": "d/77d0….json" }] },
    { "kind": "plan-board", "title": "Java floor", "issue": 33, "live": true,
      "changed": "2026-12-29T05:12:02Z", "heard": "2026-12-29T05:28:55Z",
      "documents": [{ "key": "spartanlaboratories/organizationpage/docs/plans/33-java-floor/plan.json",
        "revision": "9a3f…", "at": "d/9a3f….json" }] },
    { "kind": "org-work-board", "title": "SpartanLaboratories · org work board", "live": true,
      "changed": "2026-12-29T05:29:40Z", "heard": "2026-12-29T05:30:07Z",
      "documents": [{ "key": "spartanlaboratories/organizationpage/docs/plans/org-work-board/board.json",
        "revision": "e812…", "at": "d/e812….json" }],
      "uses": [ "spartanlaboratories/generaltools/docs/plans/board.json",
        "spartanlaboratories/organizationpage/docs/plans/board.json" ] } ] } ] }
```

### What a reader does

The same in all three applications. Only the request differs: a browser asks with `cache: "no-cache"`; a desktop
application sends `If-Modified-Since` and `Accept-Encoding: gzip` itself.

1. **Open.** Get `index.json`. Find the board by repository, kind and issue, or by the key of its first document. Get
   each of its documents, and each document in `uses`, at `at`, or at the key when there is none. Draw them together.
2. **A turn of the timer.** `interval` seconds (3 by default) after the last answer, never two at once. On 304, or an
   unchanged `written`, only the ages move. An index with an earlier `written` than the one held is ignored.
3. **A change.** Compare the revisions of the documents this board reads. Fetch the changed ones. When all have
   arrived, replace them in one step, keeping what is open and where the reader is.
4. **An answer that fails.** Keep what is shown and say since when the store was not reached. Wait 3, 6, 12, 24, 48,
   then 60 seconds, each with some random spread. A 404 for a document means the index is old: get the index again. A
   document that cannot be read or drawn leaves the last one shown, and the page says so.
5. **Hidden.** Stop the timer. On becoming visible, on `pageshow` with `persisted`, on `resume` and on `online`, ask at
   once. Until the answer, say that it is checking, not an age counted from before.
6. **Work that has landed.** The entry has `live: false`, `ended` and `page`. Show the final data, say that the work has
   landed, link the copy, and stop following. An entry that vanishes without `ended` leaves what is shown, marked as no
   longer followed.

A tracking issue's board needs nothing of its own: it is a `plan-board` whose document the sender sends again.

### Times, and how old the data is

| Where | Time | Set by | Says |
|---|---|---|---|
| index | `written` | the service, always later than the last | which of two indexes is newer |
| board | `changed` | the service | when a document of this board last changed |
| board | `heard` | the service | when anything was last heard from the sender about this board, changed or not |
| board | `ended` | the service | when it stopped being followed |
| document | `generated`, `wip.updated` and the like | the sender | when the data was made |

The page takes the server's time as the `Date` of the last answer plus the time passed since on a monotonic clock. It
shows "changed n ago" from `changed`. For a running board it says "nothing heard for n min" when `heard` is more than 5
minutes old, the figure today's pages use. "The store was not reached" is a different message from "nothing was heard".
If the service stops while files are still served, `heard` ages and every page says so.

### The changes to `board-index/1`

The contract is Experimental, so an incompatible change is made under the same major, with the fixtures in the same
commit (`contract/README.md`, "The rule for versions"). At `b65e83a` the library has no code that reads an index.

| Field | What it is for | May be missing | Reader of today's index accepts it |
|---|---|---|---|
| index `written` (time) | orders indexes | yes, on a disk | yes, ignores it |
| index `interval` (seconds) | the server slows or speeds its readers | yes: 3 | yes |
| document `at` (relative path) | where this revision's bytes stand | yes: at the key | it accepts the index, then asks at the key and finds nothing |
| document `file` | the place on a machine | **becomes optional** | **no**, when left out |
| board `html` | the board's page on a machine | **becomes optional** | **no**, when left out |
| board `page` (web address) | the board's page on the web | yes | yes |
| board `issue` (number) | finding a board without parsing a key | yes | yes |
| board `changed`, `heard`, `ended` (times) | age, silence, end | yes | yes |
| board `uses` (keys) | documents named by other boards that this one also reads | yes | yes, and draws the organization's board from its own document alone |

`key`, `revision`, `kind`, `title`, `documents` and `live` stay. Two rules join the schema: every key in `uses` is named
by another board of the same index, and `at` is a relative path with no scheme, no leading `/` and no `..`, so that a
reader asks no other site. The store layout's "each data document under its key" becomes "at `at`, else under its key".
The three kinds stay: state boards are copies.

The revision needs no order. The service already refuses an older document, and `written` orders what a reader gets, so
no counter is put into the index.

In Kotlin: `value class` for the key and the revision; a `sealed interface` for what a board's follower reports
(current, quiet, unreachable, ended); `Result` for one request; one coroutine loop behind a `Flow`, cancelled while
hidden. Only the request is platform code. This fits the design's "time to look again" notice (its section 7).

### The organization's work board

Send the organization document when its own content changes. Name the repositories' documents in `uses`. The definition
draws a repository from the repository's document when its `generated` is later than the copy's `source.generated`,
and from the copy otherwise. Today `makeTree` in `dashboards-js/src/boards/org-work-board/kind.js` reads the first
document only, so both definitions change. Until they do, sending the whole document at each change works with no new
field, at 100 KB a change for each open page and 1 MB a change from the sender.

### Why nothing is pushed now

Asking meets "within seconds", works on any server that serves files, and costs a page under 3 KB a minute at rest.
Server-sent events, held requests and WebSockets each need a connection per reader in a running application, on an
account with 20 entry processes, and each still needs the asking reader when the connection drops. On a later server a
notice can be added without changing the store: an optional index field naming an event stream whose only message is
"look again".

### What it takes, by repository

| Piece | Repository | Needs first |
|---|---|---|
| `board-index/1`: the fields, rules, fixtures and layout wording | `.dashboards` | nothing; before any code reads an index |
| A following reader in JavaScript | `.dashboards` | the contract change |
| The org work board's definition reads further documents | `.dashboards` | the contract change |
| The same reader and definition in Kotlin | `.dashboards` | the Kotlin units that own the Board source and the definitions |
| Trials on the account: headers from `.htaccess`, `Date` read by a page of another name, 304 and compression for `.json`, any limit per address | OrganizationPage | a test folder the web server serves |
| The service writes the store: content names, renames, one index write a second, clean-up | OrganizationPage | what the host allows an application; the write interface; the address |
| Today's pages follow the store | OrganizationPage | the service |
| A sign of life while a run is quiet, at intervals under 5 minutes; repository boards trimmed by the organization board's rule | the boards' own scripts, kept outside these repositories | the write interface |

## Load-bearing claims

1. "If the response has a Last-Modified header field (Section 8.8.2 of [HTTP]), caches are encouraged to use a
   heuristic expiration value that is no more than some fraction of the interval since that time. A typical setting of
   this fraction might be 10%." [RFC 9111 §4.2.2](https://www.rfc-editor.org/rfc/rfc9111#section-4.2.2), June 2022.
2. "Fetch creates a conditional request if there is a response in the HTTP cache and a normal request otherwise. It
   then updates the HTTP cache with the response." (cache mode `no-cache`)
   [Fetch standard](https://fetch.spec.whatwg.org/), updated 21 December 2026.
3. "If header list contains `If-Modified-Since`, `If-None-Match`, `If-Unmodified-Since`, `If-Match`, or `If-Range`,
   fetch will set cache mode to "no-store" if it is "default"." Same source. So a browser reader uses the cache mode
   and sets no validator itself.
4. "a representation's modification time, if defined with only one-second resolution, might be a weak validator if it
   is possible for the representation to be modified twice during a single second and retrieved between those
   modifications." [RFC 9110 §8.8.1](https://www.rfc-editor.org/rfc/rfc9110#section-8.8.1), June 2022.
5. The live host on 29 December 2026, `GET /index.html` with `If-Modified-Since: Tue, 29 Dec 2026 00:00:00 GMT`, a date
   later than the file's `Last-Modified: Mon, 09 Nov 2026 07:34:05 GMT`: "HTTP/2 304", "server: LiteSpeed". No answer
   carried `ETag` with a value or `Cache-Control`. <https://spartanlaboratories.org/index.html>
6. "If newpath already exists, it will be atomically replaced, so that there is no point at which another process
   attempting to access newpath will find it missing." [rename(2)](https://man7.org/linux/man-pages/man2/rename.2.html),
   read 29 December 2026.
7. "If a client was unlucky, these transactions would fall on either side of a mirror update and they'd get a "Hash Sum
   Mismatch" error from APT." and "Full archive mirrors must make sure that they put new by-hash files in place before
   new InRelease files".
   [C. Watson, No more "Hash Sum Mismatch" errors](https://www.chiark.greenend.org.uk/~cjwatson/blog/no-more-hash-sum-mismatch-errors.html),
   8 April 2016.
8. "consistent target files MUST be written to non-volatile storage as HASH.FILENAME.EXT."
   [TUF specification §6.2.1](https://theupdateframework.github.io/specification/latest/), 1.0.37, 8 October 2026.
9. "A CORS-safelisted response-header name, given a list of header names list, is a header name that is a
   byte-case-insensitive match for one of `Cache-Control` `Content-Language` `Content-Length` `Content-Type` `Expires`
   `Last-Modified` `Pragma` Any item in list that is not a forbidden response-header name." The list is taken from
   `Access-Control-Expose-Headers`, and the forbidden names are `Set-Cookie` and `Set-Cookie2`. So a page of another
   origin cannot read `Date` by default, and can once the server sends `Access-Control-Expose-Headers: Date`.
   [Fetch standard](https://fetch.spec.whatwg.org/), 21 December 2026.
10. "The page has been hidden for more than 5 minutes." (one condition, after which) "the browser will check timers in
    this group once per minute." [Chrome 88 timer throttling](https://developer.chrome.com/blog/timer-throttling-in-chrome-88),
    January 2021.
11. "Firefox for Android has a minimum timeout of 15 minutes for inactive tabs and may unload them entirely."
    [MDN, `setTimeout`](https://developer.mozilla.org/en-US/docs/Web/API/Window/setTimeout), modified 26 October 2026.
12. "In the frozen state the browser suspends execution of freezable tasks in the page's task queues until the page is
    unfrozen." [Chrome, page lifecycle](https://developer.chrome.com/docs/web-platform/page-lifecycle-api), updated
    16 October 2026. Also: "From Chrome 133 (February 2025), eligible CPU-intensive background tabs will be frozen when
    Energy Saver mode is active."
    [Freezing on Energy Saver](https://developer.chrome.com/blog/freezing-on-energy-saver), 20 January 2025.
13. "that data needs to be updated or cleared after a page is restored from bfcache."
    [web.dev, bfcache](https://web.dev/articles/bfcache), updated 16 October 2026.
14. "The specification (Level 2) requires that `performance.now()` should tick when the operating system sleeps or the
    browser process freezes in any other way. It appears that only browsers on Windows keep ticking during sleep."
    [MDN, `performance.now`](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now#ticking_during_sleep),
    read 29 December 2026.
15. "Legacy proxy servers are known to, in certain cases, drop HTTP connections after a short timeout." and "Clients
    that support HTTP's per-server connection limitation might run into trouble when opening multiple pages from a site
    if each page has an EventSource to the same domain."
    [HTML standard §9.2.7](https://html.spec.whatwg.org/multipage/server-sent-events.html#authoring-notes), read
    29 December 2026.
16. "The process enter's into LVE when there is a new HTTP request for CGI/PHP." (sic)
    [CloudLinux, limits](https://docs.cloudlinux.com/cloudlinuxos/limits/), read 29 December 2026.
17. "Specifies the maximum number of requests to static content coming from a single IP address that can be processed
    in a single second regardless of the number of connections established. When this limit is reached, all future
    requests are tar-pitted until the next second."
    [OpenLiteSpeed manual, Server Security](https://raw.githubusercontent.com/litespeedtech/openlitespeed/master/dist/docs/ServSecurity_Help.html),
    version 1.9, read 29 December 2026.
18. "Provides access to the underlying fetch options of the engine. It allows setting credentials, cache, mode,
    redirect, referrer, integrity, keepalive, signal, window."
    [`JsClientEngineConfig.configureRequest`, wasmJs](https://github.com/ktorio/ktor/blob/3.6.0/ktor-client/ktor-client-core/wasmJs/src/io/ktor/client/engine/js/Js.kt),
    Ktor 3.6.0; the `js` file beside it states the same.
19. JDK `HttpClient`: no documentation sentence was found, so the evidence is the trial's output, JDK 21.0.13: "plain
    request 2: status 200, body 7110 bytes, content-encoding none" and "asking for gzip: body 1710 bytes as received,
    7110 after decoding it by hand". Class:
    [`HttpClient`, jdk-25-ga](https://github.com/openjdk/jdk/blob/jdk-25-ga/src/java.net.http/share/classes/java/net/http/HttpClient.java).
20. "Cargo sends the If-None-Match or If-Modified-Since header to allow the server to respond with HTTP 304 "Not
    Modified" if the local cache is valid, saving time and bandwidth."
    [Cargo, registry index](https://doc.rust-lang.org/cargo/reference/registry-index.html), read 29 December 2026.

## Gaps

- **The host.** Whether an application can write into a folder the web server serves; whether `.htaccess` headers take
  effect; whether `.json` is compressed, and how strongly; whether a limit per address or a protection against floods
  would slow or challenge a page that asks every 3 seconds. The hosting company's page on resource limits refused the
  request for it. None of these was tried: nothing on the account could be written.
- **Held requests.** Whether one holds an entry process. It affects only a later or added push, not this layout.
- **Devices.** A hidden tab, a phone that wakes and Safari were not tried. The behaviour rests on the sources.
- **Kotlin.** No Kotlin/Wasm reader was built or compiled. How a Ktor desktop engine handles 304 and gzip with its
  plugins was not checked.
- **Landed boards in library readers.** The live index lists ended boards only for a while. A library or Compose reader
  of older boards needs an index over the copies under `/boards/`, which this does not design. How long an ended entry
  stays is also open; it should outlast a page left asleep, so days rather than minutes.
- **Silence.** The 5-minute figure means something only if the sender says it is alive more often than that.
- **One change, several documents.** If they reach the service one at a time, an index between them is consistent file
  by file but shows one board ahead of another. That depends on the form of a write.
- **Sizes.** The large documents measured are uncut. What a public board sends before landing is smaller.
