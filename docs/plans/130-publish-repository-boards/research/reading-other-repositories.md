# Reading each listed repository at one commit

## Question

How does a workflow read what each of 14 listed public repositories holds under `docs/plans/` and
`docs/dashboards/`, at one commit, and tell a repository that is private or gone (its copy is
removed) from one GitHub could not answer for (its copy stays and the run fails)?

Requirements an answer must meet:

- no new key or password, and only what anyone can read is copied;
- runs on GitHub-hosted `ubuntu-24.04` runners, a start at each landing and two timed checks an hour;
- the two folders whole, byte for byte, and nothing else, and a cheap "nothing changed" answer;
- a repository that was renamed or moved keeps its last copy, not refreshed, while the public can read
  it at its new place, and nothing is copied from the new place by itself;
- one that GitHub has blocked loses its copy and gets it back once GitHub opens it again;
- a file that Git LFS keeps elsewhere counts as a refused file.

## Bottom line

- **Use two doors, both with the run's own `GITHUB_TOKEN`.** The REST API (no redirect following)
  says whether the listed name is still a public repository under that owner. Git over HTTPS reads the
  head commit and fetches the files. The token reads this repository and public ones, never another
  private one, so what it can fetch elsewhere anyone can read.
- **Not git without a credential.** Since 19 October 2026 GitHub may for a time refuse anonymous
  clones and fetches of public repositories. An anonymous refusal therefore does not show that a
  repository is private. Git with the run's token is not affected.
- **Git alone is not enough.** GitHub serves the git endpoints of a renamed or transferred repository
  at the old address with `200`; only the API and web pages redirect. A git-only workflow would copy a
  moved repository, whoever owns it now, and report success.
- **Remove a copy only on a refusal seen at both doors:** the API answers `404`, or says that the
  repository is blocked, and git refuses too, three times five minutes apart, while another public
  repository answers normally at both doors each time. Everything else keeps the copy and fails the
  run. GitHub has wrongly answered "not found" in at least three incidents, in two of them to git, so a
  wrong removal stays possible. It loses nothing: the failed run names it, and the next good run puts
  the copy back.
- **Detect "unchanged" in two steps:** compare the head commit (`git ls-remote`, one request); if it
  moved, fetch that commit with `--depth=1 --filter=blob:none` and compare the tree ids of the two
  folders. On one listed repository this fetch took 0.2 s and 84 KB; its 235 files then took 2.2 s.
- **Write the files with `git ls-tree` and `git cat-file blob`, not with a checkout or an archive.**
  Checkout and archive obey the source repository's `.gitattributes`; `cat-file blob` returns the
  committed bytes. Refuse symbolic links, submodules and Git LFS pointers from the tree listing,
  before anything is written.
- **A check costs one API call and one `ls-remote` per repository.** The token's 1,000 API requests an
  hour allow about 70 checks of 14 repositories. Anonymous API calls (60 an hour per runner IP
  address) are not usable.

## Findings

Evidence tiers: **consensus** (specification or official documentation, or several independent
sources), **common practice** (what mature code does), **one source**. "Observed" means a request or
run made on 29 December 2026. Observed git traffic passed through an intercepting proxy, which limits
what it proves (see Gaps).

### What each door answers

| State | REST `GET /repos/{o}/{r}` with `GITHUB_TOKEN` | Git over HTTPS (`info/refs`; `git ls-remote`), with no credential unless said | Archive of a commit (`codeload`) | `actions/checkout` |
|---|---|---|---|---|
| Public | `200`, `visibility: "public"` (documented) | `200`; exit 0 (observed) | `200` (observed) | succeeds |
| Public, while GitHub asks for authentication | `200` (API traffic is not affected, documented) | refused, with a message that authentication is required; with the run's token as usual (documented) | not established | succeeds |
| Private | `404` (documented) | `401`; exit 128, `could not read Username` (observed for a missing name; no source for a private one). With the run's token: exit 128, `repository '…' not found` ([one report](https://github.com/actions/checkout/issues/799)) | `404` (observed for a missing name) | step fails |
| Internal | expected `404`, or `200` with `visibility: "internal"`; not established | as private | as private | not established |
| Missing | `404` (documented) | `401`, body `Repository not found.`; exit 128 (observed) | `404` (observed) | step fails |
| Renamed or transferred | `301` (documented) | **`200` at the old address, no redirect** (observed; one independent source) | `200` by commit id from `codeload`; `301` from `github.com/<o>/<r>/archive/…` (observed) | expected to succeed, following the move silently |
| Empty | expected `200` | `200`, only a zero-id `capabilities^{}` line; exit 0 with no output, exit 2 with `--exit-code` (observed on `.scripts`) | not established | not established |
| Blocked by GitHub | `451`, `Repository access blocked`, for a legal block; `403` with the same message for another block (one report) | `403`; exit 128, after a line `remote: Repository unavailable due to DMCA takedown.` or `remote: Access to this repository has been disabled by GitHub staff.` (one report each, 2026) | not established | step fails |
| GitHub `5xx` | `5xx` | exit 128, `The requested URL returned error: 503` (local stub) | `5xx` | step fails |
| Time-out | curl exit 28 with `--max-time`; GitHub ends a request after 10 s with a server error | exit 128, `Operation too slow`, only when `http.lowSpeedLimit`/`Time` are set (local stub) | curl exit 28 | step fails |
| Secondary limit | `403` or `429`, message, sometimes `retry-after` (documented) | `429`; exit 128 (source, local stub) | `429` expected | step fails |
| Hourly limit used up | `403` or `429`, `x-ratelimit-remaining: 0` (documented) | no published number; `429` | not established | step fails |

