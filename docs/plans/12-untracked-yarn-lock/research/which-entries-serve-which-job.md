# Which job's saved entries serve which job, and is what `setup-gradle` saves complete?

> **The store this file recommends is not the one the summary recommends.** Here `setup-gradle` keeps
> its own entries, a chain for each job. In the trial builds what its clean-up left after `docs` could
> not serve the deploy `build`, and the [summary](README.md#which-mechanism-stores-it) recommends steps
> of the repository's own with `actions/cache`. What this file establishes about the keys, the saves
> and the clean-up of `setup-gradle` stands.

## Question

For the three Gradle jobs (`build` and `docs` in `ci.yml`, `build` in `deploy-spaceship.yml`), which
saved cache entries does each job restore, what does `setup-gradle` v5.0.2 save and when, can the
entry that one job saves lack files another job needs, and where does yarn's package folder go?

An answer has to meet these facts of the work: a build whose dependencies were downloaded before
passes with npm and Maven Central unreachable, however long that lasts; a build that needs
something new may ride out a few minutes of refusals and fail on a longer outage; nothing is added
that needs a second source, a mirror, an account, a secret or a payment; staging, the approval before
production and `publish-docs.yml` stay as they are and nothing that is added deploys; every part is
openly licensed; the entries of three jobs plus the npm packages stay far below GitHub's 10 GB.
GitHub's own cache rules (10 GB, 7 days, scopes, which events can save on the default branch,
immutability) are taken from the README of this folder and are not re-examined.

## Bottom line

- **Each job reads its own chain, not "whichever job saved last".** The home entry's key is
  `gradle-home-v1|Linux-X64|<job id>[md5(workflow name + "null")]-<sha>`. A restore tries that key,
  then the prefix `…|<job id>[<hash>]` (same job, same workflow), then `…|<job id>` (same job id in
  any workflow), then `gradle-home-v1|Linux-X64` (anything on the OS). The deploy `build` job
  therefore restores its own older entry, never a newer one of `ci.yml`, for as long as its own
  entry exists. The CI jobs only reached the deploy entry (runs 43954157897 and 44817728032)
  because no entry of their own existed, as only a run on `main` can save.
- **A timer in `ci.yml` makes `build` and `docs` save on `main` under exactly the keys their
  topic-branch and pull-request runs look for** (`…|build[ea2339044b06be59264afe1872e2ef1b]-<sha>`,
  `…|docs[ea2339…]-<sha>`). The default of `cache-read-only` is `false` on a `schedule` event whether
  or not the event carries `repository`, so no input needs to change. A timed run on an unchanged
  commit restores its exact key and saves nothing, which still refreshes the entry and every entry
  it references.
