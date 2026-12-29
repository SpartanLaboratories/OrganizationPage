# Reading each listed repository at one commit

## Question

How does a workflow read what each of 14 listed public repositories holds under `docs/plans/` and
`docs/dashboards/`, at one commit, and tell a repository that is private or gone (its copy is
removed) from one GitHub could not answer for (its copy stays and the run fails)?

Requirements an answer must meet: no new key or password; only what anyone can read is copied; hourly
runs from GitHub-hosted `ubuntu-24.04` runners; the two folders whole, byte for byte, and nothing
else; a cheap "nothing changed" answer.

## Bottom line

- **Use two doors with two jobs.** The REST API with the run's `GITHUB_TOKEN` (no redirect
  following) says whether the listed name is still a public repository under that owner. Git over
  HTTPS with no credential reads the head commit and fetches the files.
- **Git alone is not enough.** GitHub serves the git endpoints of a renamed or transferred repository
  at the old address with `200`; only the API and web pages redirect. A git-only workflow would copy a
  moved repository, whoever owns it now, and report success.
- **Remove a copy only on a definite answer:** API `200` with a visibility other than `public`, a
  `301` or another `full_name` (moved), or API `404` confirmed by an anonymous git `401`/`404`.
  Everything else keeps the copy and fails the run. GitHub has answered `404` wrongly during an
  incident (3 November 2023), and both doors share GitHub's authorization, so the second check reduces
  false removals but cannot exclude them.
- **Detect "unchanged" in two steps:** compare the head commit (`git ls-remote`, one request); if it
  moved, fetch that commit with `--depth=1 --filter=blob:none` and compare the tree ids of the two
  folders. On one listed repository this fetch took 0.2 s and 84 KB; its 235 files then took 2.2 s.
- **Write the files with `git ls-tree` and `git cat-file blob`, not with a checkout or an archive.**
  Checkout and archive obey the source repository's `.gitattributes`; `cat-file blob` returns the
  committed bytes. Refuse symbolic links, submodules and Git LFS pointers from the tree listing,
  before anything is written.
- **28 requests an hour** (one API call and one `ls-remote` per repository) sit far inside the token's
  1,000. Anonymous API calls (60 an hour per runner IP address) are not usable.

## Findings

Evidence tiers: **consensus** (specification or official documentation, or several independent
sources), **common practice** (what mature code does), **one source**. "Observed" means a request or
run made on 29 December 2026. Observed git traffic passed through an intercepting proxy, which limits
what it proves (see Gaps).

### What each door answers

| State | REST `GET /repos/{o}/{r}` with `GITHUB_TOKEN` | Git over HTTPS, anonymous (`info/refs`; `git ls-remote`) | Archive of a commit (`codeload`) | `actions/checkout` |
|---|---|---|---|---|
| Public | `200`, `visibility: "public"` (documented) | `200`; exit 0 (observed) | `200` (observed) | succeeds |
| Private | `404` (documented) | `401`; exit 128, `could not read Username` (observed for a missing name; documented as indistinguishable) | `404` (observed for a missing name) | step fails |
| Internal | expected `404`, or `200` with `visibility: "internal"`; not established | as private | as private | not established |
| Missing | `404` (documented) | `401`, body `Repository not found.`; exit 128 (observed) | `404` (observed) | step fails |
| Renamed or transferred | `301` (documented) | **`200` at the old address, no redirect** (observed; one independent source) | `200` by commit id from `codeload`; `301` from `github.com/<o>/<r>/archive/…` (observed) | expected to succeed, following the move silently |
| Empty | expected `200` | `200`, only a zero-id `capabilities^{}` line; exit 0 with no output, exit 2 with `--exit-code` (observed on `.scripts`) | not established | not established |
| Disabled or blocked | `451` `Repository access blocked` for a legal block (one source); `403` is documented for the endpoint | not established | not established | not established |
| GitHub `5xx` | `5xx` | exit 128, `The requested URL returned error: 503` (local stub) | `5xx` | step fails |
| Time-out | curl exit 28 with `--max-time`; GitHub ends a request after 10 s with a server error | exit 128, `Operation too slow`, only when `http.lowSpeedLimit`/`Time` are set (local stub) | curl exit 28 | step fails |
| Secondary limit | `403` or `429`, message, sometimes `retry-after` (documented) | `429`; exit 128 (source, local stub) | `429` expected | step fails |
| Hourly limit used up | `403` or `429`, `x-ratelimit-remaining: 0` (documented) | no published number; `429` | not established | step fails |

