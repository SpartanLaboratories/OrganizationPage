# Keeping downloaded packages between runs, however long the repository is quiet

> **The store this file recommends is not the one the summary recommends.** Here the jobs read what
> `setup-gradle` saves, and the deploy `build` is the job that saves. The
> [summary](README.md#which-mechanism-stores-it) recommends steps of the repository's own with
> `actions/cache` and one workflow that saves. What this file establishes about expiry, scopes,
> permissions and timed runs stands.

## Question

Where can the packages that the three Gradle jobs download be kept so that `main`, topic branches
and pull requests all find them after the repository has been quiet for weeks and through an
outage of npm or Maven Central that outlasts GitHub's 7-day cache expiry? What refreshes the
stored copy, and what keeps it from expiring? The answer must cost nothing for a public
repository, need no secret, account, payment method or new host, add nothing that deploys, and
leave staging, the production gate, the hand-over of built files between jobs and
`publish-docs.yml` as they are.

The 10 GB default, the 7-day expiry, which branches restore what, which events save in the
default branch's scope, and immutability of entries are taken from the
[question list](README.md) and not researched again.

## Bottom line

- **Use GitHub's Actions cache, kept alive by a timed workflow on `main` that only restores
  (option b), run daily.** It is the only option that needs no new permission, secret or host, is
  scoped so that a topic branch or pull request cannot write what `main` reads, and costs nothing.
  Daily means up to five consecutive late or dropped runs still leave the entry inside its 7 days.
  A restore needs neither npm nor Maven Central, so the timed run keeps working through an outage
  of any length.
- **Restores count as access; a lookup that downloads nothing is not documented as one.** GitHub
  defines no "access" anywhere. The repository's own history shows restores by topic-branch and
  pull-request runs keeping a `main` entry alive past 7 days, and the entry gone 7 days after the
  last such restore. `lookup-only` sends the same request as a restore and skips only the
  download, but nothing documents that the server counts it; use a real restore, or test
  `lookup-only` first by reading `last_accessed_at` from the cache list (a read-only call).
- **Nothing keeps a schedule alive for a quiet public repository, and nothing may be added for
  it here.** GitHub switches scheduled workflows off after 60 days without "repository activity"
  (a term it does not define). The documented ways back are a person enabling the workflow or a
  write-permission commit that edits the cron line. Third-party keep-alive tools use a personal
  access token (a secret) or commit to the default branch (which would start the deploy or
  docs-publishing workflows). So the honest ceiling is about 60 days of no activity plus the 7
  days the last entry then lives; after that the first build needs the registries again.
- **`cache-mode` is a useful guard but does not change who can write `main`'s entries.** Pull
  requests (forks included) and topic branches already cannot write the default branch's scope.
  Setting `cache-mode: read` on the jobs that must not save, and on the timed job, makes that
  structural and survives later edits; keep the default (`write`) only on the deploy workflow's
  `build` job. The entries `main` reads can still be changed by anything that runs with write
  access on `main`, and can be evicted by anyone who can make a run save more than 10 GB.
- **Artifacts, release assets, GHCR packages and committed packages are rejected.** Artifacts
  expire 90 days after creation and are not refreshed by use; release assets and GHCR packages
  never expire but need `contents: write` or `packages: write` in a job and form one store that
  every branch's runs could replace; committing a Gradle cache is not workable and committing
  npm archives alone does not cover Maven. Only (d) and (e) have no clock, so only they could
  survive more than 60 quiet days; neither is worth its cost here.
- **The timed job must fail loudly when the entry is missing.** Evictions, deletions and the
  60-day switch-off cannot be prevented, so the design needs a visible signal (a failed run that
  mails the person GitHub notifies for scheduled workflows) and a known end state: the next
  build on `main` that can reach the registries saves a fresh entry.

## Findings

Evidence tiers: **consensus** = GitHub's own documentation or API description (multiple pages
agree or the page is normative); **practice** = what mature projects visibly do; **opinion** =
one source; **inference** = my reasoning from a cited source, stated as such. GitHub's
documentation source was read at `github/docs` commit
[`9fb6558`](https://github.com/github/docs/tree/9fb65586695730468eb620cc391d312f00094793) of
2026-12-11, and the published pages on 2026-12-13.

### F1. What counts as an access that restarts the 7 days

- **Consensus that the 7 days run from last access; no definition of "access".** The
  [dependency caching reference](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/actions/reference/workflows-and-actions/dependency-caching.md)
  says entries "that have not been accessed in over 7 days" are removed and orders eviction by
  "last access date". The cache REST API reports `last_accessed_at` per entry
  ([OpenAPI description](https://github.com/github/rest-api-description/blob/main/descriptions/api.github.com/api.github.com.json),
  schema `actions-cache-list`). No GitHub page lists which operations update it.
- **A restore: strong inference from this repository's runs.** The
  [question list](README.md) records that the entry saved by a `main` deploy on 2026-11-09 07:08
  was restored by the next `main` deploy on 2026-11-22. In those 13 days the deploy workflow ran
  on no `main` push; the runs that could have restored it are the `ci.yml` runs on topic branches
  and pull requests, which came at most 3 days apart until 2026-11-23 00:05. The next run came on
  2026-11-30 15:49, 7.65 days later, and found no entry. That is what "a restore restarts the
  7 days, whatever branch it runs on" predicts, and it is not what "only the saving run's clock
  counts" predicts. (Run lists read with `gh run list` on 2026-12-13; the cache list of the
  repository was empty at that time.) Entries of public repositories that have outlived the 7 days by
  months, and are read every day, show the same ([README](README.md#verification-results)).
- **A restore in a run that then fails: inference.** The client asks for the entry and downloads
  it in one step at the start of the job
  (`restoreCache`, [`@actions/cache` `cache.ts`](https://github.com/actions/toolkit/blob/ffdc20ef9208b774c9a99db718b9b02c64d84e70/packages/cache/src/cache.ts):
  it calls `GetCacheEntryDownloadURL`, then `downloadCache`). A later failing build step cannot
  undo a request already answered, so a timed run that restores and then fails to download
  anything still refreshes. No GitHub statement says so; it is checkable (see Recommendation).
- **A `lookup-only` restore: not documented.** The action describes it as "Check if a cache entry
  exists for the given input(s) (key, restore-keys) without downloading the cache"
  ([`actions/cache` v5.1.0 `action.yml`](https://github.com/actions/cache/blob/caa296126883cff596d87d8935842f9db880ef25/action.yml)).
  In `restoreCache` the same `GetCacheEntryDownloadURL` request is made and the function returns
  `response.matchedKey` just before the download, so whether the server stamps `last_accessed_at`
  on that request is server behaviour that neither the docs nor the code show. I found no
  GitHub statement and no issue or discussion settling it (searches of `actions/cache` and
  `actions/toolkit` issues, and the web, returned none). Treat as unknown.
- **A save: it creates an entry with a new access time; it does not touch other entries.** Entries
  are immutable, so a save is a new entry, and nothing documents that it refreshes the entry it
  was restored from (inference from immutability).

### F2. Eviction order and what is charged

- **Consensus.** Over the limit GitHub saves the new entry anyway and then evicts "in order of
  last access date, from oldest to most recent" until the total is under the limit
  ([`cache-eviction-policy`](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/actions/cache-eviction-policy.md),
  [`cache-eviction-process`](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/actions/cache-eviction-process.md)).
  The order is by access time across the whole repository, whatever branch an entry belongs to.
  Eviction checks move to every hour in the
  [September 2025 changelog](https://blog.github.com/changelog/2025-09-29-new-date-for-enforcement-of-cache-eviction-policy/);
  one security write-up dates the enforcement to 2025-11-20 (opinion, see F7).
- **What is charged.** "Any usage beyond 10 GB is billed to your account" applies only where the
  limit was raised, and raising it or the retention time is "opt-in and available to users with
  a payment method on file"
  ([managing Actions settings](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository.md)).
  With the limit left at 10 GB and no payment method, nothing is charged; entries are evicted.
  That same page offers up to 90 days of retention for public repositories, which is why the
  7-day clock cannot be lengthened here.
- **Sizing.** One set is about 0.5 GB (question list), so about twenty sets fit. A timed run that
  only restores adds none.

### F3. Timed runs (`on: schedule`)

All of this is [consensus](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/actions/reference/workflows-and-actions/events-that-trigger-workflows.md)
(section `schedule`) unless marked.

- **Branch and commit.** `GITHUB_REF` is the default branch and `GITHUB_SHA` its "Last commit on
  default branch". Scheduled workflows "will only run on the default branch", and the workflow
  file must exist there. A run on `main` saves and restores in `main`'s scope, and `schedule` is
  one of the seven events that may save there.
- **Lateness and drops.** "The `schedule` event can be delayed during periods of high loads...
  High load times include the start of every hour. If the load is sufficiently high enough, some
  queued jobs may be dropped." The shortest interval is 5 minutes. The remedy GitHub gives is to
  pick another minute of the hour. No upper bound on lateness is documented.
- **The 60-day rule.** "In a public repository, scheduled workflows are automatically disabled
  when no repository activity has occurred in 60 days." Forks of a public repository start
  disabled. The REST `state` of a workflow then reads `disabled_inactivity`
  (enum `active`, `deleted`, `disabled_fork`, `disabled_inactivity`, `disabled_manually`), so a
  job can read it.
- **What counts as "activity": not defined by GitHub.** No GitHub page says. A third-party
  keep-alive tool reports that a commit to the default branch counts and that its action "will
  generate a commit onto the default branch" after 41 idle days (opinion;
  [efrecon/gh-action-keepalive](https://github.com/efrecon/gh-action-keepalive)). Another
  forum poster says a scheduled workflow that pushes to a branch keeps a repository from going
  idle (opinion; [community discussion 184653](https://github.com/orgs/community/discussions/184653)).
  Whether a run of the scheduled workflow itself counts is not established; the
  [PhrozenByte tool](https://github.com/PhrozenByte/gh-workflow-immortality) is written on the
  premise that it does not, and re-enables instead.
- **Who is told.** "Notifications for scheduled workflows are sent to the user who initially
  created the workflow"; if another user edits the cron line, that user; if the workflow is
  disabled and re-enabled, "the user who re-enabled the workflow"
  ([notifications](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/actions/concepts/workflows-and-actions/notifications-for-workflow-runs.md);
  the events page says "last modified the cron syntax"). Whether a warning mail comes before the
  switch-off is not in the documentation; one poster reports one ("The ... workflow ... will be
  disabled soon", opinion, discussion 184653).
- **What switches it on again.** The UI button, `gh workflow enable`, the REST call
  `PUT /repos/{owner}/{repo}/actions/workflows/{workflow_id}/enable` (response 204), or "a user
  with `write` permissions to the repository makes a commit that changes the `cron` schedule",
  after which that user is the `actor` (events page, `actor` for scheduled workflows).
- **May a workflow enable itself?** The call needs the "Actions" repository permission at
  `write` ([REST permission data](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/src/rest/data/fpt-2022-11-28/actions.json),
  entry for the `enable` path), and a workflow can grant its token `actions: write`
  ([token scope table](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/actions/github-token-scope-descriptions.md)).
  But a workflow that is already switched off does not run, so it cannot rescue itself; only a
  second, still-running workflow could. Whether a call on a still-active workflow "restarts the
  60 days" is stated only by third-party tools (opinion:
  [PhrozenByte](https://github.com/PhrozenByte/gh-workflow-immortality): "force enables
  workflows, so that the workflow's inactivity counter is reset";
  [oprypin/reenable-gha](https://github.com/oprypin/reenable-gha): "bumps the expiration date").
  Both tools ask for a personal access token and PhrozenByte says `GITHUB_TOKEN` "lacks the
  required permissions", which is the opposite of what the token scope table suggests; this is
  untested here. GitHub's documentation neither promises nor forbids it. The
  [Actions terms](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/site-policy/github-terms/github-terms-for-additional-products-and-features.md)
  prohibit, on hosted runners, "any other activity unrelated to the production, testing,
  deployment, or publication of the software project"; they do not mention keep-alive. A job
  that restores the build's own cache is plainly related to building it; a job whose only
  purpose is to defeat the inactivity rule is not addressed either way. This is a reading of the
  text, not legal advice.
- **Other rules that stop a schedule.** Only for enterprises with managed users: scheduled runs
  need the last `actor` account to be active, and a deprovisioned `actor` stops them. For other
  accounts, removing a user from an organization does not stop the runs. Changing the default
  branch changes the branch it runs on. I found no rule tied to the last editor of the cron line
  beyond who is notified.

### F4. The interval

- **Inference from F1 and F3.** With period P days, k consecutive runs lost leave a gap of
  (k+1)·P days between accesses, plus lateness. It must stay under 7 days: P = 1 survives 5 lost
  runs; P = 2 survives 2; P = 3 survives 1; P = 7 survives none and any lateness loses the
  entry. Daily is also what a mature project does (see "How comparable projects do it").
- A run costs one restore of about 0.5 GB per job; runner minutes on standard hosted runners are
  free for public repositories
  ([Actions billing](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/billing/concepts/product-billing/github-actions.md)),
  and the cache limits are 1500 downloads per minute per repository
  ([limits](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/actions/reference/limits.md)).
- **A restore refreshes only the entry it matches.** The timed job must ask for the same key (or
  key prefix and `restore-keys`) and the same cache *version* as the jobs it protects. The
  version is a hash of the paths and compression method (`getCacheVersion(paths,
  compressionMethod, enableCrossOsArchive)` in `cache.ts`), so a hand-written restore step with
  different paths misses. Running the same step that the build jobs use (the Gradle setup step)
  avoids reproducing the hash by hand; which keys each job writes is the subject of the sibling
  question on entries.

### F5. An outage longer than 7 days

- **Inference from the architecture.** The timed run's restore talks to GitHub's cache service,
  not npm or Maven Central, so it works through an outage of either. If the timed job also ran a
  build, that build would fail on a refused download, but its restore step has already run and
  refreshed the entry. A restore-only job has nothing that can fail on the registries. That job
  failing is not harmful to the entry; a *saving* timed job (option a) that fails also saves
  nothing, so the good entry is not replaced, but it adds a failure mail per day through the
  outage.
- **The outage does not matter; the 60-day switch-off, evictions and deletions do.** Once the
  schedule is off, or the entry is evicted, a build needs the registries.

### F6. Permissions, and who can read what

- **Reading.** A run restores entries of its own scope and of the default branch; a pull
  request's run also those of its base branch "including base branches of forked repositories"
  (dependency caching reference; restated in the question list). So topic branches, pull requests
  and fork pull requests read what `main` saved. "Restores are unaffected" by the 2026-06-26
  change that gave runs of untrusted triggers read-only cache tokens
  ([changelog](https://blog.github.com/changelog/2026-06-26-read-only-actions-cache-for-untrusted-triggers/)).
- **Option (a) and (b): permissions.** Restoring and saving need no `permissions:` entry; the
  workflows' `contents: read` suffices. Reading the cache list to check ages needs `actions:
  read` (REST data: list caches, `Actions` read; public repositories allow public read).
  Deleting entries needs `actions: write`; neither design needs it.
- **Option (c), artifacts.** Another run's artifact is not visible by default: "If you want to
  download artifacts from a different workflow or workflow run, you need to supply a token and
  run identifier"
  ([store and share data](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/actions/tutorials/store-and-share-data.md);
  [`download-artifact`](https://github.com/actions/download-artifact) takes `github-token` with
  `actions: read`, `run-id`, `repository`). A job would first have to find the latest good run
  through the API.
- **Option (d).** A release asset needs `contents: write` to create or replace; GHCR needs
  `packages: write`. Both are new permissions in a repository whose workflows grant
  `contents: read` only. Public assets and public packages are readable without a token.

### F7. Who could put a tampered copy where the deploy build reads

- **Scopes (consensus).** The deploy `build` job on `main` restores `main`'s scope only. What can
  write that scope: the seven events (`push`, `workflow_dispatch`, `repository_dispatch`,
  `delete`, `registry_package`, `page_build`, `schedule`) when they resolve to the default branch,
  i.e. runs of workflow files that are on `main`. A pull request run, including a fork's, saves
  into the merge ref's scope, which `main` never reads ("It cannot be restored by the base branch
  or other pull requests"). Runs of untrusted triggers on the default branch (`pull_request_target`,
  `issue_comment`, `workflow_run`) are read-only since 2026-06-26. A `workflow_dispatch` of the
  deploy workflow on a topic branch saves into that branch's scope, not `main`'s.
- **What is left.** (1) Anyone who can push to `main` or change a workflow that runs there.
  (2) Code that runs inside a job that writes `main`'s scope: the deploy `build` job, and a timed
  job if it saves, including every third-party action and every downloaded dependency executed
  in it. (3) Eviction: the same-repository limit is shared, and an attacker who can make a run
  save more than 10 GB of entries makes GitHub evict the older ones, `main`'s included. A write-up
  by a security blogger describes exactly this since 2025-11-20 ("By deliberately stuffing more than 10 GB
  of junk data into the cache, an attacker can now force immediate eviction of legitimate
  entries", opinion; [Angular write-up](https://adnanthekhan.com/posts/angular-compromise-through-dev-infra/)).
  A pull request's run can save entries only where its workflow file does so; the repository's
  jobs use `setup-gradle`, which saves on the default branch only, but a pull request may change
  its own workflow file. That is eviction and denial, not tampering with `main`'s entries.
- **Entries are not verified by the reader.** Gradle's cache and yarn's folder are trusted as
  restored (the yarn lock checks tarballs against its integrity hashes when it installs; whether
  yarn re-checks a stored archive is the sibling question on npm). So a copy that was poisoned
  while it was written is used.
- **`cache-mode` (consensus; GA on github.com for all plans from 2026-09-10).**
  [Changelog](https://blog.github.com/changelog/2026-09-10-control-github-actions-cache-access-with-cache-mode/):
  "`read` allows cache restores but prevents cache saves"; "`write-only` allows cache saves but
  prevents cache restores"; "`none` prevents all cache access"; "The selected mode is enforced by
  the cache service". It is set per workflow or per job (a job overrides the workflow), the
  default is `write` for trusted events and `read` for low-trust ones, and a skipped save or
  restore "logs an informational message and continues". Enforcement is by "scoped cache tokens",
  so it holds against a third-party step; the client library skips the call by itself from
  `@actions/cache` 5.2.0 and 6.2.0 ([release notes](https://github.com/actions/toolkit/blob/0c3a9c332b678ff1e776f93d728a4ad279803abe/packages/cache/RELEASES.md)),
  and older clients get a "cache write denied" warning from 5.1.0 and 6.1.0.
  - **What it helps.** `cache-mode: read` on the two `ci.yml` jobs and on the timed job makes
    "this job cannot save" a fact enforced by the service. A step in those jobs, including a
    compromised action, cannot save anything, even into its own branch scope, and a later edit
    that adds a save step fails closed. `write-only` is not useful here: the saving job must
    also restore.
  - **What it does not help.** It does not change who can write `main`'s scope: a workflow file
    on `main` can still declare `write`, and the jobs that need `write` (the deploy `build` job)
    keep it. A branch author can edit that branch's own workflow, but only into that branch's
    scope. It does not stop eviction by volume. It is not a reason to add anything to `main`'s
    jobs beyond the default.
  - **Unknown.** Whether the toolkit version bundled in `gradle/actions/setup-gradle@v5` handles
    a denied save as a warning or as an error is not established (Gaps).

### F8. Options (c), (d) and (e)

- **(c) Artifacts.** Retention is 90 days by default and "must be between 1 and 90 inclusive" for
  `upload-artifact`; for a public repository 90 is the maximum
  ([upload-artifact](https://github.com/actions/upload-artifact), [repository
  settings](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository.md)).
  The clock starts at upload, and nothing in the documentation says a download extends it, so a
  copy needs re-uploading at least every 90 days, from a timed run, with the same 60-day
  switch-off, and re-uploading means having the packages in hand. Artifact storage is a plan
  allowance of "500 MB" on a free plan, shared with Packages
  ([billing](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/billing/actions-included-quotas.md));
  the documentation I found does not say whether public repositories are exempt, and one set is
  about 0.5 GB. GitHub itself positions caches, not artifacts, for dependencies ("Use caching
  when you want to reuse files that don't change often between workflow runs, such as
  dependencies downloaded by a package management system"). Strictly worse than the cache for
  this purpose: shorter reading path, same timer, no extra durability.
- **(d) Release asset or GHCR package.** No expiry. Release: "Up to 1000 release assets may be
  associated with a single release. Each file included in a release must be under 2 GiB. There
  is no limit on the total size of a release, nor bandwidth usage"
  ([about releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases)).
  GHCR: "GitHub Packages usage is free for public packages" and "Container image storage and
  bandwidth for the Container registry is currently free"
  ([billing](https://docs.github.com/en/billing/concepts/product-billing/github-packages)).
  What a public asset exposes: the whole Gradle and yarn download set, to anyone, without a
  token, for ever; the cache is also reachable by anyone who can run a pull request ("Anyone with
  read access can create a pull request on a repository and access the contents of a cache"), but
  not by plain download. Licence: the set holds third-party jars, a Node.js distribution and npm
  packages under their own licences (permissive ones require keeping notices when redistributing;
  copyleft ones can add source obligations). Redistribution as a public download is a question
  worth a person's reading of the licences; the cache is private storage and raises it less. I
  have not read the licences of this build's dependencies (Gaps). Trust: one store shared by
  every branch, replaceable by any job with `contents: write` or `packages: write` on any branch
  (release assets can be replaced unless the repository turns on immutable releases, per the
  [releases page](https://docs.github.com/en/repositories/releasing-projects-on-github/managing-releases-in-a-repository)). That
  widens the write path to what a production build reads, where the cache's scoping narrows it.
  The tooling is also more: a release needs a tag and clutters the releases page; GHCR needs
  `docker` or `oras` steps and package-to-repository linking.
- **(e) Commit the packages.** Permanent and readable by every branch. A Gradle user home is not
  a relocatable artefact (metadata store, lock files, absolute paths of file stores), and
  Maven-side vendoring would be a project of its own; for npm, yarn 1's offline mirror is a
  conventional vendoring (sibling question). Each refresh adds to history for ever; GitHub
  recommends staying under 10 GB on disk and 1 MB per file, and enforces 100 MB per file
  ([repository limits](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/content/repositories/creating-and-managing-repositories/repository-limits.md)).
  The same licence question as (d), for a public repository, plus a build that reads 0.3 to
  0.5 GB from Git. Not recommended.

## How comparable projects do it

- **.NET's issue labeler (practice).** The `dotnet` organization ships a workflow template and
  uses it in `dotnet/runtime`, `dotnet/roslyn`, `dotnet/sdk` and others:
  [`labeler-cache-retention.yml`](https://github.com/dotnet/.github/blob/479bbf9b65856e288a381ab53e0b50ce3cd4a740/workflow-templates/labeler-cache-retention.yml)
  is titled "Regularly restore the prediction models from cache to prevent cache eviction",
  runs `schedule: cron: "42 18 * * *"` ("arbitrary time daily"), skips forks, and calls the
  `restore` action of `dotnet/issue-labeler`, which is `actions/cache/restore` with
  `fail-on-cache-miss: true`
  ([`restore/action.yml` at v2.0.0](https://github.com/dotnet/issue-labeler/blob/46125e85e6a568dc712f358c39f35317366f5eed/restore/action.yml),
  [`dotnet/runtime`](https://github.com/dotnet/runtime/blob/4e01b789953667b8a633e39caa985f37030b1662/.github/workflows/labeler-cache-retention.yml)).
  Same shape as the recommendation: a daily, restore-only job on the default branch, an off-hour
  minute, a failure when the entry is gone. It uses a real restore, not `lookup-only`.
  This is the one project I found that does this on purpose; I found no JVM or Kotlin project
  that does.
- **nix-community/cache-nix-action (practice).** Saves under a new key, then purges by key
  prefix and by "last accessed" time, and documents GitHub's 10 GB LRU limit as its main
  limitation ([README](https://github.com/nix-community/cache-nix-action)). It manages
  size, not the 7 days.
- **Keep-alive for the schedule (opinion).** [efrecon/gh-action-keepalive](https://github.com/efrecon/gh-action-keepalive)
  commits to the default branch after 41 idle days;
  [PhrozenByte/gh-workflow-immortality](https://github.com/PhrozenByte/gh-workflow-immortality)
  and [oprypin/reenable-gha](https://github.com/oprypin/reenable-gha) call the enable endpoint
  monthly with a personal access token. Each exists because the 60-day rule bites quiet
  repositories.
- **GitHub's own guidance (consensus).** Caches are not durable storage: "a job should always be
  able to re-download or regenerate these files if a cache isn't available"
  ([artifacts versus caching](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/actions/comparing-artifacts-caching.md)).
  The requirement here, to pass without any registry however long, is therefore beyond what the
  cache promises; it holds as long as the entry exists.
- **This repository (convention).** The three jobs already use `gradle/actions/setup-gradle@v5`,
  which saves on the default branch only and restores everywhere; workflows are named after the
  project ("OrganizationPage CI"); `permissions: contents: read` at the top. A timed workflow
  would follow the same pattern.

## Pitfalls & regrets

- **Counting on `lookup-only`.** It is the natural "read only" probe and the issue for it
  ([actions/toolkit #995](https://github.com/actions/toolkit/issues/995)) is about skipping
  downloads, not about expiry. Until `last_accessed_at` is seen to move after a `lookup-only`
  run, a timer built on it may keep nothing alive and fail silently. A restore is the proven
  access.
- **The wrong key or version.** A timed restore that misses, or hits an older entry than the
  jobs use, keeps the wrong thing alive. Fail on a miss (`fail-on-cache-miss: true`).
- **Cron at the top of the hour.** Documented as the busiest time, with queued runs dropped.
  Use an odd minute.
- **Believing the schedule is permanent.** It stops after 60 days without activity in a public
  repository and nothing the workflow can do within the permissions here prevents that. A person
  must notice the mail, or a failing check must exist elsewhere. In practice this repository
  commits to `docs/` often; a long freeze is the case that matters.
- **A saving timer fills the budget.** Daily saves of 0.5 GB per job would, if each save is a new
  entry, reach 10 GB in a few days and cause the evictions the timer exists to avoid. Restore-only
  has no such effect.
- **Keep-alive commits.** A commit by a workflow to `main` starts the deploy workflow unless it
  touches only `docs/`, and a `docs/` commit is published live by `publish-docs.yml`. Either
  breaks the rule that nothing added deploys.
- **A personal access token for self-enabling.** It is a secret and a new account-level
  credential; not available.
- **Treating the cache as the only copy.** After an eviction, deletion, key change or 60 quiet
  days the entry is gone, and the next build needs the registries. The timed job's failure is the
  only warning; its notification goes to one person (the creator or last editor of the cron
  line, or whoever re-enabled it).
- **Poisoned entries live on.** A bad entry written on `main` is kept alive by the timer for as
  long as the timer runs; removing it needs `actions: write` or a person (`gh cache delete`).

## Recommendation for this repo

**Keep packages in GitHub's Actions cache on `main`, and keep them alive with a daily timed
workflow that restores them and does nothing else (option b).**

Shape (for the design to settle in detail, with the sibling questions on entries):

1. A new workflow named "OrganizationPage Cache Keep-Alive", on `schedule` (daily, an odd minute,
   not `:00`) and `workflow_dispatch` (so it can be tried). It runs on `main` by construction.
2. `permissions: contents: read`, plus `actions: read` only if it reads the cache list. No
   `actions: write`, no token, no secret. Job-level `cache-mode: read`, so it provably saves
   nothing.
3. It restores the same entries the three Gradle jobs use, through the same step that restores
   them (the Gradle setup step in read-only mode), not through a hand-written `actions/cache`
   path, so key and version match; it fails when it finds no entry. It builds nothing and uses
   no registry.
4. The two `ci.yml` jobs get `cache-mode: read`; the deploy `build` job keeps the default, which
   is the only job that saves. Nothing deploys from the new workflow.
5. Before relying on it, read `last_accessed_at` from `GET /repos/{owner}/{repo}/actions/caches`
   (read-only, public) after a run, for a restore and, if wanted, for `lookup-only`. That settles
   the one inference this design rests on (F1) and the effect of a failing run.

Reasoning: restores demonstrably restart the 7 days from any branch; a timed run on the default
branch is a trusted event that reads `main`'s scope; a restore does not touch npm or Maven
Central, so an outage of any length leaves it unaffected; and it adds no permission, secret or
host. A saving timer (a) adds nothing the deploy workflow's save does not, costs 0.5 GB per
save against a 10 GB budget, and fails once a day through an outage.

State the end of the road in the workflow's comment and in `docs/DEPLOYMENT.md`: after about
60 days with no repository activity GitHub disables the timer, the last entry expires 7 days
later, and the next build needs the registries; a person re-enables the workflow (Actions tab or
`gh workflow enable`) and the next ordinary run on `main` saves a fresh entry. A failed
Keep-Alive run is the signal that an entry is missing.

Rejected: (c) because it needs the same timer, expires at 90 days from upload and is awkward to
read; (d) because it adds `contents: write` or `packages: write`, one store writable from every
branch, public redistribution of third-party packages, and tooling, to buy durability past about
67 quiet days; (e) because a Gradle cache cannot be committed and npm archives alone do not meet
the Maven half. If durability past that horizon is later wanted, (d) is the only candidate and
its licence and write-path questions come first.

## Load-bearing claims

1. **Entries not accessed for 7 days are removed.** "GitHub will remove any cache entries that
   have not been accessed in over 7 days."
   [Dependency caching reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching),
   read 2026-12-13 (source at `github/docs` `9fb6558`).
2. **Eviction order.** "Once a repository has reached its maximum cache storage, the cache
   eviction policy will create space by deleting the caches in order of last access date, from
   oldest to most recent." Same page, `cache-eviction-policy` reusable, 2026-12-13.
3. **Over the limit a save succeeds and eviction follows.** "If you exceed the limit, GitHub will
   save the new cache but will begin evicting caches until the total size is less than the
   repository limit." `cache-eviction-process` reusable, 2026-12-13.
4. **A larger limit or longer retention needs a payment method.** "You can configure cache
   retention and size settings for your repository. This feature is opt-in and available to users
   with a payment method on file, GitHub Pro, GitHub Team, or GitHub Enterprise Cloud plans." and
   "You can configure up to 90 days for public repositories".
   [Managing Actions settings](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository),
   2026-12-13.
5. **Billing beyond 10 GB.** "Any usage beyond 10 GB is billed to your account." and "Increasing
   the limit beyond the default 10 GB will incur additional costs, if that storage is used."
   Dependency caching reference, 2026-12-13.
6. **Eviction checks run hourly.** "We're changing the eviction interval to every hour."
   [GitHub changelog, 2025-09-29](https://blog.github.com/changelog/2025-09-29-new-date-for-enforcement-of-cache-eviction-policy/).
7. **Scheduled runs use the default branch's latest commit and can be dropped.** "Scheduled
   workflows run on the latest commit on the default branch." and "The `schedule` event can be
   delayed during periods of high loads of GitHub Actions workflow runs. High load times include
   the start of every hour. If the load is sufficiently high enough, some queued jobs may be
   dropped."
   [Events that trigger workflows, `schedule`](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule),
   2026-12-13.
8. **The 60-day rule.** "In a public repository, scheduled workflows are automatically disabled
   when no repository activity has occurred in 60 days." Same page, 2026-12-13.
9. **Reactivation by a commit; notifications.** "if a user with `write` permissions to the
   repository makes a commit that changes the `cron` schedule on the workflow, the workflow will
   be reactivated, and that user will become the `actor` associated with any workflow runs." and
   "Notifications for scheduled workflows are sent to the user who last modified the cron syntax
   in the workflow file." Same page, section `actor` for scheduled workflows, 2026-12-13.
10. **Re-enabling by REST, and the permission.** "You can also disable and enable a workflow using
    the REST API." and "Enables a workflow and sets the `state` of the workflow to `active`."
    ([disable and enable workflows](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows);
    [REST: workflows](https://docs.github.com/en/rest/actions/workflows#enable-a-workflow)); the
    permission is `"Actions" repository permissions: write` in
    [`src/rest/data/fpt-2022-11-28/actions.json`](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/src/rest/data/fpt-2022-11-28/actions.json)
    for `put /repos/{owner}/{repo}/actions/workflows/{workflow_id}/enable`. 2026-12-13.
11. **Notification after re-enabling.** "If a scheduled workflow is disabled and then
    re-enabled, notifications will be sent to the user who re-enabled the workflow rather than
    the user who last modified the cron syntax."
    [Notifications for workflow runs](https://docs.github.com/en/actions/concepts/workflows-and-actions/notifications-for-workflow-runs),
    2026-12-13.
12. **`cache-mode`.** "`read` allows cache restores but prevents cache saves." and "The selected
    mode is enforced by the cache service" and "Job-level settings override workflow-level
    settings."
    [GitHub changelog, 2026-09-10](https://blog.github.com/changelog/2026-09-10-control-github-actions-cache-access-with-cache-mode/);
    table in the dependency caching reference ("`write-only` | No | Yes"; "`none` | No | No").
    2026-09-10 and 2026-12-13.
13. **Which events save in the default branch's scope, and untrusted ones are read-only.** "only
    these workflow triggers can create or overwrite caches in the default branch's scope: `push`,
    `workflow_dispatch`, `repository_dispatch`, `delete`, `registry_package`, `page_build`,
    `schedule`" and "The `pull_request` event is not affected. Caches created by a `pull_request`
    run are already scoped to the merge ref (`refs/pull/.../merge`) and cannot be written to the
    default branch's scope." Dependency caching reference, 2026-12-13. Read-only cache for
    untrusted triggers: "Restores are unaffected."
    [Changelog, 2026-06-26](https://blog.github.com/changelog/2026-06-26-read-only-actions-cache-for-untrusted-triggers/).
14. **A restore asks the service first, then downloads; `lookup-only` stops before the
    download.** In `restoreCache` the code reads `response = await
    twirpClient.GetCacheEntryDownloadURL(request)` and then `if (options?.lookupOnly) {
    core.info('Lookup only - skipping download') return response.matchedKey }`.
    [`packages/cache/src/cache.ts` at `ffdc20e`](https://github.com/actions/toolkit/blob/ffdc20ef9208b774c9a99db718b9b02c64d84e70/packages/cache/src/cache.ts),
    2026-07-13. The action input: "Check if a cache entry exists for the given input(s) (key,
    restore-keys) without downloading the cache"
    ([`action.yml` v5.1.0](https://github.com/actions/cache/blob/caa296126883cff596d87d8935842f9db880ef25/action.yml)).
15. **The cache client honours `ACTIONS_CACHE_MODE` from these versions.** "Honor the
    `ACTIONS_CACHE_MODE` environment variable: skip restore when the effective cache-mode does
    not permit reads (`none`, `write-only`) and skip save when it does not permit writes
    (`none`, `read`)".
    [`@actions/cache` RELEASES.md](https://github.com/actions/toolkit/blob/0c3a9c332b678ff1e776f93d728a4ad279803abe/packages/cache/RELEASES.md),
    entries 5.2.0 and 6.2.0.
16. **Cache contents are readable by anyone who can open a pull request.** "Anyone with read
    access can create a pull request on a repository and access the contents of a cache.
    Additionally, forks of a repository can create pull requests on the base branch and access
    caches on the base branch." Dependency caching reference, 2026-12-13.
17. **Artifacts: 90 days maximum, cross-run reads need a token and run id.** "The retention
    period must be between 1 and 90 inclusive." ([`upload-artifact` README](https://github.com/actions/upload-artifact));
    "If you want to download artifacts from a different workflow or workflow run, you need to
    supply a token and run identifier."
    [Store and share data](https://docs.github.com/en/actions/tutorials/store-and-share-data),
    2026-12-13. Storage: the table in
    [`actions-included-quotas`](https://github.com/github/docs/blob/9fb65586695730468eb620cc391d312f00094793/data/reusables/billing/actions-included-quotas.md)
    lists 500 MB under "Artifact storage" for the Free plan and for the free organization plan
    (a table row, not a sentence; the page does not say whether public repositories are exempt).
18. **Release asset limits.** "Each file included in a release must be under 2 GiB." and "There
    is no limit on the total size of a release, nor bandwidth usage."
    [About releases](https://docs.github.com/en/repositories/releasing-projects-on-github/about-releases),
    2026-12-13.
19. **Packages are free when public.** "GitHub Packages usage is free for public packages." and
    "Container image storage and bandwidth for the Container registry is currently free."
    [Packages billing](https://docs.github.com/en/billing/concepts/product-billing/github-packages),
    2026-12-13.
20. **Actions terms.** "If using GitHub-hosted runners, any other activity unrelated to the
    production, testing, deployment, or publication of the software project associated with the
    repository where GitHub Actions are used."
    [Terms for additional products, Actions](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features),
    2026-12-13.
21. **Caches are not meant to be the only copy.** "Caching these files can speed up your workflow
    runs, though a job should always be able to re-download or regenerate these files if a cache
    isn't available."
    [Workflow artifacts, artifacts versus dependency caching](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflow-artifacts),
    2026-12-13.
22. **A mature project runs a daily restore-only job against eviction.** "Regularly restore the
    prediction models from cache to prevent cache eviction" and `cron: "42 18 * * *" # 18:42
    every day (arbitrary time daily)`.
    [`dotnet/.github` `labeler-cache-retention.yml` at `479bbf9`](https://github.com/dotnet/.github/blob/479bbf9b65856e288a381ab53e0b50ce3cd4a740/workflow-templates/labeler-cache-retention.yml).
23. **Eviction by volume is a described attack (opinion).** "By deliberately stuffing more than
    10 GB of junk data into the cache, an attacker can now force immediate eviction of legitimate
    entries and replace them with poisoned ones."
    [Adnan Khan, Angular write-up](https://adnanthekhan.com/posts/angular-compromise-through-dev-infra/),
    read 2026-12-13.
24. **Third-party tools re-enable with a personal access token (opinion).** "GitHub's
    automatically created `GITHUB_TOKEN` secret lacks the required permissions."
    [`gh-workflow-immortality` README](https://github.com/PhrozenByte/gh-workflow-immortality),
    read 2026-12-13. "If no authorship activity has happened for the past 41 days, the action
    will generate a commit onto the default branch"
    ([`gh-action-keepalive`](https://github.com/efrecon/gh-action-keepalive)).

## Gaps

- **`lookup-only` and the 7-day clock.** Not documented, no issue found. Treat as unknown until
  `last_accessed_at` is read before and after a run. The same test also settles a restore in a
  run that then fails.
- **"Repository activity" is undefined.** Whether a push to any branch, an issue, a pull request,
  a comment or a run of the scheduled workflow counts is not in GitHub's documentation; only
  third-party reports. Whether enabling a still-active workflow restarts the 60 days is likewise
  unverified, and so is whether `GITHUB_TOKEN` with `actions: write` can make the call. I did not
  run it: it is a change to the repository's settings.
- **Warning mail before the switch-off.** One forum report; no documentation. Who receives it in
  this organization's setting was not checked.
- **Enterprise-managed accounts.** Whether the organization is one (the actor rule differs) was
  not checked.
- **Whether `setup-gradle@v5`'s bundled cache client** handles a denied save as a warning (it
  predates or follows `@actions/cache` 5.1.0) was not read; it matters for `cache-mode: read` on
  the jobs that use it. Whether `setup-gradle`'s own key and version let a restore-only job
  refresh the same entries is the sibling question on entries.
- **Whether public repositories are exempt from artifact storage** limits is not in the pages I
  read. Irrelevant to the recommendation.
- **Licences** of the third-party packages and what a public release asset or package would
  oblige were not read; the licence note in F8 is a general statement.
- **Lateness of scheduled runs** has no documented upper bound; the interval choice rests on the
  documented possibility of dropped runs, not on measured delays for this repository.
- **No trial was run.** The recommendation rests on documentation, the toolkit source, one
  mature project's practice and this repository's own run history.
