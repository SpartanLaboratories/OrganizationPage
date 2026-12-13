# Trying a refused download again: Gradle, its wrapper and yarn

## Question

How long do Gradle 9.8.0, its wrapper and yarn 1.22.22 keep trying when a server answers `429`, a
`5xx` or nothing, and where should repeated tries live (the tools' own settings, a step that only
fetches, the build step, or the whole job) so that a build which needs something new rides out a
refusal or time-out of up to a few minutes, without repeating a failing test or a compile error,
without a second source, mirror, secret, cost or new action author?

Requirements the answer has to meet:

- A build whose dependencies were downloaded before passes with npm and Maven Central out of reach.
  That part is met by stored copies and is not served by repeated tries.
- A build that needs something new gets through up to a few minutes of `429`, `5xx` or time-out by
  trying again; a longer outage may fail it. The longest wait is bounded and known.
- Three Gradle jobs are covered: `ci.yml` `build` (`./gradlew build :server:buildFatJar`), `ci.yml`
  `docs` (`./gradlew dokkaGeneratePublicationHtml`) and `deploy-spaceship.yml` `build`
  (`./gradlew check :web:jsBrowserDistribution`). Staging, the approval before production and the
  hand-over of built files between jobs stay as they are, and nothing that is added deploys.

## Bottom line

- **Gradle already retries, but briefly and not for long enough.** For every repository download
  (POMs, module files, jars, and the Node.js and yarn archives the Kotlin plugin fetches through
  Ivy repositories) it makes 3 attempts with pauses of 1 s and 2 s, and counts `408`, `429`, every
  `5xx`, socket resets and time-outs as passing trouble. The two settings are system properties
  named `org.gradle.internal.repository.max.tentatives` (default 3) and
  `org.gradle.internal.repository.initial.backoff` (default 1000 ms); the pause doubles after each
  failure, so the pauses of one request sum to `initial x (2^(attempts-1) - 1)`. They are internal,
  not documented in the user guide, and unchanged between 9.8.0 and 9.9.4 (2026-12-10). A `Retry-After`
  header is not read. After the attempts are used up the repository is dropped for the rest of that
  build. (Established consensus on the mechanics; the names are common practice in other projects'
  `gradle.properties`.)
- **A wait of about 2.5 to 4 minutes per repository** comes from, for example, 5 attempts with a
  10 s start (10+20+40+80 = 150 s) or 5 attempts with a 15 s start (225 s). Add one time-out per
  attempt when the server hangs instead of answering (30 s each by default). The Plugin Portal
  redirects to Maven Central and `mavenCentral()` is the next repository in the plugin list, so a
  Central block can cost the pause budget twice for one plugin; this is a reading of the source,
  to be confirmed by a trial. Fewer attempts with longer pauses suit a rate limit better than many
  quick tries: Maven Central's operator says "More retries usually make the problem worse".
- **The wrapper can retry its own download, but the committed `gradle-wrapper.jar` cannot.** At 9.8.0
  `gradle-wrapper.properties` accepts `retries` (default 0) and `retryBackOffMs` (default 500, doubling),
  documented and since Gradle 9.5.0. The jar in this repository (committed 2026-09-25) holds no such
  code, so the keys would be ignored until the jar is regenerated with `./gradlew wrapper`. The
  current `networkTimeout=10000` is a 10 s connect and read time-out per try. `setup-gradle` v5 does
  not download Gradle at its default settings; a failed cache restore is a warning.
- **yarn cannot be made patient by a setting.** yarn 1.22.22 makes at most 5 attempts with a fixed 3 s
  pause (about 12 s), for `408`, every `5xx`, `ECONNRESET`, `ETIMEDOUT`/`ESOCKETTIMEDOUT` and some
  `ENOTFOUND` cases. A `429` is not retried at all, and neither is a non-2xx answer for a package
  tarball. The attempt count is hard-coded; `--network-timeout` (default 30 s) and
  `--network-concurrency` change only the time-out and the parallelism. So the npm install needs a
  repetition outside yarn.
- **Recommended shape: (a) for Gradle and the wrapper, plus (b) for yarn; not (c), not (d).** Put the
  two Gradle properties in `gradle.properties`, regenerate the wrapper with `retries` set, and add a
  step per job that runs only a fetch (`kotlinNpmInstall` for the two jobs that install npm packages,
  and a small resolve-everything task for the Maven side), repeated 3 or 4 times with growing
  pauses and a `timeout-minutes` ceiling, before the build step that runs once. Repeating the build
  step repeats tests; re-running the job needs a new workflow with `actions: write`, runs on the
  default branch's copy only, and repeats the tests too.
- **The `429` evidence is thin on duration.** Sonatype says blocks are "deliberately short" at first and
  gives no figure, does not mention `Retry-After`, and counts traffic by "shared egress path" at the
  network edge. Whether a second try from the same hosted machine succeeds within minutes is not
  established by any source found; that a new machine does is supported only by the pattern in the
  logs (in each of five refused runs the other job passed at the same minute) and by one provider's
  incident advice to re-run.

## Findings

### F1. What Gradle 9.8.0 retries, how often, and with which pauses

Tier: established consensus on the code at the pinned tag (read in full); the arithmetic is mine.
Applies to Gradle v9.8.0 and was re-read at v9.9.4 (2026-12-10): no change to defaults, names or
conditions (one annotation and one artifact-not-found tweak in the same file).

- `ErrorHandlingModuleComponentRepository` wraps every remote repository. Its inner
  `ErrorHandlingModuleComponentRepositoryAccess.tryResolveAndMaybeDisable` retries four operations:
  `listModuleVersions`, `resolveComponentMetaData` (POM and module file), `resolveArtifactsWithType`
  and `resolveArtifact` (jar). It reads `Integer.getInteger("org.gradle.internal.repository.max.tentatives", 3)`
  and `Integer.getInteger("org.gradle.internal.repository.initial.backoff", 1000)`, sleeps
  `backoff` and then doubles it. With the defaults the pauses are 1 s and 2 s: 3 s in all.
