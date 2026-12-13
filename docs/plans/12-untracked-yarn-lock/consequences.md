# Consequences: locked npm packages, and Gradle jobs that outlast a download outage

What this work does to its surroundings and what it leaves behind, once the three units of
[`architecture.md`](architecture.md#11-decomposition) have landed. It uses the terms that
[the design](architecture.md#the-design-in-brief) defines, and stays at the level of systems: the
detail of each file belongs to the plan of the unit that changes it. The evidence is in
[`research/README.md`](research/README.md). Baseline: `main` at `e9ace62`. None of the units is
built yet.

## Published artifacts

None. The repository publishes no library, so nothing is released and no version moves.

What the build makes stays what it is: the server jar, the `site` artifact and the Docker image.
One thing changes in how the site is made. Its script bundle is built with the npm packages the
lock file names, so two builds of one commit use the same packages however far apart they are.
Today each build takes the newest versions that the declared ranges allow on that day.

## Blast radius

**Every build**, on a developer's machine, in a job and in the Docker image, installs the locked
npm packages and fails when `kotlin-js-store/yarn.lock` is missing or no longer matches. A local
JS build leaves the working tree clean. No dependency is added.

**The three jobs that run Gradle** keep their commands. Each asks no download host when all it
needs is stored and checked, tries a failed download again for a few minutes when something is
missing, and says in its summary how it ran. Each gets a time limit. Today a job that hangs runs
for six hours.

**A deployment** gains a job in front of `build`, the front job
([section 6.3.3](architecture.md#633-the-front-job)).

- When no deciding file has changed, as with a change to the site's text, `build` starts a runner's
  start and two look-ups later than today.
- When one has changed, `build` waits for a fill, about ten minutes by estimate. If the fill fails,
  nothing is staged, and production keeps the last approved site.
- `staging`, `production`, the approval between them, the `site` artifact, `publish-docs.yml` and
  the way back to an earlier site stay as they are.

**On GitHub** there is one more workflow, "OrganizationPage Dependencies".

- A push to a branch with an open pull request starts four runs where it starts two today. With
  nothing new to store, each of the two added ones ends after a look-up.
- A pull request from a fork starts it as well, with a token that only reads, as `ci.yml` does
  today. What it stores serves that pull request alone.
- Once a day a run on `main` builds and tests everything with every host out of reach. When it
  fails, GitHub tells one person: whoever last changed the schedule.
- The cache is empty today. It will hold about 0.5 GB for `main` at all times. A branch that brings
  something new and has an open pull request adds about 1 GB, which goes 7 days after its last read
  ([A10](architecture.md#3-assumptions)). `setup-gradle` stores nothing any more.
- Runners and cache stay within what a public repository has at no cost.

**The tests of `workflow-checks`** hold the settings of all this, and `./gradlew build` and `check`
run them. A change that breaks a setting in a workflow, in one of the two new actions, in the lock
rule or in the wrapper therefore fails CI and the deployment's `build`. The tests read the files as
text, so a reformat of one of them can fail a test too.

**Documents.** `README.md`, `docs/DEPLOYMENT.md` and `CHANGELOG.md` move with the units, and the
state board of the `deployment` system gains the new systems. `CLAUDE.md` keeps every line.

**Downstream consumers.** None: no other repository uses this one's modules, workflows, actions or
stored entries.

## What working here asks for

| When | What it takes |
|---|---|
| Kotlin is updated, or a declared npm package changes | run `./gradlew kotlinUpgradeYarnLock`, and commit the lock file with the change |
| The command of one of the three jobs changes | change it in the job and in the check of the dependencies workflow. A test fails until the two agree |
| Another job is to run Gradle | it uses the Gradle job, only reads the cache, and its command joins the check ([section 9](architecture.md#9-extension-and-stability)) |
| A build file is added, for a new module or an included build | it joins the deciding files. A test fails until it does |
| The Gradle wrapper is updated | its jar has to be one that `setup-gradle` knows, or every job asks `services.gradle.org` at its start. A test fails until that is settled |
| A merge changes a deciding file | staging starts after the fill. When a fill fails because a host is out of reach, "Re-run failed jobs" goes on from there |
| The timed run on `main` is red | its summary names the command or the download that failed. For a set that no longer passes, the remedy is a refill by hand |
| Nothing has happened in the repository for two months | a person switches the timed workflow on again ([case 1](architecture.md#121-where-requirement-3-ends)) |

## Adoption

[Section 8.1](architecture.md#81-every-file-the-old-mechanism-touches-or-the-new-one-could-serve)
of the design holds the verdict on every file, and
[section 8.2](architecture.md#82-the-classes-of-workflow-checks) that on every test class. What is
replaced, and where:

- **The npm install that no file locks** is replaced everywhere at once, with unit 1.
- **The bare `./gradlew` line of a job** is replaced in all three places, with unit 2.
- **`setup-gradle`'s own store** is replaced in all three places, with unit 3. The action stays for
  its check of the wrapper and its job summary.

Three things stay as they are. The `Dockerfile` gets the lock file and no outage protection. The
jobs that run no Gradle have nothing to take over. The three test classes that each carry a copy of
the step runner keep it until
[#40](https://github.com/SpartanLaboratories/OrganizationPage/issues/40).

## Sibling units

The units land on `main` one after another ([the route](architecture.md#114-the-route)).

| Unit | What a later unit takes from it | Taken by |
|---|---|---|
| 1 [`locked-npm-packages`](architecture.md#111-locked-npm-packages) | the committed lock file, under which the probe and the fetch install and whose hash is the npm part's key; the failure of a missing or stale file | 2, 3 |
| 2 [`gradle-job`](architecture.md#112-gradle-job) | the definition of how a command is probed, fetched and built, with its attempts, limits and report; the time limits of the three steps and jobs; the reader of repository files and the script runner in `support/workflows` | 3 |
| 3 [`dependency-store`](architecture.md#113-dependency-store) | nothing follows it. It adds the restore, the rule for a checked set and the cut-off to unit 2's definition | |

What protects the three jobs after each landing:

- **unit 1:** nothing new. A refused download fails a job as it does today;
- **unit 2:** a refusal of up to a few minutes is ridden out;
- **unit 3:** what has been downloaded before keeps building through an outage of any length, with
  the exceptions of [section 12.1](architecture.md#121-where-requirement-3-ends).

More than one unit changes `ci.yml`, `deploy-spaceship.yml` and `docs/DEPLOYMENT.md` (2 and 3), and
`workflow-checks`, `README.md` and `CHANGELOG.md` (all three).

## Neighbouring issues

- **[SpartanLaboratories/OrganizationPage#7](https://github.com/SpartanLaboratories/OrganizationPage/issues/7)**
  (the API reference and the site's branding).
  [Its known gaps](../7-dokka-and-project-site/consequences.md#known-gaps) say that JS installs
  depend on the npm registry and that each build fetches afresh. Unit 1 commits the lock file, and
  unit 3 closes the gap for the three jobs. Local builds and the Docker image still download.
- **[SpartanLaboratories/OrganizationPage#8](https://github.com/SpartanLaboratories/OrganizationPage/issues/8)**
  (no deployment for a push that changes only documents). Its push filter now decides one thing
  more: a push to `main` that starts no deployment fills no entries. No deciding file lies under
  `docs/`, and a test holds that. A later exclusion outside `docs/` has to leave every deciding
  file in.
- **[SpartanLaboratories/OrganizationPage#35](https://github.com/SpartanLaboratories/OrganizationPage/issues/35)**,
  **[#36](https://github.com/SpartanLaboratories/OrganizationPage/issues/36)** and
  **[#38](https://github.com/SpartanLaboratories/OrganizationPage/issues/38)** (the checks of the
  target folders). They change steps of `staging`, `production` and the documents publish, which
  this work leaves alone. They can land before, between or after the units.
- **[SpartanLaboratories/OrganizationPage#55](https://github.com/SpartanLaboratories/OrganizationPage/issues/55)**
  (time limits for `staging`, `production` and the documents publish). The units limit the jobs that
  run Gradle, and neither waits for the other. GitHub takes no time limit on a job that calls a
  workflow, so the front job's stands in the dependencies workflow. A check that wants a limit on
  every job of `deploy-spaceship.yml` has to allow for that.
- **[SpartanLaboratories/OrganizationPage#56](https://github.com/SpartanLaboratories/OrganizationPage/issues/56)**
  (how long a site rollback is possible, [follow-up 1](#follow-ups)). It corrects the passages on
  rolling back in `docs/DEPLOYMENT.md` and `README.md`, which the units leave as they are, and may
  change how long the `site` artifact is kept, which the deploy workflow's `build` sets. Neither
  waits for the other. Running an earlier `production` job again does not pass through the front
  job. A revert on `main` starts a new deployment, which does.
- **[SpartanLaboratories/OrganizationPage#40](https://github.com/SpartanLaboratories/OrganizationPage/issues/40)**
  (one step runner for the workflow tests). Unit 2 adds that runner for its own tests, and #40 then
  moves the three older classes onto it. If #40 lands first, unit 2 uses the runner it finds.
- **[SpartanLaboratories/OrganizationPage#37](https://github.com/SpartanLaboratories/OrganizationPage/issues/37)**
  (JUnit 5) and
  **[#33](https://github.com/SpartanLaboratories/OrganizationPage/issues/33)** (a Java floor). Both
  change build files, so each makes new Gradle entries on its branch, for its pull request and on
  `main`, as every change to a build file does. #37 moves the new tests along with the old ones.

## Follow-ups

None of these is part of the three units.

1. **The time a site rollback is possible.** `docs/DEPLOYMENT.md` says that the `production` job of
   an earlier run can be run again as long as its `site` artifact exists, 90 days, and `README.md`
   names the same 90 days. GitHub allows it for
   [30 days](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)
   after the first run. That holds today, with or without this work.
   [#56](https://github.com/SpartanLaboratories/OrganizationPage/issues/56) tracks it.
2. **The next wrapper update.** `setup-gradle` v5.0.2 knows the wrapper jars up to
   9.5.0-milestone-3 ([verification results](research/README.md#verification-results)), and this
   build is at Gradle 9.8.0, so the next jar will be unknown to it. Whoever updates the wrapper
   chooses between a host that every job asks at its start and giving up the check of the wrapper
   ([section 12](architecture.md#12-risks-at-the-systems-level)).
3. **Alerts on the npm packages.** Dependabot alerts are on and can read the lock file once it is
   committed. The packages are the Kotlin plugin's build tools, so the remedy for an alert is a
   Kotlin update or a yarn resolution. Nothing opens a pull request for one.
4. **Fewer attempts for a broken build script** (optional). A script that does not compile costs all
   four attempts, about five minutes instead of one. A list of messages that are certainly no
   failed download would end them early ([section 10](architecture.md#10-alternatives-considered)).
   It is worth adding if such runs become usual.
5. **A report to Gradle's project** (optional). For a plugin that is not stored, Gradle 9.8.0 prints
   the same text whether the host refused or was never asked
   ([trial](research/README.md#how-gradle-reports-a-failed-request)). Nothing in the design waits
   for a change there.
6. **Quiet spells of two months.** If they become usual, something that keeps the timed run switched
   on is worth another look ([section 10](architecture.md#10-alternatives-considered)).

## What only the units can show

Nothing has run on a GitHub runner, and the [assumptions](architecture.md#3-assumptions) say what
the design takes as given until then. Each unit's own documents record how its assumptions turned
out.

| Assumption | What shows it |
|---|---|
| A1, A2: the cut-off works on the runner, and a build runs inside it | the first run of unit 3 on its branch, before the rest of that unit is built on it |
| A4, A7: the fetch reaches all that the three commands use, and yarn uses the folder it is given | the first fill that passes its check, in unit 3 |
| A6: a job may carry `cache-mode: read` | the first run of `ci.yml` on unit 3's branch |
| A11: the front job saves where `build` reads | the first run of the deploy workflow with unit 3 |
| A3: a restore restarts an entry's 7 days | the entries' last-access time after the first timed runs on `main` |
| A10: the entries stay far below 10 GB | the list of entries in the weeks after unit 3 has landed |
| A5: a refusal ends within a few minutes | every run that meets one: its summary says how many attempts it took |
| A8: the runner image keeps Temurin 21 | the log of each job's Java step |
| A9: a commit on `main` counts as activity | only a quiet spell of sixty days |

## Known gaps

None of a build's, because nothing is built yet. The cases that the design leaves uncovered stand in
[section 12.1](architecture.md#121-where-requirement-3-ends), each with what follows from it and
what to do.