- **`setup-gradle` v5.0.2 does not save a complete copy.** It saves `caches`, `notifications`,
  its own metadata folder, and extracted entries for dependencies, transforms, wrapper
  distributions and compiled scripts. By default it first removes everything that the job did not
  access (measured from the job's start) from Gradle's artifact store, which includes POM and module
  files that were only needed to produce an already-cached parsed description. Nothing outside the
  Gradle user home is saved, so yarn's packages are not.
- **It saves after a failed build too** (`post-if: '!cancelled()'`, no check of the outcome); only
  the clean-up is skipped on failure. A failed build therefore saves the restored contents plus
  whatever it downloaded, and the entry for that commit cannot be replaced afterwards. No setting
  makes saving depend on success. A cancelled job saves nothing.
- **Stay on the v5 line; reject v6's `cache-provider: basic`.** v5.0.2 is MIT, runs on `node24`, uses
  `@actions/cache` 4.0.5 (cache service v2) and is the latest v5 release (2026-02-23). v6.5.0's
  `basic` provider is MIT but has no restore keys, no clean-up, no include list and a key that is
  shared by all jobs of the repository (the first job to save wins; the others never save), so it
  starts empty whenever a build file changes.
- **Put yarn's folder in a step of the repository's own** (`actions/cache/restore` and
  `actions/cache/save` v6, saved only on `main` after success), keyed on the lock file's hash. Adding
  it through `gradle-home-cache-includes` works only by accident of path handling, is undocumented
  for paths outside the Gradle user home, is stored again in full in every per-commit home entry,
  and changes the cache version of the home entry. The action's advice against a second mechanism
  concerns the Gradle user home, not yarn's folder.
- **Space.** One set is 519 MB (run 45085170658). A save writes about 368 MB of new bytes when the
  dependency set changed and about 4 MB when only the commit changed; the 151 MB distribution entry
  is stored once. Three chains are about 1.3 GB at rest, and each change of a chain's file set
  leaves a 368 MB orphan for up to 7 days. About 23 such changes in a week would be needed to reach
  10 GB.

## Findings

### F1. The key and the order of the fall-back — established (source code)

`generateCacheKey` in `sources/src/caching/cache-key.ts` at `gradle/actions` v5.0.2
([file](https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/cache-key.ts)):

| Part | Value | Source |
|------|-------|--------|
| base | `gradle-home-v1` | `getCacheKeyBase('home', 'v1')` |
| environment | `${RUNNER_OS}-${RUNNER_ARCH}`, here `Linux-X64` | `getCacheKeyEnvironment` |
| job | `github.context.job`, the job id (`build`, `docs`), not its display name | `getCacheKeyJob` |
| instance | `md5(workflow name + toJSON(matrix))`; with no matrix `toJSON(matrix)` is `null` | `getCacheKeyJobInstance` |
| execution | `github.context.sha` | `getCacheKeyJobExecution` |

The key is `base|environment|job[instance]-sha`. The restore keys, in order, are `base|environment|job[instance]`,
`base|environment|job`, `base|environment`. `gradle-home-cache-strict-match: true` drops the last two.

I reproduced the bracket from the logs: `md5("OrganizationPage Deploy" + "null")` is
`ba6a5ae30900ad28a6f304b733535a43` and `md5("OrganizationPage CI" + "null")` is
`ea2339044b06be59264afe1872e2ef1b`, the two values in runs 45085170658 and 43954157897. The hash
holds the workflow name and the matrix only; the job id sits before the bracket. Renaming a
workflow changes the hash, so the first restore key then misses and the second takes over.

GitHub's rule for a prefix with several hits is "the most recently created cache", and the search
runs through the current branch first, then the default branch
([GitHub docs, dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching),
read 2026-12-13). Topic branches and pull requests never save here, so for them only the default
branch's entries count.

Consequences for the three jobs:

- Deploy `build` (`…|build[ba6a…]`) restores its own newest entry. Only when it has none (expired
  after 7 days without access, or never saved) does the second restore key `…|build` match, and that
  matches `ci.yml`'s `build[ea23…]` entry as well; the third matches the newest entry of any job.
- CI `build` and `docs` today have no entry of their own, so for `build` the second key matches the
  deploy entry and for `docs` the third does (logs 43954157897 and 44817728032 print
  `Cache hit for restore-key: gradle-home-v1|Linux-X64|build[ba6a…]-6e50e5ac…` in both jobs).
- With a timer, `ci.yml`'s `build` and `docs` save `build[ea23…]-<sha of main>` and
  `docs[ea23…]-<sha of main>`, which their branch and pull-request runs find through the first
  restore key. Deploy `build` keeps using its own entry.

### F2. When an entry is saved and when it is not — established (source code)

`sources/src/caching/caches.ts` and `gradle-user-home-cache.ts` at v5.0.2:

- The post step runs unless the job was cancelled (`post-if: '!cancelled()'` in
  `setup-gradle/action.yml`). `save` returns early only when caching is disabled, when the home was
  not restored in the main step (a pre-existing `caches` folder, unless `cache-overwrite-existing`),
  or when `cache-read-only` is true. It does not look at the build's outcome.
- After a failed build the clean-up is skipped (`cache-cleanup: on-success`, the default), the
  daemons are stopped, and the entry is saved: restored contents plus new downloads, nothing
  removed. `cache-cleanup: always` would clean after a failure too and is the opposite of safe here.
- The clean-up is also skipped when a build in the job reused the configuration cache
  (`anyConfigCacheHit`). Without `cache-encryption-key` the configuration cache is not restored, so
  this does not occur in a fresh job.
- When the restored entry's key equals the new key (a re-run, or a timed run on an unchanged
  commit), the log says "Cache hit occurred on the cache key …, not saving cache." and every entry
  of the job is marked not saved. Entries are immutable, so an entry that a failed or partial
  build saved for a commit stays as it is for that commit: a re-run restores it exactly and cannot
  improve it. The next commit saves a new one. Because the failed build's entry is a superset of
  what was restored, the effect is lost downloads, not lost files.
- `cache-write-only: true` skips the restore and implies `cache-read-only: false`;
  `cache-overwrite-existing: true` restores into a pre-existing `caches` folder (hosted runners start
  without one); `gradle-home-cache-strict-match: true` removes the two broad restore keys. None of
  the three is needed here.
- Extracted entries are saved only when their key changes. `dependencies` (pattern
  `caches/modules-*/files-*/*/*/*/*`), `transforms`, `kotlin-dsl`, `groovy-dsl` and
  `instrumented-jars` are bundles: the key is `gradle-<type>-v1-<md5 of the file names>`, so one
  added or removed file produces a new complete entry. `wrapper-zips` is stored once per
  distribution. Each extracted entry is restored by exact key with no restore keys; if one is gone
  (evicted, or unaccessed for 7 days) the log says "Did not restore …" and the build downloads
  those files again.

Run 45085170658 (deploy `build`, 2026-11-22) shows it all: restore of
`…|build[ba6a…]-6e50e5ac…`, clean-up "last used before 1795391284148", `files-2.1` "cleanup deleted
121 files/directories", then new entries for instrumented jars, groovy-dsl, kotlin-dsl, transforms,
dependencies and the home, and no new entry for the wrapper.

