# Which addresses stay the same

## Question

Which addresses stay the same when the service moves, when a board's work lands, and when people sign
in? Requirements: nothing the service writes stands under `/boards/` (an upload there can empty a
folder, and it goes live with no staging); a new issue has no copy until it lands; the later move
changes where a name leads, not an address; one link names a board and what is open on it for every
application; the library's trial page is never taken for a board; a later sign-in fits data and pages.

## Bottom line

- **The service and the live data get a name of their own, `live.spartanlaboratories.org`. The pages
  stay on `spartanlaboratories.org`.** A path of the main site cannot be handed on to another server
  from a `.htaccess` file, because that needs a setting of the web server itself. A second name,
  `live-staging.spartanlaboratories.org`, holds the staging service.
- **One address for a board through its whole life:**
  `https://spartanlaboratories.org/view/?repo=<repository>&issue=<n>`. It carries no "live" or "draft"
  in its name. It draws the board while the work runs, and leads to the committed copy once that copy
  is current.
- **What is open stands behind the `#`:** `#tab=<tab>&open=<selection key>`. Today's forms
  (`#design`, `#D-1.gap.O-2`) stay accepted. A link names an issue by its number, not its folder,
  because a folder moves when an issue changes its parent.
- **A sign-in works across the two names.** They are one "site" for cookies. A `__Host-` cookie set by
  `live.` goes along from a page of the main name when the request asks for it. Signed-in data gets
  an address of its own, so the public data keeps its open header for good.
- **The page that tries the library stands at `/try/dashboards-js/`**, open to everyone, unlinked and
  kept out of search engines. A page on staging alone does not fit the rule that production gets the
  exact build that was staged.
- **Staging shares its origin with the live site.** That is harmless now. Before the first sign-in,
  staging needs a host name of its own.

## Findings

Four tiers are used: **standard** (a specification), **documented** (a vendor's or project's own
page), **measured** (tried or observed on 29 December 2026), and **one source**.

### Path or name of its own

