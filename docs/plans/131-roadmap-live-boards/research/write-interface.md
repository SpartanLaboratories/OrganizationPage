# The interface through which live boards reach the website

## Question

How does an update reach the service so that it arrives once, is never refused for what it says, and never puts
older data in place of newer? An answer has to hold with a sender that is cut off, repeats itself, forgets
everything at a restart or overlaps with a second one, with changes that touch one to five documents, with boards
that are quiet or end, with a token being replaced, and with the service moving to another server.

## Bottom line

- **Each whole document is written under its own key with a counter. A write applies only if its counter is greater
  than the stored one**, be it an update, the end of a board or the closing of a private repository. An ignored write
  gets a success answer that says what is stored.
- **The counter is the number the service last reported for that document, plus one, fixed before the sender reads the
  data it sends. It never comes from a clock.** An exhaustive check of two senders held this rule under every clock
  difference tried; each rule that took the sender's clock failed once the clocks differed.
- **A change of several documents is several requests, the lowest board first.** Each is safe to repeat. A restarted
  sender reads the service's list and sends what differs.
- **A quiet board stays alive through one small request that names every running board.** Its answer also shows what
  the service lost. An end removes the data and keeps the counter. Data unheard of for seven days is removed.
- **The plain HTTP form (`PUT`, `DELETE`, a gzip request body) has to be tried on the hosting first.** The default rules
  of a common web firewall refuse all three. A `POST` form that those defaults allow is the fallback.
- **The sender's secret is a bearer token, and the service accepts two while one is replaced.**

## Findings

"Established" means a specification or several independent sources. "Common practice" means what mature products do.
"One source" means one vendor or author. "Trial" means run here on 29 December 2026 on Node 22.

### HTTP

1. **`PUT` and `DELETE` are idempotent, so a request whose answer was lost can be sent again.** Established.
   [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2), June 2022. `POST` carries no such
   promise, though a counter makes a `POST` safe to repeat in fact.
