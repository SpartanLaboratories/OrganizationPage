# Research: a locked npm install, and builds that outlast a registry outage

The web build's npm packages are to be locked by a committed `kotlin-js-store/yarn.lock`, and
the jobs that build the site are to keep passing while the npm registry or Maven Central refuses
or fails downloads. The questions below are the points that design depends on and that this
repository cannot answer by itself. Each answer lives in the findings file named under its
question, that of question 8 in this file.

## What the questions take as given

### The build

- Gradle 9.8.0, Kotlin 2.4.20, Compose HTML 1.12.1, Ktor 3.6.0, Dokka 2.3.0, JDK 21. The Kotlin
  plugin downloads Node.js and yarn 1.22.22, installs the npm packages in `build/js`, and writes
  the lock to `kotlin-js-store/yarn.lock`.
- The configuration cache, the build cache and parallel execution are on in `gradle.properties`.
- Three jobs run Gradle, all on `ubuntu-24.04` and all with `gradle/actions/setup-gradle@v5` at
  its default settings:

  | Workflow | Job | Command |
  |----------|-----|---------|
  | `ci.yml` | `build` | `./gradlew build :server:buildFatJar` |
  | `ci.yml` | `docs` | `./gradlew dokkaGeneratePublicationHtml` |
  | `deploy-spaceship.yml` | `build` | `./gradlew check :web:jsBrowserDistribution` |

- `ci.yml` runs on pull requests and on pushes to every branch except `main`.
  `deploy-spaceship.yml` runs by hand, and on pushes to `main` that change a file outside `docs/`,
  or one in `docs/brand/` or `docs/dokka/`.
- Plugins come from the Gradle Plugin Portal, then Maven Central, then Google's repository; the
  libraries from Maven Central, then Google's.

### What has to hold

- A build whose dependencies have been downloaded before passes while npm and Maven Central
  cannot be reached, however long that lasts, also after the repository has been quiet for weeks.
- A build that needs something new gets through a refusal or a time-out of up to a few minutes by
  trying again. A longer outage may fail it.
- Nothing is added that needs an account, a secret, a payment or a host the build does not trust
  today; there is no second source and no mirror.
- Staging, the approval before production, the hand-over of the built files from one job to the
  next, and `publish-docs.yml` stay as they are. Nothing that is added deploys.
- A lock file that no longer matches the declared packages fails the build, which names the task
  that updates it. Nothing updates it on its own.

### What the logs of 80 CI runs show

Every run of `ci.yml` from 2026-11-09 to 2026-12-13, 17:40 UTC, by what the job's Gradle user home
started from:

| Gradle user home | Passed | Failed |
|------------------|-------:|-------:|
| started empty, no saved entry found | 55 | 7, each on a `429` from `repo.maven.apache.org` |
| restored from a saved entry | 84 | 3: two on "Problems writing to Binary store", one on a `504` from the npm registry |

- **The refusals** (runs 47276515951, 47276523431, 47518978024, 47529424431, 47698490026 and
  49141893656). All seven jobs met the `429` on one file, `kotlin-gradle-plugins-bom-2.4.20.pom`,
  which Gradle asks for while it reads the POM of the Kotlin plugin. The request goes to
  `plugins.gradle.org`, which redirects it to `repo.maven.apache.org`. Each build gave up 8 to 10
  seconds after it began to configure the project. The last of these runs lost both jobs, each of
  the others one of the two.
- **The two failures after a restore** (runs 43954157897, job `build`, and 44817728032, job
  `docs`). Both stopped 2 to 4 seconds into the configuration of the root project with "Could not
  resolve all dependencies for configuration 'classpath'. > Problems writing to Binary store in
  /home/runner/.gradle/.tmp/gradle….bin (exist: true)". The log gives no cause. The other job of
  each run restored the same entry and passed.
- **The npm failure** (run 42567549204). `yarn install` got a `504` from the registry. The job had
  restored its Gradle user home, which does not hold the npm packages.
- **The saved entries.** Every job that restored one took an entry that the deploy workflow's
  `build` job had saved on `main`, the only job that can save one; it did so twice on 9 November
  and once on 22 November. The last restore was on 23 November. At the next run, on 30 November,
  there was none left. One set takes about 0.5 GB: 312 MB of dependencies, 144 MB for the Gradle
  distribution, 35 MB of transformed files and 4 MB for the rest.
- **The clean-up before saving.** The deploy run of 22 November (45085170658) restored the entry of
  9 November, built, and then removed 121 files from Gradle's artifact store as unused before it
  saved again.

### What an earlier finding already answers

SpartanLabsBuildFramework's
[research on hosted test runs](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/abd84c364dcb1cf73e02a2768f1f5d3d9b10e52e/docs/plans/1-jvm-build-framework/5-ci/research/nested-build-job.md)
(its F3, F5 and F6, read and re-checked against their sources on 2026-12-13) answers these, and
they are not researched again:

- GitHub keeps 10 GB of cache entries per repository by default and removes an entry that has not
  been accessed for 7 days.
- A run restores entries of its own branch and of the default branch; a pull request's run also
  those of its base branch. What a pull request's run saves serves that pull request only.
- Only `push`, `workflow_dispatch`, `repository_dispatch`, `delete`, `registry_package`,
  `page_build` and `schedule` can save entries in the default branch's scope. So an entry saved by
  a timed run on `main` can be read by topic branches and pull requests.
- An entry cannot be changed once it is saved.
- `setup-gradle` v5.0.2 saves the `caches` and `notifications` directories of the Gradle user home
  and the Gradle distribution. It saves on the default branch only and restores everywhere.
- `GRADLE_RO_DEP_CACHE` points Gradle at a read-only copy of a dependency cache. The feature is
  incubating, and the copy must not be a home that a build is writing to.

## Questions

### 1. Where can downloaded packages be kept so that every branch finds them, however long the repository has been quiet?