- `NetworkingIssueVerifier.isLikelyTransientNetworkingIssue` decides what counts: `SocketException`,
  `SocketTimeoutException`, `NoHttpResponseException`, `ConnectionClosedException`, and an
  `HttpErrorStatusCodeException` whose status is `5xx`, `408` or `429` (its class comment lists "a
  network timeout", "a server error (return code 5xx)" and "rate limiting"). It walks the cause chain
  and the causes of a multi-cause exception, so a `429` wrapped in "Could not parse POM" still counts.
  `isLikelyPermanentNetworkIssue` stops retries on `401` and `403`. A failure that is none of
  these is not retried: notably `UnknownHostException` (name resolution) and TLS handshake failures
  (Gradle issue 22135 is open for the latter).
- `ApacheCommonsHttpClient.processResponse` turns any status that is neither success nor "missing"
  (`404`) into `HttpRequestException` with an `HttpErrorStatusCodeException` cause carrying the status
  code; that is how the redirected `429` from `repo.maven.apache.org` reaches
  `NetworkingIssueVerifier`. `HttpClientConfigurer` sets no retry handler (a search of the module finds
  none), so Apache's default (a few immediate retries for I/O errors on a request that was not fully
  sent) is presumably also in force; it does not retry time-outs. This last point is a reading.
