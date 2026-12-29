# Where a running board's full data is saved

## Question

Where is the whole data of a running board saved at each update, and what becomes of it when the work is given up?

An answer has to meet these:

- it holds the whole data of every update, at 320 to 520 updates a day, and is written within seconds;
- it outlives the computer or cloud machine the work runs on, and the work can be taken up from it elsewhere;
- nothing of it is reachable from the website until there are accounts, and the site can read it once there are;
- the sender of board updates can commit and push, but can neither rewrite nor delete a branch;
- given-up work leaves a record that can be found, and nothing that is taken for work in progress;
- the commit at landing stays the record of a finished board.

## Bottom line

- **Save in a private repository of the organization that holds board data and nothing else**, on one branch, written with `git commit` and `git push`. A visitor can read none of it. The sender needs no new service or account, and the site can later read it with a read-only credential.
- **One commit for each update, at most one push every 10 seconds.** A push is two requests to git and none to the REST API. It carries all commits since the last one, so every update is kept and GitHub's recommended 6 pushes a minute is not passed.
- **Growth is small because git stores differences.** Real board versions cost about 5 KB each. That is about 50 MB a month at 320 updates a day and 80 MB at 520. The 10 GB that GitHub gives as its recommended maximum is 10 to 16 years away, and the 1 GB it calls ideal is 12 to 20 months away.
- **Running work stands under `live/`, given-up work under `given-up/`.** A landed issue's folder is removed from `live/`; history keeps it. Giving up sends one last version with the status `abandoned`, which the library already draws, and moves the folder.
- **Not the work's own branch, and not a public branch.** What is pushed there is public for good. In this repository, every push to a branch other than `main` also starts a CI run.
- **Next best: a private bucket at a storage service** (Cloudflare R2). It keeps the data unreadable too, but adds an account and a secret, and stores a whole copy for every update.

## Findings