- **Options.**
  - (a) GitHub's cache, saved on `main` and refreshed by a build on a timer.
  - (b) GitHub's cache, kept from expiring by a timed run that only reads it.
  - (c) Workflow artifacts, which can be kept for up to 90 days.
  - (d) An asset of a GitHub release, or a package in GitHub's own registry, which do not expire.
  - (e) The packages themselves, committed to the repository.
- **Requirements an answer must meet.**
  - A topic branch, a pull request and `main` can all read what was kept.
  - It is still there after several quiet weeks, and stays there through an outage that outlasts
    the expiry time, when the timed run cannot download anything either.
  - It costs nothing for a public repository, and needs no secret and no account.
  - A failed or incomplete build never replaces a good copy.
  - How it ends is known: what makes the copy disappear, and who would notice.
- **Evidence that would settle it.** GitHub's documentation on:
  - what counts as an access that restarts the 7 days: a restore, a lookup that downloads nothing,
    a save;
  - the order in which entries are removed above 10 GB, and what is charged;
  - timed runs: which branch and commit they use, how late or how rarely they start, and the rule
    that switches them off after 60 days without activity in a public repository, with what counts
    as activity and what switches them on again;
  - which permissions each option needs, and which runs of which branches can read it;
  - the size and lifetime limits of artifacts, release assets and packages.

  Also how established projects keep a build's downloads available across quiet periods.
- **Findings:** [`keeping-packages-between-runs.md`](keeping-packages-between-runs.md)

### 2. Which job's saved entries serve which job, and is what `setup-gradle` saves complete?

- **Options.**
  - (a) `setup-gradle`'s entries at its default settings, saved by whichever job runs on `main`.
  - (b) The same, with the clean-up before saving switched off or changed, and with yarn's package
    folder added to what is saved.
  - (c) Steps of the repository's own with `actions/cache`, for yarn's folder alone or for
    Gradle's as well.
  - (d) A read-only copy of the dependency cache, read through `GRADLE_RO_DEP_CACHE`.
- **Requirements an answer must meet.**
  - Each of the three jobs finds everything it needs, whichever job on `main` saved last.
  - Nothing is saved from a build that failed or stopped half-way.
  - A dependency that changes on `main` is in the saved copy after the next run there.
  - The entries of three jobs and the npm packages stay well below 10 GB over many saves.
  - Every part is openly licensed.
- **Evidence that would settle it.**
  - The source of `gradle/actions` at `v5.0.2`: how the key is built from the operating system, the
    job, the workflow and the commit; the order in which a restore falls back; when the entry is
    saved and when it is not; what the clean-up removes, by which measure of "unused", and whether
    it can remove files that another job needs.
  - Whether a run that a timer starts in `ci.yml` saves under the keys its push and pull request
    runs look for, and what the setting that limits saving to the default branch makes of a timed
    run.
  - The state of the v5 line: its Node.js runtime, the version of GitHub's cache service it uses,
    and its latest release; what v6 changes in licence and behaviour.
- **Findings:** [`which-entries-serve-which-job.md`](which-entries-serve-which-job.md)

### 3. What does Gradle 9.8.0 still ask of a repository when its user home was restored, and why did two builds fail right after a restore?

- **Options.**
  - (a) The restored home alone is enough: Gradle asks for nothing it has.
  - (b) The restored home with `--offline`, always or after a first attempt fails.
  - (c) The restored home with part of it left out of the saved entry, if that part caused the two
    failures.
  - (d) A read-only copy of the dependency cache beside a home of the job's own.
- **Requirements an answer must meet.**
  - The two failures are explained, or whatever their cause was is made harmless.
  - With everything stored, the build passes with no repository in reach.
  - A dependency that is not stored is still downloaded when the repositories answer.
- **Evidence that would settle it.**
  - Gradle's documentation and its source at `v9.8.0`: what the dependency cache keeps of a module
    (the parsed description, the files, the repository it came from, the checks that a file is
    missing there), and when any of it is asked for again.
  - What Gradle does when the parsed description of a module is present and its POM or module file
    is gone, as after a clean-up.
  - The source behind "Problems writing to Binary store": what runs inside that write, which
    failures it hides, and whether a refused download can be one of them. Reports of the same
    message in Gradle's issues.
  - How the Kotlin plugin fetches Node.js and yarn: through Gradle's repositories, and so from the
    same store, or on its own.
- **Findings:** [`gradle-with-a-restored-home.md`](gradle-with-a-restored-home.md)

### 4. What lets the npm install finish while the npm registry cannot be reached?

- **Options.**
  - (a) yarn's package folder restored, and nothing else.
  - (b) The same, with `--prefer-offline` or `--offline`.
  - (c) yarn's offline mirror: a folder of package archives that the configuration names.
  - (d) The installed `node_modules` restored.
  - (e) npm in yarn's place, with its own cache and lock.
- **Requirements an answer must meet.**
  - With the lock file committed, packages that are stored cause no request to the registry.
  - A package that is not stored is still fetched when the registry answers.
  - A stored package is checked against the lock's checksum before it is used.
  - It works through the tasks of Kotlin 2.4.20's plugin, with the configuration cache on.
- **Evidence that would settle it.**
  - The source and documentation of yarn 1.22.22: when it asks the registry with a lock and a
    filled folder, when without a lock, what `--offline` and `--prefer-offline` change, where the
    folder is and what decides that, and how stored archives are checked.
  - The source of Kotlin's plugin at `v2.4.20`: how it calls yarn, with which arguments,
    environment and configuration files, how a build adds an argument, and which other tasks use
    npm packages.
  - How Kotlin/JS projects keep yarn's folder between CI runs, and how large it gets.
- **Findings:** [`npm-packages-without-the-registry.md`](npm-packages-without-the-registry.md)

### 5. How should `kotlin-js-store/yarn.lock` be kept so that every system's build reads the same file and a stale one is noticed?

