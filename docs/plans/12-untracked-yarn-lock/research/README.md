# Research: a locked npm install, and builds that outlast a registry outage

The web build's npm packages are to be locked by a committed `kotlin-js-store/yarn.lock`, and
the jobs that build the site are to keep passing while the npm registry or Maven Central refuses
or fails downloads. The questions below are the points that design depends on and that this
repository cannot answer by itself. Each answer lives in the findings file named under its
question.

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
  `deploy-spaceship.yml` runs on pushes to `main` that change more than `docs/`, and by hand.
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

### What the logs of 78 CI runs show

Every run of `ci.yml` from 2026-11-09 to 2026-12-13, by what the job's Gradle user home started
from:

| Gradle user home | Passed | Failed |
|------------------|-------:|-------:|
| started empty, no saved entry found | 53 | 5, each on a `429` from `repo.maven.apache.org` |
| restored from a saved entry | 84 | 3: two on "Problems writing to Binary store", one on a `504` from the npm registry |

- **The refusals** (runs 47276515951, 47276523431, 47518978024, 47529424431 and 47698490026). All
  five met the `429` on one file, `kotlin-gradle-plugins-bom-2.4.20.pom`, which Gradle asks for
  while it reads the POM of the Kotlin plugin. The request goes to `plugins.gradle.org`, which
  redirects it to `repo.maven.apache.org`. Each build gave up 8 to 10 seconds after it began to
  configure the project. In each of the five runs the other job passed.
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
    after it fails. The same for a POM that is read while another POM is parsed, where all five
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
