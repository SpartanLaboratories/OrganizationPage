# Where each document's page stands, and where a board's other links lead

## Question

At which address does each Markdown document's web page stand so that the boards' own links reach
it, and how do a board's remaining links lead to the right place?

An answer has to meet these:

- a board links to a document by file name, relative to itself (`plan.md#some-heading`);
- the boards' templates do not change, and a published board differs from the committed one only in
  where its links lead;
- every copy stands under `/boards/<repository>/docs/…`, mirroring the repository;
- the site is static files on cPanel with LiteSpeed, uploaded over FTPS, and nothing under `/boards/`
  is staged first;
- the two folders `docs/plans/` and `docs/dashboards/` are copied, and a link to anything else leads
  to GitHub.

## Bottom line

- **Documents: a folder named after the document**, `plan.md/index.html`. The 9,182 document links
  then work with no change to any board. The server answers `plan.md` with a `301` to `plan.md/`, and
  Chrome, Firefox and Safari all keep `#heading` across it.
- **Both groups of other links: one script, `/boards/links.js`**, loaded by one line added to each
  published board. It sends links that leave the copied folders to GitHub at the copied commit, and
  GitHub links to copied files to their copies. A trial over all 155 boards rewrote exactly the 54 of
  the first group and 640 of the 641 of the second. The one left is a link to a folder, which has no
  page in the copy and correctly stays on GitHub.
- **No `.htaccess` for `.md`, no page beside the document, no stub pages, and not the boards'
  `.live/docs/` lookup.**
- **Comparability is exact:** remove the one added line and the published board is byte for byte the
  committed one.
- **Folders starting with a dot keep their names.** The live host refuses `.git` paths but answers
  `/boards/.dashboards/…` like any missing page. This is strong but not proof until the first upload.
- **One thing cannot be checked before the first upload:** that this host treats a folder named `*.md`
  as any other folder. The server's open-source sibling and its documentation say it does. The first
  upload should be followed by two requests that confirm it.

## Findings

### F1. A directory is redirected to its slash before any file type is considered

*Common practice (server source and vendor documentation); LiteSpeed Enterprise itself is closed.*