### F3. The default of `cache-read-only` on a `schedule` event — established (source plus GitHub documentation)

The default is `${{ github.event.repository != null && github.ref_name != github.event.repository.default_branch }}`
(`setup-gradle/action.yml` v5.0.2). Scheduled workflows "only run on the default branch" and see
`GITHUB_REF` as the default branch
([GitHub docs, events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows.md)).
Two cases, one result:

- The event carries `repository` (GitHub added "the repository, organization, and enterprise (when
  available)" to scheduled-run payloads in
  [2022](https://blog.github.com/changelog/2022-09-27-github-actions-additional-information-available-in-github-event-payload-for-scheduled-workflow-runs/)):
  `ref_name` equals `default_branch`, so the default is `false`.
- It does not: `null != null` is `false`, so the whole expression is `false`.

Either way a timed run on `main` is not read-only and saves. I did not find a public scheduled
run's log that prints the input; the result follows from the expression. The docs page for the event
lists no webhook payload for `schedule`, which is why the two cases are given.

### F4. What the clean-up removes, and whether an entry can lack what another job needs — established (source) for the mechanism; the effect on this build is not yet measured

- `CacheCleaner.prepare` stores `Date.now()` when the home is restored. After the build,
  `forceCleanupFilesOlderThan` runs a dummy Gradle build with `Cleanup.ALWAYS` and
  `setRemoveUnusedEntriesOlderThan(<that time>)` for `releasedWrappers`, `snapshotWrappers`,
  `downloadedResources`, `createdResources` and `buildCache`
  ([file](https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/cache-cleaner.ts)).
  "Unused" therefore means "not accessed since this job started", by Gradle's access-time journal.
  The setup-gradle docs say the same: files "initially restored … but that are not used … during
  the GitHub Actions Workflow" are removed.
- In Gradle 9.8.0 the artifact store is cleaned by `LeastRecentlyUsedCacheCleanup` on `files-2.1`
  (`WritableArtifactCacheLockingAccessCoordinator.createCleanupAction`), while `metadata-2.x` is
  cleaned only by `UnusedVersionsCacheCleanup` (a Gradle version no longer in use), never by age.
  Run 45085170658 matches: `files-2.1` lost 121 entries, `metadata-2.107` lost 0.
- A file in `files-2.1` counts as accessed when it is added (`GroupedAndNamedUniqueFileStore.move`)
  or when the artifact index returns it (`AbstractCachedIndex.lookup` calls
  `fileAccessTracker.markAccessed`). The index of parsed module descriptions
  (`PersistentModuleMetadataCache`) is constructed with no tracker, and
  `CachingModuleComponentRepository.resolveComponentMetaDataFromCache` answers from the cached
  description ("Using cached module metadata …") without opening the POM or module file. So
  **reading a module's parsed description does not count as using its POM or module file**; those
  files are removed by the clean-up when the job did not download them and did not resolve them
  as artifacts, and the description stays. Artifact files (jars) are marked when resolved, so a
  job that resolved a jar keeps it.
- If a jar is gone but its index record remains, `AbstractCachedIndex.lookup` finds the file
  missing, clears the record and returns nothing, so the repository is asked again. Whether the
  missing POM of a still-cached description is ever asked for again (dynamic and changing
  versions, expired descriptions, `--refresh-dependencies`) belongs to the question about
  Gradle's behaviour with a restored home; for static versions the descriptor is used as it is.
- What this means for the three jobs. A job that restores its own chain and is cleaned against its
  own run keeps what that run touched; a later run of the same job on another branch needs the
  same files unless it changes dependencies (new, so allowed to download) or reaches a code path
  the main run did not. An entry saved by job A and restored by job B (a cold start through the
  second or third restore key) lacks what only B needs. The deploy command (`check
  :web:jsBrowserDistribution`) already runs Dokka (run 45085170658 shows
  `:dokkaGeneratePublicationHtml`), but that it covers everything of
  `build :server:buildFatJar` is not shown by any log I have; see Gaps.
- `cache-cleanup: never` keeps everything restored. What then bounds the size is Gradle's own
  clean-up, which runs "currently once every 24 hours" with a default retention of "30 days" for
  downloaded resources and "7 days" for created resources and the build cache
  ([Gradle docs](https://docs.gradle.org/current/userguide/directory_layout.html)) and which runs
  when the daemon is stopped, as the action does before saving. I have not observed that on this
  build. The action's own documentation says that without its clean-up "it can lead to ever-larger
  Gradle User Home cache entries being saved and restored".

### F5. Yarn's folder: `gradle-home-cache-includes` against a step of its own — common practice and source

- `getCachePath` resolves each include with `path.resolve(gradleUserHome, rawPath)`, so an
  absolute path such as a folder under `~/.cache` is used as it is. The input's description is
  "Paths within Gradle User Home to cache", so a path outside it is undocumented behaviour.
- Included paths are saved in the one `gradle-home-v1|…-<sha>` archive with `caches`,
  `notifications` and `.setup-gradle`. That key changes with every commit, so every save on `main`
  that is not an exact hit uploads the whole yarn folder again; only the extracted entries named in
  F2 are shared. The clean-up never prunes it.
- The paths are part of the cache version
  ([`getCacheVersion` in `@actions/cache`](https://github.com/actions/toolkit/blob/0c3a9c332b678ff1e776f93d728a4ad279803abe/packages/cache/src/internal/cacheUtils.ts):
  the paths, the compression method and a salt are hashed), so adding a path makes every earlier
  home entry invisible once: the first runs after the change start empty (an outage during that
  window fails the build). I read this on `main` of the toolkit, not at the 4.0.5 tag, which I
  could not resolve; treat it as one source.
- A step of the repository's own does not have those effects. `actions/cache` v6.1.0 (MIT, `node24`)
  has `restore` and `save` actions
  ([restore](https://github.com/actions/cache/blob/55cc8345863c7cc4c66a329aec7e433d2d1c52a9/restore/action.yml),
  [save](https://github.com/actions/cache/blob/55cc8345863c7cc4c66a329aec7e433d2d1c52a9/save/action.yml)),
  and `restore` outputs `cache-hit` (exact match only) and `cache-matched-key`. The
  save can be placed after the build with `if: success() && github.ref == 'refs/heads/main'`, which
  setup-gradle v5 cannot do for its own entries. The same entry can be used by every job that runs
  yarn because its key holds no job id.
- The setup-gradle docs advise against "`actions/cache` configured to cache the Gradle User Home"
  and against `setup-java`'s `cache: gradle`. Yarn's folder is not the Gradle user home, so the
  advice does not cover it, provided its path does not lie under `~/.gradle`.
- A yarn folder is content-addressed per package version, so a restore through a prefix key of an
  older lock is harmless (a superset) and the missing packages are fetched; entries are immutable,
  so each lock change saves the whole folder once.

### F6. The state of the v5 line — established (releases, source, GitHub changelog)

- Latest release `v5.0.2`, 2026-02-23, commit `0723195856401067f7a2779048b490ace7a47d7c`; the
  floating tag `v5` resolves to the same commit. There has been no v5 release since; v6.0.0 came
  on 2026-03-23 and v6.5.0 on 2026-12-11. The v5 line is still MIT throughout (`LICENSE`).
- Runtime: `runs.using: 'node24'`, `engines.node >=24.0.0`. GitHub: "Beginning on June 16th, 2026,
  runners will begin using Node24 by default" and Node 20 was removed on 2026-09-23; the final
  notice says "Runners now use Node 24 for JavaScript actions." The notices name no date for
  retiring Node 24. The Node.js project's own end-of-life date for 24 was not checked.
- Cache client: `@actions/cache` 4.0.5, whose 4.0.0 release moved the package to "the new cache
  service (v2) APIs"; the bundled code selects v2 when the runner sets `ACTIONS_CACHE_SERVICE_V2`
  (`dist/setup-gradle/main/index.js`). 4.0.5 does not honour `ACTIONS_CACHE_MODE`, which newer
  clients (5.2.0, 6.2.0) do; the runner prints "Cache mode: write" in all logs I have, so this has no
  effect today.
- v6 (6.0.0 on 2026-03-23, latest 6.5.0): the caching moved into `gradle-actions-caching`, "a
  proprietary commercial component that is not covered by the MIT License", used by default
  (`cache-provider: enhanced`); configuration-cache support was removed; the action itself, wrapper
  validation and the `basic` provider stay MIT. `DISTRIBUTION.md` lists Basic Caching as MIT/open.
  The enhanced provider is "free forever" for public repositories now, with the licence a separate
  Terms of Use, which is the reason the sibling repositories that stay on v5 give.
- `basic` (`sources/src/cache-service-basic.ts` at v6.5.0) saves `caches` and `wrapper` with
  `cache.saveCache` under `setup-java-<OS>-<arch>-gradle-<hash of build files>` where the hash is
  `glob.hashFiles` over `**/*.gradle*`, `**/gradle-wrapper.properties`, `buildSrc/**/Versions.kt`,
  `buildSrc/**/Dependencies.kt`, `gradle/*.versions.toml` and `**/versions.properties`. It restores
  by exact key only ("No 'restoreKeys' is set, to start with a clear cache after dependency
  update"), skips the save when the exact key was restored, does not clean up, does not extract or
  share entries, does not honour includes or excludes, and has no write-only or overwrite mode. Its
  `cache-read-only` default is the same expression. Because the key holds no job and no workflow,
  jobs with different commands share one entry and the first to save on `main` fixes it until a build
  file changes; a job that needs more than that entry never saves it. The key does not include
  `kotlin-js-store/yarn.lock` or `gradle.properties`. After any build-file change the next build
  starts empty and needs the network for every dependency, including those downloaded before.

### F7. Space over many saves — estimate from run 45085170658 and the source

Sizes of the entries restored in run 45085170658 (compressed, as GitHub reports them): home
4,286,808 B; instrumented-jars 65,060 B; groovy-dsl 110,531 B; kotlin-dsl 263,866 B; transforms
36,559,713 B; wrapper distribution 150,834,304 B; dependencies 326,835,481 B; total 518,955,763 B.

- Stored again on each save: the home entry (new key per commit unless an exact hit; about 4 MB);
  `dependencies` and `transforms` whenever their file-name hash changes (about 327 MB and 37 MB);
  the small three likewise. Shared: the wrapper distribution (changes with the Gradle version only)
  and any extracted entry whose hash did not change. In run 45085170658 the wrapper was not saved
  again and the other five were.
- A changed set therefore adds about 368 MB; an unchanged set adds about 4 MB. With the default
  clean-up the file set changes whenever a dependency changes and whenever the clean-up removes
  something; once settled, runs add only the 4 MB home entry.
- Upper bound at rest for three chains: 3 x 371 MB + 151 MB = 1.26 GB (the `docs` chain is
  smaller). Each change of a chain's set leaves the previous 368 MB entries until 7 days after their
  last access (they are no longer restored once superseded). About (10 − 1.26) / 0.368 = 23 changed
  sets in a week reach the limit. Yarn's folder and any other cache of the repository are on top;
  the yarn folder's size is not known to this question.
- With `cache-cleanup: never` the dependency bundle only grows until Gradle's 30-day retention
  removes things, so each chain's bundle is the union of what it ever touched.

## How comparable projects do it

- **gradle/actions's own guidance** (`docs/setup-gradle.md` v5.0.2, "Select which jobs should
  write to the cache"): let one job write and the rest read, and have the writer download
  everything the readers need. This is the "one complete entry" design; here it would require the
  deploy `build` (the only job on `main`) to run the CI commands too.
- **SpartanGraphics** (`.github/workflows/ci.yml`): `setup-gradle@v6` with `cache-provider: basic`,
  CI runs on `push` to `main` ("the only place the Gradle cache is written") and on pull requests,
  and a push to `main` is never cancelled.
- **GeneralTools** (`Build.yml`): `setup-gradle@v6`, `cache-provider: basic`.
- **WebTools** (`ci.yml`, `pages.yml`): `setup-gradle@v5`, defaults, with a comment that v6 moved
  caching to a separately licensed component. **SpartanLabsBuildFramework** (`ci.yml`): pinned to
  commit `0723195…` (v5.0.2) at defaults, three jobs. **KotlinBottools** (`ci.yml`, `pages.yml`,
  `release.yml`): the same commit at defaults. None sets `cache-cleanup`, `gradle-home-cache-includes`,
  a timer or a read-only copy.
- **Gradle's own guidance for ephemeral CI** ([dependency caching](https://docs.gradle.org/current/userguide/dependency_caching.html)):
  seed one cache in a CI build and distribute it for other builds to use read-only through
  `GRADLE_RO_DEP_CACHE`; "an incomplete cache is fine, but an empty shared cache will only add
  overhead". The directory must hold `modules-2`; the feature is "incubating"; it concerns
  dependencies only, not yarn, and does not store anything between runs by itself.

## Pitfalls and regrets

- **Failed builds do save.** A 429 mid-build still saves, with the commit's key, and the entry cannot
  be repaired for that commit. If a failure ever leaves a damaged store (for example the "Problems
  writing to Binary store" failures of runs 43954157897 and 44817728032, whose cause this question
  does not establish), the save carries it to every later restore through the most-recent-first
  rule. Only a save guarded by `if: success()` prevents it, and setup-gradle v5 has no such input.
- **Entries cross jobs only on a miss.** Three chains look like one cache but are not; a chain whose
  entry expired restarts from another job's cleaned entry.
- **The deploy chain cannot be kept alive by a timer.** A timer in `deploy-spaceship.yml` would
  deploy, so after a quiet week its entry is gone and the next deploy restores `ci.yml`'s `build`
  chain through the second key. That chain must therefore contain what the deploy command needs.
- **The first timed run after a push is the one that saves.** A dependency changed on `main`
  reaches the CI chains only at the next timed run (or at a `push` run of `ci.yml` on `main`, which
  would build the same commit twice, as the deploy run does).
- **Bundles are all-or-nothing.** One file added to or removed from the dependency set stores a new
  327 MB entry; frequent changes of the set (a clean-up that removes one more file each run, or
  `never` with a rotating dependency) are what fills 10 GB.
- **A partial restore is silent.** If an extracted entry was evicted while the home entry remains,
  the job runs with part of the dependencies and downloads the rest; a build with no network then
  fails. The log line to watch is "Did not restore …".
- **v6's `basic` provider looks like a licence-clean drop-in and is not**: one entry per set of build
  files, shared by all jobs, no restore keys, no clean-up.
- **The v5 line has no release after 2026-02-23.** It works today; nothing found announces an end
  for its runtime or cache client, but it will not follow changes.
- **Renaming a workflow or a job id** changes the key prefixes and orphans the chain.

## Recommendation for this repository

Keep `gradle/actions/setup-gradle@v5` (pin it to the commit of v5.0.2 as the sibling repositories
do) at its default inputs for all three jobs, and treat the three jobs as three chains, each
with a writer on `main`:

1. Deploy `build` is already a writer. Give `ci.yml` a `schedule` trigger so its `build` and `docs`
   jobs run on `main`, save under `…|build[ea23…]-<sha>` and `…|docs[ea23…]-<sha>`, and are found
   by their own topic-branch and pull-request runs through the first restore key. Do not set
   `cache-read-only`, `cache-write-only`, `cache-overwrite-existing` or
   `gradle-home-cache-strict-match`. The timer's interval and the 60-day rule belong to the question
   about keeping packages between runs.
2. Keep `cache-cleanup` at `on-success`. Each job restores its own chain, so the clean-up only
   removes what that job's own successful runs did not touch, which is what bounds the size. Make the
   timed `build` job's command cover the deploy command so that the chain deploy falls back to is
   complete, and confirm completeness with the offline trial. If the trial shows that a job
   needs files its own cleaned chain lacks, set `cache-cleanup: never` for that job; the size is then
   bounded by Gradle's own 30-day retention.
3. Store yarn's folder with `actions/cache/restore` and `actions/cache/save` (v6.1.0 line) in the
   jobs that run yarn: key `<os>-yarn-<hash of kotlin-js-store/yarn.lock>`, a `restore-keys` prefix
   `<os>-yarn-`, and the save under `if: success() && github.ref == 'refs/heads/main' &&
   steps.<restore id>.outputs.cache-hit != 'true'`. Topic branches and pull requests only restore.
   Do not add it through `gradle-home-cache-includes`.
4. Do not use v6 `basic`, do not replace setup-gradle's Gradle entries with `actions/cache`, and do
   not add `GRADLE_RO_DEP_CACHE`. `basic` loses restore keys and clean-up and shares one entry
   between jobs. Caching Gradle's folder with `actions/cache` means switching the action's own
   caching off (its documentation says so), which loses the extracted entries and the clean-up.
   The read-only copy is incubating and still needs a store between runs. Keep it as the fall-back
   if the offline trial shows that no chain can be made complete.
5. State the one requirement the action cannot meet: "nothing is saved from a build that failed".
   The default clean-up makes a failed build's entry a superset, so nothing is lost; to forbid the
   save outright the Gradle entries would have to move to a step of the repository's own, at the
   price of the points in item 4.

The reasoning: the key logic already keeps jobs apart, so the work is to give every job a writer
that the 7-day rule and the deploy workflow's rules allow, and to store the one thing that is
outside the Gradle user home in a mechanism that fits it.

## Load-bearing claims

1. **Key parts and restore order.** `gradle/actions` v5.0.2, `sources/src/caching/cache-key.ts`:
   "Caches are restored by trying to match the these key prefixes in order: … The full key with SHA
   … A previous key for this Job + matrix … Any previous key for this Job (any matrix) … Any
   previous key for this cache on the current OS" and `return new CacheKey(cacheKey,
   [cacheKeyForJobContext, cacheKeyForJob, cacheKeyForEnvironment])`. Link:
   <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/cache-key.ts>
   (v5.0.2).
2. **The bracket is the workflow name plus the matrix.** Same file: "By default, we hash the workflow
   name and the full `matrix` data for the run" with `return hashStrings([workflowName,
   workflowJobContext])`; `setup-gradle/action.yml` sets `workflow-job-context` to
   `${{ toJSON(matrix) }}`. Link:
   <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/setup-gradle/action.yml>
   (v5.0.2). The two md5 values were reproduced from "OrganizationPage Deploy"/"OrganizationPage
   CI" plus `null`.
3. **Saving does not look at the outcome; a cancelled job does not save.** `action.yml`:
   `post-if: '!cancelled()'`; `gradle-user-home-cache.ts`: "Saves the cache entry based on the
   current cache key unless the cache was restored with the exact key, in which case we cannot
   overwrite it." and "Cache hit occurred on the cache key ${cacheKey}, not saving cache."; the
   clean-up alone depends on failure (`caches.ts`: "Not performing cache-cleanup due to build
   failure"). Link:
   <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/caches.ts>
   (v5.0.2).
4. **The `cache-read-only` default.** `setup-gradle/action.yml`: `default: ${{ github.event.repository
   != null && github.ref_name != github.event.repository.default_branch }}` (v5.0.2); its
   description: "By default this value is 'false' for workflows on the GitHub default branch and
   'true' for workflows on other branches."
5. **What the clean-up removes.** `docs/setup-gradle.md` v5.0.2: "Cache cleanup will attempt to
   remove any files that are initially restored to the Gradle User Home directory but that are not
   used used by Gradle during the GitHub Actions Workflow." and "the default behavior is for cache
   cleanup to run only when all Gradle builds in the Job are successful." Link:
   <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/docs/setup-gradle.md>.
   `cache-cleaner.ts`: `downloadedResources.setRemoveUnusedEntriesOlderThan(cleanupTime)`, where
   `prepare()` stores the time of the restore.
6. **Gradle 9.8.0 measure of "unused".** `WritableArtifactCacheLockingAccessCoordinator`: `new
   LeastRecentlyUsedCacheCleanup(new SingleDepthFilesFinder(DefaultArtifactIdentifierFileStore.FILE_TREE_DEPTH_TO_TRACK_AND_CLEANUP),
   fileAccessTimeJournal, getMaxAgeTimestamp(cacheConfigurations))` for the file store and only
   `UnusedVersionsCacheCleanup.create(CacheLayout.META_DATA.getName(), …)` for the metadata folder.
   `AbstractCachedIndex.lookup`: "fileAccessTracker.markAccessed(result.getCachedFile());".
   `CachingModuleComponentRepository`: `LOGGER.debug("Using cached module metadata for module '{}'
   in '{}'", …)`. Links, tag v9.8.0:
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/WritableArtifactCacheLockingAccessCoordinator.java>,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/internal/resource/cached/AbstractCachedIndex.java>,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/CachingModuleComponentRepository.java>.
7. **Gradle's own clean-up bounds the size when the action's is off.** Gradle documentation
   (read 2026-12-13): "Cleanup is performed periodically in the background (currently once every 24
   hours)." and "Default retention for unused resources is 30 days." Link:
   <https://docs.gradle.org/current/userguide/directory_layout.html>.
8. **Prefix hits and expiry.** GitHub docs: "If there are multiple partial matches for a restore
   key, the action returns the most recently created cache." and "GitHub will remove any cache
   entries that have not been accessed in over 7 days." Link:
   <https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching>
   (read 2026-12-13).
9. **Timed runs.** GitHub docs: "Scheduled workflows will only run on the default branch." and the
   `schedule` row "Last commit on default branch | Default branch". Link:
   <https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows.md>
   (read 2026-12-13). Changelog: "This change adds information about the repository, organization,
   and enterprise (when available)." Link:
   <https://blog.github.com/changelog/2022-09-27-github-actions-additional-information-available-in-github-event-payload-for-scheduled-workflow-runs/>
   (2022-09-27).
10. **Includes are paths in the Gradle user home and are saved in the home entry.** `action.yml`:
    "Paths within Gradle User Home to cache."; `gradle-user-home-cache.ts`: `private
    resolveCachePath(rawPath: string): string {` … `return path.resolve(this.gradleUserHome,
    rawPath)`. `@actions/cache` `getCacheVersion`: "const components = paths.slice()" then the
    compression method and `versionSalt` are added before hashing. Links:
    <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/gradle-user-home-cache.ts>,
    <https://github.com/actions/toolkit/blob/0c3a9c332b678ff1e776f93d728a4ad279803abe/packages/cache/src/internal/cacheUtils.ts>
    (toolkit `main`, 2026-12-13).
11. **The advice against a second mechanism concerns the Gradle user home.** `docs/setup-gradle.md`
    v5.0.2: "Avoid using `actions/cache` configured to cache the Gradle User Home" and "Avoid using
    `actions/setup-java` with the `cache: gradle` option".
12. **Dedup and bundling.** `gradle-home-extry-extractor.ts` v5.0.2: `entryDefinition('dependencies',
    ['caches/modules-*/files-*/*/*/*/*'], true)` and `entryDefinition('wrapper-zips',
    ['wrapper/dists/*/*/'], false), // Each wrapper directory cached separately`; keys from
    `${getCacheKeyBase(artifactType, CACHE_PROTOCOL_VERSION)}-${key}` with `key =
    hashFileNames(relativeFiles)`. Link:
    <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/src/caching/gradle-home-extry-extractor.ts>.
13. **v5 runtime and cache client.** `action.yml`: `using: 'node24'`; `sources/package-lock.json`:
    `"node_modules/@actions/cache": { "version": "4.0.5"`. `@actions/cache` `RELEASES.md`, 4.0.0: "The
    cache backend service has been rewritten from the ground up for improved performance and
    reliability. The @actions/cache package now integrates with the new cache service (v2) APIs."
    Links:
    <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/sources/package-lock.json>,
    <https://github.com/actions/toolkit/blob/0c3a9c332b678ff1e776f93d728a4ad279803abe/packages/cache/RELEASES.md>.
14. **Node dates.** GitHub changelog 2025-09-19 (edited through 2026-08-25): "Beginning on June 16th,
    2026, runners will begin using Node24 by default." and "…remove Node20 on September 23rd, 2026."
    Link: <https://blog.github.com/changelog/2025-09-19-deprecation-of-node-20-on-github-actions-runners/>.
    Changelog 2026-09-24: "Runners now use Node 24 for JavaScript actions." Link:
    <https://blog.github.com/changelog/2026-09-24-node-20-is-no-longer-available-in-github-actions/>.
15. **Releases.** `gh release list --repo gradle/actions` (read 2026-12-13): `v6.5.0 Latest
    2026-12-11T16:53:52Z`, `v5.0.2 2026-02-23T23:13:51Z`, `v6.0.0 2026-03-23T17:38:03Z`.
16. **v6 licence.** Release notes of v6.0.0: "The caching functionality in `gradle-actions` has been
    extracted into `gradle-actions-caching`, a proprietary commercial component that is not covered
    by the MIT License." Link: <https://github.com/gradle/actions/releases/tag/v6.0.0>.
    `DISTRIBUTION.md` at v6.5.0: "**Basic Caching** … **MIT** … Open … Configures basic Gradle User
    Home caching using 'actions/cache'." and "No matter how these limits evolve, the open-source
    Basic Caching provider will always remain a free, functional alternative for everyone." Link:
    <https://github.com/gradle/actions/blob/e8fca55a592a1b6a1217db26eec54c8faaf5aceb/DISTRIBUTION.md>.
17. **What `basic` does not do.** `docs/setup-gradle.md` at v6.5.0: "Unlike the Enhanced Caching
    provider, Basic Caching does not use restore keys. If no exact cache key match is found, the
    cache starts empty."; "**Cache cleanup** (`cache-cleanup`): Unused files are not removed from
    Gradle User Home before saving Gradle build state."; "**Include/exclude paths**
    (`gradle-home-cache-includes` / `gradle-home-cache-excludes`): The cached paths are fixed.".
    Source `sources/src/cache-service-basic.ts`: "return
    `${CACHE_KEY_PREFIX}-${process.env['RUNNER_OS']}-${process.arch}-gradle-${fileHash}`". Links:
    <https://github.com/gradle/actions/blob/e8fca55a592a1b6a1217db26eec54c8faaf5aceb/docs/setup-gradle.md>,
    <https://github.com/gradle/actions/blob/e8fca55a592a1b6a1217db26eec54c8faaf5aceb/sources/src/cache-service-basic.ts>.
18. **`actions/cache` v6.1.0.** `gh release list --repo actions/cache`: `v6.1.0 Latest
    2026-06-26T19:17:06Z`; `restore/action.yml`: `cache-hit: description: 'A boolean value to
    indicate an exact match was found for the primary key'`, `using: 'node24'`. Link:
    <https://github.com/actions/cache/blob/55cc8345863c7cc4c66a329aec7e433d2d1c52a9/restore/action.yml>.
19. **Read-only copy.** Gradle documentation (read 2026-12-13): "The shared read-only dependency
    cache is an incubating feature." and "an empty shared cache will only add overhead". Link:
    <https://docs.gradle.org/current/userguide/dependency_caching.html>.

## Gaps

- **Completeness is not measured.** No log shows what the 121 removed files of run 45085170658
  were, nor whether the deploy command's chain covers `build :server:buildFatJar` or Dokka's and the
  server's dependencies. It needs the offline trial (restore the three chains, run each command
  with no repository in reach). A cheap pre-check is `--dry-run` of both commands and a comparison
  of their task graphs, in particular whether `build` runs `:web:jsBrowserDistribution`.
- **Behaviour with a POM removed but its description kept** (dynamic and changing versions,
  expired descriptions) is only outlined here; it belongs to the question about Gradle with a
  restored home.
- **The `schedule` event's payload** is not documented as holding `repository` (the 2022
  changelog says it does, "when available"); the result does not depend on it. No log of a scheduled
  `setup-gradle` run was found to confirm the printed value.
- **The cache version rule** was read in the toolkit's `main`, not at the 4.0.5 tag, which the API
  would not resolve. The bundled client was seen to choose cache service v2 only through
  `ACTIONS_CACHE_SERVICE_V2`; that the hosted runner sets it was not read from a log.
- **No announced end for `@actions/cache` 4.0.5 or for Node 24** was found; the Node.js project's own
  end-of-life date for 24 was not checked. The v5 line receiving no release since 2026-02-23 is a
  fact; whether Gradle will release a v5.0.3 is unknown.
- **Where yarn's package folder is** (the default location or a Kotlin plugin setting), and its size,
  come from the question about the npm install; item 3 of the recommendation uses the path they
  give. Its size decides how many lock changes fit in 10 GB.
- **Failed-build saves cannot be prevented** with v5 inputs; whether a damaged Gradle store has
  ever been saved this way is not shown by the logs.
- **v6 enhanced provider's behaviour** was not examined (it is proprietary and out of scope);
  whether the `basic` provider skips its save after a failed build was not checked.
- The README's statement that a timed run keeps entries alive by restoring them was taken as given;
  only the action's restore of every referenced entry was read here.