- **LiteSpeed proxies to another server only through an "external app"** that is defined in the web
  server's own console. On the same server, `127.0.0.1:<port>` needs none. A domain name without an
  external app answers `500`. *Documented.*
  [LiteSpeed, rewrite proxy](https://docs.litespeedtech.com/lsws/cp/cpanel/rewrite-proxy/), page
  dated 5 October 2026. That a shared account has no access to that console follows from what shared
  hosting is. It was not tried.
- **So a path of the main site cannot follow the service to another server.** What is left for a path
  is a redirect, which changes the address in practice (see "Redirects"), or moving the whole site
  with the service. *Follows from the finding above.*
- **A Node.js application can be registered on a subdomain, with a base path.** *Documented.*
  [cPanel Application Manager](https://docs.cpanel.net/cpanel/software/application-manager/), 8 July
  2026. LiteSpeed also runs applications set up by the CloudLinux selector
  ([LiteSpeed, CloudLinux](https://docs.litespeedtech.com/lsws/cp/cpanel/cloudlinux/), 5 October
  2026). Which of the two this account's panel uses was not seen.
- **The domain's DNS is not on the web server.** A query for `live.` names
  `launch1.spaceship.net` as the zone's primary server, while the site's certificate error on
  `staging.` names `server57.shared.spaceship.host`. So a subdomain made in cPanel may still need its
  record added at the DNS provider. *Measured;*
  [cPanel, create a domain](https://docs.cpanel.net/cpanel/domains/domains/create-a-new-domain/)
  (7 October 2026) says to contact the provider for records its editor does not hold.
- **A DNS record alone brings no certificate.** `staging.spartanlaboratories.org` resolves to the
  site's address, answers with the server's default page over HTTP, and presents a certificate for
  `server57.shared.spaceship.host` over HTTPS. `live.spartanlaboratories.org` does not resolve.
  *Measured.* This is [issue 75](https://github.com/SpartanLaboratories/OrganizationPage/issues/75).
  The likely cause is a record with no matching subdomain on the account, which was not confirmed.
  The main name holds a Let's Encrypt certificate.
- **A subdomain's folder has limits.** cPanel says a document root cannot be made outside
  `public_html/`. *Documented*, same page. How that fits this account, whose main site folder is
  `/spartanlaboratories.org` as FTP sees it, was not established.
- **W3C advises care with more than one host name** and names redirection and proxying as the way to
  keep one. *Standard body's advice.* [Cool URIs don't change](https://www.w3.org/Provider/Style/URI),
  1998. This hosting cannot proxy to another server, so the advice cannot be followed here for the
  service.

### Reads across two names

Tried in Chrome 159 over HTTPS, with `boards.test` as the site, `live.boards.test` as the second
name and `other.test` as a foreign site. *Measured, and matching*
[MDN, CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS) (28 October 2026).

| Data answers with | Page's request | From the main name | From a foreign site |
|---|---|---|---|
| no CORS header | default | blocked | blocked |
| `Access-Control-Allow-Origin: *` | default | read, no cookie | read, no cookie |
| `*` | `credentials: "include"` | blocked | blocked |
| the page's origin and `Allow-Credentials` | `include` | read, **with the cookie** | read, no cookie |
| the same | default | read, no cookie | read, no cookie |

- A web page and a canvas application in a browser are bound by these headers in the same way, since
  both use `fetch`. A desktop application is not bound by CORS.
- The default for `credentials` is `same-origin`, so a reader on another name sends no cookie unless
  it asks ([MDN, RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit), 20
  December 2026).

### A later sign-in

- **The two names are one site and two origins.** They share the registrable domain.
  [HTML, origins and sites](https://html.spec.whatwg.org/multipage/browsers.html). *Standard.*
- **A `__Host-` cookie holds for one host only:** `Secure`, `Path=/`, no `Domain`.
  [rfc6265bis-22](https://www.ietf.org/archive/id/draft-ietf-httpbis-rfc6265bis-22.html), 1 December
  2025, an Internet-Draft that browsers follow. *Standard; measured:* Chrome refused a `__Host-`
  cookie that named a `Domain`.
- **`SameSite=Lax` lets it go from the main name to `live.`** and not from a foreign site. *Measured.*
- **Every subdomain is inside that site.** A sibling name can set a `Domain` cookie for the whole
  domain (same draft). So `SameSite` is no guard against a sibling; the `__Host-` prefix and a check
  of `Origin` are.
- **The browser's storage belongs to one origin.** A light or dark choice stored on the main name was
  not seen on the second name. *Measured;*
  [MDN, Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API).
- **Staging is the live site's origin.** `/staging/` and `/` share storage and would share a session.
  A path is no security boundary, and any branch can be staged (`docs/DEPLOYMENT.md`, rule 7).

### Redirects, and the part behind the `#`

- A `3xx` answer whose `Location` has no `#` keeps the `#` of the address asked for.
  [RFC 9110 §10.2.2](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2). *Standard.*
- `301` and `302` may turn a `POST` into a `GET`; `307` and `308` may not.
  [RFC 9110 §15.4](https://www.rfc-editor.org/rfc/rfc9110.html#section-15.4). *Standard.*
- **A redirect to another origin drops `Authorization`** in a browser, `307` included.
  [Fetch](https://fetch.spec.whatwg.org/#http-redirect-fetch), 21 December 2026. *Standard;
  measured.* So the sender cannot be moved by redirect. Other HTTP clients were not tried.
- A static page cannot answer with a `3xx`. A script can, with
  `location.replace(address + location.hash)`. A `meta` refresh drops the `#`
  ([research of issue 130](https://github.com/SpartanLaboratories/OrganizationPage/blob/e7402bddf0238f6b5c04ade2b3196e8cfecad8d1/docs/plans/130-publish-repository-boards/research/document-addresses-and-links.md),
  F2).
- The `#` is never sent to a server
  ([RFC 3986 §3.5](https://www.rfc-editor.org/rfc/rfc3986.html#section-3.5)). A query is. *Standard.*

### What a link can be made of

- **Folders move.** An issue's folder sits inside its parent's, and a re-parented issue has its folder
  moved (R-138, Planning documents). The library's key of a board holds that path
  (`contract/README.md`, "The documents under one address"). The issue number does not move.
- **The host reads case in paths.** `/OrganizationPage/docs/plans/index.html` answers `200`,
  `/organizationpage/…` answers `404`. *Measured.* The library's keys are lower case, so a copy's
  address is built from the repository's name as GitHub writes it, which the index gives.
- **Selection keys** (`row:<id>`, `option:<row>/<id>`, `<owner>/<name>#<n>`) are already the
  contract's names for what can be chosen (`contract/README.md`). Some hold `#`, `<` or spaces.
- **One link form reads alike in three URL readers.** Nine hard keys went through the WHATWG `URL` of
  Node 22, Python's `urllib.parse` and Java's `URI` with `URLDecoder`: 9 of 9 each. *Measured.*
- **Tab names differ** between today's pages (`#built`) and the library (`tab/as-built`).

## How comparable projects do it

- **GitHub Actions:** a run has one address from start to end,
  `…/actions/runs/<run id>`, and a re-run keeps the id
  ([variables](https://docs.github.com/en/actions/reference/workflows-and-actions/variables), read 29
  December 2026). State is shown on the page, not in the address.
- **Netlify deploy previews:** `deploy-preview-42--<site>.netlify.app` stays while each push changes
  the content. It answers "Not Found" until the first build is done
  ([docs](https://docs.netlify.com/deploy/deploy-types/deploy-previews/), 15 December 2026).
- **Wikipedia:** the plain address always shows the current page. A permanent link with `oldid` names
  one version ([Help:Permanent link](https://en.wikipedia.org/wiki/Help:Permanent_link)). GitHub does
  the same with a branch address and a commit address.
- **Compose Multiplatform for the web:** `NavController.bindToBrowserNavigation()` writes the current
  route behind the `#`. An optional `getBackStackEntryRoute` sets its form
  ([navigation and routing](https://kotlinlang.org/docs/multiplatform/compose-navigation-routing.html),
  24 March 2026, Experimental API).

The pattern is one stable address for a thing as it is now (here `/view/`), and a separate one for it
as it was then (the committed copy).

## Pitfalls and regrets

- **A status in the address.** `/live/…` is wrong the day the work lands.
- **A folder or a title in a link.** It breaks on a re-parent.
- **An address handed out before it answers.** `/view/` must say "nothing is known of this board yet"
  rather than fail.
- **Handing over to a stale copy.** Copies are made on a timer, so one can lag behind a landing. An
  issue may also have documents on the default branch before its work lands.
- **A link to a position.** `consequence:<section>/<n>` and `stage:at/<n>` can name something else
  after a running board grows. Rows and options have ids.
- **`<base>` to rescue relative links** also changes where `#…` links go (research of issue 130).
- **A `Domain=spartanlaboratories.org` session cookie** would reach every subdomain.
- **Private data in a served folder.** A static file cannot check a sign-in.
- **A data address taken from the link** would let a crafted link make this site draw someone else's
  data. The page takes none from outside.
- **A Compose app that keeps the default routes** would overwrite the `#` with class names.
- **A certificate after the switch.** An HTTP challenge needs the name to lead to the new server
  already. A DNS challenge does not.

## Recommendation for this repository

### The address plan

`R` is a repository's name, `N` an issue's number. "Unchanged" means the same address.

| What stands there | Live site, now | Staging | After the move | After the work lands | Work given up | Repository private |
|---|---|---|---|---|---|---|
| A board's page, the address given out | `spartanlaboratories.org/view/?repo=R&issue=N` | `…/staging/view/?repo=R&issue=N` | unchanged | stays; leads to the copy once current | stays; last state, marked | stays; "no board here" |
| A repository's work board | `…/view/?repo=R` | `…/staging/view/?repo=R` | unchanged | does not land; stays live | not applicable | "no board here" |
| The organization's work board | `…/view/` | `…/staging/view/` | unchanged | stays live | not applicable | that repository leaves it |
| The plain library trial | `…/try/dashboards-js/?repo=R&issue=N` | `…/staging/try/dashboards-js/…` | unchanged | draws the same data | the same | "no board here" |
| The library's file | `…/lib/dashboards-js/<version>/dashboards.js` | `…/staging/lib/…` | unchanged | unchanged | unchanged | unchanged |
| Public live data | `https://live.spartanlaboratories.org/data/` (`index.json`, documents by key) | `https://live-staging.spartanlaboratories.org/data/` | unchanged | keeps the landed data | keeps the last state | removed |
| The sender's writes | `https://live.…/write/` | `https://live-staging.…/write/` | unchanged | last write | last write | removes the board |
| Full data, later | `https://live.…/full/` (reserved) | `https://live-staging.…/full/` | unchanged | the same layout as `data/` | | gated |
| Sign-in, later | `https://live.…/auth/` (reserved) | `https://live-staging.…/auth/` | unchanged | | | |
| The committed copy | `spartanlaboratories.org/boards/R/docs/…` | none | unchanged | current | none is made | removed |

Notes on the table:

- **Staging pages read the live data**, because board data does not go to staging. A switch that works
  only under `/staging/` points a page at the staging service. It chooses between the two fixed names.
- **`data/` is static files or application routes** behind one address, whichever serves better. It
  answers `Access-Control-Allow-Origin: *` and needs no cookie, now and later.
- **The full data is served by the application only**, from outside every document root, with the
  exact origin of the site, `Allow-Credentials` and `Vary: Origin`. The session is a host-only
  `__Host-` cookie, `HttpOnly`, `SameSite=Lax`, with an `Origin` check on anything that changes
  state. A desktop application cannot be served by a cookie alone and will need a token.
- **The data address keeps a landed board.** A Compose or desktop application follows no page's
  hand-over. With landed data kept, it reads every board at one address for its whole life. Copies
  cannot serve this: their paths are not the library's keys.

### The form of a link

```
<page>?repo=[<owner>/]<repository>&issue=<number>#tab=<tab>&open=<selection key>
https://spartanlaboratories.org/view/?repo=OrganizationPage&issue=131#tab=design&open=option:one-form/line
```

- **No `repo`:** the organization's work board. **`repo` alone:** its work board. **With `issue`:** an
  issue's or a tracking issue's board. **`state`** is reserved for a state board, its value the path
  under `docs/dashboards/`.
- `<owner>/` is left out unless two listed repositories share a name, as the copies' paths already
  do. A repository that moves between the organizations keeps its links.
- `tab` is the Tab's element key without `tab/` (`as-built`, `tests/added`). `open` is a selection
  key. Values are written with `encodeURIComponent`; `/`, `:` and `@` may stay as they are.
- A reader ignores a parameter it does not know, and opens the board when a key names nothing.
- **A `#` without `=` is today's form** and stays accepted for good: `#<tab>`, `#tests.<part>`,
  `#impact.<entry>`, `#source.<part>`, `#<row>.<column>.<option>`. One table maps these to and from
  the new form, `built` to `as-built` among them.
- An application reads only the query and the `#`. The same two parts work on the JavaScript page, on
  a canvas page at any address, and pasted into a desktop application.
- The board is in the query and not behind the `#`, so that a later server can answer per board. A
  path such as `/view/R/N` is not used: on static files it needs an untried rewrite rule.

The form belongs in the library's contract, with fixtures that the JavaScript and the Kotlin sides
both pass, not in this site's `shared` module, which the desktop applications cannot depend on. In
Kotlin it is a sealed `BoardName` (organization work, repository work, issue, state), a data class
`BoardLink(board, tab, open)`, and a pure `parse` that returns `Result`. Nothing else is needed.

### The hand-over at landing

`/view/` leads to the copy only when all of these hold: the live data says the work has landed; the
copy's `plan.json` answers with data at least as new; and its `dashboard.html` answers. Then it calls
`location.replace` with the copy's address and the `#` turned into today's form. Otherwise it stays
and draws the landed data, design included. A closed board's copy also carries the look it landed
with. What `/view/` does once the library draws the look depends on how closed boards keep theirs; the
address does not change either way.

Issue 130 must have landed for: the hand-over, every link from a live page to a committed document or
board, and "what a landed board looks like". The data, the writes and the page of a running board do
not wait for it.

A board must still be found by number long after it lands. So the index keeps an entry per issue
board, with its issue number and its current folder.

### The names to keep free

- **Top of the site's build:** never `OrganizationPage`, `staging` or, once issue 130 has landed,
  `boards`. It newly owns `view/`, `try/` and `lib/`. `docs/api/` stays as it is. `/api/` stays the
  site's own: nothing of this work goes there, so the home page's request finds what it found before.
- **`/boards/`:** this work puts nothing there, and needs no new name. A listed repository must not be
  named `index.html` or `links.js`, or like another file issue 130 puts at its top.
- **On the two new names:** `data/`, `write/`, `full/`, `auth/`. Their document roots stay outside the
  main site's folder.
- **Removing is as binding as adding:** the site's upload deletes what a later build lacks, so every
  released library version that a board still uses stays in the build.

### The page that tries the library

Recommended: `/try/dashboards-js/`, on staging and then on the live site, with `noindex`, a title
that says it is a trial of the library, a link to the real board, and no link from the home page. Its
path cannot be read as a board's address.

| For the open web | For staging alone |
|---|---|
| Follows the one deployment rule: what is staged is what ships | No address is promised; it can vanish when the look takes over |
| Reads only public data, so nothing more is exposed | An unfinished drawing is not shown under the organization's name |
| A stable place; staging is overwritten by any branch | Staging is already hidden from search and marked |

Staging alone would need the production upload to leave files out, which rule 3 of
`docs/DEPLOYMENT.md` rules out, or a page that refuses to run outside `/staging/`. The second is
possible and small, if the drawing is not to be seen on the live site. When the look takes over, the
trial page leads to `/view/` with the same query and `#`.

### Issue 75

Nothing has to be done for live boards: the staging pages stay at `/staging/`. Two things follow.

- Creating `live.` and `live-staging.` goes through the steps `staging.` lacks (record, subdomain,
  certificate), so it proves them.
- **Before the first sign-in, staging moves to a host name of its own.** That closes issue 75 by
  serving staging there, not by redirecting. No staging address is promised to anyone, so it can move.
  Until then the issue can be closed by removing the claim from the two documents.

### The move

Lower the record's lifetime ahead, set up the new server, get its certificate with a DNS challenge,
copy the data, then change the record. The old server keeps answering until the old lifetime has
passed. No page, sender or application changes. The site's Ktor server already takes its allowed
origins from `CORS_ORIGINS`; signed-in reads will also need `allowCredentials` there.

### What it takes, by repository

**`SpartanLaboratories/OrganizationPage`**

- The two names: record, subdomain, certificate, tried first with a static file and then an
  application. First of all, since every other address rests on it.
- The service at `data/` and `write/`, keeping landed boards, with the open header on `data/`. Needs
  the names.
- The `view/` page, with the link form and the hand-over. Needs the service; the hand-over needs
  issue 130.
- The `try/dashboards-js/` page and `lib/`. Needs a released library file.
- `docs/DEPLOYMENT.md`: the new reserved names, the two new hosts and their folders.
- Before accounts: staging on its own name.

**`SpartanLaboratories/.dashboards`**

- The link form in the contract with its fixtures, before an address is given out.
- An optional issue number for a board in `board-index/1`.
- Later, before accounts: a way for a reader to ask with credentials.

**The boards' own scripts, kept outside these repositories**

- Today's pages under `/view/`: take the board from the query, keep the `#`, and lead their relative
  links to the right place without `<base>`.
- The sender is given `https://live.…/write/` from the start.

## Load-bearing claims

1. A proxy to another server needs an external app. "If the proxy is on a different server, you need
   an external app."
   [LiteSpeed, rewrite proxy](https://docs.litespeedtech.com/lsws/cp/cpanel/rewrite-proxy/), 5 October
   2026.
2. It is set up in the server's console. "Log in to the LSWS WebAdmin Console and navigate to
   Configuration > Server > External App tab and click Add." Same page.
3. Without one, a domain target fails. "If you use a domain name without creating an external app–even
   if the domain is hosted on the same server–it will result in a 500 status code." Same page.
4. An application can go on a subdomain. "From the Deployment Domain menu, select the main domain,
   addon domain, or subdomain to which to deploy the application."
   [cPanel Application Manager](https://docs.cpanel.net/cpanel/software/application-manager/), 8 July
   2026.
5. LiteSpeed runs selector-made applications. "LiteSpeed supports the Apache mod_passenger
   configuration generated through CloudLinux selectors."
   [LiteSpeed, CloudLinux](https://docs.litespeedtech.com/lsws/cp/cpanel/cloudlinux/), 5 October 2026.
6. Some DNS records are the provider's. "Contact your hosting provider to create or update any records
   that you cannot create or update in this interface."
   [cPanel, create a domain](https://docs.cpanel.net/cpanel/domains/domains/create-a-new-domain/),
   7 October 2026.
7. Document roots are bounded. "You cannot create a document root outside of the public_html/
   directory." Same page.
8. No wildcard with credentials. "The server must not specify the * wildcard for the
   Access-Control-Allow-Origin response-header value, but must instead specify an explicit origin".
   [MDN, CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS), 28 October 2026.
9. Credentials stay on their origin by default. "Only send and include credentials for same-origin
   requests." (the value `same-origin`, which is the default).
   [MDN, RequestInit](https://developer.mozilla.org/en-US/docs/Web/API/RequestInit), 20 December 2026.
10. "Same site" is the registrable domain. "If hostA's registrable domain equals hostB's registrable
    domain and is non-null, then return true."
    [HTML standard](https://html.spec.whatwg.org/multipage/browsers.html), read 29 December 2026.
11. The `__Host-` prefix. "If a cookie's name begins with a case-sensitive match for the string
    __Host-, then the cookie will have been set with a Secure attribute, a Path attribute with a value
    of /, and no Domain attribute."
    [rfc6265bis-22](https://www.ietf.org/archive/id/draft-ietf-httpbis-rfc6265bis-22.html), 1 December
    2025.
12. Siblings can set cookies. "Cookies do not provide integrity guarantees for sibling domains (and
    their subdomains)." Same draft.
13. Storage is per origin. "A different storage object is used for the sessionStorage and localStorage
    for each origin".
    [MDN, Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API), 22 February
    2025.
14. A redirect drops the token. "I.e., the moment another origin is seen after the initial request, the
    `Authorization` header is removed." [Fetch](https://fetch.spec.whatwg.org/#http-redirect-fetch), 21
    December 2026.
15. A redirect keeps the fragment. "If the Location value provided in a 3xx (Redirection) response does
    not have a fragment component, a user agent MUST process the redirection as if the value inherits
    the fragment component". [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html#section-10.2.2),
    June 2022.
16. The fragment stays in the client. "the fragment identifier is separated from the rest of the URI
    prior to a dereference".
    [RFC 3986 §3.5](https://www.rfc-editor.org/rfc/rfc3986.html#section-3.5), January 2005.
17. Status does not belong in a name. "Documents change status - or there would be no point in
    producing drafts. The latest version of a document needs a persistent identifier whatever its
    status is. Keep the status out of the name." [W3C](https://www.w3.org/Provider/Style/URI), 1998.
18. More host names are a commitment. "remember that that division will be impossible to change without
    destroying many many links." Same page.
19. A certificate can be had by DNS alone. "This challenge asks you to prove that you control the DNS
    for your domain name by putting a specific value in a TXT record under that domain name."
    [Let's Encrypt](https://letsencrypt.org/docs/challenge-types/), 12 February 2026.
20. Compose writes routes behind the `#`. "The URL displayed in the browser reflects the current route
    (in the URL fragment, after the # character)."
    [Kotlin docs](https://kotlinlang.org/docs/multiplatform/compose-navigation-routing.html), 24 March
    2026.

## Gaps

- **Whether this account can make the two names, and gives each a certificate, is untried.** Spaceship's
  own help pages answered `403` to our requests and were not read. A search excerpt of its hosting page
  gives the Essential plan "up to 5 domains or subdomains", and also carries a line that reads as if
  subdomains were not supported. Which plan line counts was not established. If no name can be made,
  only a path is left, and a later move then takes the whole site or breaks the address.
- **A subdomain's document root on this account** was not seen: where it may stand, and whether the
  account's technical domain also serves it by path.
- **Whether LiteSpeed here honours a `Header set` line** for the open header on static files. If not,
  the application serves `data/`.
- **DNS lifetimes** the provider offers were not found. The value seen came through a local resolver.
- **Where each version of the library's file stands** depends on how versions are kept. `lib/` with
  the version in the path is a proposal for the address only.
- **A renamed repository** would break `repo=`. The resolver would need a list of old names.
- **Safari and Firefox** were not tried for the cross-name reads and cookies. For them the findings rest
  on the specifications.
- **Whether one application at the root of `live.` can stand beside static files under `data/`** was not
  established. If it cannot, `write/`, `full/` and `auth/` need the application at one base path or
  another arrangement, which has to be settled before an address is given out.
- **How a signed-in desktop application authenticates** is open. Nothing above fixes it.