How well each is established: **documented** (the maker's own documentation or a specification), **common practice** (seen in mature projects), **one source**, or **measured** (tried on 29 December 2026).

### What the sender's cloud machine allows (documented, read on 29 December 2026)

- Its git proxy "rejects branch deletions and pushes of anything other than a branch, such as a tag" ([cloud environments](https://code.claude.com/docs/en/cloud-environments.md#github-proxy)). So other refs and notes cannot be pushed from there.
- The same proxy serves GitHub API requests only for repositories attached to the cloud session. The documentation does not say whether a `git push` needs the same. The proxy's refusal for a repository that is not attached says that write access comes from attaching it (observed on 29 December 2026). So a data repository most likely has to be attached, and only a trial shows whether the sender can then push to it.
- All other traffic goes through an HTTP/HTTPS proxy. FTP is not among what it carries, so the sender cannot write files to the hosting account itself.
- A paused machine keeps its files and can later be reclaimed. Commits that were not pushed are then lost ([environment expired](https://code.claude.com/docs/en/claude-code-on-the-web.md#environment-expired)).

### GitHub's limits (documented, read on 29 December 2026)

- [Repository limits](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits): 10 GB on disk (a recommended maximum), 2 GB for a push, 100 MB for a file (1 MB recommended), and 6 pushes a minute (recommended).
- [Large files](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github): ideally under 1 GB, under 5 GB strongly recommended. The same page says "Git is not designed to serve as a backup tool". That argues against dumping large changing files into git. These documents are small and textual, and their difference from version to version is small.
- [Rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api): at most 80 content-creating requests a minute and 500 an hour, counted together with actions on the web pages. GitHub's list names REST and GraphQL and does not name git pushes.
- A push to a branch runs the workflow files that the pushed commit holds. `.github/workflows/ci.yml` here runs on `push` with `branches-ignore: main`, so a data commit on a work branch would start a build and a Dokka run. Such runs are on record for branches of 29 December. The library's `ci.yml` runs on pushes to `main` only. A branch with no workflow files starts nothing.

### Writing without a clone (documented)

- With the [git database API](https://docs.github.com/en/rest/git/trees) one update takes three requests, however many documents it touches: a tree with the files' text in it, a commit, and a ref update with `force` off. The last refuses anything but a fast-forward. All three create content, so the hourly limit allows about 166 updates, shared with every other write of the same account.
- The [single-file API](https://docs.github.com/en/rest/repos/contents) takes one request and one commit for each document, needs the old file's hash, and must be used serially. Above 1 MB it has only part of its features; the organization's board is already 1.06 MB.
- `git push` needs a checkout, which may be shallow. It refuses a branch that moved, which keeps two writers apart.

### Refs outside branches

- The API accepts any ref under `refs/` ([refs](https://docs.github.com/en/rest/git/refs)), and notes live in `refs/notes/commits` ([git-notes](https://git-scm.com/docs/git-notes)) (documented). The cloud proxy refuses to push them. Creating them through the REST API instead was not tried, and a design should not lean on it.
- A clone does not fetch them by default, which hides them from a casual reader. It does not keep them private: anyone can list the refs of a public repository.

### Releases, artifacts, caches, packages

- A release holds at most 1,000 files, each under 2 GiB ([releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)). One file for each update fills it in two or three days. Replacing one file instead keeps no history. [Immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases), where on, forbid it.
- Artifacts of a public repository are kept 90 days at most, of a private one 400 ([retention](https://docs.github.com/en/organizations/managing-organization-settings/configuring-the-retention-period-for-github-actions-artifacts-and-logs-in-your-organization)). They are made by workflow runs, which the sender is not.
- A cache unused for 7 days is removed ([caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)). It is not storage.
- The [container registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-container-registry) takes only a classic personal access token from outside a workflow. That is a new, broad secret, for a tool made to hold images.

### Storage services (documented, read on 29 December 2026)

- **R2:** buckets are private by default. It has no object versioning, but `If-Match` and `If-None-Match` on writes. So history means a new key for each update. 10 GB free, then $0.0185 a GB-month from 1 January 2027 ([S3 API](https://developers.cloudflare.com/r2/api/s3/api/), [pricing](https://developers.cloudflare.com/r2/pricing/)).
- **Amazon S3:** versioning and conditional writes ([conditional writes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/conditional-writes.html)).
- **Backblaze B2:** $6.95 a TB-month, first 10 GB free ([pricing](https://www.backblaze.com/pricing.md)). Conditional writes were not established.
- The R2 and S3 hosts are on the cloud machine's default list of allowed domains. Each service needs an account, a payment method or plan, and a key kept somewhere.

### The hosting account

- The sender cannot reach it except over HTTPS, so the live service would have to receive the full data and write it outside the served folder. Then the public host holds everything the public board holds back, one mistake in a path away from being served.
- It is the machine that already holds the live copy. A lost account or a bad upload takes both. It keeps no versions.
- Spaceship's [hosting terms](https://www.spaceship.com/legal/hosting-tos/) say the services "are not intended to be used for data backup or archiving purposes" and forbid using an account as storage for archiving files (**one source**: the page refused a direct read, so this is from a search engine's text of it).
- Kept as a whole compressed copy for each document and update, they would reach 300,000 files in 9 to 14 months and 20 GB in one and a half to two years.

### How fast the data grows (measured, git 2.43.0)

Committed versions were put one commit at a time into new repositories, then packed with `git gc --aggressive` (the made-up set with plain `git gc`). "Push" is the size of a thin pack of one commit against its parent, which is what a push sends.

| Set | Commits | Text written | Loose objects | Packed | Push, mean | Push, largest |
|---|---:|---:|---:|---:|---:|---:|
| Organization's work board, 9 November to 26 December, 102 KB to 1.06 MB | 83 | 49 MB | 7.8 MB | 236 KB | 2.8 KB | 12 KB |
| All 19 committed board files of the two repositories | 164 | 59 MB | 9.9 MB | 817 KB | 5.3 KB | 75 KB |
| 1,000 made-up small updates, 2.2 documents each | 1,000 | 546 MB | 106 MB | 0.89 MB | 0.6 KB | 0.8 KB |

Committed versions lie further apart than live updates do, so 5 KB an update is on the high side. The made-up set is on the low side, because its new text is drawn from one board's words.

| At 30 days a month | 320 a day (9,600) | 520 a day (15,600) |
|---|---:|---:|
| Packed growth at 5.3 KB | 51 MB | 83 MB |
| 1 GB reached after | 20 months | 12 months |
| 10 GB reached after | 16 years | 10 years |
| Whole compressed copies instead, about 79 KB an update | 0.76 GB | 1.2 GB |

The last row is what a store without differences pays. In git it would reach 10 GB in 8 to 13 months, if packing ever failed to find the earlier versions. On the sender's disk, loose objects take about 1 to 1.7 GB a month until git packs them.

### Who can read what

| Place | Who reads the full data | For how long | Verdict |
|---|---|---|---|
| The work's own branch | anyone | for good; a landing that merges the branch puts every data commit in `main` | no |
| Data branch in the same public repository | anyone; every full clone fetches it | for good | no |
| Public data repository | anyone | for good | no |
| **Private data repository** | the organization's owners and security managers always; other members as far as its base permission or an access given to them allows | until removed from outside the cloud | **yes** |
| Other refs or notes, public repository | anyone who lists refs | for good | cannot be pushed |
| Release files, public repository | anyone (a draft release: those with push access) | while the release exists | 1,000 files |
| Private bucket | holders of a key | until deleted | next best |
| Hosting account | whoever has the FTP or panel login, and any fault that serves the folder | while paid for | no |

"For good" is meant strictly. The sender cannot delete a branch. Even a rewrite by a person can leave commits reachable by their hash, in forks and in cached views ([removing data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository)).

## How comparable projects do it

- **Terraform remote state** (common practice). Each state has a `lineage` and a rising `serial`; a write with a lower serial is refused. If the backend cannot be written, Terraform writes the state locally, to be pushed later ([state backends](https://developer.hashicorp.com/terraform/language/state/backends)). The [S3 backend](https://developer.hashicorp.com/terraform/language/backend/s3) advises bucket versioning and locks with `use_lockfile`; its DynamoDB lock is deprecated.
- **Entire CLI 0.10.2**, which saves the state of coding work (one source: [session storage](https://docs.entire.com/guides/checkpoints/checkpoint-storage.md)). It began with one data-only branch, `entire/checkpoints/v1`, offers a separate repository for it, and since 0.10.0 uses a ref per checkpoint so that many writers do not compete for one branch. Here there is one writer, so one branch is enough.
- **Gerrit NoteDb** keeps review state as commits under `refs/changes/…/meta` ([NoteDb](https://gerrit-review.googlesource.com/Documentation/note-db.html)) (documented). Refs work where the server is one's own.
- **Package indexes in git** (one source, an overview of 24 December 2025: [Nesbitt](https://nesbitt.io/2025/12/24/package-managers-keep-using-git-as-a-database.html)). Cargo, Homebrew and CocoaPods moved readers off git when clones and fetches of one large repository became too slow. Their trouble was many readers fetching a large history. A data store here has one writer and few readers, who fetch without history.
- **Generated branches** (one source). [QuantEcon's lecture repository](https://github.com/QuantEcon/lecture-python.myst/issues/647) reached 4.2 GB, 99% from `gh-pages` history (16 October 2025). Built output kept in the repository people work in is what grew.

## Pitfalls and regrets

- **A branch that only grows cannot be trimmed by the sender.** Keep the data in its own repository, so that trimming it, or starting a new one and keeping the old one as an archive, touches no code.
- **A rejected push must never be forced.** Fetch, keep the version with the higher counter for each document, commit and push again.
- **A counter that restarts low silences a board.** The website may hold a counter that never reached the store. A new sender that reads only the store would send lower ones, and the service would ignore them. So a new sender asks the service what it holds and counts on from there. The time of day does not serve in its place: every rule that used the sender's clock failed once two clocks differed ([`write-interface.md`](write-interface.md), finding 7).
- **Saved is not the same as sent.** Success on the website says nothing about the store, and the reverse. The sender reports the two apart.
- **A commit is not saved until it is pushed.**
- **Data is not the whole work.** Code that was not pushed is lost with the machine, whatever is done for the board's data.
- **A private repository does not stop its readers from copying.** Every member with access reads every board in full. The organization's base permission decides whether that is every member, so it is looked at when the repository is made. Later accounts have to be checked by the site, not by who holds its credential.
- **A public store cannot be made private for what has left it.** A repository turned private leaves its [public forks public](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/what-happens-to-forks-when-a-repository-is-deleted-or-changes-visibility).

## Recommendation for this repository

Use a private repository, for example `SpartanLaboratories/board-data`, with one branch and no workflow files. The obvious choice, commits on the work's own branch, is rejected: it publishes what the board holds back, starts CI here at every update, has two writers on one branch, and has no place for the organization's board, which belongs to no work.

**Layout.** Each document stands under the key the boards' addresses already use:

```text
live/<owner>/<repository>/docs/…          newest whole version of each running board and shared board
given-up/<owner>/<repository>/docs/…      the folder of each given-up issue
counters.json                             the last counter of each document
```

An issue given up twice gets a date after the folder's name.

**At each update, in order:**

1. Take the changed documents (one to about five) and give each its next counter.
2. Write them and `counters.json` into the checkout of `board-data`, and commit once. The message names the issue. No request.
3. Push now if the last push is 10 seconds old or more, otherwise at that mark: two HTTPS requests to git, none to the REST API, at most 6 pushes a minute.
4. Send the public version to the website, without waiting for step 3. Its requests belong to the write to the service.

**When one side fails:**

| Fails | The sender |
|---|---|
| The push, website reachable | Still sends to the website, so readers keep following. Keeps the commits, which are its queue, and retries with growing pauses. Reports "not saved since <time>" to whoever sent the update, and treats a long gap as a failure, not a warning. |
| The website, push works | Keeps pushing. When the site answers, sends only the newest version of each document. |
| Both | Commits, retries both. |
| The push is refused because the branch moved | Fetches, keeps the higher counter for each document, commits, pushes. Never forces. |

Until a push succeeds, the data exists only on the machines of the work and of the sender, as it does today.

**Taking up the work on another machine:**

1. Give the machine read access to `board-data`; on a cloud machine, attach the repository.
2. Fetch it without history (`git clone --depth 1`). The download is the current documents only.
3. Read `live/<owner>/<repository>/docs/plans/<issue folder>/plan.json`: its status, step, last time and `branch`. A recent time means that the work may still be running.
4. Fetch and check out that code branch.
5. Copy the issue's documents, and the shared boards, to the same paths in the working copy without committing, and draw the pages with the boards' own scripts.
6. Continue sending. The counters come from what the service reports, as under Pitfalls; `counters.json` says what the last sender used.

**When the work lands:** the commit at landing is the record. Once it is on the default branch, the sender removes the issue's folder from `live/` in one commit. History still holds every version.

**When the work is given up:** this is an act of its own, and it needs only the stored copy, so it works when the machine is gone. The sender writes one last version with the status `abandoned` (the library's `STATUSES` in `plan-board/states.js`), moves the folder to `given-up/`, updates the shared boards and sends all of it to the website. The record is found in `given-up/`, and a closing comment on the issue can name the commit. Nothing there is taken for running work: taking up reads `live/` only, and the document says `abandoned`. A machine that dies with nobody giving the work up leaves it under `live/` with an old time, which a board shows as its age.

**When a repository becomes private:** nothing in `board-data` has to change, because none of it is public. The sender stops sending that repository to the website, and the public copy there is removed by the service's own means.

**A later signed-in reader.** The site holds a credential that may only read the contents of `board-data`. After it has checked the reader, it serves the whole document from its own copy of `live/`. It learns of a new commit from a webhook or a conditional request for the branch head; an authorized request answered `304` does not count against the rate limit. It reads changed files with the [blobs API](https://docs.github.com/en/rest/git/blobs), good to 100 MB. A change is then up to 10 seconds of batching plus this fetch old. The open page follows it as it follows a public board. The sender and the store do not change.

**The next place**, if a private repository cannot be had or written: a private R2 bucket, one compressed object for each document and counter, `If-None-Match: *` on each write, and one "latest" object for each document. A public data repository is not the next place, because publishing cannot be taken back, while moving from private to public later is easy.

**Kotlin.** The sender moves to Kotlin with the boards' scripts. There, the outcome of saving is a sealed type (`Saved`, `Queued`, `Conflict`) kept apart from the outcome of sending, and the push runs in one coroutine that reads the queue, which makes the single writer and the 10-second pace visible in code. Nothing more is needed.

### What it takes, by repository

| Piece | Repository | Needs first |
|---|---|---|
| Create the private repository, and allow the sender to write it | `board-data` (new) | an owner's action on GitHub |
| Trial from a cloud machine: attach, shallow fetch, commit, push, refused non-fast-forward | `board-data` | the repository |
| Saving, the queue, landing, giving up and taking up | the boards' own scripts, kept outside these repositories | the trial, and the write to the service |
| State the status `abandoned` in the definitions, if the contract of a board's data does not yet | `.dashboards` | the definition of a board's data |
| Read `board-data` for signed-in readers | this repository | accounts |

## Load-bearing claims

1. "**Push restrictions**: the proxy rejects branch deletions and pushes of anything other than a branch, such as a tag. It doesn't limit which branches a push can update." [Cloud environments, GitHub proxy](https://code.claude.com/docs/en/cloud-environments.md#github-proxy), read 29 December 2026.
2. "**Repository scope**: the proxy serves GitHub API requests for the repositories attached to the session." Same page and date. **Unclear** for what rests on it: the sentence covers API requests, and no page read says that a `git push` to a second repository works once that repository is attached. A trial decides.
3. "Cloud sessions in Anthropic-hosted environments run behind an HTTP/HTTPS network proxy for security and abuse prevention purposes." [Security proxy](https://code.claude.com/docs/en/cloud-environments.md#security-proxy), 29 December 2026.
4. "**Unpushed commits and file edits**: Before you leave a session that can push to a repository, ask Claude to commit and push work you want to keep." (listed under "Not restored") [Environment expired](https://code.claude.com/docs/en/claude-code-on-the-web.md#environment-expired), 29 December 2026.
5. "**On-disk size**: 10 GB" [Repository limits](https://docs.github.com/en/repositories/creating-and-managing-repositories/repository-limits), 29 December 2026. A recommended maximum, not a hard limit.
6. "**Push rate**: The recommended maximum limit is 6 pushes per minute per repository." Same page and date.
7. "We recommend repositories remain small, ideally less than 1 GB, and less than 5 GB is strongly recommended." [About large files](https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github), 29 December 2026.
8. "In general, no more than 80 content-generating requests per minute and no more than 500 content-generating requests per hour are allowed. [...] Content creation limits include actions taken on the GitHub web interface as well as via the REST API and GraphQL API." [REST rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api), 29 December 2026.
9. "Private repositories are only accessible to you, people you explicitly share access with, and, for organization repositories, certain organization members." [About repositories](https://docs.github.com/en/repositories/creating-and-managing-repositories/about-repositories), 29 December 2026. Those members are the owners, who have [admin access to every repository](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization), the [security managers](https://docs.github.com/en/organizations/managing-peoples-access-to-your-organization-with-roles/roles-in-an-organization), who can read all, and others by the [base permission](https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/setting-base-permissions-for-an-organization) the owners set.
10. "Clones a repository into a newly created directory, creates remote-tracking branches for each branch in the cloned repository" [git-clone](https://git-scm.com/docs/git-clone), 29 December 2026.
11. "Usually, git push refuses to update a remote ref that is not an ancestor of the local ref used to overwrite it." [git-push](https://git-scm.com/docs/git-push), 29 December 2026.
12. "Each workflow run will use the version of the workflow that is present in the associated commit SHA or Git ref of the event." [Workflows](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows), 29 December 2026.
13. "Making a conditional request does not count against your primary rate limit if a `304` response is returned and the request was made while correctly authorized" [REST best practices](https://docs.github.com/en/rest/using-the-rest-api/best-practices-for-using-the-rest-api), 29 December 2026.
14. "This endpoint supports blobs up to 100 megabytes in size." [Git blobs](https://docs.github.com/en/rest/git/blobs), 29 December 2026.
15. "If you only rewrite your history and force push it, the commits with sensitive data may still be accessible elsewhere: In any clones or forks of your repository; Directly via their commit hashes in cached views on GitHub" [Removing sensitive data](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository), 29 December 2026.
16. "Spaceship services are not intended to be used for data backup or archiving purposes." [Hosting terms](https://www.spaceship.com/legal/hosting-tos/), 29 December 2026. **Unclear:** the page answers `403` to a direct read, and only a search engine's text of it shows the sentence.
17. "Up to 1000 release assets may be associated with a single release." [About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases), 29 December 2026.
18. "By default, buckets are never publicly accessible and will always require explicit user permission to enable." [R2 public buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/), 29 December 2026.
19. "The conditional headers on `PutObject` (such as `If-Match` and `If-None-Match`) are evaluated atomically against the committed bucket state" [R2 S3 API](https://developers.cloudflare.com/r2/api/s3/api/), 29 December 2026.
20. "❌ PutBucketVersioning" (in the table of bucket operations, where ❌ marks what is not implemented). Same page and date.

## Gaps

- **Not tried: the sender pushing to a second, private repository from a cloud machine.** The documentation does not say that it works. Whether a repository can be attached to the sender's running cloud session, and pushed to, decides the recommendation.
- **Whether a private repository is acceptable.** The repositories concerned are all public. This one would be private for as long as it holds unlanded boards.
- **What "the whole data" covers.** This answer takes it to be a board's data documents. Progress notes under `docs/plans/.live/`, and documents a board links to that are not yet committed, would be further files: they could stand in the same store, but were not measured.
- **How the documents reach the sender** is not settled here. What never reaches the sender is not saved.
- Whether pushes count towards GitHub's content limits is not said either way. The 6 a minute is advice, and its enforcement is unknown.
- GitHub's own packing was not measured. The figures are of a local repository.
- Whether the cloud proxy lets the REST API create or move refs outside branches, or upload release files, was not tried.
- A full take-up from the store was not rehearsed, and the boards' own scripts were not read for it.