- In OpenLiteSpeed, `HttpReq::processPath` looks the path up on disk first. If it is a directory and
  it is the whole request path, it returns `redirectDir`, a `301` to the same path with `/`. Suffix
  handling for an existing path (`processSuffix`) comes later and applies to files and index files. So a
  folder's name, `.md` included, plays no part.
  [`httpreq.cpp`](https://github.com/litespeedtech/openlitespeed/blob/5722e945eb26ca73689aaaaa56f4851f0ff405c5/src/http/httpreq.cpp),
  commit of 9 December 2026.
- LiteSpeed Web Server lists `DirectorySlash Off` among the Apache items it does not support, so the
  redirect cannot be switched off.
  [LiteSpeed configuration](https://docs.litespeedtech.com/lsws/configuration/), read 29 December 2026.
- Apache's `mod_dir` does the same
  ([2.4.66](https://github.com/apache/httpd/blob/2.4.66/docs/manual/mod/mod_dir.xml)).
- Measured on the live host: it already does this for a folder with dots in its name
  (`com.spartanlaboratories.shared.content`).

### F2. A redirect with no fragment keeps the one the link had

*Established consensus (specification and conformance tests).*

- [RFC 9110 §10.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2) (June 2022) requires
  it, and the [Fetch standard's location URL](https://fetch.spec.whatwg.org/#concept-response-location-url)
  writes the step out.
- The web-platform test
  [`preserve-fragment.html`](https://github.com/web-platform-tests/wpt/blob/b49672a8d406eaff9f2d552b482a8eaa0af98417/fetch/redirect-navigate/preserve-fragment.html)
  passes 120 of 120 subtests in Chrome 159, Firefox 162 and Safari 27.3 (runs of 18 to 28 December
  2026, [wpt.fyi](https://wpt.fyi/results/fetch/redirect-navigate/preserve-fragment.html?label=stable&label=master)).
- Cases where the fragment is not kept:
  - the `Location` header carries its own fragment, which then wins (not the case for a directory
    redirect);
  - old Safari. WebKit closed reports
    [24175](https://bugs.webkit.org/show_bug.cgi?id=24175) and
    [158420](https://bugs.webkit.org/show_bug.cgi?id=158420) as invalid and as not to be fixed;
    comments on the second point to Apple's networking layer. The current test results above
    supersede both;
  - a redirect made by a page rather than the server (`<meta http-equiv="refresh">`) does not inherit
    anything; the page's script has to append `location.hash`.
- Trial in Chrome 159 against a local server that redirects a directory to its slash: a click, a
  middle click and a typed address that reused the cached `301` all arrived at the heading.

### F3. `AddType` in `.htaccess` very likely works, and its failures are live at once

*`AddType` being read: common practice. Its effect on a static file on this host: not established.*

- cPanel itself writes `AddType` lines into `.htaccess`, and LiteSpeed reads them
  ([LiteSpeed, PHP Selector](https://docs.litespeedtech.com/lsws/cp/cpanel/php-selector/)). cPanel
  offers the same kind of mapping through
  [MIME Types](https://docs.cpanel.net/cpanel/advanced/mime-types/), which a host can switch off.
- `.htaccess` directives are honoured only where the host's `AllowOverride` allows them.
- What one mistake does depends on the mistake. LiteSpeed
  [ignores an unsupported directive](https://docs.litespeedtech.com/lsws/cp/cpanel/500-error/), so
  every `.md` page would silently download as before. The same page warns that incorrect syntax can
  answer `500`, which would take down every request below that folder, boards included. Apache's
  [guide](https://github.com/apache/httpd/blob/2.4.66/docs/manual/howto/htaccess.xml) expects a server
  error for a line of garbage in the file.
- The open-source sibling, OpenLiteSpeed, reads only rewrite rules from `.htaccess`, so it cannot
  stand in for a test of this.

### F4. No common rule refuses `.dashboards` or `.scripts`

*One rule set read in full, plus measurement. Proprietary rule sets are closed.*

- Live host, `HEAD` requests on 29 December 2026: `/.git/config` and `/boards/.git/x` answer `403`
  although nothing is there, so the host does match some dot names by pattern.
  `/boards/.dashboards/docs/plans/index.html`, `/boards/.scripts/x.html`,
  `/boards/.github/docs/index.html` and `/boards/.zz-nonexistent/x.html` all answer `404`. A dot-named
  *file* is served with `200`.
- OWASP Core Rule Set, the usual ModSecurity set, refuses listed names such as `.git/`
  ([`restricted-files.data`](https://github.com/coreruleset/coreruleset/blob/b8531dd5b73cff9adf30bc3f05cc393c25cbd3f2/rules/restricted-files.data))
  and AI-tool folders such as `.claude/`
  ([`ai-critical-artifacts.data`](https://github.com/coreruleset/coreruleset/blob/b8531dd5b73cff9adf30bc3f05cc393c25cbd3f2/rules/ai-critical-artifacts.data)),
  not dot folders in general. None of the 1,153 paths tried (the 1,152 of the copies and this folder's
  `README.md`) matches either list, and `.md` is not among its restricted extensions (commit of
  28 December 2026).
- `.dashboards` is the only dot-named path segment among those paths today.
- Fallback if the host refuses it: publish as `_.dashboards` (the form the org work board already
  uses for such a checkout), map the name in the link list, and fail the run if a listed repository
  really has that name.

### F5. What the boards' links are

*Measured: all 155 boards opened in headless Chrome 159 from a local server.*

- 21,437 links on opening; the largest page, the org work board, has 1,992.
- 9,182 lead to a `.md` file, all of which exist. 4,024 lead to other files or folders in the copy.
- 54 leave the copied folders, to 19 files: 18 Markdown documents and one Kotlin source file.
- Two lead to a folder inside the copy. One folder has an `index.html`; the other has none, so the
  server would list its files.
- No board calls `window.open` or assigns `location`, none has a `<base>` element or a content security
  policy of its own, and each has `</body>` on exactly one line.

### F6. Rewriting `href` as links appear covers every way of following them

*Common practice; verified by trial on these boards.*

- A `MutationObserver` on the document, watching added nodes and changes to `href`, plus one sweep at
  load, sets the address in the element itself. A click, a middle click, Enter, "open in new tab",
  "copy link address" and the status bar all read that attribute. A handler on `click` alone misses
  most of these. The boards already rewrite links this way (`liveDocs`, described below).
- Trial with the script added: 29,017 synthetic clicks on tabs, cells and buttons across the 155
  boards, 58,402 links present afterwards, no page errors, and no link left unrewritten that should
  have been (the folder link and links to an unlisted repository stay on GitHub by design).
- Cost: 373 ms of script time over all 155 pages at load, 28 ms on the largest; 97 ms on the worst
  page across all of its clicks. A list of those 1,153 files makes the script file 85 kB.

### F7. Two addresses for one page

*Established consensus.*

- `plan.md` redirects; `plan.md/` (and `plan.md/index.html`) answer the page.
- A `301` may be cached without cache headers
  ([RFC 9110 §15.4.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.2)), and this host
  sends none, so browsers can keep the redirect for a long time.
- Google treats a permanent redirect and `rel="canonical"` both as strong signals for the target, and
  asks for absolute addresses in the latter
  ([canonical URLs](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls),
  updated 10 July 2026). A canonical link to the slash form costs one line and is worth adding to
  document pages.

## How comparable projects do it

- **MkDocs 1.6.1** writes `foo.md` as `foo/index.html` by default (`use_directory_urls`) and offers
  `foo.html` for hosts that cannot serve a folder's index
  ([configuration](https://github.com/mkdocs/mkdocs/blob/1.6.1/docs/user-guide/configuration.md#use_directory_urls)).
  It drops `.md` from the folder name because it rewrites the links it renders; keeping `.md` is what
  lets unchanged board links arrive.
- **jekyll-relative-links 0.9.2**, which GitHub Pages runs, rewrites `bar.md` to `bar.html` in the
  text ([README](https://github.com/benbalter/jekyll-relative-links/blob/v0.9.2/README.md)). That is
  right when the build owns every link; a board's links are made by script at run time.
- **The boards themselves.** 93 of 155 load `docs/plans/.live/docs/index.js`; `liveDocHref` then
  turns a listed relative `.md` link into `.live/docs/<path>.html` (documents outside `docs/plans/`
  go under `.live/docs/_repo/`), and `liveDocs` applies it from a `MutationObserver`, naming it "its
  rendered copy on this machine". Feeding this lookup on the site reaches only those 93, not the 57
  state boards or five older work boards, shows that wording to readers, and puts pages at addresses
  that do not mirror the repository.
- **The org work board** builds its links to other repositories in one function, `siteUrl`, whose
  comment names it as the line to change once the boards are served. Changing that line in the
  published copy covers 600 links but depends on the template's exact text, and leaves the other 41,
  which are whole addresses in 18 pages' data.

## Pitfalls & regrets

- **`<base>` in a document page breaks its anchors.** It is the tempting way to absorb the extra
  folder level, but `#heading` would then resolve against the base and leave the page. Write `../`
  into each relative link instead.
- **Relative links inside a document page are one level deeper.** `other.md` becomes `../other.md/`,
  `img.png` becomes `../img.png`, `../x.md` becomes `../../x.md/`, and a link to the document itself
  becomes `#heading`. Images fail visibly only when the page is opened, so test this rule.
- **Cached redirects outlive a change of scheme.** If `plan.md/` were later replaced by another
  address, browsers that hold the `301` would still go there. Settle the address before the first
  upload, or keep the slash form working.
- **Removing a document means removing a folder.** A folder left empty answers with a file listing
  instead of `404`. The upload has removed files on this host, never a folder.
- **624 more folders.** At 0.3 to 1 second per new folder the first upload takes roughly 3 to 10
  minutes longer.
- **A link list that runs ahead of the copy makes `404`s.** The list must describe what stands on
  the site, including an older last good copy, never what was last read from GitHub.
- **A list that lags is harmless.** The host sends no `Cache-Control`, so a browser may hold an older
  `links.js` for a while. A newly copied file then opens on GitHub.
- **Replacing addresses in a board's text** also changes visible link labels made from the address,
  and cannot be told apart from any other text change without undoing each replacement.
- **The upload action's default exclusions include `**/.git*`.** A listed repository named `.github`
  must not appear as a path segment inside an upload's local folder.

## Recommendation for this repo

### Documents

Publish `docs/…/name.md` as `boards/<repository>/docs/…/name.md/index.html`. It depends only on a
server's default handling of folders, needs no change to 9,182 links, and still works if scripting of
links fails or someone types the address.

- In generated pages, link documents straight to their slash form (`…/name.md/`) to skip the
  redirect, keep `#heading` as is, prefix relative addresses for the extra level, add no `<base>`, and
  add `<link rel="canonical">` with the absolute slash address.
- The raw `.md` is not published: a file and a folder cannot share the name. Each page can link its
  source on GitHub.

Rejected:

- **`.htaccess` with `AddType`** is the smallest layout, with no redirect and no extra folders. It
  rests on a host setting that cannot be tried before it is live, and one bad line can affect every
  page below it.
- **`name.md.html`** works on any server but makes 43% of all links depend on the added script, and a
  typed or shared `.md` address still downloads.
- **`.live/docs/`** reaches 93 of 155 boards.

If the first upload shows that `name.md/` is not served, the fallback is `name.md.html`, with one
more rule in `links.js`.

### Links

Add exactly one line before the `</body>` of each published board, and fail that repository's copy if
there is no such place:

```html
<script src="/boards/links.js"></script>
```

`links.js` is a small plain script plus a generated list: for each listed repository its owner, name,
default branch, copied commit and copied files. It changes only `href` attributes, by these rules,
keeping the fragment:

1. An address under `/boards/<repository>/` but outside `docs/plans/` and `docs/dashboards/` goes to
   `https://github.com/<owner>/<repository>/blob/<commit>/<path>`, or `tree/` for a path ending in
   `/`. This covers the 54.
2. A folder inside the copy that has no `index.html` goes to `tree/` on GitHub in the same way.
3. A `github.com/<owner>/<repository>/blob|tree/<default branch>/<path>` address whose path is in the
   copied files goes to `/boards/<repository>/<path>`. Leave it alone if it has a query or a `#L…`
   line anchor. This covers the 641.
4. Everything else stays.

Rules 1 and 3 ran in the trial; rule 2 is one more test on the same list and was not run.

No stub pages: they would need the workflow to know which files are linked, which only running the
boards' scripts tells reliably, and a `meta` refresh would drop the heading. Rule 1 needs no list of
linked files.

In Kotlin, adding the line is a pure function from the board's text to a `Result` of the new text, and
the list is a data class written out as JSON inside the script. The check for comparability is one
function: removing that line yields the committed bytes. Keep the script itself in plain JavaScript; a
Kotlin/JS build for a few dozen lines would add a download to every run that builds it. Its four rules
need a test that runs it in a JavaScript engine or browser.

### After the first upload

Request one document address without its slash and expect `301` to the slash form, then `200` with
`text/html`; request one page under `/boards/.dashboards/` and expect `200`. The workflow can make
both checks on every run that uploads.

## Load-bearing claims

1. A redirect without a fragment inherits the link's fragment. "If the Location value provided in a
   3xx (Redirection) response does not have a fragment component, a user agent MUST process the
   redirection as if the value inherits the fragment component of the URI reference used to generate
   the target URI".
   [RFC 9110 §10.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2), June 2022.
2. Browsers' redirect handling is specified the same way. "If location is a URL whose fragment is
   null, then set location's fragment to requestFragment."
   [Fetch standard](https://fetch.spec.whatwg.org/#concept-response-location-url), source commit
   `a6bf604`, read 29 December 2026.
3. Current browsers pass the conformance test "Ensure fragment is kept across redirects": 120 of 120
   subtests, for example "[HTTP - SameOrigin] Preserve fragment in 301 redirect": `PASS`.
   [wpt.fyi](https://wpt.fyi/results/fetch/redirect-navigate/preserve-fragment.html?label=stable&label=master),
   Chrome 159.0.8154.112, Firefox 162.0.1, Safari 27.3, December 2026.
4. OpenLiteSpeed redirects a directory requested without a slash, before suffix handling:
   `if ((S_ISDIR(m_fileStat.st_mode)))` and, inside it, `if (p == pEnd)` `return redirectDir(pURI);`.
   `redirectDir` appends `'/'` and returns `SC_301`.
   [`httpreq.cpp`](https://github.com/litespeedtech/openlitespeed/blob/5722e945eb26ca73689aaaaa56f4851f0ff405c5/src/http/httpreq.cpp),
   commit `5722e94`, 9 December 2026.
5. LiteSpeed Web Server cannot turn that redirect off: under "There are some Apache modules and
   directives that are currently not supported by LiteSpeed." the list includes "DirectorySlash Off".
   [LiteSpeed configuration](https://docs.litespeedtech.com/lsws/configuration/), read 29 December
   2026.
6. cPanel writes `AddType` into `.htaccess` on LiteSpeed hosts: "Then cPanel will add the following to
   the .htaccess in example1.com's document root", followed by an `AddType` line.
   [LiteSpeed, PHP Selector](https://docs.litespeedtech.com/lsws/cp/cpanel/php-selector/), read
   29 December 2026.
7. A faulty `.htaccess` can take pages down. "The .htaccess file can perform a wide range of tasks.
   However, incorrect syntax can result in an HTTP 500 error."
   [LiteSpeed, 500 error](https://docs.litespeedtech.com/lsws/cp/cpanel/500-error/), read 29 December
   2026.
8. An unsupported directive is ignored without any error. "It causes an HTTP 500 error in Apache,
   while LiteSpeed Web Server ignores the unsupported directive instead of returning an HTTP 500
   error." Said there of a `<Directory>` block. Same page and date.
9. The Core Rule Set's dot-folder rules are name lists. The rule reads "Detects attempts to access AI
   coding assistant configuration directories and proprietary config files", and matches
   `REQUEST_FILENAME "@pmFromFile ai-critical-artifacts.data"`.
   [`REQUEST-930`](https://github.com/coreruleset/coreruleset/blob/b8531dd5b73cff9adf30bc3f05cc393c25cbd3f2/rules/REQUEST-930-APPLICATION-ATTACK-LFI.conf),
   commit `b8531dd`, 28 December 2026. Neither data file lists `.dashboards` or `.scripts`.
10. The live host's answers: `403` for `/.git/config` and `/boards/.git/x`; `404` for
    `/boards/.dashboards/docs/plans/index.html` and `/boards/.scripts/x.html`. `HEAD` requests to
    `https://spartanlaboratories.org`, 29 December 2026.
11. A `301` is cacheable by default. "A 301 response is heuristically cacheable; i.e., unless otherwise
    indicated by the method definition or explicit cache controls".
    [RFC 9110 §15.4.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4.2), June 2022.
12. Canonical signals: "Redirects: A strong signal that the target of the redirect should become
    canonical." and "rel=\"canonical\" link annotations: A strong signal that the specified URL should
    become canonical."
    [Google Search Central](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls),
    updated 10 July 2026.
13. `<base>` changes how every address in a page is parsed: "The base element allows authors to specify
    the document base URL for the purposes of parsing URLs".
    [HTML standard](https://html.spec.whatwg.org/multipage/semantics.html#the-base-element), source
    commit `dfb63a4`, read 29 December 2026.

## Gaps

- **A folder named `*.md` on this host is untried.** LiteSpeed Enterprise is closed source; F1 rests on
  its sibling's source, its documentation and the host's handling of other dotted folder names. The
  two requests above settle it at the first upload.
- **Whether `AddType` changes the type of a static `.md` on this host, and whether the host restricts
  it,** was not established. No Spaceship page was read.
- **Security rules on the host** (Imunify360, Comodo or custom ModSecurity rules) are not public. The
  `404`s above show no pattern rule on `.dashboards`; a rule that acts only on existing files would
  not show.
- **The one added line is a change to the published page's markup,** not to the text of an address.
  Its whole effect is on `href` values, and a test can hold it to that. If a published board must
  differ from the committed one in address text alone, this option does not qualify and the addresses
  built by script (the 600 of the org work board, and relative ones) have to be changed through the
  template's text, which is brittle.
- **How the list of copied files is assembled** depends on how the copies are uploaded: it has to stay
  true to each repository's copy, including one kept from an earlier run.
- **Not automated in the trial:** Enter on a focused link and "copy link address", which both read the
  rewritten attribute; rule 2; and the redirect in Firefox and Safari, which rests on claim 3.