Indistinguishable: **private and missing** (by design, at every door; both mean "remove", so this does
not matter), and **a wrong `404` during a GitHub fault and a real one**. An internal repository looks
like a private one to an anonymous caller.

### Git's exit code does not carry the answer

*Consensus (source and local run), git 2.56.1 and 2.43.0.* Every fatal HTTP failure exits `128`; only
the message differs
([`remote-curl.c`, `discover_refs`](https://github.com/git/git/blob/v2.56.1/remote-curl.c),
[`http.c`, `handle_curl_result`](https://github.com/git/git/blob/v2.56.1/http.c)). Against a local
stub, `301`, `403`, `404`, `410`, `429`, `451`, `500`, `502`, `503`, a dropped connection and a stall
all exited `128`, and `401` gave `could not read Username`. A `429` reads
`rate limited by '…'` in 2.56.1 and `returned error: 429` in 2.43.0, so message matching breaks
across versions. Where a status decides something, ask for it with `curl`:

```bash
curl -sS -o /dev/null -w '%{http_code}' --max-time 30 \
  "https://github.com/$owner/$name.git/info/refs?service=git-upload-pack"
```

### Renamed and moved repositories

*Consensus for the API; observed plus one source for git.*

- The REST API answers a moved repository with a redirect and tells clients to follow it
  ([best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api#follow-redirects)).
  `curl` without `-L` sees the `301`; `gh api` and Octokit-style clients follow it, so with them the
  only sign is `full_name`.
- GitHub's documentation says git commands on a transferred repository "redirect to the new
  repository location"
  ([transferring](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)).
  That redirect is inside GitHub, not an HTTP `301`: `facebook/jest`, `twitter/bootstrap`,
  `zeit/next.js` and `atom/electron` answered `info/refs` with `200` and no `Location`, while
  `github.com/facebook/jest/archive/…` answered `301` to `jestjs/jest`. A maintainer of
  [LiteLDev/lip](https://github.com/LiteLDev/lip/commit/46d72ccf0f12c181037faec02f7b065445f8f1a4)
  reports the same for `info/refs` against the web page (November 2026). `http.followRedirects`
  therefore protects nothing here.
- What to compare: the API's `full_name` with the listed `owner/name`, ignoring case (GitHub names
  are not case sensitive).
- The redirect disappears when a new repository takes the old name. The listed name then answers
  normally with different content. Recording the numeric `id` beside each copy would expose this; with
  both listed owners being the organization's own, it is not a boundary worth failing on.

### False "not found"

*Consensus: one official incident report.* On 3 November 2023 a memory leak in GitHub's authorization
service caused
[pages to return 404 that should not have](https://www.githubstatus.com/incidents/xb30mby9fs5x), with
API requests and git operations among the degraded services, for about half an hour. No other such
incident was found; the status API only returns the latest 50, none of which (30 October to
22 December 2026) mentions a `404`.

A second check through anonymous git costs one request, only on the removal path. It catches a fault
limited to the API or to token-authenticated requests, and a disagreement between the doors. It does
not catch a fault in the shared authorization. A wrong removal is repaired by the next good run.

### Request limits

*Consensus (official documentation, read December 2026).*

- `GITHUB_TOKEN`: 1,000 REST requests an hour per repository, shared by all this repository's runs.
- No token: 60 an hour per originating IP address, which hosted runners share with strangers.
- Exhaustion answers `403` or `429` with `x-ratelimit-remaining: 0`; a secondary limit answers `403`
  or `429` with a message and sometimes `retry-after`. A `403` is therefore never evidence that a
  repository is private.
- Secondary limits allow 100 concurrent requests and 900 points a minute (a `GET` is one point);
  28 sequential requests are far below both.
- A conditional request answered `304` is free when it carries `Authorization`. It is not worth the
  stored state here: 14 calls against 1,000, and a repository's representation changes with ordinary
  activity.
- Anonymous git over HTTPS has had tighter limits since May 2025
  ([changelog](https://github.blog/changelog/2025-05-08-updated-rate-limits-for-unauthenticated-requests/));
  no number is published. A `429` belongs in "GitHub did not answer".

### Noticing that nothing changed

| Way | Cost per repository when the head moved | Verdict |
|---|---|---|
| Head commit only | `git ls-remote` | first filter; changes on every unrelated commit |
| `fetch --depth=1 --filter=blob:none`, then `git ls-tree <commit> -- docs/plans docs/dashboards` | one fetch of commit and trees (84 KB, 0.2 s on `WebTools`, observed) | **use**; the same object store then supplies the files |
| REST `git/trees`: root tree, then `docs` | two API calls | works; adds requests and a second code path |
| `--filter=tree:0` | fewer bytes, then one lazy fetch per tree level | not worth it |

A folder that does not exist gives no line and exit 0 (observed); `git rev-parse <commit>:docs/plans`
would fail instead.

A tree id covers every name, mode and byte below it, so equal ids mean an identical folder. The
comparison also has to cover what turns those folders into the published copy: the generator's version
and the repository list (links between repositories depend on it).

### Fetching the two folders byte for byte

*Consensus (git documentation and source, 2.56.1); the fetch sequence was also run with git 2.43.0.*
The `ubuntu-24.04` image ships git 2.56.1 and Git LFS 3.8.1
([image 20261129.29.1](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md)).

```bash
export GIT_CONFIG_NOSYSTEM=1 GIT_CONFIG_GLOBAL=/dev/null GIT_TERMINAL_PROMPT=0
export GIT_HTTP_LOW_SPEED_LIMIT=1000 GIT_HTTP_LOW_SPEED_TIME=60   # a stall becomes a failure

# head: exit 0 with no HEAD line means an empty repository; non-zero means no answer
git ls-remote "https://github.com/$owner/$name.git" HEAD

git init --quiet --bare "$work"                                    # $work: a new folder outside the checkout
git -C "$work" remote add origin "https://github.com/$owner/$name.git"
git -C "$work" -c fetch.fsckObjects=true fetch --quiet --depth=1 \
  --filter=blob:none --no-tags origin "$head"

git -C "$work" ls-tree "$head" -- docs/plans docs/dashboards        # the two tree ids
git -C "$work" ls-tree -r -z --full-tree "$head" -- docs/plans docs/dashboards   # mode type oid path
# validate every entry, collect the blob ids into oids.txt, then fetch them in one request:
git -C "$work" -c fetch.negotiationAlgorithm=noop fetch --quiet --no-tags \
  --no-write-fetch-head --recurse-submodules=no --filter=blob:none --stdin origin < oids.txt

GIT_NO_LAZY_FETCH=1 git -C "$work" cat-file blob "$oid" > "$dest/$path"
```

- The batch fetch is the one git itself issues for missing objects
  ([`promisor-remote.c`, `fetch_objects`](https://github.com/git/git/blob/v2.56.1/promisor-remote.c)).
  Without it, each `cat-file` fetches one blob by itself. `GIT_NO_LAZY_FETCH=1` turns a missed blob
  into an error.
- Use the commit id from `ls-remote` in every later step. `HEAD` there also names the real default
  branch, so a `defaultBranch` gone stale in the list does no harm.

What could make a copy differ or reach outside, and what this sequence does:

| Hazard | Checkout | Archive | `ls-tree` + `cat-file blob` |
|---|---|---|---|
| `text`, `eol`, `ident`, `working-tree-encoding` | rewrites bytes | rewrites bytes | raw blob, unaffected |
| `filter` | runs a configured driver (on the runner, possibly `lfs`) | same | unaffected |
| `export-ignore`, `export-subst` | unaffected | drops or rewrites files | unaffected |
| Git LFS | pointer, or the object if smudging runs | pointer by default; a repository setting includes objects | the committed pointer: **refuse** a blob starting `version https://git-lfs.github.com/spec/` |
| Submodule | empty folder | empty folder | mode `160000`: **refuse** |
| Symbolic link | created, can point outside | stored as a link | mode `120000`: **refuse**; no link is ever created |
| Names differing only in case | distinct on Linux | distinct on Linux | distinct on the runner and on a Linux host; nothing to do |
| `..`, `.git` in a path | git refuses | extractor-dependent | the script writes the files, so it must check: reject `.`, `..`, `.git` (any case), empty components, backslashes and control characters |

Accept modes `100644` and `100755` only. A checkout could be made exact with overrides in
`$GIT_DIR/info/attributes`, which outranks in-tree files, but `working-tree-encoding` must be left
*unspecified* (`!working-tree-encoding`) there: setting it false makes git die
([`convert.c`, `git_path_check_encoding`](https://github.com/git/git/blob/v2.56.1/convert.c)). Raw
blobs need no such list.

### Between the check and the copy

*Inference from the access rules; not tested.* An anonymous fetch of a repository that has turned
private is refused with `401`, so no content arrives after the change, at either fetch. Content already
fetched was public when fetched. Fetching anonymously therefore closes the gap for reading, not for
publishing: repeat the API check and `ls-remote` for each repository about to be uploaded, immediately
before uploading, and drop one that is no longer public. After that, a change stays unnoticed until the
next run. A token that could read private repositories would remove this protection, which is a reason
not to use `actions/checkout` with a broader token later.

## How comparable projects do it

- **[actions/checkout v6.0.0](https://github.com/actions/checkout/blob/v6.0.0/action.yml)**: inputs
  `repository`, `ref`, `token` (default `github.token`), `sparse-checkout`, `filter`, `lfs` (default
  `false`), `persist-credentials` (default `true`). In
  [`git-source-provider.ts`](https://github.com/actions/checkout/blob/v6.0.0/src/git-source-provider.ts)
  a sparse checkout sets `fetchOptions.filter = 'blob:none'`, the same partial fetch as above. It then
  checks out, so attributes apply; cone mode also writes every file at the top level and directly in
  `docs/`. A `uses:` step cannot be looped, so 14 repositories mean 14 steps or a matrix, and a
  failure carries no private-or-unreachable distinction.
- **[LiteLDev/lip, commit `46d72cc`](https://github.com/LiteLDev/lip/commit/46d72ccf0f12c181037faec02f7b065445f8f1a4)**:
  detects a moved GitHub repository by a `HEAD` of its web page, because git discovery shows no
  redirect. A follow-up
  [commit](https://github.com/LiteLDev/lip/commit/056640c994a3f63f24bbeb4f8a83697f178db24f) treats any
  failure of that question as "not known", never as an answer. The API is the documented form of the
  same question.
- **git itself**: partial clone's on-demand download is a `fetch --stdin --filter=blob:none` of object
  ids, as cited above.

## Pitfalls & regrets

- **Following redirects by habit.** `curl -L`, `gh api` and most HTTP libraries follow the API's
  `301` to whatever owns the repository now.
- **Treating "git succeeded" as "the listed repository exists".** It also succeeds for a moved one.
- **Reading any non-`200` as "gone".** A rate limit or a fault would delete the published boards. Make
  removal the case that needs positive proof, and "unknown" the default branch of the decision.
- **Scraping git's messages.** They changed for `429` between 2.43 and 2.56.
- **Waiting for ever.** Git applies no overall time limit by default. Set the low-speed pair, wrap git
  commands in `timeout`, and give `curl` `--max-time`.
- **Lazy fetching one blob at a time** in a blobless clone, triggered by any command that needs a
  blob's content or size.
- **Leaked credentials changing the answer.** Run git outside this repository's checkout with system
  and global configuration off, so that an anonymous read stays anonymous
  ([checkout v6 keeps the run's token](https://github.com/actions/checkout/blob/v6.0.0/README.md) for
  the checked-out repository).
- **Building paths from the list unchecked.** Accept owners matching `[A-Za-z0-9-]+` and names
  matching `[A-Za-z0-9._-]+` other than `.` and `..` (`.dashboards` and `.scripts` are real names).
  `/boards/<repository>/` carries no owner, so refuse two listed repositories whose names are equal
  ignoring case.
- **A list read only in part.** `board.json` holds 10 repositories in `repositories` and 4 in
  `organizations[].repositories`.

## Recommendation for this repo

Decide each repository's state in this order, and copy only from the first row.

| API answer | Anonymous git | State | Effect |
|---|---|---|---|
| `200`, `full_name` matches, `visibility` is `public`, not `disabled` | `ls-remote` succeeds | **public** | copy; an empty repository or missing folders mean an empty copy |
| `200`, `visibility` not `public` | not asked | **gone** | remove |
| `301`, or `200` with another `full_name` | not asked, never followed | **gone** (moved) | remove; fail the run naming the new location, so the list gets fixed |
| `404` | `info/refs` answers `401` or `404` | **gone** | remove |
| `404` | anything else | **unknown** | keep, fail |
| `401`, `403`, `429`, `451`, `5xx`, no response, disabled, unreadable JSON | not asked | **unknown** | keep, fail |
| `200` public | `ls-remote` or a fetch fails | **unknown** | keep, fail |

- The API call is `curl` without `-L`, `--max-time 30`, `Authorization: Bearer` with `GITHUB_TOKEN`.
  Retry an `unknown` once or twice with a pause, honouring `retry-after`; do not wait out an hourly
  limit inside a run.
- Publish a small state record with the copies: per repository the head commit, the two tree ids and
  a build key (generator version and list). Read it from the live site with a cache-busting query, as
  the documents publish does for `publish-info.json`. If it cannot be read, treat every repository as
  changed. An unchanged head and key end that repository's work after two requests; a moved head with
  equal trees ends it after the tree fetch.
- Keep this part in a shell script run by the workflow, tested from `workflow-checks` with a stubbed
  `curl` (one case per row of the table) as the existing tests run committed workflow steps. A run
  with nothing to publish then needs no Gradle and no Maven download. Kotlin in that path would be
  there only for show; if the logic moves to Kotlin later, the states are a
  `sealed interface` (`Public(head)`, `Gone(reason)`, `Unknown(reason)`) returned by a pure function
  of the two answers.
- Not recommended: `actions/checkout` (not loopable, checks out with attributes, coarse errors); the
  archive (the whole repository, attributes applied, LFS behaviour set by each repository); the API
  for file contents (at least one request per file, 1,152 files, against 1,000 an hour); anonymous API
  (60 an hour on a shared address).

## Load-bearing claims

1. "If you make a request to access a private resource and your request isn't properly authenticated,
   you will receive a `404 Not Found` response. GitHub uses a `404 Not Found` response instead of a
   `403 Forbidden` response to avoid confirming the existence of private repositories."
   [Troubleshooting the REST API](https://docs.github.com/en/rest/using-the-rest-api/troubleshooting-the-rest-api#404-not-found-for-an-existing-resource), read 29 December 2026.
2. "The token's permissions are limited to the repository that contains your workflow."
   [GITHUB_TOKEN](https://docs.github.com/en/actions/concepts/security/github_token), read 29 December 2026.
3. "The rate limit for `GITHUB_TOKEN` is 1,000 requests per hour per repository."
   [Rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), read 29 December 2026.
4. "Unauthenticated requests are associated with the originating IP address, not with the user or
   application that made the request. The primary rate limit for unauthenticated requests is 60
   requests per hour." Same page.
5. "If you exceed a secondary rate limit, you will receive a `403` or `429` response and an error
   message that indicates that you exceeded a secondary rate limit." Same page.
6. "Get a repository" lists the status codes "**200** - OK", "**301** - Moved permanently", "**403** -
   Forbidden", "**404** - Resource not found"; its response includes `full_name`, `visibility`,
   `private`, `disabled` and `id`.
   [Repositories API](https://docs.github.com/en/rest/repos/repos#get-a-repository), read 29 December 2026.
7. "GitHub serves the git endpoints of a transferred repository at its old path (200 for
   https://github.com/LiteLDev/Lepton.git/info/refs) and redirects only the web page".
   [LiteLDev/lip `46d72cc`](https://github.com/LiteLDev/lip/commit/46d72ccf0f12c181037faec02f7b065445f8f1a4), 2 November 2026.
8. "This resulted in a number of pages returning 404’s that should not have." and "The memory leak
   under high load caused pods to crash repeatedly starting at 6:42 PM UTC, failing authorization
   checks."
   [GitHub incident](https://www.githubstatus.com/incidents/xb30mby9fs5x), 3 November 2023.
9. "These changes will apply to operations like cloning repositories over HTTPS, anonymously
   interacting with our REST APIs, and downloading files from raw.githubusercontent.com."
   [Changelog](https://github.blog/changelog/2025-05-08-updated-rate-limits-for-unauthenticated-requests/), 8 May 2025.
10. "Making a conditional request does not count against your primary rate limit if a `304` response
    is returned and the request was made while correctly authorized with an `Authorization` header."
    [Best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api#use-conditional-requests), read 29 December 2026.
11. "`$GIT_DIR/info/attributes` file (which has the highest precedence), `.gitattributes` file in the
    same directory as the path in question, and its parent directories".
    [gitattributes](https://github.com/git/git/blob/v2.56.1/Documentation/gitattributes.adoc), v2.56.1.
12. "Files and directories with the attribute `export-ignore` won't be added to archive files." Same
    file. GitHub's snapshots "are generated by the `git archive` command".
    [Source code archives](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives), read 29 December 2026.
13. "By default, Git LFS objects are not included in these archives, only the pointer files to these
    objects."
    [LFS objects in archives](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/managing-repository-settings/managing-git-lfs-objects-in-archives-of-your-repository), read 29 December 2026.
14. "If `<type>` is specified, the raw (though uncompressed) contents of the `<object>` will be
    returned."
    [git cat-file](https://github.com/git/git/blob/v2.56.1/Documentation/git-cat-file.adoc), v2.56.1.
15. `GIT_NO_LAZY_FETCH`: "Setting this Boolean environment variable to true tells Git not to lazily
    fetch missing objects from the promisor remote on demand."
    [git](https://github.com/git/git/blob/v2.56.1/Documentation/git.adoc), v2.56.1.
16. `--stdin`: "Read refspecs, one per line, from stdin in addition to those provided as arguments."
    [git fetch](https://github.com/git/git/blob/v2.56.1/Documentation/git-fetch.adoc), v2.56.1; and
    git's own on-demand fetch passes `"-c", "fetch.negotiationAlgorithm=noop", "fetch", remote_name,
    "--no-tags", "--no-write-fetch-head", "--recurse-submodules=no"`
    ([`promisor-remote.c`](https://github.com/git/git/blob/v2.56.1/promisor-remote.c)).
17. "When set, the fetch or receive will abort in the case of a malformed object or a link to a
    nonexistent object." and it checks for "potential security issues like the existence of a `.GIT`
    directory".
    [transfer.fsckObjects](https://github.com/git/git/blob/v2.56.1/Documentation/config/transfer.adoc), v2.56.1.
18. "`Git 2.56.1`" in the software list of
    [the Ubuntu 24.04 image](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md), image version 20261129.29.1.
19. A legally blocked repository answers "451 Unavailable For Legal Reasons" with `"message":
    "Repository access blocked"`.
    [rest-api-description issue 3314](https://github.com/github/rest-api-description/issues/3314), opened January 2024 (one source).

## Gaps

- **Git redirect behaviour rests on two legs, neither official.** The observed git requests passed
  through a proxy that handles git traffic itself, so they alone do not prove what GitHub sends; the
  independent lip report agrees. The recommendation is safe either way, because the move is detected
  through the API.
- **The API was not called** for any state: its column is from documentation. A first real run shows
  the public answers; a private or moved repository would need a throwaway one to try.
- **A moved repository whose destination is private**: whether the API answers `301` or `404` is not
  established. Both lead to removal.
- **Disabled and blocked repositories**: what git answers is unknown, and the `403` form of the API
  answer was not confirmed. They fall under "unknown", which keeps a legally blocked repository's copy
  published until a person removes it from the list. Whether that is acceptable is a choice the stated
  rules do not cover.
- **Internal repositories**: whether a run's token can see one is not established. Requiring
  `visibility: "public"` makes the answer irrelevant.
- **How quickly anonymous git reflects a change to private** is not documented.
- **The API's answer for an empty repository** was assumed to be `200`.
- **Attribute, submodule and symbolic-link behaviour was not reproduced** in a test repository; it
  rests on git's documentation and source. None of the 14 repositories holds a symbolic link today. A
  test with a fixture repository that carries each hazard would settle it in `workflow-checks`.
- **The fetch sequence ran on git 2.43.0**, not the runner's 2.56.1, on one repository.
- **Git LFS refusal** is a choice: publishing a pointer in place of a board would be a broken copy, but
  no rule names it as a forbidden file.