- **Options.**
  - (a) The file committed, with the plugin's default settings.
  - (b) The same, with the plugin's reports on a changed or a new lock set explicitly.
  - (c) The same, with a rule for the file's line endings.
  - (d) npm's `package-lock.json` in yarn's place.
- **Requirements an answer must meet.**
  - A lock that does not match the declared packages fails the build and names the task that
    updates it, in CI and on a developer's machine.
  - Windows and Linux builds accept the same committed file, and neither rewrites it.
  - An update is a change that can be read in a pull request.
- **Evidence that would settle it.**
  - Kotlin's documentation on locking npm packages, and the plugin's source at `v2.4.20`: the
    defaults of its report settings, what each outcome does to the build, and which tasks check
    and which rewrite the file.
  - Whether yarn 1.22.22 writes the same lock on Windows and Linux, packages for one system only
    included, and whether it reads a file with Windows line endings.
  - What Kotlin's releases and plans after 2.4.20 say about yarn and npm as the package manager.
  - What other Kotlin/JS repositories commit and configure.
  - What GitHub reports once a `yarn.lock` is in the repository: the dependency graph and alerts.
- **Findings:** [`the-yarn-lock-file.md`](the-yarn-lock-file.md)

### 6. How long do Gradle, its wrapper and yarn keep trying when a server refuses or times out, and how can that reach a few minutes?

- **Options.**
  - (a) The tools' own settings for attempts, pauses and time-outs.
  - (b) A step of its own that fetches what the build needs and is repeated with pauses, before a
    build step that runs once.
  - (c) The build step repeated when it fails.
  - (d) The job run again on another machine.
- **Requirements an answer must meet.**
  - A `429`, a `5xx` answer and a time-out that last up to a few minutes are ridden out, for
    Gradle's downloads, the Gradle distribution and yarn's.
  - A failing test or a compile error is not repeated.
  - The longest wait is bounded and known.
  - No action from an author the workflows do not already use is needed. A setting that its tool
    does not document as stable is named as such.
- **Evidence that would settle it.**
  - Gradle's source at `v9.8.0`: which answers count as passing trouble, how many attempts with
    which pauses, the settings that change them and whether they are documented, whether a pause a
    server asks for is honoured, and whether a repository is dropped for the rest of the build
    after it fails. The same for a POM that is read while another POM is parsed, where all the
    refusals happened.
  - The wrapper's settings for repeating its own download.
  - yarn 1.22.22's source: which answers it repeats, how often and with which pauses, for a `429`
    and a `504` in particular, and what its network settings change.
  - What Maven Central's operator says about `429`: what is counted, per what, how long a refusal
    lasts, and what it asks of CI builds. Whether a second attempt from the same machine can
    succeed within minutes.
  - How established projects repeat downloads in GitHub Actions without repeating tests.
- **Findings:** [`trying-a-refused-download-again.md`](trying-a-refused-download-again.md)

### 7. How can a hosted runner be cut off from the registries, so that a build shows it needs none of them?

- **Options.**
  - (a) Names pointed nowhere in the runner's hosts file.
  - (b) A firewall rule.
  - (c) The build run in a network namespace of its own, without a network.
  - (d) A proxy setting that refuses every connection.
  - (e) The tools' own `--offline` switches.
- **Requirements an answer must meet.**
  - Every host the build downloads from is out of reach, those it is redirected to included.
  - What the job itself needs from GitHub still works: its log, the saved entries, its artifacts.
  - A build that does ask for something fails soon, and its log names the host.
  - It can run on a topic branch without touching staging, production or what `main` has saved.
  - No action from an author the workflows do not already use is needed.
- **Evidence that would settle it.**
  - GitHub's documentation on what its Linux runners allow (administrator rights, changes to the
    network) and which hosts a runner must reach.
  - How the JVM and Node.js look up names and choose addresses, as far as that decides whether an
    option really blocks them.
  - How projects that promise offline or hermetic builds test that promise in CI.
  - What such a run costs if it is repeated on a timer, and what a test that only reads the
    workflow files can hold in its place.
- **Findings:** [`a-runner-without-the-registries.md`](a-runner-without-the-registries.md)

### 8. How can `main`'s entries be filled before the deploy workflow builds, and can a pull request store its own?

- **Options.**
  - (a) A job in front of the deploy workflow's `build` that calls the workflow which fills.
  - (b) The steps that fill, written into the deploy workflow as well.
  - (c) The deploy workflow started by the end of the workflow that fills (`workflow_run`).
  - (d) For pull requests: the workflow that fills, on the event `pull_request` too.
- **Requirements an answer must meet.**
  - One definition fills, checks and saves, and `main` is not filled twice at the same time.
  - The job in front of `build` has no environment, no secret and no step that deploys, and a time
    limit ends it.
  - `staging` and `production` stay as they are.
  - Nothing that a pull request's run saves can reach `main`, a pull request from a fork included.
- **Evidence that would settle it.** GitHub's documentation on:
  - what a job that calls a workflow may carry, and what the called workflow learns of its caller;
  - what becomes of the jobs behind one that fails, is cancelled or is skipped;
  - how runs wait for one another;
  - what the runs of pull requests may save.

  Also what pull requests from forks have stored in public repositories of late.
- **Findings:**
  [Filling before the deploy build, and for pull requests](#filling-before-the-deploy-build-and-for-pull-requests)

## Verification results

Every claim about the outside world that the findings rest on was opened again at its own source,
at the version it cites: 153 claims over the seven files. 152 hold, none fails and one is unclear.
Claims about this repository were checked against its files, its run history and the trial builds
below. Some conclusions that the findings draw from claims that hold did not hold themselves once the
build was tried; they come after this list.

- **Unclear:** the list of projects that raise Gradle's internal settings for repeats (claim 23 of
  [`trying-a-refused-download-again.md`](trying-a-refused-download-again.md)). Bisq, Gravitino,
  Wurst7 and Vivecraft could be checked, the others carry no link. Nothing below rests on it.

Points of precision that bear on how the claims are used:

