# Systems design: locked npm packages, and Gradle jobs that outlast a download outage

Covers: [SpartanLaboratories/OrganizationPage#12](https://github.com/SpartanLaboratories/OrganizationPage/issues/12),
"Local JS builds leave an untracked kotlin-js-store/yarn.lock".

This document designs the systems that lock the web build's npm packages and that keep the three
jobs that run Gradle passing while the npm registry, Maven Central and the build's other download
hosts refuse or fail: what each system owns, how the systems meet one another and the workflows of
today, and the units the work is built in.

Status: systems design — implementation plans to follow.

Related: the research, [`research/README.md`](research/README.md), whose trial builds and summary
this design rests on; the deployment rules in [`CLAUDE.md`](../../../CLAUDE.md) and
[`docs/DEPLOYMENT.md`](../../DEPLOYMENT.md), which bind everything under `.github/`.

## The design in brief

Four systems:

- **The lock rule.** `kotlin-js-store/yarn.lock` is committed, and the root build file makes a
  lock file that is missing or no longer matches fail the build.
- **The Gradle job.** One definition of how a job runs a Gradle command: it restores what is
  stored, finds out without asking any host whether something is missing, fetches what is missing
  and tries again when a host refuses, and then builds once.
- **The dependency store.** One definition of what is stored, and one workflow that alone saves
  it, for every branch, every pull request and `main`. It saves only what has passed the three
  jobs' commands with every host out of reach. The deploy workflow calls it before it builds, and
  once a day it reads `main`'s stored copies so that they do not expire.
- **The workflow checks.** Tests in `workflow-checks` that hold the settings the other three
  depend on.

Terms, each used for one thing throughout:

| Term | Meaning |
|---|---|
| the three jobs | `build` and `docs` of `ci.yml`, `build` of `deploy-spaceship.yml` |
| download host | any host the build downloads from: the npm registry, Maven Central, the Gradle Plugin Portal, Google's Maven repository, nodejs.org, GitHub, the host of the Gradle distribution |
| part | one of the two things that are stored: the Gradle part, the npm part |
| deciding files | the repository files a part's content follows from; their hash is in the part's key |
| entry | one saved copy of one part in GitHub's cache |
| exact, older, empty | how a part comes back from a restore: the entry saved for exactly this commit's deciding files; the newest entry saved for other files; nothing |
| checked set | both parts restored as exact |
| the switch | Gradle's `--offline`, which the Kotlin plugin hands on to yarn |
| probe | the job's command as a dry run with the switch, and the npm install with the switch where the command needs it; it asks no host |
| fetch | the probe's commands without the switch, repeated when they fail |
| build | the job's command itself, run once |
| fill, carry over, seal, check, keep | the steps of the dependencies workflow (section 6.3.2) |
| cut-off | a command run with no network but loopback |
| the front job | the job in front of `build` in `deploy-spaceship.yml`, which calls the dependencies workflow (section 6.3.3) |

## 1. Requirements

1. **The lock file is committed.** `kotlin-js-store/yarn.lock` is in the repository, and a new
   `.gitattributes` keeps it on LF line endings in every checkout, as the sibling repository
   GeneralTools has it. A local JS build leaves the working tree clean.
2. **A lock file that no longer matches, or is missing, fails the build**, and the failure names
   the task that updates it. Nothing updates the file on its own. Only npm packages are locked:
   there is no Gradle dependency locking and no checksum verification.
3. **What has been downloaded before keeps building** however long npm or Maven Central cannot be
   reached, also after the repository has sat idle for weeks.
4. **A build that needs something new** gets through a refusal or a time-out of up to a few
   minutes by trying again. A longer outage may fail it.
5. **There is no second source and no mirror.**
6. **All three jobs are covered**, on a branch, in a pull request and on `main` alike. A pull
   request's runs have stored entries of their own, and `main`'s are filled before the deploy
   workflow's `build` starts. Local builds and the Docker image get the lock file and no outage
   protection.
7. **The other download hosts** (the Gradle Plugin Portal, Google's Maven repository, nodejs.org,
   GitHub, the host of the Gradle distribution) are covered to the same extent as npm and Maven
   Central.
8. **Nothing is added that needs** a payment, a paid service, an account, a secret, a trusted
   host, or an action by an author the workflows do not already use.
9. **The deployment keeps its rules.** Staging, the approval before production, the hand-over of
   the built files between jobs, and `publish-docs.yml` stay as they are. The job that fills
   `main`'s entries stands in front of `build`, and staging depends on its outcome. It has no
   environment, no secret and no deploy action, and no job but `build` gains a predecessor.
   Whatever is added never deploys, and a new workflow is named after the project.
10. **Acceptance.** The work is done when the commands of the three jobs pass on GitHub's runners
    while npm and Maven Central cannot be reached, and tests in `workflow-checks` hold the
    settings that make it so.

## 2. Current state

Baseline: `main` at `e9ace62`.

### 2.1 The build and the three jobs

- **Versions.** Gradle 9.8.0 (`gradle/wrapper/gradle-wrapper.properties:3`), Kotlin 2.4.20,
  Compose HTML 1.12.1, Ktor 3.6.0 and Dokka 2.3.0 (`gradle/libs.versions.toml:2-8`), JDK 21. The
  Kotlin plugin downloads Node.js and yarn 1.22.22, installs the npm packages in `build/js`, and
  writes the lock to `kotlin-js-store/yarn.lock`.
- **The lock file.** The repository holds no `kotlin-js-store`, no `.gitattributes`, and no rule
  for the file in [`.gitignore`](../../../.gitignore) (lines 1-51). The root
  [`build.gradle.kts`](../../../build.gradle.kts) (lines 1-52) sets nothing for it, so the plugin's
  defaults apply: a lock file that does not match fails the build, and a missing one is written
  without a word. That written file is the untracked file of the issue.
  [`web/build.gradle.kts`](../../../web/build.gradle.kts) (lines 30-38) declares no npm package.
- **The three jobs**, all on `ubuntu-24.04`:

  | Workflow | Job | Command | Where |
  |---|---|---|---|
  | [`ci.yml`](../../../.github/workflows/ci.yml) | `build` | `./gradlew build :server:buildFatJar` | `ci.yml:33-34` |
  | `ci.yml` | `docs` | `./gradlew dokkaGeneratePublicationHtml` | `ci.yml:61-62` |
  | [`deploy-spaceship.yml`](../../../.github/workflows/deploy-spaceship.yml) | `build` | `./gradlew check :web:jsBrowserDistribution` | `deploy-spaceship.yml:73-74` |

- **Their steps.** Each job checks out, sets up Java, runs `gradle/actions/setup-gradle@v5` at
  its defaults (`ci.yml:30-31`, `ci.yml:58-59`, `deploy-spaceship.yml:70-71`) and then runs its
  command once. `actions/setup-java` finds Temurin 21 in the runner image's tool cache and
  downloads nothing ("Resolved Java 21.0.13+2 from tool-cache", run 49149793491). No job and no
  step has a time limit, so GitHub's limit of six hours applies.
- **Their triggers.** `ci.yml` runs on pull requests and on pushes to every branch but `main`
  (`ci.yml:3-7`), so a branch with an open pull request runs twice. `deploy-spaceship.yml` runs
  by hand on any branch, and on every push to `main` that changes a file outside `docs/`, or one
  in `docs/brand/` or `docs/dokka/`, which the site build reads
  (`deploy-spaceship.yml:14-39`).
- **The order of the deploy workflow.** `build` needs no other job, `staging` needs `build`
  (`deploy-spaceship.yml:95-96`), and `production` needs `staging` and runs on `main` alone
  (`deploy-spaceship.yml:217-219`).
- **What is stored today.** `setup-gradle` saves on the default branch only, and `ci.yml` never
  runs there, so the deploy workflow's `build` is the only job that can save. It last did on 22
  November. The repository has no saved entry at present (GitHub's API lists none on 2026-12-13).
- **Gradle's settings.** The configuration cache, the build cache and parallel execution are on
  ([`gradle.properties:2-4`](../../../gradle.properties)). Plugins come from the Plugin Portal,
  then Maven Central, then Google's repository; libraries from Maven Central, then Google's
  ([`settings.gradle.kts:3-16`](../../../settings.gradle.kts)).
- **Shared steps.** The repository already keeps steps that several jobs share in a composite
  action: [`.github/actions/spaceship-deploy`](../../../.github/actions/spaceship-deploy/action.yml)
  (`action.yml:43-45`), used at `deploy-spaceship.yml:190`, `deploy-spaceship.yml:277` and
  `publish-docs.yml:103`.
- **The workflow checks.** [`workflow-checks`](../../../workflow-checks/build.gradle.kts) is a
  module of tests only. Its reader, `DeployWorkflow`, reads the deploy workflow alone, as lines of
  text (`support/workflows/DeployWorkflow.kt:13-44`); `Bash` finds a shell to run a step's body
  with (`support/workflows/Bash.kt:9-30`). Three test classes each carry their own copy of the
  code that runs a step (`integration/workflows/StagingMarkingTest.kt:62-76`,
  `integration/workflows/StagingTargetCheckTest.kt:53-73`,
  `gating/workflows/StagingTargetCheckTest.kt:54-74`). The module declares `.github/workflows` as
  the only input of its tests (`workflow-checks/build.gradle.kts:17-21`) and runs two test sets,
  gating and integration, by package (`workflow-checks/build.gradle.kts:24-33`).
- **The Docker image.** [`Dockerfile`](../../../Dockerfile) copies the checkout and runs
  `./gradlew --no-daemon :server:buildFatJar` (lines 5-6);
  [`.dockerignore`](../../../.dockerignore) leaves `kotlin-js-store` in.
- **The repository.** It is public, publishes no library, and nothing outside it depends on its
  code. `main` has no branch protection and no required checks. Dependabot alerts are on, its
  security updates are off, and there is no Dependabot configuration file.

### 2.2 What the runs and the trial builds show

- **Every failed run failed on a download.** Of the 80 runs of `ci.yml` from 2026-11-09 to
  2026-12-13, nine failed: six on a `429` from Maven Central in a job that started from nothing,
  two on "Problems writing to Binary store" in a job that had restored a set older than a day,
  and one on a `504` from the npm registry
  ([logs](research/README.md#what-the-logs-of-80-ci-runs-show),
  [cause](research/README.md#why-two-builds-failed-right-after-a-restore)).
- **A build from nothing opens 969 connections** to eleven hosts, 812 of them to the npm
  registry and 112 to Maven Central. What it downloads packs to about half a gigabyte: 144 MB for
  the Gradle distribution, 310 MB for Gradle's modules (Node.js and yarn among them) and 41 MB for
  the npm packages ([trial](research/README.md#what-a-build-downloads)).
- **A stored set is asked about again after 24 hours.** Gradle keeps the record that an artifact
  is missing, and the list of versions for an open range, for a day. This build has eight such
  records and one open range (`commons-lang3`, which the Ktor plugin asks for as "3.18.0 or
  newer"). A refusal of one of those requests ends in "Problems writing to Binary store"
  ([trial](research/README.md#a-stored-set-that-is-older-than-a-day)).
- **With `--offline` a stored set of any age passes** and asks nothing. The Kotlin plugin hands
  the switch on to yarn. With something missing, the build fails at once and names it
  ([trial](research/README.md#what-passes-while-every-host-is-refused)).
- **A dry run fetches what the command uses.** With the configuration cache on, `--dry-run` of a
  job's command downloads the same files as the build itself, and `kotlinNpmInstall` adds the npm
  packages without compiling or testing anything. What the CI `build` command needs includes
  everything the other two need
  ([trial](research/README.md#a-dry-run-as-the-step-that-fetches)).
- **yarn's folder serves an install only when an install under the same lock file filled it.**
  `karma` comes from GitHub without a checksum and is stored under a version that is not its
  tag's ([trial](research/README.md#the-lock-file)).
- **The tools give up within seconds.** Gradle makes three attempts within 3 seconds. yarn makes
  one after a `429` and five within 12 seconds after a `504`
  ([trial](research/README.md#how-the-tools-try-again)).
- **Gradle's report hides a failed request in two cases:** an older set, which ends in "Problems
  writing to Binary store", and a plugin that is not stored, for which it prints the same text
  whether a host failed or `--offline` kept it from asking. There `--info` names a request that was
  refused or broken off, and `--stacktrace` names none
  ([trial](research/README.md#how-gradle-reports-a-failed-request)).
- **No trial ran on a GitHub runner.** The trial builds ran on Windows
  ([what stays uncertain](research/README.md#what-stays-uncertain)).

### 2.3 Outside facts the design rests on

| Fact | Established in |
|---|---|
| GitHub keeps 10 GB of cache entries per repository, removes an entry that has not been accessed for 7 days, and never changes a saved entry | [What an earlier finding already answers](research/README.md#what-an-earlier-finding-already-answers) |
| A run restores entries of its own branch and of `main`; a pull request's run those of its merge ref, its base branch and `main`. Only a run on `main` saves where every branch can read | the same, and [`keeping-packages-between-runs.md`](research/keeping-packages-between-runs.md) F6, F7 |
| A restore searches the run's own branch first: its key, then every entry that begins with the key, then its fall-back prefixes; only then `main`. Among several entries that fit it takes the newest | [Verification results](research/README.md#verification-results); [`which-entries-serve-which-job.md`](research/which-entries-serve-which-job.md) F1 |
| The list of folders is part of what an entry is found by, and `actions/cache` packs a named folder whole: a file that must not be stored is deleted before the save, with no Gradle daemon running | [Verification results](research/README.md#verification-results); [`keeping-packages-between-runs.md`](research/keeping-packages-between-runs.md) F4 |
| A failed restore or save is a warning and does not fail the job | [Verification results](research/README.md#verification-results) |
| `cache-mode: read` on a job lets it restore and not save, and GitHub's cache service enforces it | [Verification results](research/README.md#verification-results); [`keeping-packages-between-runs.md`](research/keeping-packages-between-runs.md) F7 |
| A restore restarts the 7 days. GitHub does not say what counts as an access; entries of public repositories that have outlived the 7 days by months, and are read every day, show it | [Verification results](research/README.md#verification-results); [`keeping-packages-between-runs.md`](research/keeping-packages-between-runs.md) F1 |
| Timed workflows run on the default branch only, may start late or be dropped, and are switched off in a public repository after 60 days without activity; the person GitHub notifies can switch them on again | [`keeping-packages-between-runs.md`](research/keeping-packages-between-runs.md) F3 |
| The copy of a dependency cache that Gradle documents is `caches/modules-2` without `*.lock` and `gc.properties` | [Verification results](research/README.md#verification-results) |
| The wrapper downloads a missing Gradle distribution whatever switch the command carries | [`gradle-with-a-restored-home.md`](research/gradle-with-a-restored-home.md) F5 |
| `setup-gradle` v5.0.2 knows the committed wrapper jar. With a jar it does not know, it asks `services.gradle.org` at the start of every job and fails when that host is out of reach | [Verification results](research/README.md#verification-results) |
| GitHub's Linux runners allow `sudo` without a password, and a network namespace that holds only loopback cuts a command off from every host without a list of names | [`a-runner-without-the-registries.md`](research/a-runner-without-the-registries.md) F1, F6 |
| Maven Central's operator calls first refusals "deliberately short" and gives no figure | [`trying-a-refused-download-again.md`](research/trying-a-refused-download-again.md) F7 |
| A step inside a composite action cannot carry `timeout-minutes`; the workflow step that uses the action can | [GitHub's metadata syntax](https://docs.github.com/en/actions/reference/workflows-and-actions/metadata-syntax), read 2026-12-13 |
| A called workflow runs on its caller's event, commit and ref, and what it saves belongs to that ref. The job that calls it can carry no environment, no steps and no time limit, and a secret reaches it only when the call names it | [Filling before the deploy build](research/README.md#filling-before-the-deploy-build-and-for-pull-requests) |
| The access to the cache that a caller sets limits the workflow it calls, and a run in which that one asks for more does not start | the same |
| When a job fails or is skipped, GitHub skips every job behind it in the chain, unless each of them carries a condition that tells it to go on all the same. `production`'s names only the branch and does not: when `build` failed on `main` on 26 September, `staging` and `production` were both skipped | the same; run 36240424343 |
| Runs in one concurrency group wait for one another across workflows, and with `queue: max` none that waits is cancelled | the same |
| What a pull request's run saves lies in the scope of its merge ref, which `main` never reads. That holds for a pull request from a fork as well, whose token only reads | the same |

## 3. Assumptions

Each is something the design relies on that no run has shown yet.

- **A1. The cut-off works on GitHub's `ubuntu-24.04` runners.** `sudo unshare --net`, raising
  loopback and dropping back to the runner's account are documented or standard, and none has run
  there. If it does not hold, the check cannot run as designed and requirement 10 needs another
  way to put the hosts out of reach. Unit 3's first run settles it before anything else is built
  on it.
- **A2. A build runs inside the cut-off.** Gradle's and Kotlin's daemons, the tests and Node.js
  need loopback only, and the variables a build needs cross `sudo`. If one does not, the cut-off
  passes it on by name or the check runs Gradle without a daemon: a detail of unit 3's plan, found
  at the same first run.
- **A3. A restore restarts an entry's 7 days.** GitHub does not say so, and stored entries of other
  repositories show it ([research](research/README.md#verification-results)). The entries'
  last-access time after the first timed runs shows it here. If only a save did, the dependencies
  workflow would have to save each part afresh every few days instead (its keys allow that; about
  0.5 GB a save).
- **A4. On a runner the dry run and the npm install fetch everything the three commands use**, as
  in the trial builds, and a set of any age passes with `--offline`. If a task downloads something
  only while it runs, the first fill fails its check and the fetch is extended before anything is
  saved (case 7 of section 12.1).
- **A5. A refusal ends within a few minutes.** If refusals last longer, a build that needs
  something new fails after its fourth attempt, which requirement 4 allows. Builds on a checked
  set ask no host and are not touched by it.
- **A6. A job may carry `cache-mode: read`.** If GitHub rejects the key, it is dropped and the
  rule that the three jobs never save rests on the tests alone.
- **A7. yarn uses the folder the store definition names.** It is named through the variable yarn
  reads for it, and that variable has to reach yarn through Gradle's daemon. If it does not on a
  runner, the store definition names the folder yarn uses there by default.
- **A8. The runner image keeps Temurin 21 in its tool cache.** If it drops it, `actions/setup-java`
  downloads the JDK at the start of every job from a host the dependency store does not cover.
- **A9. A commit on `main` counts as activity for the 60-day rule.** GitHub does not define the
  term. If it does not count, case 1 of section 12.1 arrives sooner.
- **A10. The stored entries stay far below 10 GB.** A set is about 0.5 GB. Every distinct content
  of the deciding files on a branch adds one Gradle part (about 455 MB) for at most 7 days after
  its last read, and the same once more while the branch has an open pull request, whose entries
  are its own. A branch that brings something new and has a pull request therefore takes about
  1 GB, and some twenty Gradle parts within a week would fill the 10 GB. The Gradle build files
  changed in four commits during the repository's first three months. Beyond 10 GB GitHub removes
  the entries read least recently. `main`'s are read every day, so what a branch no longer reads
  goes first.
- **A11. The front job saves where `build` reads.** GitHub documents that a called workflow runs
  on its caller's ref, and another public repository's entries lie where that says. No run here
  has shown it. If it did not hold, `build` would run by the rows for a set that is not checked.
  Unit 3's first run of the deploy workflow shows it.

## 4. Non-goals

- **Locking anything but npm packages.** No Gradle dependency locking, no verification metadata.
  The open range of `commons-lang3` stays open: a fill takes the newest release, and builds on a
  checked set keep the stored one until the next fill. The library works in the build and is no
  part of the site.
- **A mirror, a second source, or a store outside GitHub's cache.**
- **Outage protection for local builds and the Docker image.**
- **Any change to staging, the approval before production, the artifact hand-over,
  `publish-docs.yml` or `.github/actions/spaceship-deploy`.**
- **Any change to when `ci.yml` runs**, branch protection, or required checks.
- **Time limits for the jobs that run no Gradle:** `staging`, `production` and the documents
  publish (#55).
- **Pinning actions to commits.** The workflows keep naming actions by release tag.
- **A Kotlin update.** Kotlin 2.5.0 changes the plugin's own build tools and so the lock file;
  it is a change of its own, made with `kotlinUpgradeYarnLock`.
- **A Dependabot configuration.** GitHub reads the committed lock file, so alerts on the Kotlin
  plugin's build tools become possible; their remedy is a Kotlin update or a yarn resolution.
- **The faster start of a full Gradle user home.** Each job makes Gradle's transformed files and
  compiled build scripts anew.
- **Moving the existing step tests onto a shared runner** (#40) **and the JVM tests onto JUnit 5**
  (#37).
- **Use outside this repository.** The definitions are written for this repository's three
  commands.

## 5. Placement

| Path | What it is | New |
|---|---|---|
| `kotlin-js-store/yarn.lock` | the lock file | yes |
| `.gitattributes` | the LF rule for the lock file | yes |
| `build.gradle.kts` (root) | the lock rule's three settings | changed |
| `.github/actions/gradle-job/` | the Gradle job: `action.yml` and the scripts it runs, the cut-off among them | yes |
| `.github/actions/dependency-store/` | the store definition | yes |
| `.github/workflows/dependencies.yml` | the dependencies workflow, named "OrganizationPage Dependencies" | yes |
| `.github/workflows/ci.yml`, `.github/workflows/deploy-spaceship.yml` | the three jobs, and in the second the front job | changed |
| `workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/{support,gating,integration}/workflows/` | the workflow checks | changed |

The two definitions are composite actions beside `.github/actions/spaceship-deploy`, the form the
repository already uses for steps that several jobs share. Their logic lives in script files next
to `action.yml`, not in step bodies, so that a test runs the script itself.

## 6. System inventory

### 6.1 The lock rule

**Responsibility:** every build, on every machine, installs the npm packages the committed lock
file names, and stops when the file is missing or no longer matches.

**Placement:** `kotlin-js-store/yarn.lock`, the root `build.gradle.kts`, and `.gitattributes` at
the root of the repository.

- **Owns.** The committed `kotlin-js-store/yarn.lock`, as the Kotlin plugin writes it. Three
  settings in the root build file, stated on the Kotlin plugin's yarn settings of the root
  project, where the yarn plugin is applied: a lock file that does not match fails the build; a
  missing one fails it too; nothing replaces the file by itself. The first and the third are the
  plugin's defaults at 2.4.20 and are written out so that a change of defaults cannot undo them.
  The second is not a default, and it is what ends the untracked file. The `.gitattributes` line
  `kotlin-js-store/**/yarn.lock text eol=lf`.
- **The one way to update the file** is `./gradlew kotlinUpgradeYarnLock`. The failure names it:
  "Lock file was changed. Run the `kotlinUpgradeYarnLock` task to actualize lock file".
- **What a build does with it.** The check (`kotlinStoreYarnLock`) comes after the install
  (`kotlinNpmInstall`), so a lock file that does not match costs the requests to the registry
  first. A missing file is written by the build that fails for it: on that checkout the next
  build passes and `git status` shows the file. Every checkout of a job is fresh, so a job fails
  each time.
- **When the file changes.** With a declared npm package, and with most Kotlin updates, because
  the plugin brings its own build tools.
- **Does not own.** Gradle's modules, which stay unlocked. The stored copy of the packages, which
  is the dependency store's and is keyed by this file.

### 6.2 The Gradle job

**Responsibility:** run one Gradle command so that it asks no download host when what is stored
is known to be enough, tries a failed download again, and never repeats a compile or a test.

**Placement:** the composite action `.github/actions/gradle-job/`. Each of the three jobs uses it
in one step, in place of its `./gradlew` line, and passes its command. The dependencies workflow
uses it for its check.

**What it does**, in order:

1. **Restore.** It asks the dependency store for both parts, in every job alike, `docs`
   included. The set is checked when both come back as exact. (This step arrives with unit 3.
   Until then no set is checked.)
2. **Probe.** It runs the command as a dry run with `--offline`, and `kotlinNpmInstall` with
   `--offline` when the command's own task graph holds that task. The probe asks no host. The one
   exception is a Gradle distribution that is not stored: the wrapper downloads it whatever the
   switch.
3. **Fetch and build**, as the probe and the set settle:

   | The set | The probe | The fetch | The build |
   |---|---|---|---|
   | checked | passes | not run | with `--offline` |
   | not checked | passes | one attempt | without the switch when the attempt passes, with `--offline` when it fails |
   | either | fails | up to four attempts, with pauses of 30, 60 and 90 seconds; the probe is run again after each attempt that fails | without the switch after an attempt that passes; with `--offline` when the probe passes after a failed attempt |
   | either | fails | the fourth attempt fails, and so does the probe after it | not run: the job fails, and its log names what is missing |

   The fetch is the probe's commands without the switch and with `--info`, the level at which
   Gradle names a request that a host refused or broke off. An attempt keeps what the attempts
   before it downloaded. The fetch and the build always agree on the switch, because Gradle finds
   a stored configuration by it. The build runs once.

**Why the rows are what they are:**

- **Offline only on a checked set, or when the hosts cannot be reached.** A checked set has
  passed this very command with every host out of reach (section 6.3.2), so building it offline
  cannot fail for a download. A set that is not checked may lack something only the build itself
  asks for, which no probe sees. With the hosts in reach the build runs online and gets it. With
  the hosts out of reach, what is stored is all there is, and offline is the only way the build
  can pass. So offline is never a guess that could fail a build while the hosts answer.
- **The probe runs on a checked set as well.** It finds an entry that lacks something and sends
  the job online instead of failing it.
- **The fetch after a passing probe is one attempt.** Nothing is known to be missing, so one
  failed attempt is reason enough to build on what is stored. The same holds when the probe
  passes after a failed attempt: the attempt has stored what was missing, and a host has just
  refused.
- **Every failed attempt is tried again, whatever failed.** Gradle's report does not say whether
  a host failed: for a plugin that is not stored it prints the same text with `--offline`, after a
  `429`, after a broken connection and after a time-out
  ([trial](research/README.md#how-gradle-reports-a-failed-request)). A rule that ended the attempts
  early on such a report would give up in the very case the attempts are there for. The price
  falls on a failure that is no download: a build script that does not compile, or a dependency
  that exists nowhere, costs all four attempts, about five minutes instead of one. Its message
  stands in the log after the first. None of the nine failed runs was of that kind.
- **What is repeated holds no compile and no test.** The dry run and the npm install fetch and do
  nothing else, so a failing test or a compile error in the sources is never repeated.
- **Four attempts over three minutes** ride out a refusal of that length for Gradle's modules,
  the distribution the wrapper downloads, Node.js, yarn and the npm packages alike, whichever
  host they come from.

**What bounds a server that hangs:**

- **An attempt.** The definition ends a probe or a fetch attempt that outlives its limit and
  counts it as failed. Under that limit stand the tools' own: 30 seconds for a Gradle connection
  or read, 10 for the wrapper (`gradle/wrapper/gradle-wrapper.properties:4`), 30 for yarn. With
  Gradle's, a dry run against a host that never answered gave up after two minutes
  ([trial](research/README.md#how-gradle-reports-a-failed-request)), so the limit has to be longer.
- **The step.** The workflow step that uses the definition carries `timeout-minutes`. GitHub
  accepts it there and not inside a composite action. It covers the probe, every attempt with its
  pause, and the build.
- **The job.** Each job carries `timeout-minutes` above its step's.

**What it reports.** The job summary says how the job ran: built offline on a checked set,
fetched and built online after so many attempts, or built offline on a set that is not checked
because the hosts could not be reached. A warning on the run marks a fetch that needed more than
one attempt, and an offline build on a set that is not checked.

**The cut-off** is a script of the Gradle job that runs one command in a network namespace of its
own, with loopback up and nothing else, as the account that started it, and leaves nothing behind
on the runner. On request the Gradle job runs every Gradle call of the job inside it and makes
one fetch attempt without a pause. It can also be told that the set is already in place and
exact, and then skips its restore: that is how a set is checked before it is saved. Only the
dependencies workflow asks for either. Both arrive with unit 3.

**Owns.** The order of restore, probe, fetch and build; the switch; the attempts, their pauses
and the limit on each; the report; the cut-off.

**Does not own.** What is stored and under which key (the store definition). When anything is
saved (the dependencies workflow). The command (each job's own). The limits of step and job
(each workflow's, because GitHub reads them only there). The steps after the build: the upload of
the jar, the build record and the site artifact stay where they are.

### 6.3 The dependency store

**Responsibility:** keep a copy of everything the three commands download, where every branch can
read it, for as long as GitHub keeps it, and never save a copy that has not passed those commands
with every host out of reach.

It has two subsystems: the store definition, which says what is stored and under which key, and
the dependencies workflow, which alone saves. The deploy workflow uses the second through a job
of its own, the front job.

#### 6.3.1 The store definition

**Placement:** the composite action `.github/actions/dependency-store/`. It is built on the
restore and save actions of `actions/cache`, which come from the author of the `actions/checkout`
that every workflow already uses (`ci.yml:22`).

**The parts:**

| Part | Folders | Deciding files | When there is no exact entry |
|---|---|---|---|
| the Gradle part | the wrapper's distributions (`wrapper/dists`) and Gradle's module store (`caches/modules-2`), both in the Gradle user home | the wrapper's properties, the settings script, every build script, `gradle.properties`, the version catalog, and the definition files: the two action folders and the dependencies workflow | the newest older entry of the part |
| the npm part | yarn's package folder, at a place the definition fixes for the whole job | `kotlin-js-store/yarn.lock` | nothing |

- **Two parts, not one.** yarn's folder is good only for the lock file it was filled under, so the
  npm part never takes an older entry. Gradle's modules stored under older build files are still
  of use: what has not changed comes from them, and only the rest is downloaded.
- **The definition files are deciding files of the Gradle part.** The dependencies workflow lists
  the three commands, and the action folders say how a set is fetched and checked. A change to any
  of them asks for a new entry, so an exact entry has been checked with the commands and the
  definition of this very commit.
- **The npm part's key follows the lock file alone.** A change that leaves the lock file as it is
  leaves the npm part exact, even while the registry cannot be reached.

**The key** of an entry is, in this order: the part's name; a format number; the runner's
operating system and architecture; the hash of the part's deciding files; the number of the run
that saved it. The format number is raised by hand when what a part holds changes meaning, and
then no entry saved before is found.

**The operations:**

- **Look up:** is there an exact entry of a part? It downloads nothing.
- **Restore:** bring each part back and say how it came: exact, older or empty. Exact is the
  newest entry whose key agrees up to the hash. It is looked for in every scope the run can read
  before any older entry is taken: the run's own, for a pull request its base branch's, and
  `main`'s. That takes two look-ups, because GitHub searches the whole of one scope, older entries
  included, before it turns to the next.
- **Save:** store a part under a key that ends in the number of the saving run.

**How a set is replaced.** An entry is never changed and never deleted by a job. A newer entry
for the same deciding files is saved beside it and read from then on, because a restore takes the
newest. The entry it replaces is read no more and expires 7 days later.

**Owns.** The folder lists, each stated once and used for look-up, restore and save alike; the
deciding files; the key; the order of the restore; the place of yarn's folder.

**Does not own.** When a part is saved: the save is called from the dependencies workflow and
from nowhere else. Sealing (section 6.3.2). Anything about Gradle. No other file in the repository
names a stored folder or a key, or uses `actions/cache`.

#### 6.3.2 The dependencies workflow

**Placement:** `.github/workflows/dependencies.yml`, named "OrganizationPage Dependencies". It has
one job, and another workflow can call it.

**Which runs do what:**

| Event | Where | What the run does |
|---|---|---|
| a push, with no path filter | every branch but `main` | fills what is absent for the pushed commit, checks, saves; with both parts there it ends after the look-up |
| a pull request that is opened or gets a commit, with no path filter | its merge ref | the same |
| a call from the front job (section 6.3.3) | `main`, or the branch a deployment was started on by hand | the same |
| once a day, at a minute that is not the top of an hour | `main` | the same; unless that has just saved, it then keeps and checks: it restores both parts as the three jobs do and runs the check on them |
| by hand | any branch | as the timed run, for that branch; on request a refill: both parts are filled from nothing and saved as new entries |

**Who waits for whom:**

- **The two jobs of `ci.yml` never wait for this workflow.** When it has not saved yet, or has
  failed, they run by the Gradle job's rows for a set that is not checked. The deploy workflow's
  `build` waits for the front job.
- **Runs for one ref wait for one another**, whichever event started them. A run that has waited
  looks up after the one before it has saved, and finds what it would have fetched. So nothing is
  filled twice at once, on `main` or on a branch. None of them replaces another: by GitHub's
  default a run that arrives cancels the one that waits, and a timed run could end a deployment
  that way.
- **A push to `main` is filled by the front job alone.** This workflow's own push event leaves
  `main` out, as that of `ci.yml` does. A push that does not start the deploy workflow changes only
  files under `docs/`, where no deciding file lies.

**The steps of a run:**

1. **Look up** both parts for the commit's deciding files. A part without an exact entry is
   absent. In a refill both count as absent. When only one part is absent, the other is restored
   and sealed as it was restored.
2. **Carry over, when that is possible.** When the Gradle part is the only absent part and an
   older entry of it exists, the run restores that entry and seals it as it was restored. On
   folders made from the two sealed parts it runs the probe of each of the three commands inside
   the cut-off. When every probe passes, the older entry is carried over: the run goes on at step
   4 with it. No host is asked.
3. **Fetch from nothing.** Otherwise the run empties the folders of the absent parts and fetches
   into them: the dry run of each of the three commands and the npm install, without the switch,
   repeated as the Gradle job repeats its fetch. Then it seals each absent part as it was fetched.
4. **Check.** Each of the three commands goes through the Gradle job inside the cut-off. Each
   starts as a job starts: from a clean checkout, and from folders that are made from the two
   sealed parts and hold nothing else. So no command finds what the one before it has left.
5. **Save** each absent part from its sealed copy, through the store definition.
6. **Keep and check** (timed runs and runs by hand, never a call). Unless steps 2 to 5 have saved,
   the run restores both parts as the three jobs do, an older entry included, and runs the check on
   what it restored, whatever became of those steps.

**To seal** a part is to stop Gradle's daemons, remove the lock files and `gc.properties` from the
module store, and set a copy of the part aside. No Gradle or yarn process touches that copy again.
The check runs on folders made from the copies of both parts, and the save stores the copy of each
part that was absent.

**What holds for every entry:**

- **It holds only what was downloaded.** Its bytes were fetched into empty folders in the saving
  run, or restored unchanged from an entry saved under this same rule. No build has run on them.
  A carried-over entry therefore never holds more than the last fetch from nothing did, and an
  entry does not grow from change to change.
- **It was checked before it was saved.** The three commands passed, in the saving run, with
  every host out of reach, on a copy of exactly those bytes and for exactly the files its key is
  computed from.
- **One writer.** Only this workflow's one job saves, with the same steps whether the workflow
  starts by itself or is called. No other workflow saves, and none of the three jobs can.

**What carrying over is for.** A change to a build file that brings in nothing new (a comment, a
task setting) changes the Gradle part's key. Carrying over gives the new key an exact entry
without a download: no burst of requests for a change that needs none, and an exact entry even
while the hosts cannot be reached. A branch cut before the change still asks for the older key.
Its own runs keep that entry alive. Once it has expired, the branch takes `main`'s newest entry
as its older entry, and that one holds the same files when the change brought nothing new.

**What keeping is for.** A restore counts as a read, and GitHub removes an entry 7 days after its
last read. The timed run reads `main`'s entries every day, which leaves room for five late or
dropped runs. It reads as the three jobs do, so when `main`'s commit has no exact Gradle part,
because a fill failed during an outage, it reads the older entry the three jobs fall back on and
keeps that one. A restore asks no download host, so keeping works through an outage of any
length.

**What a pull request stores.** Its run works on the merge commit and saves in the scope of the
merge ref. The pull request's later runs read those entries, and nothing else does. The run itself
reads its own scope, its base branch's and `main`'s, but not that of the branch it comes from. A
branch that brings something new is therefore filled twice while it has an open pull request, by
two runs at about the same moment, and stored twice. A pull request from a fork has this run
alone. Its token only reads, and saving asks for no permission, so it stores for itself as any
other does, out of `main`'s reach. A pull request that changes no deciding file finds `main`'s
entries and ends after the look-up.

**Access to the cache** is settled job by job: each of the three jobs carries `cache-mode: read`.
The deploy workflow as a whole cannot carry it: what a caller sets limits the workflow it calls,
and the front job has to save. The dependencies workflow states no mode. GitHub's default then
lets its events save, and would let an event that outsiders can start on `main` only read.

**When a run fails.** A fill or a check that fails saves nothing. The check compiles and tests as
the three jobs do, so a commit whose own build fails stores nothing either; the first later commit
that passes does (case 11 of section 12.1). The run is red, the summary says which command failed
or what could not be fetched, and for a set that no longer passes it names the remedy: a refill by
hand. A red timed run is also the sign that `main`'s entries are missing.

**It cannot deploy.** Its token reads the repository and nothing more. It has no environment, no
secret, no deploy action and no site artifact, by itself and when it is called.

**Does not own.** What a part is (the store definition). How a command is run (the Gradle job).
What waits for it (the deploy workflow).

#### 6.3.3 The front job

**Responsibility:** have the entries in place before the deploy workflow's `build` starts, so that
the site is built on a checked set on `main` as well.

**Placement:** a job of `.github/workflows/deploy-spaceship.yml`. It calls the dependencies
workflow, the file of the same commit, and holds nothing else. `build` needs it.

**What it does** is what a push does on a branch, for the ref the deployment runs on: look up, and
when a part is absent, fill, check and save. It never keeps and never refills. The call says
through an input that it is one, because GitHub hands the caller's event on: a deployment started
by hand would otherwise look like the workflow's own run by hand.

**What follows from its outcome:**

| The front job | The jobs behind it |
|---|---|
| finds both parts and passes after the look-up | `build` builds offline on a checked set |
| fills what is absent | `build` starts once the new entries are saved, and builds offline on them |
| fails, is cancelled, or reaches its time limit | `build`, `staging` and `production` are skipped. Nothing is staged, and production keeps the last approved site |
| passes, but an entry could not be saved or read back, which GitHub reports as a warning | `build` runs by the rows for a set that is not checked |

- **No condition makes this so, and none may be added.** GitHub skips every job behind one that
  fails or is skipped. So `staging` and `production` stay as they are and still keep out of a
  deployment whose fill has failed. For the same reason a fill that finds nothing to do has to
  pass and not be skipped: neither the front job nor the one job of the dependencies workflow
  carries a condition. The conditions stand on that job's steps.
- **The way on after a failure.** When a host was out of reach, "Re-run failed jobs" on the same
  run repeats the front job and goes on with the jobs behind it. When the check has failed, the
  commit or the workflow is repaired, or the change to the deciding files is taken back, whose
  earlier entries are there for some days yet.
- **Its time limit** is that of the dependencies workflow's job, which is longer than the limits
  of its steps together. GitHub takes no limit on a job that calls a workflow. It counts from the
  start of the job, so waiting for another run is no part of it.
- **What it cannot reach.** The job that calls can carry neither an environment nor steps. It
  names no secret, so none is handed over, and GitHub passes on none of the folders and addresses
  that the deploy workflow sets for its jobs.
- **A rollback does not pass through it.** It runs the `production` job of an earlier run again,
  and GitHub repeats the jobs behind that one and none in front of it.

**Owns.** The place of the fill in the order of a deployment.

**Does not own.** What a fill does, its time limit and its turn among other runs (the dependencies
workflow). How `build` gets its dependencies (the Gradle job).

### 6.4 The workflow checks

**Responsibility:** fail the build when a setting the other three systems depend on is changed.

**Placement:** the existing module `workflow-checks`, in its packages
`com.spartanlaboratories.testing.{support,gating,integration}.workflows`. The tests run in
`./gradlew build` and `check`, so in the CI `build` job and in the deploy workflow's `build`.

**Support, shared by every test:**

- **A reader of repository files** (unit 2). `DeployWorkflow` reads one file. The reader does for
  any file what it does for that one: the file as lines with LF endings, and the body of a named
  step. `DeployWorkflow` keeps its two members and reads through it.
- **A script runner** (unit 2): one function that runs a script with given variables in a folder
  of its own and returns its exit code, its output and what it wrote for later steps. It is the
  runner #40 describes. The new tests use it, so no fourth copy of that code appears.
- **Declared inputs** (every unit). Every file a test reads is an input of the module's test
  tasks, as `.github/workflows` is today, so a change to one of them runs the tests again.

**What the tests hold:**

| Held | Test set | Arrives with |
|---|---|---|
| The lock file is there and has LF endings only; `.gitattributes` carries its rule; the root build file states the three settings; `.gitignore` and `.dockerignore` do not leave the file out | gating | unit 1 |
| Each of the three jobs runs its command through the Gradle job, and the command is the one of section 2.1; each such step and job has a time limit, the step's the smaller, and the definition's attempts, pauses and limit fit inside it; `gradle.properties` keeps the configuration cache on, without which a dry run fetches less | gating | unit 2 |
| The Gradle job's script, run against a stand-in for `./gradlew`: every row of the table in section 6.2, the pauses, the attempt limit, one build | integration | unit 2; the rows for a checked set with unit 3 |
| The store definition: one folder list per part, the same for look-up, restore and save; every Gradle build file that exists is among the Gradle part's deciding files, and so are the definition files; the npm part's key follows the lock file alone and takes no older entry; no file outside the store definition uses `actions/cache` or names a stored folder | gating | unit 3 |
| The three jobs: `setup-gradle` with its own store off; cache access read-only, on each of the jobs and on no workflow as a whole | gating | unit 3 |
| The dependencies workflow: its name; its events: a push to every branch but `main` and a pull request, neither with a path filter, a daily time that is not the top of an hour, a run by hand, and the call; one job, with a time limit and without a condition; one group for each ref, in which runs wait and none is cancelled; a token that only reads; no environment, secret, deploy action or artifact; a check that runs exactly the commands of the three jobs, each inside the cut-off; a save that comes only after the check | gating | unit 3 |
| The deploy workflow: the front job calls the dependencies workflow of the same commit and says that it does, with no condition and no secret; `build` needs the front job and nothing else, `staging` needs `build`, and neither carries a condition; `production` needs `staging` and runs on `main` alone; no deciding file lies under `docs/`, so every push to `main` that changes one starts this workflow | gating | unit 3 |
| The cut-off: inside it the lookup of an outside host fails, loopback answers, and the command runs as the account that started it. The check runs this test too, so it has to pass inside a cut-off as well | integration, on Linux with `sudo` that asks no password; skipped elsewhere | unit 3 |
| The committed wrapper jar is the one `setup-gradle` knows | gating | unit 3 |

A test that reads files holds settings. Whether a stored set is complete, and whether the cut-off
works on a runner, only a run of the dependencies workflow shows.

## 7. Interactions

```mermaid
flowchart TD
    subgraph jobs["The three jobs"]
        cib["ci.yml: build"]
        cid["ci.yml: docs"]
        dep["deploy-spaceship.yml: build"]
    end
    front["The front job<br/>deploy-spaceship.yml"]
    lock["The lock rule<br/>kotlin-js-store/yarn.lock, build.gradle.kts, .gitattributes"]
    gj["The Gradle job<br/>.github/actions/gradle-job"]
    cut["The cut-off<br/>a script of the Gradle job"]
    store["The store definition<br/>.github/actions/dependency-store"]
    dw["The dependencies workflow<br/>.github/workflows/dependencies.yml"]
    cache[("GitHub's cache")]
    hosts[("Download hosts")]
    wc["The workflow checks<br/>workflow-checks"]

    cib -->|"its command"| gj
    cid -->|"its command"| gj
    dep -->|"its command"| gj
    front -->|"has to pass first"| dep
    front -->|"calls"| dw
    gj -->|"restore"| store
    dw -->|"look up, restore, save"| store
    dw -->|"each command, inside the cut-off"| gj
    gj -.->|"only when the workflow asks"| cut
    store <-->|"entries"| cache
    gj -->|"fetch, unless a checked set holds everything"| hosts
    dw -->|"fetch from nothing"| hosts
    lock -->|"the lock file decides the npm part's key"| store
    wc -.->|"reads the files, runs the scripts"| gj
    wc -.-> store
    wc -.-> dw
    wc -.-> lock
```

| From, to | Kind | What crosses | Contract |
|---|---|---|---|
| a job, the Gradle job | a call: a workflow step uses the action | the command | the command runs once, after everything it needs is on the machine, or the step fails |
| the Gradle job, the store definition | a call | back: how each part came, exact, older or empty | the folders are in place when the call returns; nothing is saved |
| the front job, the dependencies workflow | a call: a job uses the workflow | that it is called | what is absent for the ref is filled, checked and handed to GitHub's cache, or the job fails. An entry that GitHub does not store is a warning and no failure |
| the front job, the deploy workflow's `build` | order: `build` needs it | its outcome and nothing else; the entries go through GitHub's cache | `build` starts only after the front job has passed |
| the dependencies workflow, the store definition | a call | which part to look up, restore or save | the save is called from this workflow only, and only after the check |
| the dependencies workflow, the Gradle job | a call | a command; that the set is already in place; that it runs inside the cut-off | the steps the three jobs take, and no others |
| the store definition, GitHub's cache | shared state | entries under their keys | an entry is never changed; a newer one for the same files is read in its place |
| the lock rule, the store definition | a shared file | the lock file | its hash is the whole of what decides the npm part |
| the lock rule, every build | build configuration | | a missing or stale lock file fails the build |
| the workflow checks, the other three | reads files, runs scripts | | section 6.4 |

Dependencies run one way: the jobs depend on the Gradle job, the Gradle job on the store
definition, the dependencies workflow on both. The deploy workflow depends on the dependencies
workflow through the front job, and nothing else waits for it. There are no events between the
systems, and GitHub's cache is the one piece of shared state.

## 8. Integration with existing systems

### 8.1 Every file the old mechanism touches or the new one could serve

The old mechanism is `setup-gradle`'s own store, and an npm install that no file locks.

| File | Verdict | What changes, or why nothing does |
|---|---|---|
| `ci.yml`, job `build` | in scope: units 2 and 3 | unit 2: the Gradle step uses the Gradle job with the command of today, and step and job get a time limit. Unit 3: `setup-gradle` keeps its check of the wrapper and its job summary and gets its own store switched off; cache access becomes read-only. The upload of the jar stays |
| `ci.yml`, job `docs` | in scope: units 2 and 3 | the same |
| `deploy-spaceship.yml`, job `build` | in scope: units 2 and 3 | the same, and with unit 3 it needs the front job. The build record and the upload of the site artifact stay, so the hand-over to `staging` is untouched |
| `deploy-spaceship.yml`, the front job | new: unit 3 | section 6.3.3. The comment at the top of the file, which draws the order of the jobs, gains it |
| `deploy-spaceship.yml`, jobs `staging` and `production` | left alone | they run no Gradle and download from none of the hosts. Each keeps the job it needs, its environment, its condition and its steps |
| `publish-docs.yml` | left alone | it runs no Gradle |
| `.github/actions/spaceship-deploy` | left alone | it uploads and downloads nothing the dependency store could hold. It is the model for the two new actions |
| `build.gradle.kts` (root) | in scope: unit 1 | the lock rule's three settings |
| `web/build.gradle.kts` | left alone | the yarn settings belong to the root project, and the file declares no npm package |
| `shared/build.gradle.kts`, `server/build.gradle.kts`, `settings.gradle.kts` | left alone | no setting of the design lives there; the repositories stay as they are, since there is no mirror. They are deciding files of the Gradle part |
| `gradle.properties` | left alone, held by a test | the configuration cache on line 4 now carries the dry run. No retry setting is added: Gradle's are internal, and they would slow every local build when a host is gone |
| `gradle/wrapper/` | left alone, held by a test | the jar must stay one that `setup-gradle` knows. The wrapper's own retries are not used: the committed jar is too old to know them |
| `.gitattributes` | new: unit 1 | the LF rule |
| `.gitignore` | left alone | the lock file is committed, so no rule is added; none of its rules matches the file |
| `Dockerfile`, `.dockerignore` | left alone | `COPY . .` brings the committed lock file into the image build, which fails on a stale one as any build does. Requirement 6 gives the image no outage protection |
| `README.md` | in scope: every unit | unit 1: how the lock file is updated. Units 2 and 3: the section on continuous integration. Unit 3 also: the section on deployment, which draws the order of the jobs |
| `docs/DEPLOYMENT.md` | in scope: units 2 and 3 | unit 2: how the `build` job runs its command. Unit 3: the front job in the order of the jobs, and how to go on when it has failed; the dependencies workflow, what a red run of it means, what a run by hand is for (to keep or bring back a branch's entries, to refill), and what to do after sixty quiet days |
| `CHANGELOG.md` | in scope: every unit | an entry under `Unreleased` |
| `workflow-checks` | in scope: every unit | section 8.2 |
| local builds | the lock rule only | the root build file gives them the rule. Nothing is stored for them and nothing is to be set up on a developer's machine |
| `docs/dashboards/` | brought up to date with each unit | the new systems are parts of the board's `deployment` system, whose paths already hold `.github/` and `workflow-checks/` |
| `CLAUDE.md` | not edited | every line of it stays true: the new workflow is named after the project, and nothing that is added deploys |

### 8.2 The classes of `workflow-checks`

| Class or file | Verdict |
|---|---|
| `support/workflows/DeployWorkflow` | in scope, unit 2: it keeps `lines` and `runBlockOf` and reads through the new reader, so its four users do not change |
| `support/workflows/Bash` | used as it is by the script runner |
| `integration/workflows/StagingMarkingTest`, `integration/workflows/StagingTargetCheckTest`, `gating/workflows/StagingTargetCheckTest` | follow-up, #40: each keeps its own copy of the step runner until #40 moves the three onto the shared one. Unit 2 adds the shared runner and does not touch them. If #40 lands first, unit 2 uses the runner it finds |
| `gating/workflows/DeployPushFilterTest` | left alone: it reads the deploy workflow's triggers, which do not change |
| `workflow-checks/build.gradle.kts` | in scope, every unit: the files the new tests read become inputs of the test tasks |

The new tests use the test library the module uses when they are written. #37 moves the module
to JUnit 5 as a whole, the new tests with it.

### 8.3 Neighbouring issues

- **#35, #36, #38** change the target checks of the `production` and `staging` jobs and of
  `publish-docs.yml`. They and this work edit different jobs; `deploy-spaceship.yml` is the one
  file both touch.
- **#55** gives `staging`, `production` and the documents publish a time limit. The jobs that run
  Gradle get theirs here: the three jobs with unit 2, and the one job of the dependencies workflow,
  which is the front job's limit as well, with unit 3. Both touch `deploy-spaceship.yml`, in
  different jobs.
- **#37** and **#40**: section 8.2.

### 8.4 The organization's standard systems

SpartanLabsBuildFramework, the organization's build system, holds conventions for a library's
build. It has nothing for storing a job's downloads or for a Kotlin/JS lock file, so no standard
system is passed over.

## 9. Extension and stability

Nothing here is published. The repository publishes no library and nothing outside it depends on
its code, so no surface gets a stability tier (R-131): the tiers sort what a consumer can reach.
The contracts below are between files of this repository, and `workflow-checks` holds them.

| Surface | Open or closed | Parameterised | What a change costs |
|---|---|---|---|
| The Gradle job's command | open: a fourth job that runs Gradle joins by using the definition and by being added to the check | the command | a new Gradle part, carried over or filled |
| The Gradle job's retry policy | open | the number of attempts, the pauses and the attempt limit are inputs, with the values of section 6.2 as defaults | none |
| The Gradle job's network | closed: the network of the runner, or the cut-off | | |
| The parts | closed: two. A third kind of download is a change to the store definition | | every entry saved before is filled anew |
| The key's format | closed, behind the format number | | the same |
| The call of the dependencies workflow | closed: one caller, the front job, and one thing that a call does, which is to fill what is absent | | the front job and its tests |
| The dependencies workflow's name and file name | fixed once on `main`: the button to run it by hand and the timed run's notifications belong to the file, and the deploy workflow calls it by its path | | |
| The test support | internal to `workflow-checks` | | |

There are no types, so the choice between inheritance and an interface does not arise.

## 10. Alternatives considered

- **Leaving the lock file out with `.gitignore`.** The packages would stay unlocked, and the npm
  part needs the file as its key.
- **npm in yarn's place.** It is not the plugin's default, and an open defect makes its lock
  depend on leftovers of earlier installs.
- **`setup-gradle`'s own store.** It keeps an entry per job and commit, saves after a failed
  build and then not again for that commit, removes before a save what another job needs, and
  does not hold yarn's folder. In v6 the full store is proprietary.
- **`--offline` written into the three commands.** Every build that needs something new would
  fail.
- **Building offline whenever the probe passes, whatever was restored.** A set saved for other
  files has not passed this commit's commands. If it lacks something only the build asks for, the
  build fails although the hosts answer. An online run on such a set costs one dry run.
- **A fill from nothing for every new key.** A comment in a build file would cost the whole
  download, at the moment most exposed to a refusal (seven of the 62 jobs that started from
  nothing failed on one), and could not be done at all during an outage.
- **One entry for everything, or three.** One entry cannot serve: the npm part must not take an
  older entry and the Gradle part should. A third part for the distribution saves 144 MB of
  upload per change and costs every job a third restore.
- **Keys without the saving run's number, replaced by raising the format number.** That needs a
  commit and helps only commits that hold it: a branch cut before keeps reading the old entry.
  With the run's number in the key, a newer entry for the same files serves every branch that
  reads it.
- **A push run of the dependencies workflow on `main` in place of the front job.** It would fill
  `main`'s entries while the deployment builds. `build` would then run online on a set that is not
  checked, beside a fill that asks the hosts for the same at the same moment. Staging would start
  about ten minutes sooner and would not depend on the fill. Requirement 6 asks for the order that
  the front job gives.
- **Such a push run beside the front job.** Two runs for one push, of which the second waits for
  the first and finds nothing left to do.
- **A front job for the two jobs of `ci.yml` as well.** They would find an exact entry in their
  first run after a change, and wait about ten minutes for it. Their own fetch asks only for what
  the older entry lacks and is done sooner, and a commit whose fill fails would have no CI result
  at all.
- **`build` going on after a front job that has failed.** `build` could carry a condition for it,
  but GitHub skips `staging` and `production` all the same until they carry one as well, and both
  stay as they are. A front job that reports success after a failed fill would need no condition.
  It would let a deployment through that its own `build` can do without the fill, at the price
  that a failed fill on `main` shows nowhere but in a warning.
- **The filling steps written into the deploy workflow too.** Two places would save, and what
  holds for every entry would have to be held in both.
- **The deploy workflow started by the end of the dependencies workflow** (`workflow_run`). Such a
  run belongs to `main` whatever started it, and no list of paths can decide whether it starts.
- **`main`'s entries filled by hand before a merge.** That takes a run on `main` that builds the
  branch's files, and so lets a branch's build scripts write what production is built from.
- **No entries for pull requests.** Each of their runs that brings something new would ask the
  hosts for it again, and a pull request from a fork has no other run that could store it.
- **`ci.yml` once instead of twice for a branch with a pull request.** One of the two fills would
  go with it. It changes when CI runs for every branch, which is no part of this work.
- **A timed run that keeps the entries of every branch.** It has to start the workflow on each of
  them, which takes `actions: write`, the permission that also deletes entries and cancels runs.
  It would spare a branch that has rested for a week the fetch of what `main`'s entry lacks.
- **Something that keeps the timed run switched on through sixty quiet days.** A commit would
  publish or deploy, and the call that switches a workflow on takes `actions: write`. The longest
  quiet spell on `main` so far lasted 43.5 days (26 September to 9 November 2026) and the next
  longest 7.7. The organization's work board lives here, so work that lands in a sibling
  repository commits here too: 26 of the 112 commits on `main` refresh it. Should quiet spells of
  two months become usual, for instance because that board moves out, the case is worth another
  look.
- **Saving first and checking in a second job.** An entry can be read from the moment it is
  saved and cannot be withdrawn. A marker beside it that says "checked" doubles what every job
  restores.
- **Gradle's two properties for more attempts; the wrapper's own retries; repeating the build
  step; running the job again.** The properties are internal and do nothing for yarn or the
  wrapper. The committed wrapper jar does not know retries, and a newer one makes `setup-gradle`
  ask `services.gradle.org` in every job. The last two repeat compiling and tests.
- **Ending the attempts early for a broken build.** Stopping when the probe and the attempt end
  with the same report gives up on a plugin whose host refuses (section 6.2). A list of the texts
  of download failures has to follow Gradle's and yarn's wording, and when the host of a plugin
  does not answer, Gradle prints no such text, with `--info` or `--stacktrace` either. A list of
  texts that are certainly no download, such as "Script compilation error", errs toward trying
  again and is safe. It saves about four minutes in a case that none of the 80 runs shows, and can
  be added inside the definition if such runs become usual.
- **A hosts file, a firewall rule, a proxy, or `--offline` alone as the proof.** The first three
  block what was listed, and the build asked eleven hosts, some only by redirect. The switch
  binds Gradle and yarn and nothing else.
- **A store that does not expire.** A release asset or a package needs a write permission no job
  has and publishes other projects' packages to everyone. Artifacts end after 90 days. Packages
  committed to the repository stay in its history for good, and Gradle's store cannot be
  committed.
- **A Gradle task that resolves every configuration, in place of the dry run.** The dry run
  fetched the build's own files, file for file. Such a task needs upkeep and misses what a plugin
  resolves on its own.
- **The three commands defined once, by name, inside the Gradle job.** Each workflow would show a
  name where it shows a command today, and the documents name the commands. A test holds the
  check's commands equal to the jobs'.

## 11. Decomposition

Each unit is a sub-issue of #12, lands on `main` by itself, and leaves `main` working. Each adds
its entry to the CHANGELOG and its part to the README.

| Order | Slug | Title | Blocked by |
|---|---|---|---|
| 1 | `locked-npm-packages` | Commit the yarn lock file and fail the build when it is missing or stale | none |
| 2 | `gradle-job` | Run the three Gradle jobs through one definition that fetches first and tries a failed download again | `locked-npm-packages` |
| 3 | `dependency-store` | Store what the Gradle jobs download, and check that they build with every host out of reach | `locked-npm-packages`, `gradle-job` |

### 11.1 `locked-npm-packages`

**Scope.** Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at
the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in
the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails
it too, and nothing replaces the file by itself. Say in the README how the file is updated: after
a Kotlin update or a change to a declared npm package, run the task and commit the file. In
`workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings
only, `.gitattributes` carries its line, the root build file states the three settings, and
neither `.gitignore` nor `.dockerignore` leaves the file out. The files they read become inputs
of the test tasks. The comment above those tasks (`workflow-checks/build.gradle.kts:23`) gets the
organization's term: one task per test set. No workflow changes.

**Done when** a clean checkout shows nothing in `git status` after
`./gradlew :web:jsBrowserDistribution`; a build with a changed lock file fails at
`kotlinStoreYarnLock`, names `kotlinUpgradeYarnLock` and leaves the committed file as it was; a
build without the file fails with the same message; the tests pass, and so do the three jobs.

### 11.2 `gradle-job`

**Scope.** Add the composite action `.github/actions/gradle-job`: it probes without asking a
host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds
every attempt, builds once with the switch the fetch settled, and says in the job summary how it
ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in
`deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and
jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set
is checked yet. In `workflow-checks`, add to `support/workflows` the reader of repository files,
with `DeployWorkflow` reading through it, and the script runner. Add integration tests that run
the definition's script against a stand-in for `./gradlew` (the order of probe, fetch and build,
the four attempts and their pauses, the limit on an attempt, one build), and gating tests that
hold the settings: each of the three jobs runs its command of today through the definition, each
such step and job has a time limit with the step's the smaller, and `gradle.properties` keeps the
configuration cache on. Bring the README and `docs/DEPLOYMENT.md` up to date.

**Blocked by** `locked-npm-packages`: the probe and the fetch install the npm packages under the
committed lock file.

**Done when** the tests pass; a run of `ci.yml` on the unit's branch shows, in both jobs, the
probe, the fetch and one build in the log and how the job ran in its summary; and a run of
`OrganizationPage Deploy` with the change, started by hand on the unit's branch under rule 9 of
the deployment rules or else the first one on `main`, shows the same for its `build` and stages
the site as before.

### 11.3 `dependency-store`

**Scope.** Add the composite action `.github/actions/dependency-store`: the two parts with their
folders, deciding files and keys, and the three operations. Add the workflow
`.github/workflows/dependencies.yml`, "OrganizationPage Dependencies", with one job and a time
limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand
and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed
run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put
the front job in front of `build` in the deploy workflow: it calls the dependencies workflow,
`build` needs it, and `staging` and `production` stay as they are. Add the cut-off to the Gradle
job, make the Gradle job restore through the store definition and build offline on a checked set,
switch `setup-gradle`'s own store off in the three jobs and make their cache access read-only. In
`workflow-checks`, add gating tests that hold the store definition (one folder list per part,
the same for every operation; every Gradle build file and the definition files among the Gradle
part's deciding files; the npm part keyed by the lock file alone, with no older entry;
`actions/cache` used nowhere else), the three jobs (`setup-gradle`'s own store off, cache access
read-only), the dependencies workflow (its name and events, one job with a time limit, a group for
each ref that cancels nothing, a token that only reads, nothing that deploys, a check that runs
exactly the three jobs' commands inside the cut-off, a save only after the check), the deploy
workflow (the front job with no condition and no secret, the order of its jobs, no deciding file
under `docs/`) and the committed wrapper jar; and integration tests of the cut-off and of the
Gradle job's rules for a checked set. `docs/DEPLOYMENT.md` gains the front job and how to go on
when it has failed, the dependencies workflow and what a red run of it means, what a run by hand
is for (to keep or bring back a branch's entries, to refill), and what to do after sixty quiet
days. Bring the README up to date.

**Blocked by** `locked-npm-packages`, whose lock file decides the npm part, and `gradle-job`,
whose definition the check runs.

**Done when**, on the unit's branch, a run of the dependencies workflow fills both parts from
nothing, passes the check, which is each of the three commands inside the cut-off, and saves;
the next run of `ci.yml` on the branch restores both parts as exact and builds offline in both
jobs; the pull request's own run of the dependencies workflow saves a set too, and the next run of
`ci.yml` for the pull request builds offline on that one; in a run of `OrganizationPage Deploy`,
started by hand on the branch under rule 9 of the deployment rules or else the first one on
`main`, the front job passes before `build` starts, `build` builds offline on the exact set, and the
site is staged as before; and the tests pass. **This unit proves requirement 10.** Its own landing
is the first fill of `main` by the front job, from nothing. The first timed runs on `main` then
confirm what a branch cannot show: the second of them meets a set older than a day, and the
entries' last-access time shows that a restore counts as a read (A3).

### 11.4 The route

The units land on `main` one by one, in the order above. There is no breaking intermediate
state: the repository publishes no API, and each unit leaves the three jobs passing. After unit 2
the jobs fetch first and try again, with nothing stored yet. After unit 3 they read what is
stored, and the deploy workflow fills what is absent before it builds.

## 12. Risks at the systems level

- **Nothing has run on a GitHub runner.** The cut-off, the paths and the dry run's reach are
  shown on a runner for the first time by unit 3's first run (A1, A2, A4, A7). That run comes
  before the rest of the unit is built on them. A called workflow (A11), the waiting runs and a
  pull request's entries are documented and in use elsewhere, and new to this repository.
- **Every unit's landing starts a run of `OrganizationPage Deploy`,** as any change outside
  `docs/` does: the site is staged, and production waits for approval. Units 2 and 3 change how
  the deploy workflow's `build` gets its dependencies, so the staged site of those two landings
  is the evidence that what it builds is unchanged.
- **Staging waits for the fill.** A deployment that changes a deciding file depends on more than
  its `build` does:
  - The fill starts from nothing when something new is needed, where `build` would ask only for what
    the older entry lacks. A refusal that outlasts the four attempts can stop a deployment that
    `build` alone might have got through.
  - The check runs all three commands. A failure in a command of `ci.yml` or in the cut-off itself
    stops this deployment, and every later one until a fill passes or the change is taken back.

  Nothing is staged then, and production is not touched. The same fill runs on the branch and for
  its pull request first, so one that cannot pass shows before the merge. A deployment that
  changes no deciding file, such as a change to the site's text, finds both parts and gains only
  the look-up.
- **What production is built from.** The deploy workflow's `build` reads `main`'s entries. Only a
  run on `main` can save there, and of the repository's workflows only the dependencies workflow
  saves, by itself or called by the front job. Anything that runs with write access on `main` can
  still put an entry there, as today. A restored entry is used as it is: yarn compares recorded
  checksums, Gradle trusts its store. A poisoned entry is replaced by a refill and then read no
  more; a person with administrator rights can also delete it at once.
- **A fill from nothing is the one moment of many requests.** It happens only when something new
  is needed, and then up to three times: for the branch, for its pull request and, after the
  merge, for `main`. The jobs of `ci.yml` fetch at the moment of the first two as well, on top of
  the older entry.
- **A red run tells one person.** GitHub notifies whoever last changed the timed workflow's
  schedule. If that person does not see it, `main`'s entries can go missing unnoticed, and the
  first sign is a job that fetches again. A front job that fails shows by itself: the site is not
  staged.
- **The wrapper jar.** A jar that `setup-gradle` does not know makes every job ask
  `services.gradle.org` at its start. A test holds the jar; the next wrapper update has to
  choose between that host and the check of the wrapper.
- **Speed.** Each job makes Gradle's transformed files and compiled build scripts anew. After a
  restore of `setup-gradle`'s full home the Gradle step of `build` took 99 seconds in the median
  and 136 from nothing; of that gain the part that comes from the downloads stays. The probe adds
  one configuration of the build to every job. The timed run runs the three commands once a day,
  at no cost in a public repository. The front job adds the start of a runner and two look-ups to
  every deployment. To one that changes a deciding file it adds a fill, about ten minutes by
  estimate: the three commands took six minutes together in the latest runs, and the download, the
  copies and the save come on top. A front job that meets the timed run waits for it to end.
- **Alerts on the lock file.** Dependabot alerts on the Kotlin plugin's build tools become
  possible once the file is committed. Nothing opens a pull request for them.
- **Cross-repository.** None. No shared type or protocol changes, and no other repository reads
  the stored entries.

### 12.1 Where requirement 3 ends

Each row is a case in which something that was downloaded before does not keep building.

| # | Case | Covered | What covering it would take | What follows, and what to do |
|---|---|---|---|---|
| 1 | No activity in the repository for 60 days: GitHub switches the timed run off, and `main`'s entries expire 7 days after their last read | no | a store that does not expire (a release asset or a package: a write permission no job has, and other projects' packages published to everyone), or something that counts as activity or switches the workflow on again (a commit, which would publish or deploy; a call that needs `actions: write` and whose effect GitHub does not document) | after about 67 quiet days the first run needs the hosts once, as every run from nothing does today. A person switches the workflow on again (`docs/DEPLOYMENT.md` says how), and the next deployment or a run by hand fills both parts |
| 2 | A branch whose deciding files differ from `main`'s, or a pull request from one: each has entries of its own that only its own runs read, and they expire 7 days after its last run | no | a run on that branch at least every 7 days. GitHub starts timed runs on the default branch only, and a run on `main` cannot read a branch's entries, so nothing but a run on the branch itself does it | the next run of the branch or the pull request fetches what `main`'s entry lacks: for the Gradle part the difference, for the npm part the whole folder. A run by hand on the branch keeps the branch's entries for another 7 days, or brings them back. A pull request's come back with its next run |
| 3 | The first deployment after a merge that brings something new: `main` cannot read what the branch stored | in part: the front job stores it for `main` before `build` starts, and still has to download it once more | `main`'s entries filled before the merge, by a run on `main` that builds the branch's files | the front job tries again for a few minutes, and a longer outage fails it, also when only a command of `ci.yml` needs what is new. Nothing is staged, and production keeps the last approved site. Run the failed job again when the hosts answer. A merge that changes no deciding file, such as a change to the site's text or code, is covered |
| 4 | A pull request's first runs for a branch that brings something new: they read its merge ref, its base branch and `main`, not the branch's entries | from the moment its own fill has saved; not before | `ci.yml` waiting for that fill | during an outage the pull request's first runs fail while the push run of the same commit passes. Run them again when the hosts answer. A pull request that changes no deciding file reads `main`'s entries and is covered |
| 5 | Seven days in a row without a timed run, because GitHub starts them late or drops them | mostly: once a day leaves room for five missed runs, and every job on any branch that reads `main`'s entries counts as a read | | `main`'s entries expire, and the first run after that needs the hosts once, as in case 1. Nobody has to switch anything on: the next timed run or deployment fills both parts |
| 6 | More than 10 GB stored: GitHub removes the entry read least recently | mostly: `main`'s entries are read every day, so a branch's go first | a larger limit, which needs a payment method | a branch's entry: case 2. `main`'s: the next timed run fills it |
| 7 | Something a task downloads only while it runs, which neither the dry run nor the npm install fetches | it cannot be stored: the check fails and no entry is saved | extending the fetch to it | the jobs of `ci.yml` run online and unprotected, and the dependencies workflow is red, on the branch first. Merged all the same, it stops the deployments until the fetch covers it or the change is taken back |
| 8 | A wrapper jar that `setup-gradle` does not know | held by a test | switching the check of the wrapper off, or accepting the host | every job would ask `services.gradle.org` at its start |
| 9 | GitHub itself out of reach: the actions, the cache service | outside the design | | no job runs, or every job starts from nothing |
| 10 | Local builds and the Docker image | no, by requirement 6 | | they download as today |
| 11 | A commit that brings something new and whose own build fails: the check runs the same three commands, fails with it, and nothing is saved | no | saving a set that has not passed the commands, which section 6.3.2 rules out | the jobs of the branch's next commit fetch the new part again. The first commit that passes stores it. On `main` such a commit is not staged, as today |

## 13. Considerations

None is open. What the design does not cover stands in section 12.1, with what follows from each
case and what to do.