- `Retry-After` is not read anywhere. A search of the v9.8.0 tree for `Retry-After` finds nothing in
  main sources, and Gradle issue 39083 ("Retry (or honor Retry-After) on HTTP 429 during dependency
  resolution", filed against 9.7.1) was closed on 2026-09-10 after a Gradle member pointed at
  `NetworkingIssueVerifier` and the reporter agreed that only the visibility of the retries is
  lacking: retries are logged at debug level, so they do not show in the default log.
- After the last attempt fails, `ConnectionFailureRepositoryDisabler.tryDisableRepository` is called
  with `maxRetriesExceeded = true` and puts the repository into a map for the rest of that build
  (the service is build-tree scoped). Any later request to it fails at once with "Repository ... is
  disabled due to earlier error below" unless the repository has `continueOnConnectionFailure`.
  `ResolveExceptionAnalyzer.isCriticalFailure` (an `InterruptedIOException`, a `5xx`, an unknown
  host) is the other trigger. The class comment says so: "this implementation will also disable any
  repository that throws a critical failure, failing-fast with that repository for any subsequent
  requests". Consequence: a repository that was out for longer than the retries is out for the whole
  build, including requests unrelated to the first one.
- **The POM that is fetched while another POM is parsed (parent, imported BOM) is covered by the same
  handling.** `ExternalModuleComponentResolverFactory.createResolvers` adds the same wrapped
  `moduleComponentRepository` to both the user resolver chain and `parentModuleResolver`, and the
  parent lookup goes through `ParentModuleLookupResolver` into that chain. So a BOM fetch has its own
  loop of attempts, nested inside the retried resolution of the POM that imports it. Whether the
  outer loop then adds attempts, or the disabled repository short-circuits them, is not decided by
  the source alone (see the arithmetic and the trial below).
- The two properties sit under `org.gradle.internal.*` and appear nowhere in the user guide sources
  at v9.8.0 (a search of the whole tree finds them in main code and in the integration-test fixture
  `AbstractIntegrationSpec`, which passes `-Dorg.gradle.internal.repository.max.tentatives=...`). They
  are therefore not a stable interface. Pitfalls that follow: a guessed name is silently ignored (a
  2025 forum thread shows `org.gradle.internal.repository.max.retries` having no effect; the
  correct name is `max.tentatives`), and `org.gradle.internal.network.retry.max.attempts` /
  `...initial.backOff` belong to `NetworkOperationBackOffAndRetry`, which only publishing code
  calls (`AbstractMavenPublisher`, `DependencyResolverIvyPublisher`), not downloads.
- HTTP time-outs: `JavaSystemPropertiesHttpTimeoutSettings` reads
  `org.gradle.internal.http.connectionTimeout` and `org.gradle.internal.http.socketTimeout`
  (both default 30000 ms) and `org.gradle.internal.http.idleConnectionTimeout` (default 3 min). Also
  undocumented in the user guide, and widely used in other projects' `gradle.properties`.

### F2. The arithmetic, and the 8 to 10 seconds in the logs

Tier: arithmetic from F1; the reading of the logs is an inference, flagged as such.

Pauses for one request that keeps failing: `initial x (2^(attempts-1) - 1)`; add `attempts x`
time-out when the server hangs instead of answering.

| attempts | initial | pauses | sum of pauses | plus time-outs of 30 s each |
|---------:|--------:|--------|--------------:|----------------------------:|
| 3 (default) | 1 s | 1, 2 | 3 s | 93 s |
| 4 | 15 s | 15, 30, 60 | 105 s | 225 s |
| 5 | 10 s | 10, 20, 40, 80 | 150 s | 300 s |
| 5 | 15 s | 15, 30, 60, 120 | 225 s | 375 s |
| 6 | 10 s | 10, 20, 40, 80, 160 | 310 s | 490 s |
| 9 | 1 s | 1, 2, 4 ... 128 | 255 s | 525 s |

The last row shows the trap of raising only the count: nine tries start at 1, 2, 4 s and put eight
requests to a rate-limited server into the first 4 minutes, where a longer start sends four.

The logs (runs 47276515951 and 47698490026, and the three others in the same pattern) end 7.9 to 9.6 s
after the project starts to configure. The default 3 s of pauses plus request time does not reach
that for a single repository: the first request goes to `plugins.gradle.org`, is redirected to
`repo.maven.apache.org` and answered `429`, which takes a fraction of a second to a second per try.
Two readings fit 8 to 10 s: (1) the Plugin Portal repository uses its 3 tries and is dropped, then
`mavenCentral()` (the next repository in `pluginManagement`) uses its 3 tries against the same block,
giving about 6 s of pauses plus six round trips; (2) the nested loops of F1 add attempts. The
printed error names only the Plugin Portal URL, which fits reading (1) as well as the first failure of
(2). The source alone does not tell them apart, and the log has no debug lines. The trial settles it
(below).

### F3. How the settings reach the daemon, and whether they invalidate the configuration cache

Tier: common practice and documented behaviour for the route; the cache effect is a reading to be
confirmed by a trial.

- `gradle.properties` with a `systemProp.` prefix is documented (`build_environment.adoc`:
  "System properties ... `systemProp.pts.enabled=true`"). The daemon applies the client's system
  properties before the build (`EstablishBuildEnvironment`: "Applies the system properties and process
  directory specified by the client to the daemon JVM, and restores the previous values when the build
  finishes"). Both repository properties are read when the repository wrapper is created, inside the
  build, so `systemProp.org.gradle.internal.repository.max.tentatives=5` in the project's
  `gradle.properties` works, and so does `-Dorg.gradle.internal.repository.max.tentatives=5` on the
  `./gradlew` line (documented as the same as java's `-D`). Other projects use exactly this
  (see below).
- **From an environment variable:** `GRADLE_OPTS` "specifies JVM arguments to use when starting the
  Gradle client VM"; it "typically doesn't affect the daemon" unless it carries `org.gradle.jvmargs`.
  There is no `ORG_GRADLE_*` variable for system properties (that prefix sets project properties).
  So an environment variable is a poor route; a workflow `run:` line with `-D` flags, or
  `gradle.properties`, are the working ones.
- **Configuration cache:** the fingerprint types (`ConfigurationCacheFingerprint`) record system
  properties that build logic reads (`UndeclaredSystemProperty`, `SystemPropertiesPrefixedBy`) and Gradle
  properties that are read, not every property that is merely set. The retry properties are read by
  Gradle's own un-instrumented code through `Integer.getInteger`, so changing them should not
  invalidate a stored entry. A trial (store an entry, change the value, run again, look for "Reusing
  configuration cache") settles it.
- A `systemProp.` line in the committed `gradle.properties` also applies to developers' local builds.
  Lowering the cost: name resolution failures are not retried (F1), so an offline developer still
  fails at once; a server that refuses connections or hangs makes a local build wait up to the
  budget. If that is unwanted, the same two properties as `-D` flags on the three `run:` lines keep
  the change to CI.

### F4. The wrapper

Tier: established consensus (official source and documentation at v9.8.0).

- `WrapperExecutor` reads `networkTimeout`, `validateDistributionUrl`, `retries` and `retryBackOffMs`.
  `Install.forceFetch` makes `retries + 1` attempts, sleeps `retryBackOffMs` and doubles it after each
  failure; defaults are 0 retries and 500 ms. The user guide (`gradle_wrapper.adoc`, section "Configuring
  Wrapper Retries") documents `retries=3` and `retryBackOffMs=1000`; `Wrapper.getRetries` is marked
  `@since 9.5.0`; Gradle 9.9.0's release notes add "Wrapper settings preserved on upgrade".
- `Download.download` throws `IOException` for any response other than `200` (including `429`, `503`
  and `404`) and converts a `SocketTimeoutException` into one, and `forceFetch` catches
  `IOException`, so all of them are retried. `Retry-After` is not read. `networkTimeout` is set as both
  the connect and the read time-out of each attempt.
- The jar committed here predates `retries`: a search of `WrapperExecutor.class` and `Install.class`
  inside `gradle/wrapper/gradle-wrapper.jar` finds neither "retries", "retryBackOffMs" nor the
  "Attempt %d/%d failed" text, while `validateDistributionUrl` is present. The `gradlew` script runs
  that jar, so `retries=` in `gradle-wrapper.properties` is ignored until the jar is replaced by the
  one `./gradlew wrapper --gradle-version 9.8.0 --retries=4 --retry-back-off-ms=15000` writes
  (options named in `gradle_wrapper.adoc`). `setup-gradle` v5 validates committed wrapper jars by
  default (`validate-wrappers` default `true`); that step fetches the list of unknown checksums from
  `services.gradle.org` with its own 4 attempts (`maxAttempts = 4`, plus the HTTP client's
  `maxRetries: 3`), so a freshly generated jar whose checksum the action does not yet know may add one
  more call to a host the build already uses (not checked whether a known checksum avoids the call).
- With `retries=4` and `retryBackOffMs=15000`: pauses 15, 30, 60, 120 s, 225 s in all, plus up to five
  tries of `networkTimeout`. The distribution download is the first thing each job does, so this is
  also what the very first `./gradlew` call of a fetch step inherits.

### F5. `setup-gradle` v5 when its own downloads fail

Tier: common practice (source of the action at v5.0.2, commit 0723195).

- With the default `gradle-version` ("If not provided, it is assumed that the project uses the Gradle
  Wrapper"), `provisionGradle` returns without downloading anything; the log of every run shows the
  wrapper, in the build step, downloading `gradle-9.8.0-bin.zip`.
- A cache restore or save that fails is a warning, not a failure (`handleCacheFailure`: "Warn on all
  other errors"; a `ValidationError` is the exception). The job goes on with an empty Gradle user home
  and the build then meets the repositories as in the five refused runs.

### F6. yarn 1.22.22

Tier: established consensus (source at the pinned tag, read in full for `request-manager.js`,
`config.js`, `index.js`, `constants.js`, `tarball-fetcher.js`; the 504 log is run 42567549204).

- `RequestManager` sets `this.maxRetryAttempts = 5`. `queueForRetry` returns false once
  `attempts >= this.maxRetryAttempts - 1`, so at most 5 attempts of one request, only for `GET`.
  The retried request goes into an offline queue that a single timer releases after a fixed
  `3000` ms (`initOfflineRetry`). No growth, no jitter.
- Retried: a response with `statusCode === 408 || statusCode >= 500` (message "There appears to be
  trouble with the npm registry (returned $1). Retrying..."), and `onError` for `isPossibleOfflineError`:
  `ECONNRESET`, `ESOCKETTIMEDOUT`, `ETIMEDOUT`, and `ENOTFOUND` only when the network was online before or
  the host resolved before. After the fifth attempt the callback throws
  `ResponseError('Request failed "504 Gateway Timeout"')` uncaught, which is the shape of run 42567549204.
- **A `429` is not retried:** it falls to `else if (res.statusCode >= 400)` and is rejected at once.
  A request with a `process` handler (the package tarballs) rejects at once on any non-2xx status
  (`req.on('response', ...)`), so a `5xx` on a tarball is not retried either, only socket errors are.
  `tarball-fetcher.js` holds no retry logic of its own.
- `--network-timeout` (config `network-timeout`, default `NETWORK_TIMEOUT = 30 * 1000`) is the TCP time-out
  passed to the `request` library as `params.timeout`. `--network-concurrency` (default 8) limits
  parallel requests. `Config` passes only these two to the request manager; nothing sets
  `maxRetryAttempts`. The attempt count cannot be set.
- Kotlin 2.4.20's `YarnBasics.packageManagerExec` appends `--network-concurrency 1 --mutex network`
  (plus `--ignore-scripts` when configured) after the task's arguments. `KotlinNpmInstallTask.args` is a
  public `@Input MutableList<String>`, so `--network-timeout 120000` can be added from a build script;
  doing so makes it a task input. The Node.js and yarn archives are not fetched by yarn: `AbstractSetupTask`
  adds `project.repositories.ivy { ... }` and resolves them through Gradle, so Gradle's retry
  settings (F1) apply to them and yarn's do not.
- In run 42567549204 the output shows no "Retrying..." line before the crash. By the source it should
  appear after the first `504`. This is unexplained (output is merged with Gradle's lines); the
  trial below can show it.

### F7. What the two operators say about `429`

Tier: one source each for the Maven Central side (the operator's page, undated); the Plugin Portal side
is a blog post plus status history.

- Sonatype, "429 Too Many Requests and Maven Central consumption limits": a `429` "means the aggregate
  traffic Maven Central sees from your organization, network, provider, platform, toolchain, or
  shared egress path has crossed a consumption threshold"; enforcement is on "the top few percent of
  traffic patterns"; "Initial blocks are deliberately short"; repeated overconsumption lengthens them
  "up to a maximum of 30 days"; "In most cases, the right answer is not to retry harder. More retries
  usually make the problem worse." The unit is the address seen "at the network edge": the
  "shared egress" page names hosted CI, NAT and VPNs, and the support page says it needs the "hosted CI
  provider's egress IP or IP range ... if you are using a service like GitHub Actions". The pages
  state no duration in seconds or minutes and do not mention a `Retry-After` header. What they ask of
  CI builds: reduce traffic by "caching artifacts, consolidating requests through a repository manager,
  fixing tools or jobs that bypass caches, and avoiding repeated downloads from clean or ephemeral
  environments". A repository manager is a mirror and is not available here; stored copies of the
  packages are the available part of that advice.
- Gradle, "Good Neighbors: How to Reduce Maven Central Traffic from Gradle Builds" (2025-08-01): "Note
  that the Plugin Portal also uses rate limiting for artifact resolution to cope with the increasing
  load." It recommends a caching repository proxy and gives no retry advice; it does not mention `429`.
- Whether a second try from the same machine succeeds within minutes: no source says. Indirect
  evidence, weak: the five refused runs each had a second job that started in the same minute on
  another hosted machine and passed; CircleCI's incident notice for a Maven Central block (2026-05-14,
  a block of a provider's address ranges lifted by an allow-list within about 3 hours) advises
  "you can safely rerun them", which is advice about a new machine on other addresses. Bitrise's post
  (2026-05-29) says affected users saw errors "over a period of a few days", treated by a provider-side
  proxy, with nothing about retries. A rate limit that lasts for the length of the retry budget is
  therefore plausible but unproven; a 3 to 4 minute budget is a bet on "short", not a known bound.

### F8. Option (b): a step that only fetches

Tier: common practice for the loop (two public workflows below); the tasks to run are a reading of
this build and of the Kotlin and Dokka sources, to be confirmed by running it.

- **No supported "download everything" in Gradle 9.8.0 or 9.9.4.** Gradle issue 17101 ("Introduce a
  way to visit every external dependency", open since 2021) lists "to pre-populate the dependency cache
  when generating an ephemeral CI agent image" as a use case and notes that "visiting the
  configurations alone does not cover inputs from detached configurations". No such task was found in the
  9.8.0 sources or user guide. `--write-verification-metadata` resolves every non-detached
  configuration but writes a file, so it is not a read-only fetch.
- **Existing tasks that already cover parts of it in this build.**
  - Any task configures the projects, which resolves the plugin classpath (Kotlin, Compose, Ktor,
    Dokka plugins from the Plugin Portal and Maven Central). With the configuration cache hit this
    step is skipped, so a fetch step must not rely on `help` alone.
  - `kotlinNpmInstall` (root) depends on `kotlinNodeJsSetup`, `kotlinYarnSetup`, `rootPackageJson` and
    the per-module `jsPackageJson` tasks, so it downloads Node.js and yarn (through Gradle) and runs
    `yarn install` for all npm packages. Its failure on a lock that does not match is the intended
    check and is not a download failure.
  - Compile and runtime classpaths, the Kotlin compiler classpath and Dokka's generator classpath
    (named configurations that Dokka Gradle Plugin 2.3.0 creates, see `DependencyContainerNames`:
    the generator classpath and its resolvers) are resolved by the tasks that use them, so only the real tasks fetch them. The `docs`
    job's logs show no npm or yarn task, so it needs only the Maven side (no yarn repetition).
  - `./gradlew dependencies` should resolve only the dependency graph (POMs and module files) of each
    project's configurations, not the jars and not the buildscript classpath (`buildEnvironment`): a
    reading, not a run. One public workflow uses it as its retried step (below), which would leave
    the jars to the build step.
- **A small resolve-everything task, written for the configuration cache.** Gradle's requirements page
  says "If referencing a `Configuration` to get resolved files, declare a `FileCollection` input", and
  that resolved-result types must stay lazy. A task whose only content is an input file collection is
  resolved when it runs and has no outputs, so it always runs. An unrun sketch in Kotlin DSL (root
  `build.gradle.kts`):

  ```kotlin
  allprojects {
      tasks.register("resolveAllDependencies") {
          group = "help"
          description = "Downloads every external dependency this project resolves; compiles and tests nothing."
          inputs.files(configurations.matching { it.isCanBeResolved })
      }
  }
  ```

  Running `./gradlew resolveAllDependencies` then runs it in every project. A configuration that cannot
  be resolved on its own (for example because it has no attributes for a Kotlin Multiplatform target)
  would fail the task and must be left out by name; this needs one run to find out. It does not
  cover detached configurations, and a task that creates a configuration or adds a repository only
  while it executes. Dokka's and the Kotlin plugin's own are named, so they are covered; a check that
  the step missed nothing is to run the real build once afterwards with `--offline` on a developer
  machine, where anything missing fails and is named.
- **What the step misses:** anything resolved by a detached configuration; downloads made by a task
  with its own HTTP code; tools a test task fetches at run time (none was looked for in the logs beyond the
  task list); and, at execution, anything the first build step meets because the lock
  or a version changed between the fetch and the build (not possible within one job).
- **The step repeats only downloads:** it contains no compile and no test task, so a failing test
  or a compile error cannot be repeated by it. A permanent failure (a wrong version, a lock that
  does not match) is repeated up to the attempt count and then fails; matching the output for
  network text before repeating would avoid even that, at the cost of a pattern to keep right.

### F9. Option (c): repeating the build step

Tier: common practice, with a public example of the anti-pattern.

- Gradle has no exit code that separates a failing test from a failed download (issue 12374, "Different
  exit code for failing test and other gradle problems", open). A repeated build step therefore
  repeats a failing test, and for a compile error repeats the compile, unless the output is searched
  for network text, which also needs the log kept (`tee`, `pipefail`).
- A repeated, already-successful build is cheap (tasks are up to date or restored from the build
  cache), but only the tasks that failed run again, and a failed test task is one of them.

### F10. Option (d): running the job again

Tier: established consensus (GitHub documentation).

- "A workflow run can be re-run a maximum of 50 times", "up to 30 days after its initial run", on the
  same commit and ref. Automatic re-runs need a second workflow: a `workflow_run` workflow on the
  completion of `OrganizationPage CI` that calls `gh run rerun <id> --failed` (REST
  `POST /repos/{owner}/{repo}/actions/runs/{run_id}/rerun-failed-jobs`, which needs `actions: write`; the
  workflows have `contents: read` today). A `workflow_run` workflow "will only trigger a workflow run
  if the workflow file exists on the default branch", so it does nothing for a topic branch until it
  is merged, and runs of it cannot be chained more than three levels deep.
- A loop is possible (a run that keeps failing is re-run until the 50 limit) unless the workflow
  reads `github.run_attempt` and stops at a small number.
- "Re-run failed jobs" also reruns the jobs that depend on them: after a re-run of the deploy
  workflow's `build`, `staging` follows without a person, which is its normal path after a first
  success, but it widens the token's rights and adds an unattended path next to the deploy workflow.
  It repeats the whole job including a failing test, and a re-run may or may not land on an address
  that is not blocked (GitHub's pages do not say whether it is a new machine).

## How comparable projects do it

- **(a) at the Gradle level, in committed `gradle.properties`** (all `systemProp.`; values as found):
  - Bisq at `c277a8a` (`gradle.properties`): connection and socket time-outs 120000, `max.tentatives=4`,
    `initial.backoff=15000`, with the comment "Maven Central answers bursts from a shared address,
    such as a CI runner, with HTTP 429. By default Gradle tries a download 3 times within 3 s. Try 4
    times and wait 15, 30 and 60 s in between. These are internal properties of the Gradle 9.0
    dependency resolution (ErrorHandlingModuleComponentRepository); check them after a Gradle update."
    This is the closest match to the present need and agrees with the arithmetic above.
  - Apache Gravitino at `1743ec7`: `max.tentatives=5`, `initial.backoff=5000` ("Gradle 8.2 doubles this
    delay between attempts (5, 10, 20, 40 seconds)"), time-outs 300000.
  - Kotlin/kotlinx-rpc at `44e0021`: connection time-out 10000, socket time-out 60000, `max.tentatives=10`,
    `initial.backoff=500`.
  - DataHub at `04efe2d`: `max.tentatives=5`, `initial.backoff=1000`, time-outs 120000 (and the
    non-existent `max.retries`, an example of the silent-ignore pitfall).
  - IntelliJ Rust at `c6657c0`: `max.tentatives=10`, time-outs 120000.
- **(b) in the workflow, a fetch step before the build step:** Wurst7 at `7afffe9`
  (`.github/workflows/gradle.yml`, step "Resolve dependencies"): `max_attempts=3`, `until ./gradlew
  dependencies --stacktrace; do ... sleep 30; done`, then a separate "Build" step that runs once.
  Plain bash, no third-party action. Its task (`dependencies`) resolves graphs only (see F8).
- **(c) the whole build repeated:** Vivecraft at `64ab33e` (`.github/workflows/build.yml`, step "Build
  with Gradle with retry"): `max_attempts=5`, `until ./gradlew build; do ... sleep 10; done`. This
  repeats tests, which is what the requirement rules out.
- **Operators' own advice** is caching and a repository manager, not retries (F7); no comparable
  project found uses a repository-manager-free fetch with a resolve-everything task, and none
  found uses a re-run workflow for this. A search of public workflows for loops around `./gradlew`
  found these two; this is not a survey.

## Pitfalls and regrets

- A wrong property name is ignored without a message. Use `org.gradle.internal.repository.max.tentatives`
  and `...initial.backoff`, not `max.retries` and not the `org.gradle.internal.network.retry.*` pair
  (uploads only). A Gradle update may rename them: Bisq's comment says to re-check after an update;
  a workflow-checks test that reads `gradle.properties` for the two names would catch a deletion but
  not a rename inside Gradle, only a trial would.
- Doubling from a 1 s start spends the first tries in the first seconds. With a rate limit, start
  later and try less often (Sonatype: more retries "usually make the problem worse").
- A repository that fails its retries is dropped for the rest of the build. A short outage that
  outlasts the budget turns every later request to that repository into an immediate failure.
- Each try of a hung server costs a time-out, so the real maximum is `sum of pauses + attempts x
  time-out`, per repository, and the plugin chain has two Central-backed repositories. Without a
  `timeout-minutes` on the step the bound is the job default of 6 hours.
- Retry lines are logged at debug level in Gradle and a yarn retry message may not show; a trial or a
  failing run is hard to read without `--debug`.
- yarn's own retries are brief and not tunable; a `429` and a `5xx` on a tarball are fatal at once.
  The Kotlin plugin forces `--network-concurrency 1`, so there is no parallel burst to reduce.
- The committed wrapper jar silently ignores `retries`. Replacing it changes a committed binary that
  `setup-gradle` then validates.
- A resolve-everything task that resolves an unresolvable configuration fails; one that misses
  lazily created configurations passes and still leaves the build step exposed. Both need one real
  run.
- Re-running a whole job repeats its tests, needs `actions: write`, and only works from the default
  branch's workflow file.

## Recommendation for this repository

Use the tools' own settings for everything Gradle downloads, add one repeated fetch step for what yarn
cannot repeat, and leave the build steps and jobs alone.

1. `gradle.properties`: `systemProp.org.gradle.internal.repository.max.tentatives=5` and
   `systemProp.org.gradle.internal.repository.initial.backoff=10000` (pauses 10, 20, 40, 80 s: 150 s per
   repository, up to 300 s where the Plugin Portal and `mavenCentral()` both meet a Central block, and
   with the 30 s defaults for a hung server 300 s per repository). Keep the HTTP time-outs at their
   30 s defaults so a hung server is not made longer. If the designer wants the wait nearer 3 minutes,
   `max.tentatives=4` with `initial.backoff=15000` (15, 30, 60 s: 105 s per repository) is Bisq's
   choice. Add a short comment that these are internal properties to re-check after a Gradle update.
2. Wrapper: regenerate with `./gradlew wrapper --gradle-version 9.8.0 --retries=4
   --retry-back-off-ms=15000 --network-timeout=30000` (the option names are in `gradle_wrapper.adoc`; confirm
   `--network-timeout` there before using it) so `gradle-wrapper.properties` carries `retries`, `retryBackOffMs`
   and a longer `networkTimeout`, and the jar is the one that reads them: pauses 15, 30, 60, 120 s.
3. yarn: a step before the build step in `ci.yml` `build` and `deploy-spaceship.yml` `build` that
   runs `./gradlew resolveAllDependencies kotlinNpmInstall` in a bash loop of 3 or 4 attempts with
   pauses of 30, 60 and 90 s and `timeout-minutes` set (about 20), then the existing build step once;
   `ci.yml` `docs` needs no loop (the Gradle settings cover it, and no npm task runs there) or can take
   the same step without the npm task. An unrun sketch:

   ```yaml
   - name: Fetch dependencies
     shell: bash
     timeout-minutes: 20
     run: |
       for attempt in 1 2 3 4; do
         ./gradlew resolveAllDependencies kotlinNpmInstall && exit 0
         [ "$attempt" -lt 4 ] && sleep $((attempt * 30))
       done
       exit 1
   ```

   It starts the daemon, so the first `./gradlew` of the job (the wrapper download) is also covered
   by the wrapper's retries, and the later build step meets only stored files and the build cache.
4. Do not repeat the build step (it repeats tests) and do not re-run the job (new workflow, `actions:
   write`, default branch only, repeats tests, adds an unattended path next to the deploy workflow).
   Reject the obvious "wrap `./gradlew build` in `until`" form: it is the Vivecraft pattern and the
   requirement forbids it.

Reasoning: the Gradle properties cover what the Gradle log showed (all five refusals), at no cost in
new files; yarn gives no setting and ignores `429`, so only a repetition outside yarn helps there; and a
step with no compile and no test cannot repeat either. The worst case is then known: for Gradle's side 150 s per repository when the server refuses at once and
300 s when it hangs, and for the loop 30 + 60 + 90 s of pauses plus yarn's own 12 s per attempt.

### The trial against a local server (which outcome proves or refutes this reading)

Run with `--debug` (retry lines are debug-level) and read the count and spacing of requests per URL.

- **Gradle, default settings, a server that answers `429`:** 3 requests per repository at about 0, 1 and
  3 s, then "Repository ... is disabled" for later requests. Confirms F1. Only 1 request refutes the
  claim that `429` is retried; 9 requests for one POM (3 x 3) shows the nested loops of the parent POM
  do multiply; 6 requests spread over two repositories (portal then central) confirms the "two
  repositories" reading of the 8 to 10 s.
- **`Retry-After: 120` on the `429`:** gaps staying 1 s and 2 s confirm the header is not read.
- **The two properties set to 5 and 10000:** gaps 10, 20, 40, 80 s confirm the names and the doubling.
  A wrong name (`max.retries`) leaves gaps at 1 s and 2 s.
- **`systemProp.` in `gradle.properties` versus `-D`, and the cache:** same gaps both ways; a second run
  after changing the value reports "Reusing configuration cache" if the property is not an input.
- **A `504` from a local registry for yarn:** 5 requests for one URL about 3 s apart (refutes the log's
  missing "Retrying..." line as a source quirk); a `429`: 1 request; a `5xx` on the tarball URL: 1
  request.
- **Wrapper with the committed jar and `retries=3`:** 1 attempt (the keys are ignored); with the
  regenerated jar: 4 attempts with "Attempt 1/4 failed" lines and pauses doubling.

## Load-bearing claims

1. Gradle 9.8.0 retries repository operations 3 times with a 1000 ms start, doubling, with these
   property names. Source: `ErrorHandlingModuleComponentRepository` at
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/ErrorHandlingModuleComponentRepository.java>
   (v9.8.0). Quote: `private final static String MAX_TENTATIVES_BEFORE_DISABLING = "org.gradle.internal.repository.max.tentatives";`
   and `Integer.getInteger(MAX_TENTATIVES_BEFORE_DISABLING, 3), Integer.getInteger(INITIAL_BACKOFF_MS, 1000)`
   and `Thread.sleep(backoff); backoff *= 2;`.
2. `429` and `5xx` count as transient. Source: `NetworkingIssueVerifier`, v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/repositories/transport/NetworkingIssueVerifier.java>.
   Quote: `return statusCode == HttpStatus.SC_REQUEST_TIMEOUT || statusCode == SC_TOO_MANY_REQUESTS;`
   and `return httpError.isServerError() || isTransientClientError(httpError.getStatusCode());`.
3. A repository is dropped for the rest of the build once retries are used up. Source:
   `ConnectionFailureRepositoryDisabler`, v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/ConnectionFailureRepositoryDisabler.java>.
   Quote: `if (isCriticalFailure(reason) || maxRetriesExceeded) {` and
   `LOGGER.debug("Repository {} has been disabled for this build due to connectivity issues", repositoryId);`.
4. A parent or imported POM is fetched through the same wrapped repositories. Source:
   `ExternalModuleComponentResolverFactory.createResolvers`, v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/ExternalModuleComponentResolverFactory.java>.
   Quote: `moduleResolver.add(moduleComponentRepository);` followed by
   `parentModuleResolver.add(moduleComponentRepository);`.
5. HTTP time-outs default to 30 s and have these names. Source: `JavaSystemPropertiesHttpTimeoutSettings`,
   v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/resources-http/src/main/java/org/gradle/internal/resource/transport/http/JavaSystemPropertiesHttpTimeoutSettings.java>.
   Quote: `public static final String SOCKET_TIMEOUT_SYSTEM_PROPERTY = "org.gradle.internal.http.socketTimeout";`
   and `public static final int DEFAULT_CONNECTION_TIMEOUT = 30000;`.
6. The retry code is unchanged in the newest release (9.9.4, 2026-12-10). Source: the same file at
   <https://github.com/gradle/gradle/blob/v9.9.4/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/ErrorHandlingModuleComponentRepository.java>.
   Quote: `Integer.getInteger(MAX_TENTATIVES_BEFORE_DISABLING, 3), Integer.getInteger(INITIAL_BACKOFF_MS, 1000)`.
   Release list (`gh release list --repo gradle/gradle`): `9.9.4  Latest  v9.9.4  2026-12-10T14:32:00Z`.
7. `Retry-After` is not honoured, and a Gradle member states that `429` is handled. Source: Gradle issue
   39083 <https://github.com/gradle/gradle/issues/39083> (2026-09-07, closed 2026-09-10). Quote (proposal):
   "Honor the `Retry-After` response header when present."; quote (reply): "According to this 429
   responses are handled." A search of the v9.8.0 tree for `Retry-After` found no use in main
   sources.
8. The wrapper has documented `retries` and `retryBackOffMs`, default 0 and 500 ms, doubling. Source:
   `gradle_wrapper.adoc` at v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/gradle_wrapper.adoc>.
   Quote: "The number of retries to attempt when downloading the Gradle distribution. The default value is `0`,
   meaning retrying is disabled, downloading will be attempted a single time." and "The delay doubles
   after each consecutive failure." Also `Wrapper.java` at v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/build-init/src/main/java/org/gradle/api/tasks/wrapper/Wrapper.java>:
   "@since 9.5.0" on `getRetries`.
9. The wrapper retries every `IOException` and any non-200 is one. Source: `Download` and `Install`, v9.8.0,
   <https://github.com/gradle/gradle/blob/v9.8.0/platforms/core-runtime/wrapper-shared/src/main/java/org/gradle/wrapper/Download.java>
   and `.../Install.java`. Quote: `throw new IOException("Server returned HTTP response code: " + responseCode + " for URL: " + safeUrl);`
   and `} catch (IOException ioException) {` and `currentBackOffMs *= 2;`.
10. yarn 1.22.22 makes 5 attempts, 3 s apart, retries `408` and `>= 500`, and does not retry `429`.
    Source: `src/util/request-manager.js` at
    <https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/request-manager.js>. Quote:
    `this.maxRetryAttempts = 5;` and `if (res.statusCode === 408 || res.statusCode >= 500) {` and
    `}, 3000);` and `} else if (res.statusCode >= 400) {` (the branch a `429` falls into, which calls
    `reject(new Error(errMsg))`).
11. yarn's attempt count cannot be set from outside; the network flags exist. Source:
    <https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/index.js> (v1.22.22). Quote:
    `commander.option('--network-timeout <milliseconds>', 'TCP timeout for network requests', parseInt);`
    and `commander.option('--network-concurrency <number>', 'maximum number of concurrent network requests', parseInt);`;
    `src/constants.js`: `export const NETWORK_TIMEOUT = 30 * 1000; // in milliseconds`. (`maxRetryAttempts` is passed from no option:
    `src/config.js` hands the request manager `networkConcurrency` and `networkTimeout` only.)
12. Kotlin 2.4.20 appends fixed yarn flags and allows extra arguments. Source:
    `YarnBasics.kt` and `KotlinNpmInstallTask.kt` at
    <https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnBasics.kt>
    and
    <https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt>.
    Quote: `"--network-concurrency",` `"1",` `"--mutex",` `"network",` and `@Input` `val args: MutableList<String> = mutableListOf()`.
13. The Node.js and yarn archives come through a Gradle Ivy repository. Source: `AbstractSetupTask.kt`
    at
    <https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/AbstractSetupTask.kt>.
    Quote: `project.repositories.ivy { repo ->`.
14. `-D` and `systemProp.` reach the daemon; `GRADLE_OPTS` does not. Sources: `EstablishBuildEnvironment`
    (v9.8.0) Javadoc: "Applies the system properties and process directory specified by the client to the
    daemon JVM, and restores the previous values when the build finishes."; `build_environment.adoc`
    (v9.8.0): "While `GRADLE_OPTS` typically doesn't affect the daemon, you can use it to pass arguments to
    the daemon by setting the `org.gradle.jvmargs` system property." and `systemProp.pts.enabled=true`.
15. Maven Central's operator on `429`. Source: <https://central.sonatype.org/faq/429-error/> (undated, read
    2026-12-13). Quote: "In most cases, the right answer is not to retry harder. More retries usually
    make the problem worse." and "Initial blocks are deliberately short, so organizations have a chance
    to notice the pattern" and "It means the aggregate traffic Maven Central sees from your organization,
    network, provider, platform, toolchain, or shared egress path has crossed a consumption threshold."
    <https://central.sonatype.org/faq/429-contact-support/>: "The hosted CI provider's egress IP or IP range if
    you are using a service like GitHub Actions". Neither page mentions `Retry-After`.
16. The Plugin Portal rate-limits too. Source: <https://blog.gradle.org/maven-central-mirror> (2025-08-01).
    Quote: "Note that the Plugin Portal also uses rate limiting for artifact resolution to cope with the
    increasing load."
17. A provider's incident advice was to re-run after a Maven Central block. Source:
    <https://discuss.circleci.com/t/investigating-build-failures-for-jobs-pulling-dependencies-from-maven-central/54581>
    (2026-05-14). Quote: "If your jobs failed during this window, you can safely rerun them; no configuration
    changes are required at this time."
18. A `Configuration` as a task input is declared as a `FileCollection`. Source: Gradle user guide,
    `configuration_cache_requirements.adoc` at v9.8.0,
    <https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache_requirements.adoc>.
    Quote: "If referencing a `Configuration` to get resolved files, declare a `FileCollection` input."
19. Gradle has no supported fetch-everything. Source: Gradle issue 17101
    <https://github.com/gradle/gradle/issues/17101> (open, 2021). Quote: "to pre-populate the dependency cache when
    generating an ephemeral CI agent image" and "visiting the configurations alone does not cover inputs from
    detached configurations".
20. Gradle gives no exit code that separates a test failure from other failures. Source: Gradle issue 12374
    <https://github.com/gradle/gradle/issues/12374> (open). Title: "Different exit code for failing test and
    other gradle problems".
21. A re-run is limited and the `workflow_run` file must be on the default branch. Sources:
    <https://docs.github.com/en/actions/managing-workflow-runs-and-deployments/managing-workflow-runs/re-running-workflows-and-jobs>
    (read 2026-12-13). Quote: "A workflow run can be re-run a maximum of 50 times."; and
    <https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows>. Quote: "This event will only
    trigger a workflow run if the workflow file exists on the default branch." and "You can't use
    `workflow_run` to chain together more than three levels of workflows." The re-run endpoints need write:
    <https://docs.github.com/en/rest/authentication/permissions-required-for-github-apps?apiVersion=2022-11-28>,
    row `POST | /repos/{owner}/{repo}/actions/runs/{run_id}/rerun-failed-jobs | write` under "Actions".
22. `setup-gradle` v5 does not download Gradle with the default input and treats cache failures as warnings.
    Source: `gradle/actions` v5.0.2 (commit 0723195856401067f7a2779048b490ace7a47d7c),
    <https://github.com/gradle/actions/blob/0723195856401067f7a2779048b490ace7a47d7c/setup-gradle/action.yml>.
    Quote: "If not provided, it is assumed that the project uses the Gradle Wrapper."; `sources/src/caching/cache-utils.ts`
    (same commit): "// Warn on all other errors".
23. Other projects' settings (Bisq, Gravitino, kotlinx-rpc, DataHub, IntelliJ Rust, and the two workflows). Sources:
    <https://github.com/bisq-network/bisq/blob/c277a8adf38be492a467edf4aaa4cddab1e63f80/gradle.properties>
    Quote: "By default Gradle tries a download 3 times within 3 s. Try 4 times and wait 15, 30 and 60 s in
    between."; <https://github.com/apache/gravitino/blob/1743ec7960955cf18d38ec511709184f8839779d/gradle.properties>
    Quote: "Gradle 8.2 doubles this delay between attempts (5, 10, 20, 40 seconds).";
    <https://github.com/Wurst-Imperium/Wurst7/blob/7afffe9470d0469e444ee691d70a752c8bce3a30/.github/workflows/gradle.yml>
    Quote: `until ./gradlew dependencies --stacktrace; do`;
    <https://github.com/Vivecraft/VivecraftMod/blob/64ab33eb730962d7764000c49250c174742ffed6/.github/workflows/build.yml>
    Quote: `until ./gradlew build; do`.

## Gaps

- **How long a `429` block lasts, and whether a second try from the same GitHub-hosted machine succeeds
  within minutes: not established.** Sonatype gives no figure and no `Retry-After`; no source describes
  GitHub-hosted runners' addresses being blocked or released. The recommended budget (about 2.5 to 4
  minutes per repository) is a bet. A single request to read a real `429` response (headers) would settle
  `Retry-After`; none was sent, as the brief forbids requests to those hosts.
- **Nested attempts for a parent or imported POM:** the code shows two loops and a disabling step but
  the source alone does not fix whether the observed 8 to 10 s is two repositories (my first reading) or
  nested attempts; the trial's request counts decide it, and so decide whether the worst case is
  1x or 2x the per-repository sum.
- **Configuration cache effect of the two properties** is a reading of the fingerprint types, not a
  run. `systemProp.` entries being applied before the build is read from `EstablishBuildEnvironment`; the claim that
  Gradle internals are not instrumented is not checked.
- **The resolve-everything task is an unrun sketch.** Which resolvable configurations of this build refuse to
  resolve alone (Kotlin Multiplatform metadata and target configurations) and whether `inputs.files(...)` of
  a live `configurations.matching {}` collection is resolved at run time and not at store time under the
  configuration cache are not established; the docs quoted say "declare a `FileCollection` input" but do not
  show this task. Whether `kotlinNpmInstall` also resolves Maven-side JS dependencies was not run.
- **The documentation absence of the two repository properties and the HTTP time-out properties** is a negative
  search of the v9.8.0 tree, not a statement by Gradle; the forum thread that shows a renamed property
  was read through a summary, not quoted.
- **yarn's missing "Retrying..." line in run 42567549204** is unexplained (see F6); it does not change the
  recommendation, which does not rely on yarn's own retries.
- **`--network-timeout` as an option of `./gradlew wrapper`:** the wrapper task's `--retries` and
  `--retry-back-off-ms` were read in `gradle_wrapper.adoc`; the option for `networkTimeout` should be confirmed
  there before use. The age of the committed jar (before 9.5.0) was derived from the missing strings, not from a
  recorded version.
- **Existing projects' workflows:** only two public examples of loops around `./gradlew` were found (a
  code search is rate limited); nothing found for a re-run workflow aimed at downloads.
- Not covered: `nodejs.org` and GitHub's own availability for the Node.js and yarn archives (the Ivy
  repositories are fetched through Gradle, so F1 applies, but no outage history was checked).