- **GitHub looks through the branch before it looks at `main`.** A restore tries its key, then every
  entry that begins with the key, then its fall-back prefixes, all in the scope of the run's own
  branch, and only then the same in `main`'s
  ([reference](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)).
  An older entry of the branch that fits a prefix is therefore taken before an exact match on
  `main`. A job that wants the exact entry first needs two restores, the first without a prefix.
- **That a restore restarts the 7 days is not in GitHub's documentation, and stored entries show it.**
  No page says what counts as an access. An entry never changes, so one that outlives its time has been
  kept by being read. On 2026-12-13 [`square/okio`](https://api.github.com/repos/square/okio/actions/caches)
  listed eight entries, stored between 2 October and 5 November, all of them read that day.
  [`prettier/prettier`](https://api.github.com/repos/prettier/prettier/actions/caches?sort=created_at&direction=asc)
  listed two that were stored on 2025-12-24 and read that day, and 90 days is the longest time a public
  repository
  [can choose](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository#configuring-cache-settings-for-your-repository).
  This repository's own runs fit the same rule.
- **`actions/cache` packs a folder named in `path` whole.** A pattern that leaves out a file inside
  it has no effect
  ([source](https://github.com/actions/toolkit/blob/main/packages/cache/src/internal/cacheUtils.ts),
  `implicitDescendants: false`), so a file that must not be stored has to be deleted before the
  save. Its own Gradle example asks for no daemon to be running at that point.
- **A failed restore or save with `actions/cache` is a warning** and does not fail the job. A wrong
  input does, and so does a missing entry when `fail-on-cache-miss` is set.
- **`cache-mode` is enforced by GitHub's cache service.** The released `actions/cache` (v6.1.0 and
  v5.1.0) does not read the setting itself, so a save it refuses shows as a warning.
- **The copy of a dependency cache that Gradle documents** is `caches/modules-2` without `*.lock`
  and `gc.properties`, for Gradle versions that share its format.
- **Gradle's public setting for removing unused downloads counts in days**, from a record of
  accesses that lies outside that copy. The point in time that `setup-gradle` removes by is a method
  Gradle does not publish.
- **The committed `gradle-wrapper.jar` is one that `setup-gradle` v5.0.2 knows** (8.14 to 8.14.4).
  Its list ends at 9.5.0-milestone-3. With a newer jar the action asks `services.gradle.org` at the
  start of every job, and fails when that host is out of reach.

### What the trial builds corrected

- **A restored home is enough for 24 hours, not for good, and the two failures right after a restore
  came from the network.** [`gradle-with-a-restored-home.md`](gradle-with-a-restored-home.md) names
  the rule (a record that an artifact is missing expires after 24 hours) but takes it to be without
  effect here, finds no open range of versions in the build (F1), rules the network out as the cause
  of "Problems writing to Binary store" (F3), sees no link between the restore and the two failures
  (F4), and advises against `--offline` in the normal run. This build has eight such records and one
  open range. A set older than a day asks the registries about them, and a refusal ends in exactly
  that message.
- **The check without registries has to use the switch that the jobs use.**
  [`a-runner-without-the-registries.md`](a-runner-without-the-registries.md) (F7) wants `--offline`
  kept out of it, because the switch hides those expired records. Without the switch the check fails
  on every set older than a day.
- **Dokka asks for nothing.** [`a-runner-without-the-registries.md`](a-runner-without-the-registries.md)
  (F4) expects it to fetch package lists from `kotlinlang.org` and `docs.oracle.com`. Neither host was
  asked in any trial, and the reference built with every host refused carries the same links to
  Kotlin's own reference as the published one.
- **yarn's folder serves a build with the lock file only when an install with the lock file filled
  it.** [`npm-packages-without-the-registry.md`](npm-packages-without-the-registry.md) (F1) counts the
  package `karma` among those that cause no request. yarn files it under another name when it
  installs without a lock file, and then asks GitHub for it again.
- **`docs` needs nothing that a CI `build` does not store.**
  [`gradle-with-a-restored-home.md`](gradle-with-a-restored-home.md) names Dokka's own packages as a
  likely gap in what the deploy workflow's `build` leaves behind. There is none: the site carries the
  reference, so that build runs Dokka as well.
- **`--info` helps to find a hidden refusal, and a stack trace does not.**
  [`gradle-with-a-restored-home.md`](gradle-with-a-restored-home.md) (F9) expects the opposite. The
  stack trace shows Gradle's own trouble and neither the host nor its answer; see
  [How Gradle reports a failed request](#how-gradle-reports-a-failed-request).
- **The lock file has Unix line endings wherever it is written.**
  [`the-yarn-lock-file.md`](the-yarn-lock-file.md) (F4) expects Windows ones from a Windows machine.
  yarn wrote Unix ones there too.

## Trial builds

Builds of this repository at `e9ace62` on a Windows machine with JDK 21, each with a Gradle user home
and a yarn folder of its own. Every connection went through a local proxy that passed it on, refused
it, broke it off or left it without an answer, and that recorded the host. "Nothing asked" means that
the proxy saw no connection at all.
No trial ran on a GitHub runner.

"The stored packages" are three folders copied into an otherwise empty home: Gradle's
`caches/modules-2` without `*.lock` and `gc.properties`, `wrapper/dists`, and yarn's folder, filled by
an install with the lock file in place. "The clean-up" is the one that `setup-gradle` runs before it
saves. The age of a set was changed by moving the clock that Gradle reads, with a property that Gradle
keeps for its own tests.

### What a build downloads

The CI `build` command from nothing passed and opened 969 connections:

| Host | Connections | For |
|------|------------:|-----|
| `registry.yarnpkg.com` | 812 | the descriptions and archives of 435 npm packages |
| `repo.maven.apache.org` | 112 | libraries and plugins |
| `plugins.gradle.org`, `plugins-artifacts.gradle.org` | 26, 6 | plugins |
| `github.com`, `release-assets.githubusercontent.com` | 4, 2 | the Gradle distribution, the yarn archive, the version of `karma` |
| `dl.google.com` | 3 | libraries |
| `codeload.github.com`, `raw.githubusercontent.com` | 1, 1 | `karma`, the one npm package that Kotlin takes from GitHub |
| `services.gradle.org`, `nodejs.org` | 1, 1 | the Gradle distribution, Node.js |

`caches/modules-2` then holds 335 MB, the distribution 164 MB and yarn's folder 103 MB. Packed they
come to about 310, 144 and 41 MB, half a gigabyte together.

### What passes while every host is refused

| What is stored | Command | Result |
|----------------|---------|--------|
| the stored packages after a CI `build`, some hours old | each of the three | passed, nothing asked |
| the same, 30 days old | each of the three | **failed**: `plugins.gradle.org` was asked, then "Problems writing to Binary store" |
| the same, 30 days old, with `--offline` | each of the three | passed, nothing asked |
| the packages fetched from nothing by a dry run of the CI `build` command and `kotlinNpmInstall` | each of the three | passed, nothing asked |
| yarn's folder filled without the lock file | CI `build`, deploy `build` | failed: `codeload.github.com` was asked for `karma` |
| no lock file in the checkout | npm install | failed: the npm registry was asked, although every package was stored |
| what the clean-up leaves after the deploy `build` | each of the three, with changed sources | passed, nothing asked |
| what the clean-up leaves after `docs` | deploy `build` | failed: Maven Central was asked for `kotlin-test-js-2.4.20.klib` |

After the deploy `build` the clean-up removed 557 files, all of them POM or module files. After `docs`
it also removed 46 packages that the other two jobs need, the archives of Node.js and yarn among
them.

### A stored set that is older than a day

- The line lies at 24 hours. With the hosts refused, Gradle configured the build on a set that was 20
  hours old without a request, and failed on one that was 25 hours old.
- With the hosts in reach, a dry run of the CI `build` command on a 30-day-old set asked for ten
  addresses and downloaded nothing. The build that followed, with the hosts refused, passed and asked
  for nothing.
- Eight of the ten are jars that do not exist, beside modules that consist of a description only: the
  markers of the build's six Gradle plugins at the Plugin Portal, and `kotlinx-coroutines-bom` 1.7.3
  and `jackson-bom` 2.22.2 at Maven Central. Gradle keeps the record that an artifact is missing for 24
  hours
  ([source](https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultCachePolicy.java#L43-L47)).
- The other two are the Plugin Portal's and Maven Central's lists of the versions of `commons-lang3`.
  The Ktor plugin 3.6.0 asks for that library as `[3.18.0,)`, any version from 3.18.0, and such a list
  is kept for 24 hours as well.
- With the hosts refused, Gradle tried the first of the eight three times, gave the Plugin Portal up
  for the rest of the build, and failed with:

  ```
  A problem occurred configuring root project 'OrganizationPage'.
  > Could not resolve all dependencies for configuration 'classpath'.
     > Problems writing to Binary store in …/.tmp/gradle….bin (exist: true)
  ```

  The host, the address and the refusal appear nowhere in it. `--stacktrace` adds "Edge … has no
  target nodes", `--info` the refused address. A `429` in place of the refused connection ends the
  same way, and so does a refusal by only one of the two registries.
- With `--offline` the same set passed.
- Configured 153 times on a set less than a day old, with the hosts in reach, the build passed each
  time.

### A dry run as the step that fetches

- With the configuration cache on, `--dry-run` resolves what the command's tasks take as input, and
  so downloads it. From an empty home a dry run of the CI `build` command downloaded the same 223
  packages as the build itself, file for file.
- `kotlinNpmInstall` then installs the npm packages. It compiles nothing and runs no test.
- The same command without `--dry-run` reports "Reusing configuration cache", also with the five
  init scripts of `setup-gradle` in place and with the variables that a runner changes from step to
  step.
- With `--offline` on a set older than a day, the build does not take the dry run's configuration over
  ("cached version information for org.apache.commons:commons-lang3:[3.18.0,) has expired"). It
  configures the project again and passes, without a request.
- With one jar taken out of the stored packages, the dry run with `--offline` fails and names it: "Could
  not download ktor-server-core-jvm-3.6.0.jar (io.ktor:ktor-server-core-jvm:3.6.0): No cached version
  available for offline mode". With an empty yarn folder, `kotlinNpmInstall --offline` fails and names
  the first archive it lacks: "Can't make a request in offline mode". Neither asks for anything.
- After a dry run of the CI `build` command the clean-up removed no package, so the dry run had used
  every one of them.

### The lock file

- A lock file that no longer matches passes `kotlinNpmInstall` and fails `kotlinStoreYarnLock` with
  "Lock file was changed. Run the `kotlinUpgradeYarnLock` task to actualize lock file". The committed
  file is left as it was.
- With `reportNewYarnLock` set to true in the root build file, an install without a lock file fails
  in the same place with the same text. The file that it wrote stays in `kotlin-js-store/`, so the
  next run on that checkout passes. With the lock file in place the setting changes nothing, and
  `kotlinUpgradeYarnLock` passes.
- A lock file with Windows line endings is accepted and left as it is.
- GeneralTools committed its lock file from a Windows checkout in October. Its Linux runs have
  executed the check and passed since.
- `karma` stands in the lock file without a checksum, as version 6.4.4 for the tag 6.4.5. A changed
  copy of it in yarn's folder was installed without a word.

### How the tools try again

Against a local server that answers with an error:

| Tool | Answer | Requests, in seconds from the first | Outcome |
|------|--------|-------------------------------------|---------|
| Gradle 9.8.0 | `429` with `Retry-After: 2`, or `504` | 0, 1, 3 | gives up |
| Gradle 9.8.0 | `403` | 0 | gives up |
| Gradle, its two internal properties raised, in `gradle.properties` or on the command line | `429` four times | 0, 1, 3, 7, 15 | passes |
| yarn 1.22.22 | `429` | 0 | gives up |
| yarn 1.22.22 | `504` | 0, 3, 6, 9, 12 | gives up |
| yarn 1.22.22 | `504` for a package's archive | one | gives up |

### How Gradle reports a failed request

A dry run of the CI `build` command with `--offline`, and the same dry run while the host failed:

| What is missing | How the host failed | What Gradle reports |
|-----------------|---------------------|---------------------|
| a plugin: nothing is stored, or not this version | `502`, `429`, a broken connection, no answer | "Plugin … was not found in any of the following sources", word for word the report with `--offline`. It names neither the host nor its answer |
| a library: not this version | `502`, a broken connection, no answer | "Could not GET 'https://…'" with the answer, the break or "Read timed out". With `--offline` it is "No cached version of … available for offline mode" |
| nothing: a build script does not compile | not asked | "Script compilation error", the same with `--offline` |

- Two equal reports therefore do not show that a failure has nothing to do with the network.
- For a missing plugin, `--info` names a request that was answered ("Failed to get resource: HEAD.
  [HTTP 429: https://plugins.gradle.org/…") and one that was broken off ("The target server failed to
  respond"). When the host never answers, nothing names it. `--stacktrace` names none of them.
- Against a host that never answers, Gradle waits 30 seconds in each of its three attempts. The dry run
  ended after about two minutes.
- With `--info` a dry run that passes logs about 1,300 lines. The build after it takes the stored
  configuration over although it runs without `--info`.

## Summary of findings

### Why two builds failed right after a restore

Both failed on a request to a registry. Gradle shows neither the request nor the answer, so this rests
on the age of what had been restored and on trials that end in the same text.

- Gradle asks nothing about a stored set for 24 hours. After that a build asks again for what may
  have changed: whether eight jars that did not exist still do not, and which versions of
  `commons-lang3` there are by now.
- When one of those requests fails, Gradle gives that registry up for the rest of the build. The open
  range of versions then leaves a hole in the graph of dependencies, and what Gradle reports is the
  trouble it has in writing that graph down: "Problems writing to Binary store". In the trials a
  refused connection and a `429` both ended in the text of the two runs, word for word.
- The entry that both runs had restored was saved on 2026-11-09 and was 7.6 and 11.6 days old. In the 80
  CI runs from that day to 2026-12-13, 149 jobs set Gradle up. 87 of them restored a set, and 62 of
  those sets were older than a day. Both failures are among the 62. No start with a younger set ended
  so.
- The other 62 jobs had restored nothing. Seven of them failed on a `429`, the latest two on
  2026-12-13, and there Gradle names the refused address. It is one cause under two texts.
- With one `504` from the npm registry, that accounts for all nine of the 80 runs that failed.

Which of the requests failed in the two runs, and with what answer, cannot be recovered from their
logs.

A stored set can therefore be relied on, on one condition: the build must not ask about it again.

### Using what is stored, whatever its age

`--offline` is the switch for that. With it Gradle takes stored dependencies "regardless of whether
they are due to be checked again"
([dependency caching](https://docs.gradle.org/9.8.0/userguide/dependency_caching.html)), and the Kotlin
plugin hands it on to yarn. With the three parts below stored and the lock file in place, the command
of each of the three jobs passes on a set of any age and asks nothing.

It cannot simply be added to the commands. When something is missing, the build fails and nothing is
downloaded. So the step that fetches comes first and settles which way the build runs:

1. It tries with `--offline`: a dry run of the job's own command, then `kotlinNpmInstall` for the two
   jobs that build the site. When both pass, everything is there, and the build runs with `--offline`
   too. What is missing is named at once, without a request.
2. Otherwise it runs the same two commands without the switch, as often as needed, and the build runs
   without it as well. The dry run has renewed the records by then, and they last the build for another
   day.

Ordinary builds, which need nothing new, then ask no registry for anything, so a refused download
cannot reach them. The two steps have to agree on the switch, because it is part of what Gradle finds a
stored configuration by.

Two things come with it:

- On a set older than a day the build step configures the project a second time instead of taking the
  dry run's result over. It still asks nothing.
- **One library among the build's own tools is not fixed by any file of the repository.** The Ktor
  plugin asks for `commons-lang3` in "any version from 3.18.0"
  ([source](https://github.com/ktorio/ktor-build-plugins/blob/v3.6.0/plugin/build.gradle.kts#L32)), so a build
  on the network takes the newest release, 3.22.0 since 2026-11-11. With `--offline` the stored version
  stays in use until the set is filled anew. The library works in the build and is no part of the site.

### Locking the npm packages

Commit `kotlin-js-store/yarn.lock` as the Kotlin plugin writes it, and state the rule for it in the
root build file ([`the-yarn-lock-file.md`](the-yarn-lock-file.md)):

- a lock file that does not match fails the build, and nothing replaces it by itself. Both are the
  plugin's defaults at 2.4.20, written out so that a change of defaults cannot undo them;
- a missing lock file fails the build too. This is not the default: the plugin writes a missing file
  without a word, which is the untracked file of today.

`./gradlew kotlinUpgradeYarnLock` is the one way to update it, and the failure names that task. The
check comes after the npm install, so a lock file that does not match costs the requests to the
registry first. The file changes with a declared npm package and with most Kotlin updates, because the
plugin brings its own build tools; Kotlin 2.5.0, released on 2026-12-02, will carry such a change.

A `.gitattributes` rule keeps the file on Unix line endings in every checkout, as GeneralTools has it.
The build accepts both, so the rule serves readable differences and a quiet `git status`.

GitHub reads the committed file. Dependabot alerts on Kotlin's build tools become possible, and their
remedy is a Kotlin update or a yarn resolution, not an automatic pull request.

npm in yarn's place does not fit: it is not the plugin's default, and an open defect makes its lock
depend on leftovers of earlier installs.

### What has to be stored, and what fills it

Three parts, each decided by a file of its own:

| Part | Decided by | Packed |
|------|------------|-------:|
| the Gradle distribution | `gradle/wrapper/gradle-wrapper.properties` | 144 MB |
| Gradle's modules, Node.js and yarn among them | the build scripts and the version catalog | 310 MB |
| the npm packages in yarn's folder | `kotlin-js-store/yarn.lock` | 41 MB |

- **One set serves all three jobs.** What the CI `build` command needs includes everything that the
  deploy `build` and `docs` need. What `docs` needs does not include the rest.
- **A dry run fetches it.** `--dry-run` of a job's own command downloads what the command uses, file for
  file, and `kotlinNpmInstall` adds the npm packages. A task written to resolve every configuration is
  not needed.
- **The npm part is only good for the lock file it was filled under.** `karma` comes from GitHub
  without a checksum and is stored under a version that is not its tag's, so a folder filled under
  another lock file could hand over an old copy unnoticed. Every other package is stored under a name
  that holds its checksum.
- **Modules stored under older build files are still of use.** What has not changed comes from them
  and only the rest is downloaded.

### Which mechanism stores it

Steps of the repository's own with `actions/cache` fit. GitHub maintains the action, it is openly
licensed, and it stores the copy that Gradle documents.

The entries that `setup-gradle` saves do not fit
([`which-entries-serve-which-job.md`](which-entries-serve-which-job.md)):

- It keeps an entry per job and commit, and the widest of its fall-backs takes the newest entry of
  any job. An entry that `docs` left cannot serve the other two.
- It saves after a failed build as well, and then not again for that commit. What a second attempt
  downloads is not stored until `main` moves, which in a quiet repository takes weeks.
- It does not hold yarn's folder.
- v5.0.2 is the last release of its line. In v6 the full store is proprietary, and the openly licensed
  one has neither a fall-back nor a clean-up.

The price is that each job makes Gradle's transformed files and compiled build scripts anew. In CI the
Gradle step of `build` took 99 seconds in the median after a restore and 136 from an empty start, that
of `docs` 66 and 91; the part of that gain that comes from the downloads stays. `setup-gradle` itself
stays, with its store switched off, for its check of the wrapper and its job summary.

How the entries are filled:

- **From nothing when a key is new, and saved only once everything has been fetched.** An entry then
  holds what a clean machine downloads and no more, and it does not grow from update to update. The
  clean-up that would otherwise be needed rests on a method Gradle does not publish. The files that
  decide the key changed four times in the repository's first three months, so a full download is
  rare.
- **Saved only after the check below has passed on a copy of what will be stored.** A job whose dry run
  finds the set complete builds with `--offline`. A set that lacks something only the build itself asks
  for would then fail that build although the registries answer. A set that has been through the check
  cannot do that.
- **By one writer.** One workflow does nothing but fetch, check and save, and the jobs that build only
  read. The check runs their commands, so a commit whose own build fails stores nothing.
- **On topic branches, for pull requests and on `main`.** A run reads entries of its own branch and of
  `main`, so a new dependency is stored for the branch that brings it in. `main` cannot read that entry,
  and neither can a pull request's run, so each of them is filled for itself
  ([below](#filling-before-the-deploy-build-and-for-pull-requests)).
- **The list of stored folders has to be the same, letter for letter, wherever it is restored or
  saved.** GitHub makes it part of what an entry is found by.

### Filling before the deploy build, and for pull requests

What a merge brings in has to be downloaded once more on `main`. The deploy workflow can do that before
it builds, and the runs of a pull request can have entries of their own. GitHub's documentation was read
for this at
[`github/docs` `9fb6558`](https://github.com/github/docs/tree/9fb65586695730468eb620cc391d312f00094793) on
2026-12-13.

**A job in front of `build` calls the workflow that fills.** The steps then stand in one place.

- The called workflow is the file
  [of the same commit](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_iduses).
  Its event, commit and ref are
  ["same as the caller workflow"](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_call),
  so what it saves belongs to the branch of the calling run. `rolldown/rolldown` lists under
  `refs/heads/main` [entries](https://api.github.com/repos/rolldown/rolldown/actions/caches?key=esbuild-snapshots)
  that only [a workflow without a trigger of its own](https://github.com/rolldown/rolldown/blob/main/.github/workflows/reusable-cargo-test.yml)
  stores.
- A deployment started by hand therefore looks to it like a run by hand of its own. An input has to say
  that it has been called.
- The job that calls can carry a name, inputs, secrets, a matrix, a condition, the jobs it needs, a
  concurrency group, permissions and `cache-mode`, and
  [nothing else](https://docs.github.com/en/actions/reference/workflows-and-actions/reusing-workflow-configurations#supported-keywords-for-jobs-that-call-a-reusable-workflow):
  no environment, no steps and no `timeout-minutes`. Its time limit has to stand in the called workflow.
- The called workflow gets no secret that the call does not name, and none of the variables that the
  deploy workflow sets for all its jobs.
- It may not ask for more of the cache than its caller allows, or
  [the run does not start](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching#cache-access-in-reusable-workflows).
  `cache-mode: read` therefore belongs on the jobs that build and not on the deploy workflow as a whole.

**A failure ends everything behind it.** When a job fails or is skipped, the jobs that need it are
skipped, and this
["applies to all jobs in the dependency chain from the point of failure or skip onwards"](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idneeds).

- A condition that lets `build` run all the same does not reach the jobs behind it. `staging` and
  `production` would each need one too
  ([runner issue 2205](https://github.com/actions/runner/issues/2205), open since 2022).
- A fill that finds nothing to do has to pass. A job that is skipped takes `build` with it.
- "Re-run failed jobs" runs the failed job again and the jobs that depend on it, for
  [30 days](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs) after
  the first run.

**Runs on one branch can wait for one another.** A concurrency group holds across workflows. By default
a run that comes in replaces the one that waits. With `queue: max`,
[since May 2026](https://github.blog/changelog/2026-05-07-github-actions-concurrency-groups-now-allow-larger-queues),
[up to 100 wait](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#concurrency)
and none is cancelled. The later run then looks up after the earlier one has saved, and downloads
nothing.

**A pull request's run saves for that pull request alone.** Its entries lie in the scope of the merge
ref and "cannot be written to the default branch's scope", and the limits on untrusted events of June
2026
[do not touch it](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching#cache-access-for-low-trust-workflow-triggers).

- That holds for forks. `vitejs/vite`, `home-assistant/core`, `withastro/astro`, `pnpm/pnpm` and
  `prettier/prettier` list entries that pull requests from forks stored between 10 and 13 December 2026,
  some by people with no other tie to the project. Their workflows set the token to `contents: read` or
  to nothing at all: saving asks for no permission.
- The run reads the entries of its merge ref, of its base branch and of `main`, not those of the branch
  it comes from. A branch that brings something new and has a pull request is therefore filled twice and
  stored twice: about 1 GB for 7 days.

**What it costs in time.** In the last passing runs the Gradle step took 120 to 162 seconds in the CI
`build`, 83 to 121 in `docs` and 57 to 148 in the deploy `build`. A fill downloads and then runs all
three commands, by estimate about ten minutes. One that finds nothing to do takes a runner's start and
two look-ups.

What does not fit:

- **The steps written into the deploy workflow as well.** Two places would save, and somebody has to
  keep them alike.
- **The deploy workflow started when the filling one ends** (`workflow_run`). Such a run belongs to
  [the default branch](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#workflow_run)
  whatever started it, and no list of paths can decide whether it starts.

### Keeping it through quiet weeks

A run on `main` once a day that restores the set as the jobs do keeps it from expiring
([`keeping-packages-between-runs.md`](keeping-packages-between-runs.md)). A restore asks neither npm
nor Maven Central, so this works through an outage of any length. Once a day leaves room for five late
or dropped runs within the 7 days. Entries that a run on `main` saves can be read by every topic
branch and every pull request, those from forks included, and by no means the other way round.

Two limits bear on it:

- **Space.** One set is half a gigabyte of the 10 GB that a repository has at no cost. Above that
  GitHub removes the entry whose last access is oldest, and the daily run makes `main`'s the most
  recent.
- **60 days without activity.** GitHub then switches off timed workflows in a public repository. The
  set expires 7 days later, and the next build needs the registries. The person whom GitHub tells
  about the workflow's runs can switch it on again. A build after more than about nine quiet weeks is
  therefore not covered.

The stores that do not expire do not fit. A release asset or a package in GitHub's registry needs a
write permission that no build job has today, can be replaced from any branch, and publishes other
projects' packages to everyone. Artifacts end after 90 days and are harder to find. Packages committed
to the repository would stay in its history for good, and Gradle's store cannot be committed.

### Trying again

The tools do not try long enough by themselves
([`trying-a-refused-download-again.md`](trying-a-refused-download-again.md)). Gradle makes three
attempts within 3 seconds. yarn makes one after a `429` and five within 12 seconds after a `504`.

The step that fetches is repeated as a whole, and the build step that follows it runs once. That covers
Gradle's modules, the distribution that the wrapper downloads, Node.js, yarn and the npm packages. Four
attempts on the network with pauses of 30, 60 and 90 seconds ride out a refusal of three minutes and
more, and a time limit on the step bounds a server that hangs. Each attempt keeps what the one before it
has downloaded. Every failed attempt is repeated, whatever failed, because Gradle's report does not say
whether a host is behind it ([trial](#how-gradle-reports-a-failed-request)). `--info` on these commands
names a request that was refused or broken off.

What does not fit:

- **Gradle's two properties for more attempts and longer pauses.** They work from `gradle.properties`,
  but they are internal, undocumented, would slow every local build down when a server is gone, and do
  nothing for yarn or the wrapper.
- **The wrapper's own retries.** The committed jar is too old to know them, and a newer one makes
  `setup-gradle` ask `services.gradle.org` at the start of each job.
- **Repeating the build step or the job.** Either repeats compiling and tests.

### Showing that a build needs no registry

A network namespace that holds nothing but the loopback interface cuts a command off from every host
without a list of names ([`a-runner-without-the-registries.md`](a-runner-without-the-registries.md)).
The build asked eleven hosts, some of them only by redirect, so a list would miss one sooner or later.
GitHub's Linux runners allow it through `sudo`, nothing is left behind on the runner, and the steps
before and after keep their network.

The check takes the steps that the jobs take, on a set restored as the jobs restore it: the attempt with
`--offline`, then the build the way that attempt settles. The switch alone would not show enough,
because it binds Gradle's own downloads and yarn and nothing else. The namespace shows that the wrapper,
Node.js, Dokka, webpack and the tests need no host either. Run every day on `main`, the check meets a set
that is older than a day, which is the case that fails without the switch. Run on any branch that
changes what the build declares, it finds a download that the fetching step misses.

Tests that read the workflow files can hold the settings in place: that all three jobs restore before
they build, that only the one workflow saves, that the check takes the jobs' own steps, and that
nothing in it deploys. Whether the stored set is complete, only a run shows.

### What stays uncertain

- **Nothing has run on a GitHub runner yet.** The trials ran on Windows. That the namespace works there
  as described, and that the paths are the ones expected, shows at the first run of the check.
- **How long a `429` lasts** is not published. Maven Central's operator calls first blocks deliberately
  short and gives no figure. Three minutes is a bet on "short".
- **What counts as activity** is not defined by GitHub. Neither is what counts as an access, but stored
  entries show that a restore does ([verification results](#verification-results)). Here an entry's last
  access time shows it after the first daily run.
- **A called workflow, runs that wait for one another and a pull request's entries** are documented and
  in use elsewhere. None of them has run in this repository.