Indistinguishable: **private and missing** (by design, at every door; both mean "remove", so this does
not matter), **a wrong `404` during a GitHub fault and a real one**, and, without a credential, **a
private repository and a public one that GitHub asks authentication for**. An internal repository looks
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
- GitHub's documentation says git commands on a transferred repository "will redirect to the new
  repository location"
  ([transferring](https://docs.github.com/en/repositories/creating-and-managing-repositories/transferring-a-repository)),
  which does not say how. What was seen is no HTTP redirect: `facebook/jest`, `twitter/bootstrap`,
  `zeit/next.js` and `atom/electron` answered `info/refs` with `200` and no `Location`, while
  `github.com/facebook/jest/archive/…` answered `301` to `jestjs/jest`. A maintainer of
  [LiteLDev/lip](https://github.com/LiteLDev/lip/commit/46d72ccf0f12c181037faec02f7b065445f8f1a4)
  reports the same for `info/refs` against the web page (November 2026). `http.followRedirects`
  therefore protects nothing here. The API and the web page show a move; git does not.
- What to compare: the API's `full_name` with the listed `owner/name`, ignoring case (GitHub names
  are not case sensitive).
- The API's `301` names the new place in `Location`. One more request there, with the same token, says
  whether the public can read the repository at its new place and what it is called.
- The redirect disappears when a new repository takes the old name. The listed name then answers
  normally with different content. Recording the numeric `id` beside each copy would expose this; with
  both listed owners being the organization's own, it is not a boundary worth failing on.

### False "not found"

*Consensus for two incidents (GitHub's own reports), one source for the third.*

| When | What answered wrongly | How long, how widely |
|---|---|---|
| [3 November 2023](https://www.githubstatus.com/incidents/xb30mby9fs5x) | pages returned `404`; API requests and git operations were degraded too | 26 minutes; a fault in GitHub's authorization service |
| [27 October 2026](https://www.githubstatus.com/incidents/dnslv7xdl4fj) | API and git requests made with GitHub App tokens, a workflow's own token not among them | 66 minutes; 1.24% of the git operations on average, 2.49% at worst |
| [22 May 2020](https://github.com/actions/checkout/issues/254) | git said `repository '…' not found`, with the run's own token, of the repository the workflow ran in | one report, on the day of [a database incident of five hours](https://github.blog/news-insights/company-news/introducing-the-github-availability-report/) whose own account mentions no `404` |

So one fault can reach the API and git together, and it can be broad or touch one request in a
hundred. Three measures on the removal path answer that, and cost nothing on any other run:

- **Both doors.** Git is asked as well. A fault limited to one of them removes nothing.
- **Three rounds, five minutes apart.** A scattered fault does not hit the same repository each time.
- **A repository that must answer.** In every round another public repository is asked at both doors
  with the same token. If it does not answer normally, the fault is GitHub's.

A fault that holds on to one repository for more than ten minutes still gets through. Such a removal
is named by a failed run and mended by the next good one, because the files are in the repository.
Waiting for a second *run* before removing would guard a little better and cost more: timed runs can be
hours apart, and until then the pages of a repository that has become private would stay public.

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
- Since 19 October 2026 GitHub may refuse anonymous clones and fetches of public repositories for as
  long as unusual traffic lasts, and it advises workflows to use their `GITHUB_TOKEN`
  ([changelog](https://github.blog/changelog/2026-10-19-some-git-over-https-may-temporarily-require-authentication/)).
  Hosted runners share their addresses with strangers, so this workflow would be a likely one to meet
  it.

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

# the run's own token, sent to github.com only; never in an address, a file or an argument
basic="$(printf 'x-access-token:%s' "$GITHUB_TOKEN" | base64 -w0)"; echo "::add-mask::$basic"
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=http.https://github.com/.extraheader
export GIT_CONFIG_VALUE_0="AUTHORIZATION: basic $basic"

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

- The batch fetch is the one git itself issues for missing objects, with the same options
  ([`promisor-remote.c`, `fetch_objects`](https://github.com/git/git/blob/v2.56.1/promisor-remote.c)).
  Without it, each `cat-file` fetches one blob by itself. `GIT_NO_LAZY_FETCH=1` turns a missed blob
  into an error.
- A fetch that failed can leave objects behind, and a later fetch into the same folder can then succeed
  although `fetch.fsckObjects` had refused them
  ([transfer.fsckObjects](https://github.com/git/git/blob/v2.56.1/Documentation/config/transfer.adoc)).
  Try again in a new, empty folder.
- The header is the one `actions/checkout` sends
  ([`git-auth-helper.ts`](https://github.com/actions/checkout/blob/v6.0.0/src/git-auth-helper.ts)).
  Tried with git 2.43.0 against a local server, it went only to the named address. GitHub asks that a
  secret's [encoded form be registered as a secret too](https://docs.github.com/en/actions/reference/security/secure-use),
  hence the mask.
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

*Inference from the access rules; not tested.* The run's token cannot read another private repository,
so a fetch of one that has turned private is refused and no content arrives after the change. Content
already fetched was public when fetched. That closes the gap for reading, not for publishing: repeat
the API check for each repository about to be uploaded, immediately before uploading, and drop one that
is no longer public. After that, a change stays unnoticed until the next run. The one private
repository the token could read is this one itself, and there the API's `private` decides. A token that
could read other private repositories would remove this protection, which is a reason not to give the
workflow a broader one later.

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
- **Taking an anonymous refusal for "private".** Since October 2026 it can be GitHub asking for
  authentication for a public repository.
- **Treating "git succeeded" as "the listed repository exists".** It also succeeds for a moved one.
- **Reading any non-`200` as "gone".** A rate limit or a fault would delete the published boards. Make
  removal the case that needs positive proof, and "unknown" the default branch of the decision.
- **Scraping git's messages.** They changed for `429` between 2.43 and 2.56.
- **Waiting for ever.** Git applies no overall time limit by default. Set the low-speed pair, wrap git
  commands in `timeout`, and give `curl` `--max-time`.
- **Lazy fetching one blob at a time** in a blobless clone, triggered by any command that needs a
  blob's content or size.
- **Another credential changing the answer.** Run git outside this repository's checkout with system
  and global configuration off, so that the run's token is the only credential in play. A token that
  can read other private repositories would copy them to a public site.
- **Building paths from the list unchecked.** Accept owners matching `[A-Za-z0-9-]+` and names
  matching `[A-Za-z0-9._-]+` other than `.` and `..` (`.dashboards` and `.scripts` are real names).
  `/boards/<repository>/` carries no owner, so refuse two listed repositories whose names are equal
  ignoring case.
- **A list read only in part.** `board.json` holds 10 repositories in `repositories` and 4 in
  `organizations[].repositories`.

## Recommendation for this repo

Decide each repository's state in this order, and copy only from the first row. Both doors are asked
with the run's token.

| API answer | Git | State | Effect |
|---|---|---|---|
| `200`, `full_name` matches ignoring case, `private` is `false`, `visibility` is `public` or absent, not `disabled` | `ls-remote` succeeds | **public** | copy; an empty repository or missing folders mean an empty copy |
| `200`, `private` is `true` (possible for this repository only) | not asked | **private** | remove |
| `301`, or `200` with another `full_name`; the new place answers as **public** | not asked | **moved** | keep the copy as it is; fail the run, naming the new place |
| `404`, here or at the new place | `info/refs` answers `401`, `403` or `404` | **private or gone**, once confirmed | remove |
| `451`, or `403` with the message `Repository access blocked` | `info/refs` answers `403` or `451` | **blocked**, once confirmed | remove; fail the run, naming the repository |
| anything else: another `403`, `429`, `5xx`, no response, unreadable JSON, the two doors disagreeing, a failed `ls-remote` or fetch | | **unknown** | keep; fail the run |

- **Confirmed** means seen in three rounds five minutes apart, while in every round another public
  repository answers normally at both doors: another listed one, or `actions/checkout`, which the
  workflow itself uses, when none of them does. It is asked only when there is a copy to remove.
- `visibility` is optional in GitHub's description of the answer, while `full_name`, `private` and
  `disabled` are always there, so its absence says nothing.
- A copy that was removed returns by itself, because a repository that answers as **public** again is
  copied like any other.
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
  `sealed interface` (`Public(head)`, `Moved(place)`, `Gone(reason)`, `Blocked(notice)`,
  `Unknown(reason)`) returned by a pure function of the two answers.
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
   So the API or the web page shows a move, and git does not.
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
    [rest-api-description issue 3314](https://github.com/github/rest-api-description/issues/3314), opened January 2024,
    and [GitHub's announcement of the status](https://developer.github.com/changes/2016-03-17-the-451-status-code-is-now-supported/).
    Another block has answered `403` with the same message and a `block` object whose `reason` is
    `unavailable` ([PyGithub issue 1015](https://github.com/PyGithub/PyGithub/issues/1015), January 2019, one report).
20. "During periods of unusual traffic, GitHub may temporarily require authentication for some clones
    and fetches of public repositories over HTTPS", and among what is unaffected: "Authenticated Git
    operations over HTTPS".
    [Changelog](https://github.blog/changelog/2026-10-19-some-git-over-https-may-temporarily-require-authentication/), 19 October 2026.
21. "`${{ github.token }}` is scoped to the current repository, so if you want to checkout a different
    repository that is private you will need to provide your own PAT." The same file checks out another
    public repository with the default token.
    [actions/checkout](https://github.com/actions/checkout/blob/v6.0.0/README.md), v6.0.0.
22. "During this window, authenticated git operations mistakenly returned 404 for 1.24% (2.6x) of
    requests on average and 2.49% (5.3x) at peak."
    [GitHub incident](https://www.githubstatus.com/incidents/dnslv7xdl4fj), 27 October 2026.
23. "This is useful for cases where you want to spawn multiple git commands with a common configuration
    but cannot depend on a configuration file, for example when writing scripts." Said of
    `GIT_CONFIG_COUNT` and the pairs that go with it.
    [git config](https://github.com/git/git/blob/v2.56.1/Documentation/git-config.adoc), v2.56.1.
24. Git on a blocked repository: "remote: Repository unavailable due to DMCA takedown." and "The
    requested URL returned error: 403"
    ([one report](https://github.com/dazacode/vilauncher/issues/282), 1 December 2026); "remote: Access
    to this repository has been disabled by GitHub staff." with the same error
    ([another](https://github.com/orgs/Homebrew/discussions/6883), 7 June 2026).

## Gaps

- **Git redirect behaviour rests on two legs, neither official.** The observed git requests passed
  through a proxy that handles git traffic itself, so they alone do not prove what GitHub sends; the
  independent lip report agrees. The recommendation is safe either way, because the move is detected
  through the API.
- **The API was not called** for any state: its column is from documentation. A first real run shows
  the public answers; a private or moved repository would need a throwaway one to try.
- **What git answers for a private repository** has no official source, with the run's token or without
  one. The rule takes any refusal, so the exact status does not matter.
- **A moved repository whose destination is private**: whether the API answers `301` or `404` is not
  established. Both lead to removal, once confirmed.
- **Blocked repositories**: each answer rests on one report or two, and the bodies may be worded
  differently one day. A block that is not recognised falls under "unknown", which keeps the copy and
  fails the run.
- **Internal repositories**: whether a run's token can see one is not established. `private` and
  `visibility` keep one from being copied either way.
- **How quickly git reflects a change to private** is not documented.
- **The API's answer for an empty repository** was assumed to be `200`.
- **Attribute, submodule and symbolic-link behaviour was not reproduced** in a test repository; it
  rests on git's documentation and source. None of the 14 repositories holds a symbolic link today. A
  test with a fixture repository that carries each hazard would settle it in `workflow-checks`.
- **The fetch sequence ran on git 2.43.0**, not the runner's 2.56.1, on one repository.
- **The run's token was not tried on another repository from a real run.** `actions/checkout` reads
  public ones with it every day, by the same header.