2. **HTTP's preconditions compare for equality and order nothing.** Established.
   [§13.1.1](https://www.rfc-editor.org/rfc/rfc9110#section-13.1.1). `If-Match` stops a lost update: the write fails
   with `412` if the document changed since it was read. It cannot tell which of two documents is newer, and it needs
   a read before each write. A counter gives the same protection with one comparison, and also orders writes.
3. **Differences do not fit here.** Established. `PATCH` is not idempotent by definition
   ([RFC 5789](https://www.rfc-editor.org/rfc/rfc5789), 2010). JSON Merge Patch cannot set an explicit `null` or change
   part of an array ([RFC 7396](https://www.rfc-editor.org/rfc/rfc7396), 2014), and boards are largely arrays. The
   service would have to apply content and could fail for what an update says, to save little: the largest document is
   159 KB compressed, a running board's public form about 5 KB.
4. **`Idempotency-Key` is still a draft** (revision 09, expires 25 May 2027,
   [datatracker](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/)), for methods that are not
   idempotent. A counter on a `PUT` does not need it.
5. **`Content-Digest` covers the body as sent** ([RFC 9530](https://www.rfc-editor.org/rfc/rfc9530), 2024), so a cut
   body does not replace a good document. It cannot say whether two requests carry one document: 137,389 bytes became
   28,913 at gzip level 1 and 22,482 at level 9 (trial). "Same document" is judged on the decoded bytes.

### Counters

6. **A client-made number that is applied only when greater is a known form.** Common practice.
   [Elasticsearch's external versioning](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-index_.html)
   (8.19) does exactly this. A number that fences off an earlier writer is the same idea:
   [fencing tokens](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html) (one source, 2016) and
   Kafka's producer epoch ([KIP-98](https://cwiki.apache.org/confluence/display/KAFKA/KIP-98+-+Exactly+Once+Delivery+and+Transactional+Messaging)).
7. **Which number is chosen decides whether the rule holds.** Trial: every interleaving of two senders, three versions
   of one document and two sends each, with requests delayed, delivered twice or never, searched for a stored version
   that goes back.

   | Counter | Same clocks | Clocks differ |
   |---|---|---|
   | sender's time when sending | older replaces newer | older replaces newer |
   | sender's time when reading the data | holds | older replaces newer |
   | the data's own time (one writer, never two versions in one tick) | holds | holds |
   | the greater of the time and the stored counter plus one | holds | older replaces newer |
   | **stored counter plus one, taken before the data is read** | **holds** | **holds** |
   | the same, taken after the data is read | older replaces newer | older replaces newer |
   | the sender's own last counter plus one, with no answer yet | older replaces newer | older replaces newer |
   | on "ignored", a higher number on the same data | older replaces newer | older replaces newer |

   The rule that holds has an argument too: the stored number only rises, so a write numbered `k+1` can replace only the
   write the service reported as `k`, or an earlier one, both made from data read before.
8. **The data's own times cannot be the counter.** Trial and repository code. A trimmed copy keeps `wip.updated` while
   its content changes with the list of what may show, so two different documents share one time. A board built by two
   machines carries two clocks. The committed versions looked at (8 of one `plan.json`, 12 of `docs/plans/board.json`,
   14 of the organization's board) each had a time of their own, so the case does not show in committed history.
9. **A read through `raw.githubusercontent.com` by branch name can be five minutes old** (`Cache-Control:
   max-age=300`, a `HEAD` request on 29 December 2026). The counter rule needs a source whose later read is never
   older. A read at a commit SHA taken from the API meets that.

### What stands before the service

10. **The default rules of OWASP CRS 4.32.0 (22 December 2026) allow only `GET`, `HEAD`, `POST` and `OPTIONS`, and
    forbid a `Content-Encoding` request header.** Established, from the rule files:
    [`REQUEST-901`](https://github.com/coreruleset/coreruleset/blob/v4.32.0/rules/REQUEST-901-INITIALIZATION.conf).
    Their allowed content types include `application/json` and `multipart/form-data`, not `application/gzip` or
    `application/octet-stream`.
11. **ModSecurity's recommended settings refuse a body over 131,072 bytes that holds no file, and answer `400` to a
    body its parser cannot read**
    ([`modsecurity.conf-recommended`, v3.0.14](https://github.com/owasp-modsecurity/ModSecurity/blob/v3.0.14/modsecurity.conf-recommended)).
    The same file ships in detection-only mode. These settings are of ModSecurity's own engine, and LiteSpeed has
    another. What this host runs is not known.

### Tokens

12. **A bearer token goes in the `Authorization` header, never in an address**
    ([RFC 6750](https://www.rfc-editor.org/rfc/rfc6750), 2012). Established.
13. **A signature over the body, as webhooks use, keeps the secret off the wire**
    ([Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md)).
    Common practice. Its guard against replay adds nothing here, since the counter ignores a replayed write, and the
    service would read a whole body before knowing who sent it.
14. **Both sides compare in constant time**: Node's [`crypto.timingSafeEqual`](https://github.com/nodejs/node/blob/v22.22.0/doc/api/crypto.md),
    Java's [`MessageDigest.isEqual`](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/security/MessageDigest.html),
    over SHA-256 hashes of the tokens, which have equal lengths.

### State that outlives its sender

15. **A store of last known values keeps them for ever unless someone removes them.** One source, the product's own
    warning: [When to use the Pushgateway](https://prometheus.io/docs/practices/pushing/).
16. **A deletion that forgets its number lets a late write back.** Elasticsearch keeps a deleted document's version
    for 60 seconds by default
    ([Delete API](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-delete.html), 8.19). Keep the number.
17. **Reading a number, comparing and writing must be one step.** Trial: with an `await` between them, two requests at
    once left the older document in place in 50 of 50 runs, built so that the older one was slower to write. With one
    lock for each key it happened in none.

## How comparable projects do it

| System | The write | A stale write gets | What carries over |
|---|---|---|---|
| Elasticsearch 8.19 | `PUT /index/_doc/1?version=2&version_type=external` | `409` | the rule; not the short memory of deletions |
| Kubernetes | `PUT` with the read `resourceVersion` | `409`, read again | read again, then write |
| CouchDB 3.5 | `PUT /db/bob?rev=1-aaa` ([source](https://github.com/apache/couchdb/blob/3.5.0/src/docs/src/replication/conflicts.rst)) | `409` | the same |
| [S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html) | `PUT` with `If-Match` or `If-None-Match` | a failed precondition | equality alone does not order |
| Pushgateway 1.11.2 | `PUT` replaces a group, `DELETE` removes it | no ordering | the two methods; not "kept for ever" |
| [Healthchecks](https://github.com/healthchecks/healthchecks/blob/master/templates/docs/configuring_checks.md) | a ping | n/a | period and grace time: silence is a state |

RFC 9110 suggests `409` for a versioning conflict. The interface below answers `200` with `"outcome": "ignored"`
instead: being behind is a normal state of this sender, and every `4xx` then means that something is wrong.

## Pitfalls and regrets

- **Numbering a request when it is sent, or numbering old data again after "ignored"**, turns a late write into the
  newest one (finding 7). So do two requests in flight for one key from one sender: queue by key, keep the newest.
- **Closing each document alone misses boards the service has never seen.** A private repository is closed as a whole.
- **A firewall may refuse an update for its text.** Board data quotes commands and paths, and attack rules read a JSON
  body. This is an inference from what such rules do; it was not tried.
- **Several processes of the application** make a lock inside one process worthless; the lock then belongs in the file
  system.
- **Today's pages go forward by the data's own times** (`dashboardLive` and `stampOf` in
  `docs/plans/33-java-floor/dashboard.html`). A document with a higher counter and an older `wip.updated` is stored by
  the service and ignored by the page.
- **A list of closed repositories names private repositories.** It is never served without the token.

## Recommendation for this repository

Use whole documents under their own keys, one counter rule, separate requests, and a bearer token. A batch request is
not used: it needs all-or-nothing writes over several files, is the largest body to get past the web server, and gains
nothing at a few hundred changes a day.

### The interface

`{base}` is the service's address. `{key}` is a document key as `board-index/1` of `.dashboards` defines it
(`contract/schema/board-index/1.schema.json`, `documentKey`): owner and repository in lower case, then the data file's
path. `{owner}/{repo}` is the first two segments of such a key. Every request carries `Authorization: Bearer <token>`.

| Method and address | Headers beside the token | Body | What it does |
|---|---|---|---|
| `PUT {base}/documents/{key}` | `Board-Counter`, `Content-Type: application/json`, `Content-Encoding: gzip`, `Content-Digest: sha-256=:…:` | the whole document, gzip | stores it |
| `DELETE {base}/documents/{key}` | `Board-Counter`, `Board-End: landed`, `given-up` or `private` | none | ends the live board |
| `DELETE {base}/repositories/{owner}/{repo}` | `Board-Counter` | none | closes the repository: removes all its documents, ignores all later ones |
| `PUT {base}/repositories/{owner}/{repo}` | `Board-Counter` | none | opens it again |
| `POST {base}/alive` | `Content-Type: application/json` | `{"documents":[{"key":…,"counter":…}]}` | says the named boards are running |
| `GET {base}/documents` | none | none | lists every document and closed repository with its counter and state |

`Board-Counter` is a whole number from 1 to 2^53-1. The digest is over the body as sent.

| Answer | Meaning | What the sender does |
|---|---|---|
| `201` or `200`, `outcome: stored` | applied (`201` when no live document was held) | takes the counter; done |
| `200`, `outcome: same` | this very write is already there | done |
| `200`, `outcome: ignored`, `why: older` or `taken` | a later write, or another one with this number, is there | if `sha256` equals its own document, done; else reads the data again, decides anew, numbers with the stored counter plus one |
| `200`, `outcome: ignored`, `why: closed` | the repository is closed | drops it; checks the repository's visibility |
| `400`, `…/damaged` | body incomplete or not matching its digest | sends the same request again, three times at most |
| `401`, `WWW-Authenticate: Bearer` | token not accepted | stops all sending, reads its token again, tries every few minutes, reports |
| `400 …/counter` or `…/end`, `404`, `413`, `415` | the request is wrong or too large | does not repeat it; reports; goes on with other documents |
| `403`, `405`, or any `4xx` not in the service's form | turned away before the service | the same |
| `408`, `429`, `5xx`, time-out (60 s), lost connection | outcome unknown | repeats the same request |

An answer about a document holds `outcome`, `why` when ignored, `state` (`live`, `ended`, `expired`, `unknown`),
`counter`, `sha256` of the stored decoded document (`alive` may also say `closed`), and `reason` when ended. One about a
repository holds `outcome`, `why`, `counter` and `closed`. Errors are
[problem documents](https://www.rfc-editor.org/rfc/rfc9457) (RFC 9457) whose `type` ends as shown.

The service checks the token, the address's form, the counter, the digest, the coding and a size limit (16 MB after
decoding, about six times the largest document, against a compressed bomb). It never parses a board.

**Fallback, if the hosting turns the plain form away.** The same addresses with `POST`: a document as
`multipart/form-data` with one file part that holds the gzip bytes and no `Content-Encoding`; an end or a repository
change as a `POST` with an empty body and the headers above (with `Board-Repository: closed` or `open`). Finding 10
and 11 allow this under default rules. One form is chosen before the sender is written, and both implementations take
that one.

### The counter

The sender makes it: **the counter the service last reported for the key, plus one, taken before the data is read.**
"Reported" means an answer or the list, never the sender's own unanswered number. A document never seen has 0. The
number is frozen with the bytes through every repeat. A repository's closure has a counter of its own. A sender without
memory asks `GET {base}/documents`, then reads the data, then sends what differs.

| Case | Outcome |
|---|---|
| the same update twice | `same` |
| two in the wrong order | the higher is stored, the lower is `ignored older` |
| restarted, remembers nothing | asks first; a write of counter 1 over a later one is `ignored` and tells it the number |
| two senders with different clocks | no effect: no clock is used |
| two senders take one number | the first is stored; the second is `ignored taken`, reads again, sends one higher |
| an update arrives after its board ended | its number is at most the end's: `ignored` |
| work taken up again | the sender has read the end's number, so its write is higher: stored |
| one of several documents fails | the others stand; the failed one is repeated or reported |
| the service lost its records | the next write is stored; `alive` answers `unknown` and the sender sends everything |

### One change that touches several documents

1. Have a reported counter for every document the change can touch.
2. Read the data at one commit. Judge it, trim it, compress it, give each document its counter.
3. Send one after the other: the issue's board, the tracking issues' boards from the nearest upward, the repository's
   board, the organization's. An upper board then never points to a lower one that is not there yet.
4. A request with an unknown outcome is repeated: after 1 s, doubling to 60 s, each wait chosen at random up to that
   value, honouring `Retry-After`. It goes on until answered or until a newer version of that board replaces it. A
   replaced request may still arrive, so the sender asks for the counter before it numbers the newer version.
5. A document that is turned away is given up for that version only. The rest are sent. The next version is tried.
6. After three `ignored` in a row for one key, wait as for a failure: two senders are at work.

Nothing is queued across restarts. The list and the repository's data are enough to rebuild what has to be sent.

### A running board that has not changed

Every 300 s the sender posts to `alive` each running board whose newest version the service has confirmed. A board
whose newest version cannot be delivered is left out, so that it does not look current. The answer carries
`everySeconds` (300), `silentAfterSeconds` (900) and each board's `state` and `counter`. The service notes the time, by
its own clock, only where the named counter is the stored one. Anything else (`unknown`, `expired`, another counter)
makes the sender read the data again and, if the work still runs, send it with the stored counter plus one. Readers get the noted time and call
a board silent after 900 s. Both values are proposals; the service states them, so they change without the sender.

### How a live board ends

| Case | The sender, in order | The service |
|---|---|---|
| landed | sends the final documents, the whole data; waits until the committed copy on the site shows the same state; `DELETE`, `landed` | removes the bytes, keeps counter and reason |
| given up | sends the upper boards without it or showing it closed; `DELETE`, `given-up` | the same |
| repository private | closes the repository first; then sends the organization's board and other repositories' boards without it | removes every document under it at once |

A repository's or the organization's live board ends the same way once nothing under it runs and its committed copy is
current. The sender checks each repository's visibility at every start and before every `alive`.

**What nobody withdraws** is marked silent after 900 s. After seven days unheard the service removes its bytes and sets
it to `expired`, keeping the counter. A sender that returns sends one number higher. Seven days is a proposal. Work
that waits long on a person stays, because the sender goes on naming it.

### Replacing the token

The service holds the SHA-256 of up to two tokens in a file outside the served folder and reads it again when it
changes. A token is at least 32 random bytes. To replace one: add the new hash; change the sender's secret; see in an
answer that the new one is used (a `Board-Token: 1` or `2` answer header); remove the old hash. Nothing stops at any
step. The header's value is never logged.

### What the service keeps

For each document: key, state, counter, the reason when ended, SHA-256 and size of the decoded document, the bytes
while live, and the times of arrival and last mention by the service's clock. For each repository ever closed: name,
counter, state. Records are never deleted; bytes are. Bytes are written first, under a name from their hash, and the
record is then replaced by a rename, so that the two never disagree.

### Cases both implementations must pass

A service written for this trial passed them over HTTP. `A`, `B`, `C` are documents; `live@3(C)` is state, counter and
document held. They belong in one data file that the tests of both implementations read.

| Before | Request | Answer | After |
|---|---|---|---|
| none | PUT 1 A | 201 stored | live@1(A) |
| live@1(A) | PUT 1 A | 200 same | live@1(A) |
| live@1(A) | PUT 1 A, compressed differently | 200 same | live@1(A) |
| live@1(A) | PUT 1 B | 200 ignored taken | live@1(A) |
| live@1(A) | PUT 3 C | 200 stored | live@3(C) |
| live@3(C) | PUT 2 B | 200 ignored older | live@3(C) |
| live@3(C) | PUT 4 with a wrong digest | 400 damaged | live@3(C) |
| live@3(C) | PUT 4 with no token, or a wrong one | 401 | live@3(C) |
| live@3(C) | PUT to a key with `%2e%2e%2f` in it | 404 | live@3(C) |
| live@3(C) | PUT `1e3` | 400 counter | live@3(C) |
| live@3(C) | DELETE 4 given-up | 200 stored | ended@4 |
| ended@4 | DELETE 4 given-up | 200 same | ended@4 |
| ended@4 | PUT 4 C, then PUT 3 C | 200 ignored taken, then older | ended@4 |
| ended@4 | PUT 5 A | 201 stored | live@5(A) |
| live@5(A) | DELETE 4 given-up | 200 ignored older | live@5(A) |
| none | DELETE 1 landed | 200 stored | ended@1 |
| live@5(A), 7 days unheard | (time passes) | | expired@5 |
| expired@5 | PUT 5 A | 200 ignored taken | expired@5 |
| expired@5 | PUT 6 A | 201 stored | live@6(A) |
| live@6(A), repository open | DELETE repository 1 | 200 stored | ended@7 (private), closed@1 |
| closed@1, ended@7 or none | PUT 9 B, or PUT 1 B | 200 ignored closed | unchanged |
| closed@1 | PUT repository 1, then 2 | 200 ignored taken, then stored | open@2 |
| ended@7, open@2 | PUT 7 C, sent before the closure | 200 ignored taken | ended@7 |
| ended@7, open@2 | PUT 8 B | 201 stored | live@8(B) |
| live@8 | alive naming counter 7 | `live@8`, time not noted | live@8 |
| live, ended, never seen | alive naming all three | `live`, `ended`, `unknown` | time noted for the live one |
| tokens old and new | GET with each, then old removed | 200, 200, then 401 and 200 | |

A closure raises each closed document's counter by one, so that a write numbered before it cannot land after a
reopening, unless it is the first write of a document the service had never seen.
The `Board-Token` header and the fallback form were not part of the trial.

### In Kotlin

`shared` would hold the wire forms beside `ApiRoutes` and `ApiJson`: value classes `DocumentKey` (refuses a string that
is no key) and `Counter(Long)`; the enums `Outcome`, `IgnoredBecause`, `DocumentState` and `EndReason`; serializable
data classes `WriteAnswer`, `DocumentStatus`, `RepositoryStatus`, `Listing`, `AliveRequest`, `AliveAnswer` and
`Problem`; and the route and header names. A sealed type would be decoration for the answers, whose fields are the same
whatever the outcome. It fits the server's record (`Live`, `Ended`, `Expired`), with one pure function from a record and
a write to a decision. That, storage, the token check (Ktor's `bearer` provider), a `Mutex` for each key and an atomic
file move stay in `server`.

### What it takes, by repository

| Work | Repository | Needs first |
|---|---|---|
| Try the hosting: `PUT`, `DELETE`, a gzip body, the `Authorization` header, a 2.58 MB document, a document whose text looks like an attack | `OrganizationPage` | a Node.js application on the account |
| Write the interface's description and the cases as a data file | `OrganizationPage` | the trial, which picks the form |
| The Node.js service and its tests against the cases; token file; storage outside the served folder | `OrganizationPage` | the description; where the application keeps files |
| The shared types, routes and the same cases in Ktor | `OrganizationPage` | the Kotlin server's turn |
| Nothing for the interface itself; the key form is reused | `.dashboards` | |
| The sender of board updates, written from the description | outside these repositories | the description; a source that meets finding 9 |

## Load-bearing claims

1. "Idempotent methods are distinguished because the request can be repeated automatically if a communication failure
   occurs before the client is able to read the server's response."
   [RFC 9110 §9.2.2](https://www.rfc-editor.org/rfc/rfc9110#section-9.2.2), June 2022.
2. "An origin server MUST use the strong comparison function when comparing entity tags for If-Match".
   [RFC 9110 §13.1.1](https://www.rfc-editor.org/rfc/rfc9110#section-13.1.1), June 2022.
3. "For example, if versioning were being used and the representation being PUT included changes to a resource that
   conflict with those made by an earlier (third-party) request, the origin server might use a 409 response".
   [RFC 9110 §15.5.10](https://www.rfc-editor.org/rfc/rfc9110#section-15.5.10), June 2022.
4. "If the target resource does not have a current representation and the PUT successfully creates one, then the origin
   server MUST inform the user agent by sending a 201 (Created) response."
   [RFC 9110 §9.3.4](https://www.rfc-editor.org/rfc/rfc9110#section-9.3.4), June 2022.
5. "content received in a DELETE request has no generally defined semantics".
   [RFC 9110 §9.3.5](https://www.rfc-editor.org/rfc/rfc9110#section-9.3.5), June 2022.
6. "PATCH is neither safe nor idempotent". [RFC 5789 §2](https://www.rfc-editor.org/rfc/rfc5789#section-2), March 2010.
7. "This design means that merge patch documents are suitable for describing modifications to JSON documents that
   primarily use objects for their structure and do not make use of explicit null values."
   [RFC 7396 §1](https://www.rfc-editor.org/rfc/rfc7396#section-1), October 2014.
8. "The Content-Digest HTTP field can be used in requests and responses to communicate digests that are calculated using
   a hashing algorithm applied to the actual message content".
   [RFC 9530 §2](https://www.rfc-editor.org/rfc/rfc9530#section-2), February 2024.
9. "Bearer tokens SHOULD NOT be passed in page URLs".
   [RFC 6750 §5.3](https://www.rfc-editor.org/rfc/rfc6750#section-5.3), October 2012.
10. "This document defines a \"problem detail\" to carry machine-readable details of errors in HTTP response content".
    [RFC 9457](https://www.rfc-editor.org/rfc/rfc9457), July 2023.
11. "When using the external version type, the system checks to see if the version number passed to the index request is
    greater than the version of the currently stored document."
    [Elasticsearch Index API](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-index_.html), 8.19.
12. "The length of time for which a deleted document’s version remains available is determined by the index.gc_deletes
    index setting and defaults to 60 seconds."
    [Delete API](https://www.elastic.co/guide/en/elasticsearch/reference/8.19/docs-delete.html), 8.19.
13. "In the event that the resource has changed (the `resourceVersion` the client provided is stale), the API server
    returns a `409 Conflict` error response."
    [API Concepts](https://kubernetes.io/docs/reference/using-api/api-concepts/), read 29 December 2026.
14. "Bumps up the epoch of the PID, so that the any previous zombie instance of the producer is fenced off and cannot
    move forward with its transaction."
    [KIP-98](https://cwiki.apache.org/confluence/display/KAFKA/KIP-98+-+Exactly+Once+Delivery+and+Transactional+Messaging),
    read 29 December 2026.
15. "The Pushgateway never forgets series pushed to it and will expose them to Prometheus forever unless those series are
    manually deleted". [When to use the Pushgateway](https://prometheus.io/docs/practices/pushing/), Prometheus
    documentation, read 29 December 2026.
16. "setvar:'tx.allowed_methods=|GET| |HEAD| |POST| |OPTIONS|'"
    [REQUEST-901](https://github.com/coreruleset/coreruleset/blob/v4.32.0/rules/REQUEST-901-INITIALIZATION.conf), CRS v4.32.0.
17. "setvar:'tx.restricted_headers_basic=/content-encoding/ /proxy/ /lock-token/ /content-range/ /if/
    /x-http-method-override/ /x-http-method/ /x-method-override/ /x-middleware-subrequest/ /expect/'" Same file and
    version.
18. "setvar:'tx.allowed_request_content_type=|application/x-www-form-urlencoded| |multipart/form-data| |text/xml|
    |application/xml| |application/soap+xml| |application/json|'" Same file and version.
19. "If you support file uploads then the value given on the first line has to be as large as the largest file you are
    willing to accept. The second value refers to the size of data, with files excluded." With
    "SecRequestBodyNoFilesLimit 131072".
    [modsecurity.conf-recommended](https://github.com/owasp-modsecurity/ModSecurity/blob/v3.0.14/modsecurity.conf-recommended), v3.0.14.
20. "SecRule REQBODY_ERROR \"!@eq 0\" \"id:'200002', phase:2,t:none,log,deny,status:400,msg:'Failed to parse request
    body.'", followed by its log fields. Same file and version.
21. "This function compares the underlying bytes that represent the given `ArrayBuffer`, `TypedArray`, or `DataView`
    instances using a constant-time algorithm." [Node crypto](https://github.com/nodejs/node/blob/v22.22.0/doc/api/crypto.md), v22.22.0.
22. "All bytes in digesta are examined to determine equality. The calculation time depends only on the length of
    digesta."
    [MessageDigest.isEqual](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/security/MessageDigest.html), Java 21.
23. "The reason it is a list, and not just one signature is to support zero downtime secret rotation."
    [Standard Webhooks](https://github.com/standard-webhooks/standard-webhooks/blob/main/spec/standard-webhooks.md), `main`, read 29 December 2026.
    It speaks of the secrets that sign webhooks; two accepted bearer tokens are the same idea applied to another case.
24. "The HTTP Idempotency-Key request header field can be used to make non-idempotent HTTP methods such as POST or PATCH
    fault-tolerant." [draft-09](https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/), expires 25 May 2027.
25. "cache-control: max-age=300", the answer header of
    [a raw file by branch name](https://raw.githubusercontent.com/SpartanLaboratories/OrganizationPage/main/docs/plans/board.json),
    29 December 2026.

## Gaps

- **What the hosting lets through** is unknown: whether a web firewall runs, with which rules, and whether `PUT`,
  `DELETE`, a `Content-Encoding` header and the `Authorization` header reach the application. It picks the form of the
  interface. Neither form was tried against a firewall. If the fallback's file part is read by a rule after all, an
  update could still be refused for its text.
- **Where the sender reads a board's data** is not fixed. The counter rule needs a later read never to return older
  data. If board writers hand documents to the sender instead, the sender has to keep each board's documents in the
  order its writer made them, and two senders fed that way are not covered.
- **A private repository is noticed only by the sender.** While the sender is down, live documents of a repository that
  has just become private stay readable, for up to seven days. The service does not ask GitHub, so only a person with
  access to the host can remove them sooner.
- **Today's pages order by the data's own times**, not by the counter. Readers would need the counter for the two to
  agree. How pages and the index take it is open here.
- **How many processes of the application run** decides whether a lock inside one process is enough.
- **300 s, 900 s, seven days, 60 s and 16 MB** are proposals with no measurement behind them.
- **The data's own times** were compared only in committed versions. Versions between commits were not available.
