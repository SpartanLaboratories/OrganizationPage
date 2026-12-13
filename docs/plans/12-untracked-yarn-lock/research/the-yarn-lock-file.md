# The committed `kotlin-js-store/yarn.lock`: settings, line endings, updates

> **Corrected on 2026-12-13 by trial builds.** yarn writes the file with Unix line endings on Windows
> too, where F4 expects Windows ones. The recommendation stays as it is. See
> [What the trial builds corrected](README.md#what-the-trial-builds-corrected).

## Question

How should `kotlin-js-store/yarn.lock` be kept so that every system's build reads the same file
and a stale one is noticed? Compared: (a) the file committed with the Kotlin Gradle plugin's
default settings; (b) the same with the plugin's report settings set explicitly; (c) the same with
a `.gitattributes` rule for the file's line endings; (d) npm's `package-lock.json` in yarn's place.

An answer has to meet these requirements of the work:

- The lock file is committed, not ignored.
- A lock that no longer matches the declared packages fails the build and names the task that
  updates it, in CI and on a developer's machine. Nothing updates the file on its own.
- Windows and Linux builds accept the same committed file, and neither rewrites it.
- An update is a change that can be read in a pull request.
- Only the npm packages are locked; nothing is added for Maven artifacts, and there is no second
  source, mirror, account, secret or cost.

The build under study: Gradle 9.8.0, Kotlin Gradle plugin 2.4.20, Compose HTML 1.12.1, yarn 1.22.22
(downloaded by the plugin), modules `shared` (JVM + JS with `browser()` and `nodejs()`) and `web`
(JS, `browser()`, webpack), with the configuration cache, build cache and parallel execution on.

## Bottom line

- Commit the file and set the three report settings explicitly in the root `build.gradle.kts`, on
  `YarnRootEnvSpec`: `yarnLockMismatchReport = FAIL`, `reportNewYarnLock = true`,
  `yarnLockAutoReplace = false`. At 2.4.20 the first and third equal the defaults and only
  `reportNewYarnLock = true` changes behaviour: it turns the silent creation of a missing lock
  (today's untracked-file symptom) into a failure. The explicit lines also pin the rule against a
  change of the plugin's defaults. This is option (b), plus (c).
- Add the `.gitattributes` line `kotlin-js-store/**/yarn.lock text eol=lf`, as the sibling checkout
  does. The plugin's comparison ignores line endings and yarn parses CRLF, so a CRLF copy does not
  fail the build; but yarn writes a new lock with the operating system's line ending (CRLF on
  Windows) and keeps the line ending of an existing file, so without the rule a Windows checkout
  under `core.autocrlf=true` carries a CRLF copy and rewrites it as CRLF. The rule keeps every
  system on LF end to end. This is an inference from yarn's source; the trial named below settles
  it.
- A stale lock fails after the packages are fetched, not before. `kotlinStoreYarnLock` runs after
  `kotlinNpmInstall`, and yarn runs without `--frozen-lockfile`, so it resolves and downloads
  against the registry first and the plugin compares afterwards. The message is "Lock file was
  changed. Run the `kotlinUpgradeYarnLock` task to actualize lock file"; the stored file is left
  untouched. Only `kotlinUpgradeYarnLock` (and `yarnLockAutoReplace = true`, which stays off)
  overwrites it.
- Expect a lock change at the next Kotlin bump. The plugin's own tooling packages (webpack,
  webpack-cli, mocha, sass, ...) are installed into the same workspace and lock; their requested
  ranges differ between 2.4.20 and 2.5.0 (released 2026-12-02), so that bump fails the build until
  `./gradlew kotlinUpgradeYarnLock` is run and the file is committed with the bump.
- Keep yarn. Yarn stays the default package manager in 2.5.0, with no deprecation or planned change
  published; npm is an opt-in (`kotlin.js.yarn=false`) with an open defect that makes its lock
  depend on leftover `node_modules`. Option (d) is rejected.
- GitHub reads a `kotlin-js-store/yarn.lock` with no `package.json` beside it: the dependency graph
  lists its npm packages, and public Kotlin/JS repositories receive Dependabot alerts for it. With
  alerts on and automatic fix pull requests off, alerts for the plugin's tooling packages arrive
  with no automatic remedy; the remedy is a yarn `resolution` plus `kotlinUpgradeYarnLock`.

## Findings

### F1. Defaults, outcomes and the missing-file case (established: plugin source)

Applies to Kotlin Gradle plugin `v2.4.20`; identical at `v2.5.0` for these symbols.

- Defaults, in `BaseYarnRootExtension`: `yarnLockMismatchReportProperty` has convention
  `YarnLockMismatchReport.FAIL`; `reportNewYarnLockProperty` has convention `false`;
  `yarnLockAutoReplaceProperty` has convention `false`. The spec `BaseYarnRootEnvSpec` documents the
  same ("Default: [YarnLockMismatchReport.FAIL]", "Default: `false`", "Default: `false`") and
  `YarnPluginApplier.initializeYarnEnvSpec` feeds the spec's values from those conventions.
- Enum `YarnLockMismatchReport { NONE, WARNING, FAIL }` (in `js/yarn/LockCopyTask.kt`).
- `LockStoreTask.copy()` decides, with `inputFile` = `build/js/yarn.lock` (what yarn produced) and
  `outputFile` = `kotlin-js-store/yarn.lock`:
  - stored file exists: report when `lockFileMismatchReport != NONE` and
    `!contentEqualsIgnoringLineEndings(input, output)`;
  - stored file missing: report when `reportNewLockFile` (default `false`);
  - copy input over output only when the output is missing or `lockFileAutoReplace` is set;
  - then, if reporting: `WARNING` logs the message, `FAIL` throws `GradleException`, `NONE` does
    nothing.
- Consequences:
  - Default settings, stored file present and different: build fails, stored file unchanged.
  - Default settings, stored file missing: the file is created from yarn's output with no message
    (the untracked file the issue describes).
  - `reportNewYarnLock = true` with `FAIL`: a missing file is still created, then the build fails;
    the next run passes because the file now exists. `reportNewYarnLock` only has effect while
    `yarnLockMismatchReport` is not `NONE`, because the same `when` over the mismatch kind raises
    it.
  - `yarnLockAutoReplace = true`: the file is overwritten and the report still fires after the
    copy; the plugin's own KDoc says "Enabling this property will make the build less secure and
    non-reproducible."
- `kotlinRestoreYarnLock` (`YarnLockCopyTask`) copies `kotlin-js-store/yarn.lock` to `build/js/` and
  is skipped (`onlyIf` the file exists) when there is none.
- `kotlinUpgradeYarnLock` (`YarnLockUpgradeTask`) copies yarn's output over the stored file
  unconditionally; if the input holds no packages it deletes the stored file instead. When the
  upgrade task is in the task graph, `kotlinNpmInstall` runs yarn with `--force`
  (`YarnPluginApplier`, `withForce`); the source comment says that without it "the same yarn
  version, package.json and package.lock files can produce different results", so an upgrade is
  made by this task and not by hand-editing.

Source: [`LockStoreTask`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/LockStoreTask.kt),
[`LockCopyTask`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/LockCopyTask.kt),
[`js/yarn/LockCopyTask.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/LockCopyTask.kt),
[`BaseYarnRootExtension`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootExtension.kt),
[`BaseYarnRootEnvSpec`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootEnvSpec.kt),
[`YarnPluginApplier`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnPluginApplier.kt).
Kotlin's documentation agrees on the defaults:
[Set up a Kotlin/JS project](https://kotlinlang.org/docs/js-project-setup.html), "Version locking
via kotlin-js-store" and "Reporting that yarn.lock has been updated" (read 2026-12-13).

### F2. Task order, and which commands reach which task (established: plugin source)

Applies to `v2.4.20`.

- Wiring in `YarnPluginApplier.apply`:
  - `kotlinNpmInstall` depends on `kotlinRestoreYarnLock` (through `preInstallTasks`, set in
    `NodeJsRootPluginApplier`).
  - `kotlinStoreYarnLock` (`YarnLockStoreTask`) depends on `kotlinNpmInstall`;
    `kotlinUpgradeYarnLock` (`YarnLockUpgradeTask`) depends on `kotlinNpmInstall`.
  - `postInstallTasks` is the list holding `kotlinStoreYarnLock`.
- Consumers that depend on both `kotlinNpmInstall` and `postInstallTasks`: the webpack tasks
  (`WebpackConfigurator.commonConfigure`, for production and development builds and for the dev
  server run), Kotlin/JS test tasks in browser and Node.js (`KotlinBrowserJsIr`, `KotlinNodeJsIr`
  `configureTestDependencies`), `NodeJsExec`, and any task that requires npm packages
  (`NpmResolverPluginApplier`). `kotlinUpgradeYarnLock` is attached to nothing; it runs only when
  named.
- Order in a build that needs packages: `kotlinRestoreYarnLock` → (root `package.json`, yarn and
  Node.js set-up) → `kotlinNpmInstall` → `kotlinStoreYarnLock` → webpack or test task.
- By command (derived from the wiring above; the module setup is this repository's):
  - `./gradlew build`: `assemble` depends on the production distribution
    (`WebpackConfigurator.setupBuild`: `assembleTaskProvider.dependsOn(distributionTask)`), and
    `check` runs `:shared:jsNodeTest`; both reach `kotlinStoreYarnLock`.
  - `./gradlew check :web:jsBrowserDistribution`: the same, through the same two routes.
  - `./gradlew :web:jsBrowserDevelopmentRun` (local run): reaches it through the development webpack
    task, so a stale lock stops a local development run too.
  - `./gradlew dokkaGeneratePublicationHtml`: nothing in the plugin wiring above ties Dokka to the
    npm tasks, so it is not expected to run them; this is an inference and a dry run of the task
    graph settles it (see "Trials").
- Stale lock: yarn is started with no `--frozen-lockfile` (`YarnBasics.packageManagerExec` adds
  `--ignore-scripts`, `--network-concurrency 1`, `--mutex network`, and `--offline` or `--force` only
  when Gradle is offline or the upgrade task is requested). `KotlinNpmInstallTask` therefore
  completes against the registry, and the stale lock is only noticed in `kotlinStoreYarnLock`,
  after the packages were fetched and before any webpack or test task starts.
- `KotlinNpmInstallTask` is up to date while `build/js/node_modules` exists and its inputs are
  unchanged; a changed declared package changes `build/js/package.json`, so staleness is detected
  when it arises. A failed `kotlinStoreYarnLock` is never up to date, so the next run fails again.

Source: the same files as F1, plus
[`KotlinNpmInstallTask`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt),
[`YarnBasics`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnBasics.kt),
[`WebpackConfigurator`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/ir/WebpackConfigurator.kt),
[`KotlinNodeJsIr`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/ir/KotlinNodeJsIr.kt),
[`NodeJsRootPluginApplier`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/nodejs/NodeJsRootPluginApplier.kt).

### F3. Gradle Kotlin DSL at 2.4.20 (established: plugin source; common practice)

- The yarn plugin is applied to the root project only (`YarnRootExtension` checks
  `project == project.rootProject`); the settings are configured from the root build script inside
  `plugins.withType<YarnPlugin> { ... }`, because the plugin is applied by the Kotlin plugin of a
  subproject at some point after the root script is evaluated.
- Preferred spelling: the spec `org.jetbrains.kotlin.gradle.targets.js.yarn.YarnRootEnvSpec`
  (extension name `kotlinYarnSpec`), whose members are `Property` values: `yarnLockMismatchReport`,
  `reportNewYarnLock`, `yarnLockAutoReplace`, `resolutions`, `ignoreScripts`, `version`. The task
  reads its values from the spec (`YarnRootEnvSpec.env` builds `YarnEnv`). Kotlin's `=` assigns a
  `Property` in the Kotlin DSL, as the `kotlinx-resources` build below does on this spec. Neither type needs an opt-in.
- Spellings to avoid: the `var`s on `YarnRootExtension` (`yarnLockMismatchReport`,
  `reportNewYarnLock`, `yarnLockAutoReplace`, `ignoreScripts`, `lockFileDirectory`, `lockFileName`),
  each annotated `@Deprecated("Updated to use the Provider API. ... Scheduled for removal in
  2.7.0.")`. Kotlin's documentation page still shows these deprecated spellings in its snippets.
  The `...Property` members of `YarnRootExtension` (for example `yarnLockMismatchReportProperty`)
  are not deprecated; they are the conventions the spec falls back to.
- Whether explicit defaults say anything: `FAIL`, `false`, `false` are what the plugin does
  anyway at 2.4.20 (F1), so explicit lines change no behaviour. They state the project's rule where
  a reader sees it, and they hold if a later plugin version changes a default. `reportNewYarnLock =
  true` is not a default and is the only line that changes the outcome.
- The root script already imports from the Kotlin plugin's packages in `web/build.gradle.kts`
  (`KotlinWebpackConfig`), and `build.gradle.kts` declares the Kotlin multiplatform plugin with
  `apply false`, so the types resolve there.

Source: [`BaseYarnRootExtension`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootExtension.kt)
and [`BaseYarnRootEnvSpec`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootEnvSpec.kt)
at `v2.4.20`; repositories using the spec spelling are listed below.

### F4. Does yarn 1.22.22 write the same file on both systems, and read CRLF? (established: yarn source; reading of the writer's EOL rule is source-only)

Applies to yarn `v1.22.22` (the default yarn version the plugin downloads).

- Content: the lock is built from `this.resolver.patterns` in
  `Install.saveLockfileAndIntegrity`. Platform checks (`package-compatibility.js`, `checkOne`) run
  after resolution and only mark an incompatible optional package `ref.ignore = true`; they do not
  remove it from the resolver's patterns, so optional packages for one system (such as
  `fsevents`) are in the lock on every system. Yarn's own `yarn.lock` at that tag lists the
  macOS-only `fsevents@1.2.4`. The lock text is joined with `\n` (`lockfile/stringify.js`).
  Nothing in the writer depends on the host except the line ending.
- Reading CRLF: the lock tokenizer treats `\r\n` as one newline
  (`// If this is a \r\n line, ignore both chars but only add one new line` in
  `lockfile/parse.js`); the merge-conflict scan splits on `/\r?\n/`. A CRLF lock parses.
- Writing: `fs.writeFilePreservingEol(loc, lockSource)` reads the line ending of the file already at
  that path (`getEolFromFile`), and uses `os.EOL` when there is none. So on Windows a lock written
  where no `build/js/yarn.lock` exists is CRLF, and a lock restored from an LF store stays LF.
- Rewrite rule: with a lock present yarn skips the rewrite when every pattern is locked and the
  resolved URLs and integrity values equal the lock's (`lockFileHasAllPatterns`,
  `resolverPatternsAreSameAsInLockfile`, `integrityPatternsAreSameAsInLockfile`), unless `--force`
  is set (the upgrade task). A matching lock is therefore not rewritten by yarn; the plugin never
  copies over a present store file without `yarnLockAutoReplace`.
- The plugin side: `contentEqualsIgnoringLineEndings` compares line by line with `useLines`, which
  splits on `\n`, `\r\n` and `\r`; the task inputs are annotated `@NormalizeLineEndings`, so a
  line-ending difference neither fails the check nor re-runs the tasks.

Source: [`install.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/commands/install.js),
[`util/fs.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/fs.js),
[`lockfile/parse.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/lockfile/parse.js),
[`package-compatibility.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/package-compatibility.js);
[`fileUtils.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/utils/fileUtils.kt)
(`contentEqualsIgnoringLineEndings`) and `LockCopyTask` (`@NormalizeLineEndings`).

### F5. What changes the lock, and how it shows (established for Kotlin; one source's opinion for the rest)

- A Kotlin plugin update changes the lock. The plugin keeps its tooling packages in
  `libraries/tools/kotlin-gradle-plugin/kotlin-npm-tooling/package.json`, and for Kotlin/JS these
  requests are part of the project's own workspace and so of `kotlin-js-store/yarn.lock`
  (`KotlinJsIrCompilation.npmToolingDir` is `npmProject.dir` for JS; only Wasm has a separate
  tooling install). Between `v2.4.20` and `v2.5.0` that file changed: `webpack` `^5.108.1` →
  `^5.111.1`, `webpack-cli` `^7.2.1` → `^7.2.3`, `mocha` `^11.7.6` → `^11.8.0`, `sass` `^1.101.0` →
  `^1.105.0`, `css-loader`, `kotlin-web-helpers`, and `playwright` / `playwright-core` `1.61.0`
  added. That bump will fail the build at `kotlinStoreYarnLock` until the upgrade task is run.
- JetBrains states it as a known pain point in KT-84782 ("Improve UX when working with JS and
  WasmJS lock files in KGP", created 2026-03-09, state Backlog): "User updates KGP. This changes
  the implicit dev dependencies, which breaks the JS lock file (fixed for WasmJS )." and "User
  changes their project version: this requires a lock file update." The second claim is not
  verified here for yarn 1 (see Gaps).
- Compose HTML, Ktor and the Gradle wrapper: no source found that they declare npm packages through
  this build, so they are not expected to change the lock (see Gaps).
- A change is a failing build until `./gradlew kotlinUpgradeYarnLock` is run; the diff of
  `kotlin-js-store/yarn.lock` in the pull request is the reviewable record. Public repositories do
  exactly this: the Kotlin 2.4.20 bump of a large multiplatform project changed
  `kotlin-js-store/yarn.lock` in the same commit (see "How comparable projects do it").
- Automatic dependency updates: a version bump pull request that changes the tooling packages fails
  CI until someone runs the upgrade task and pushes (one source's opinion: threads in the Kotlin
  community Slack on Renovate and lock failures; one maintainer decided to run the task only for
  the failing pull requests). In one repository below, Renovate's pull requests for
  `org.jetbrains.kotlin` in one repository below are followed by a separate "Update Kotlin Yarn
  lockfile" commit by the maintainer. This repository has no `dependabot.yml`, so no automatic
  update pull request touches the lock.

### F6. Kotlin's direction for yarn and npm (common practice; source: release notes, docs, issue tracker)

Dated 2026-12-13.

- Kotlin 2.5.0 was released 2026-12-02 (`v2.5.0` on GitHub; docs page "What's new in Kotlin 2.5.0").
  It adds a new npm-dependency DSL (`npm()`, `npmDev()`, `npmOptional()`, `npmPeer()` in a source
  set's `dependencies {}`), and says nothing about yarn. The yarn spec, extension, defaults and tasks
  are unchanged in `v2.5.0` for `YarnRootExtension`/`BaseYarnRootExtension`, `LockStoreTask` and
  `contentEqualsIgnoringLineEndings` (the diff between `v2.4.20` and `v2.5.0` touches only the
  "tooling project" lookup in those files and removes the `yarnCleanData` task registration).
- Yarn is the default; npm is selected with `kotlin.js.yarn=false` (`PropertiesProvider.yarn`
  returns `booleanProperty(KOTLIN_JS_YARN) ?: true` at both tags). The documentation warns
  that npm "may create a placement-dependent `package-lock.json` file from a leftover
  `node_modules` directory", referring to KT-88943 (created 2026-08-27, Backlog): the lock "depends on the leftover tree".
- The Kotlin roadmap (last modified August 2026, next update February 2027) lists no package-manager
  change; its Kotlin/JS items are onboarding, modern JavaScript output, export, replacing Karma, and
  project isolation.
- `KT-84782` is the one place JetBrains describes work on lock-file UX (the 2.4.20 source carries a
  `FIXME` that the `withForce` workaround "should be removed during KT-84782"). It is in Backlog;
  it does not propose dropping yarn.
- Conclusion: no published deprecation or change of default affects the committed yarn lock for the
  lifetime of this work; the deprecated `YarnRootExtension` vars are scheduled for removal in 2.7.0,
  which is the next change that touches the build script lines.

### F7. GitHub on a `yarn.lock` with no `package.json` (established by observation; documentation partial)

Observed 2026-12-13.

- GitHub's documentation says "The dependency graph automatically parses dependencies by analyzing
  manifests and lock files in your repository." Its supported-ecosystems table lists `yarn.lock` as
  the recommended file for Yarn and `package.json` as an additional file; it does not say whether a
  lock file alone is enough.
- Observation, through the dependency-graph SBOM API on public repositories that hold only
  `kotlin-js-store` lock files and no `package.json`, `package-lock.json` or `pnpm-lock.yaml`:
  `goncalossilva/kotlinx-resources` lists 582 `pkg:npm` packages, `JetBrains-Research/kinference`
  305, `wireapp/kalium` 177 (`gh api repos/<owner>/<repo>/dependency-graph/sbom`). So the graph reads
  the lone lock, transitive packages included.
- Dependabot alerts follow the graph. `meshtastic/kzstd` pull request 21 ("Pin JS test-harness deps
  to clear Dependabot alerts", merged 2026-07-22) clears "6 open Dependabot alerts (5 HIGH, 1 LOW)
  in the Kotlin/JS test harness (kotlin-js-store/yarn.lock)" in a repository with no
  `package.json`, by "yarn resolutions + regenerates the lock", noting the alerts are dev-only.
- With automatic fix pull requests off, nothing opens a change for these alerts. A fix is a
  `resolution(...)` on `YarnRootEnvSpec` (`resolutionsProperty` / `resolution(path, version)`)
  followed by `kotlinUpgradeYarnLock`. Most alerts will be about the plugin's tooling closure
  (webpack, mocha, karma, sass), which the site's visitors never receive.

### F8. Option (d), npm's `package-lock.json` (rejected; plugin source and issue tracker)

- Selected with `kotlin.js.yarn=false`; the plugin then runs npm and keeps
  `kotlin-js-store/package-lock.json` with the same store/restore/upgrade tasks
  (`kotlinStorePackageLock`, `kotlinRestorePackageLock`, `kotlinUpgradePackageLock`) and its own
  settings `packageLockMismatchReport`, `reportNewPackageLock`, `packageLockAutoReplace` on
  `NpmExtension`.
- It is not the plugin's default, so it has the least use; KT-88943 is an open defect where npm's
  hoisting over a leftover `node_modules` yields a lock that does not match a clean install, and the
  documentation tells users to run `clean` before switching. Switching also invalidates the research
  already done for yarn's cache and offline behaviour. It would give nothing to the requirements
  here: GitHub reads both files.

## How comparable projects do it

Heads of default branches read on 2026-12-13; each link is at the commit named.

| Repository | Commit | Committed lock | Configuration |
|---|---|---|---|
| [`wireapp/kalium`](https://github.com/wireapp/kalium/blob/a29d7848e011308fee21b1ce11b22a7808213b6c/build.gradle.kts) | `a29d784` | `kotlin-js-store/yarn.lock` | On `YarnRootExtension`: `yarnLockMismatchReportProperty.set(FAIL)`, `reportNewYarnLockProperty.set(true)`, `yarnLockAutoReplaceProperty.set(false)`. No lock rule in `.gitattributes`. Its Kotlin 2.4.20 bump ([`6ae03aa`](https://github.com/wireapp/kalium/commit/6ae03aaa6f)) changes `kotlin-js-store/yarn.lock` in the same commit. |
| [`goncalossilva/kotlinx-resources`](https://github.com/goncalossilva/kotlinx-resources/blob/1031c01dcf90995ec97e0fb96d01c1c762661865/build.gradle.kts) | `1031c01` | `kotlin-js-store/yarn.lock` plus `resources-library/` and `wasm/` locks | On `YarnRootEnvSpec` (the spec spelling): `yarnLockMismatchReport = WARNING`, `yarnLockAutoReplace = true`. `.gitattributes`: `* text=auto eol=lf`. Renovate groups `org.jetbrains.kotlin`; the lock is updated by separate "Update Kotlin Yarn lockfile" commits. |
| [`JetBrains-Research/kinference`](https://github.com/JetBrains-Research/kinference/blob/372fcdbac6f46107806c142e489d68e3acbe6e61/build.gradle.kts) | `372fcdb` | `kotlin-js-store/yarn.lock` | `yarnLockMismatchReport = WARNING` on `YarnRootExtension`; no line-ending rule. |
| [`05nelsonm/kmp-tor`](https://github.com/05nelsonm/kmp-tor/blob/d6e3191cd3bb6db40a075bd0e9fa5f5547b172f8/build.gradle.kts) (and `KotlinCrypto/hash`) | `d6e3191` | `.kotlin-js-store/js/yarn.lock` (moved with `lockFileDirectory`) | Default `FAIL`; set to `NONE` only for a publication check run (`CHECK_PUBLICATION`). |
| [`supabase/supabase-kt`](https://github.com/supabase/supabase-kt/blob/2972b6ec6b467e42a6650a02a48adfe4a8da63af/build.gradle.kts) | `2972b6e` | none committed | `WARNING`, `reportNewYarnLockProperty = false`, `yarnLockAutoReplaceProperty = true`. |
| [`respawn-llc/FlowMVI`](https://github.com/respawn-llc/FlowMVI/blob/afb80b1fdc27c6db06600b22d24d73e9560a7c91/build.gradle.kts) | `afb80b1` | none committed | `WARNING`, `reportNewYarnLock = true`, `yarnLockAutoReplace = true`. |
| [`littlektframework/littlekt`](https://github.com/littlektframework/littlekt/blob/b40a0a38c343cec3679cc88e328359f093bef30e/build.gradle.kts) | `b40a0a3` | none committed | `WARNING`. |
| Sibling checkout `GeneralTools` | `0553423` | `kotlin-js-store/yarn.lock` | Defaults (no yarn settings); `.gitattributes`: `kotlin-js-store/**/yarn.lock text eol=lf`; the README names `./gradlew kotlinUpgradeYarnLock` after a Kotlin bump. The committed file has LF endings only (no carriage return in the file). |

Reading: the committed-lock repositories that care about reproducibility keep `FAIL` (kalium,
kmp-tor, the sibling); repositories that downgrade to `WARNING` with `yarnLockAutoReplace = true`
(kotlinx-resources, supabase-kt, FlowMVI) trade the failure for lock updates inside the build,
which is the "updates on its own" behaviour this work excludes. Only kalium and the sibling pair a
committed lock with `FAIL`; only the sibling and kotlinx-resources set a line-ending rule.

## Pitfalls and regrets

- The failure comes after the download. A stale lock costs a full `yarn install` against the
  registry before it is reported, and that install fails first if the registry is unreachable.
  Yarn's message in that case does not name the Gradle task; the plugin's does, but only when the
  install succeeds. Adding `--frozen-lockfile` (through `KotlinNpmInstallTask.args`) would stop
  earlier, but yarn's own message ("Your lockfile needs to be updated") names no task, and it
  collides with the upgrade task's `--force`; it is not recommended here.
- `reportNewYarnLock = true` writes the missing file before it throws, so the second run passes and
  leaves a modified or untracked file. In CI this cannot be reached with the file committed; locally
  it is visible in `git status`.
- `WARNING` plus `yarnLockAutoReplace = true` (common in public repositories) never fails and
  silently rewrites the committed file; the plugin's KDoc warns against it.
- The docs' snippets use the deprecated `YarnRootExtension` vars; copying them compiles with
  deprecation warnings now and breaks at 2.7.0.
- Windows: a lock yarn writes into an empty `build/js` is CRLF (`os.EOL`). With `core.autocrlf=true`
  git hides it on commit but warns; with `autocrlf=false` a CRLF lock is committed and the next
  Linux regeneration shows a whole-file diff. The plugin and yarn tolerate both, so the failure is
  in review, not in the build.
- The lock moves with every Kotlin bump (F5), and in a repository that expects update pull requests
  the pull request is red until the upgrade is pushed; JetBrains lists this as a pain point
  (KT-84782). Any Kotlin bump pull request here must carry the lock diff.
- Dependabot alerts on the tooling closure, with no automatic fix pull request, will accumulate
  against a lock the maintainers cannot edit by hand ("do not edit"; changes go through resolutions
  and the upgrade task).
- A `Property` set after the plugin has called `requireConfigured()` cannot change; set the three
  lines from `plugins.withType<YarnPlugin>` in the root script, not from a task or a late hook.

## Recommendation for this repository

Take (b) plus (c), and reject (d).

1. Generate the file with `./gradlew kotlinUpgradeYarnLock` (from an empty `build/js`), review it
   once, commit `kotlin-js-store/yarn.lock`.
2. In the root `build.gradle.kts`, state the rule on the spec, with the imports
   `org.jetbrains.kotlin.gradle.targets.js.yarn.YarnLockMismatchReport`, `YarnPlugin` and
   `YarnRootEnvSpec`:

   ```kotlin
   plugins.withType<YarnPlugin> {
       the<YarnRootEnvSpec>().apply {
           yarnLockMismatchReport = YarnLockMismatchReport.FAIL
           reportNewYarnLock = true
           yarnLockAutoReplace = false
       }
   }
   ```

   Reason: the plugin's defaults already fail on a stale lock; `reportNewYarnLock = true` is the
   one non-default, closing the silent-creation path that caused the untracked file; the other two
   lines are the project's rule in plain sight. Do not use the `YarnRootExtension` vars.
3. Add `.gitattributes` with `kotlin-js-store/**/yarn.lock text eol=lf` (the sibling's line, with
   the same comment that the build's check ignores line endings), run `git add --renormalize
   kotlin-js-store`, and keep the file LF so a Windows checkout restores, writes and commits LF.
4. Document the update in the README as the sibling does: after a Kotlin plugin bump or any change
   to a declared npm package, run `./gradlew kotlinUpgradeYarnLock` and commit
   `kotlin-js-store/yarn.lock` with it; the failing message names the task. Expect the next Kotlin
   bump (2.5.0 is out) to carry a lock diff.
5. Leave `--frozen-lockfile`, `yarnLockAutoReplace`, a different lock directory and `kotlin.js.yarn`
   alone. Treat Dependabot alerts on the lock as dependency-update work (`resolution(...)` then the
   upgrade task), since fix pull requests are off.

Rejected: (a) alone, because it leaves the silent creation path and the Windows line-ending path
open; (d), because npm is the non-default, has an open lock-placement defect (KT-88943) and
brings no benefit for the requirements.

## Trials that prove or refute this reading

Each is run on this repository, with the lock committed:

- Present and matching: run `./gradlew :web:jsBrowserDistribution` twice. Proves F1/F4 if
  `kotlinStoreYarnLock` passes and `kotlin-js-store/yarn.lock` is byte-identical afterwards
  (`git status` clean). Refutes if the file is rewritten.
- Stale: change a declared npm package (or edit one version in the lock) and run the same command.
  Proves F2 if the console shows `:kotlinNpmInstall` executed and the build then fails at
  `:kotlinStoreYarnLock` with "Lock file was changed. Run the `kotlinUpgradeYarnLock` task to
  actualize lock file", with the stored file unchanged. Refutes "after the fetch" if it fails inside
  `:kotlinNpmInstall`, and refutes F1 if the file is changed.
- CRLF: convert the committed lock to CRLF (without the `.gitattributes` rule) and build. Proves
  F4 if the build passes and the file stays CRLF. Refutes if the build fails with the mismatch
  message.
- Missing: delete the file and build, with and without `reportNewYarnLock = true`. Proves F1 if the
  default recreates it silently and the explicit setting fails once and recreates it.
- Fresh upgrade on Windows from an empty `build/js`: run `kotlinUpgradeYarnLock`. Proves the
  `os.EOL` reading of F4 if the written file is CRLF (and that, with the rule, `git diff` is empty
  after normalisation).
- Task graph: `./gradlew build --dry-run`, `./gradlew check :web:jsBrowserDistribution --dry-run`
  and `./gradlew dokkaGeneratePublicationHtml --dry-run`, searching for `kotlinNpmInstall` and
  `kotlinStoreYarnLock`. Settles F2's per-command list, in particular that Dokka does not run
  them.

## Load-bearing claims

1. The default of the mismatch report is `FAIL`.
   Quote: "`FAIL` fails the corresponding Gradle task. This is the default."
   Source: [Set up a Kotlin/JS project](https://kotlinlang.org/docs/js-project-setup.html),
   "Reporting that yarn.lock has been updated"; read 2026-12-13 (documentation for Kotlin 2.5.0).
   The source says the same: `BaseYarnRootEnvSpec`, "Default: [YarnLockMismatchReport.FAIL]"
   ([`v2.4.20`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootEnvSpec.kt)).
2. `reportNewYarnLock` is off by default and a new lock is otherwise created silently.
   Quote: "By default, this option is disabled: it's a common practice to generate a new `yarn.lock`
   file at the first start."
   Source: the same documentation section. Source code: `BaseYarnRootExtension`,
   `objects.property<Boolean>().convention(false)` for `reportNewYarnLockProperty` and for
   `yarnLockAutoReplaceProperty`; `LockStoreTask.copy`:
   `val shouldReportMismatch = if (!outputFile.exists()) { reportNewLockFile.get() } else { ... }`
   ([`v2.4.20`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/LockStoreTask.kt)).
3. The comparison ignores line endings; a stale lock is not copied over the stored file; the
   failure is thrown after the copy decision.
   Quote: "`lockFileMismatchReport.get() != LockFileMismatchReport.NONE &&
   !contentEqualsIgnoringLineEndings(value.asFile, outputFile)`" and
   "`if (!outputFile.exists() || lockFileAutoReplace.get()) { super.copy() }`" and
   "`LockFileMismatchReport.FAIL -> throw GradleException(mismatchMessage.get())`".
   Source: `LockStoreTask.copy`, `v2.4.20` (link in claim 2); message text from
   `LockCopyTask.packageLockMismatchMessage` and `YarnPlugin.yarnLockMismatchMessage`:
   "Lock file was changed. Run the `$upgradeTaskName` task to actualize lock file".
4. The store task runs after the install task, and consumers depend on it.
   Quote: "`task.dependsOn(kotlinNpmInstall)`" inside the registration of `storeYarnLock`, and
   "`dependsOn(nodeJsRoot.packageManagerExtension.map { it.postInstallTasks })`".
   Source: `YarnPluginApplier.apply`
   ([`v2.4.20`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnPluginApplier.kt))
   and `WebpackConfigurator.commonConfigure`
   ([`v2.4.20`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/ir/WebpackConfigurator.kt)).
5. The restore task is skipped when no stored file exists, and wired before the install.
   Quote: "`it.onlyIf { lockFile.orNull?.asFile?.exists() == true }`" and
   "`yarnRootExtension.preInstallTasks.value(listOf(yarnRootExtension.restoreYarnLockTaskProvider))`".
   Source: `YarnPluginApplier.apply`, `v2.4.20` (link in claim 4).
6. Yarn is started without a frozen-lockfile flag, only with the arguments listed.
   Quote: "`if (isOffline) add("--offline")`" and "`if (withForce.get()) add("--force")`" in
   `KotlinNpmInstallTask.resolve`; "`listOf("--network-concurrency", "1", "--mutex", "network")`" in
   `YarnBasics.packageManagerExec`.
   Source: [`KotlinNpmInstallTask`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt)
   and [`YarnBasics`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnBasics.kt),
   `v2.4.20`.
7. The `YarnRootExtension` vars are deprecated; the spec holds the same settings.
   Quote: "`@Deprecated("Updated to use the Provider API. Use `yarnLockMismatchReportProperty`
   instead. Scheduled for removal in 2.7.0.")`" and
   "`abstract val yarnLockMismatchReport: Property<YarnLockMismatchReport>`".
   Source: `BaseYarnRootExtension` and `BaseYarnRootEnvSpec`, `v2.4.20` (links in claim 1/2).
8. The upgrade task overwrites the stored file and uses `--force`.
   Quote: "Updates the project's stored `yarn.lock` file. When this task runs the existing
   `yarn.lock` file will be overwritten." and "So when `kotlinUpgradeYarnLock` is requested we
   should yarn install with --force to have a consistent lock file".
   Source: [`js/yarn/LockCopyTask.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/LockCopyTask.kt)
   and `YarnPluginApplier`, `v2.4.20`.
9. Yarn 1.22.22 reads CRLF, preserves an existing file's line ending and uses `os.EOL` otherwise.
   Quote: "`// If this is a \r\n line, ignore both chars but only add one new line`" and
   "`const eol = (await getEolFromFile(path)) || os.EOL;`".
   Source: [`lockfile/parse.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/lockfile/parse.js)
   and [`util/fs.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/fs.js), tag `v1.22.22`
   (commit `740c38c`, 2024-03-09).
10. Yarn does not drop platform-incompatible optional packages from the lock.
    Quote: "`ref.ignore = true; ref.incompatible = true;`" in `checkOne` (it only marks the
    reference), and "`const lockfileBasedOnResolver = this.lockfile.getLockfile(resolvedPatterns);`"
    built from `this.resolver.patterns` in `saveLockfileAndIntegrity`.
    Source: [`package-compatibility.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/package-compatibility.js)
    and [`install.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/commands/install.js),
    `v1.22.22`.
11. Kotlin recommends committing the store.
    Quote: "To follow a recommended practice, commit `kotlin-js-store` and its contents to your
    version control system. It ensures that your application is being built with the exact same
    dependency tree on all machines."
    Source: [Set up a Kotlin/JS project](https://kotlinlang.org/docs/js-project-setup.html),
    "Version locking via kotlin-js-store"; read 2026-12-13.
12. Kotlin 2.5.0 is released and changes the tooling packages.
    Quote: GitHub release `v2.5.0`, published 2026-12-02T11:33:06Z; the file
    `libraries/tools/kotlin-gradle-plugin/kotlin-npm-tooling/package.json` has `"webpack":
    "^5.108.1"` at `v2.4.20` and `"webpack": "^5.111.1"` at `v2.5.0`.
    Source: [release `v2.5.0`](https://github.com/JetBrains/kotlin/releases/tag/v2.5.0) and the
    file at [`v2.4.20`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/kotlin-npm-tooling/package.json)
    and [`v2.5.0`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/kotlin-npm-tooling/package.json).
13. Yarn stays the default and npm is opt-in.
    Quote: "Instead of Yarn, you can make the plugin use the npm package manager to download and
    install dependencies. In this case, the plugin creates a `package-lock.json` file instead of a
    `yarn.lock`." and, in code, `val yarn: Boolean get() = booleanProperty(KOTLIN_JS_YARN) ?: true`.
    Source: [Set up a Kotlin/JS project](https://kotlinlang.org/docs/js-project-setup.html), "npm
    vs. Yarn as package manager"; [`PropertiesProvider.kt`](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/plugin/PropertiesProvider.kt)
    at `v2.5.0`.
14. JetBrains knows a plugin update breaks the stored JS lock.
    Quote: "User updates KGP. This changes the implicit dev dependencies, which breaks the JS lock
    file (fixed for WasmJS )."
    Source: [KT-84782](https://youtrack.jetbrains.com/issue/KT-84782), created 2026-03-09, state
    Backlog, read 2026-12-13.
15. npm's lock in Kotlin has an open placement defect.
    Quote: "The stored lock depends on the leftover tree."
    Source: [KT-88943](https://youtrack.jetbrains.com/issue/KT-88943), created 2026-08-27, state
    Backlog.
16. GitHub's dependency graph parses lock files.
    Quote: "The dependency graph automatically parses dependencies by analyzing manifests and lock
    files in your repository."
    Source: [About the dependency graph](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/about-the-dependency-graph),
    read 2026-12-13. Observation for a lone lock: SBOM API of
    [`goncalossilva/kotlinx-resources`](https://github.com/goncalossilva/kotlinx-resources/tree/1031c01dcf90995ec97e0fb96d01c1c762661865)
    returns 582 `pkg:npm` packages with only `kotlin-js-store/**/yarn.lock` files in the tree.
17. Dependabot alerts are raised for `kotlin-js-store/yarn.lock` without a `package.json`.
    Quote: "Clears the 6 open Dependabot alerts (5 HIGH, 1 LOW) in the Kotlin/JS test harness
    (kotlin-js-store/yarn.lock)".
    Source: [meshtastic/kzstd pull request 21](https://github.com/meshtastic/kzstd/pull/21), merged
    2026-07-22 (merge commit `e27c7e9`; the tree at that commit holds `kotlin-js-store/yarn.lock`
    and no `package.json`).
18. Public repositories pair the committed lock with `FAIL` and with an LF rule.
    Quote: `yarnLockMismatchReportProperty.set(YarnLockMismatchReport.FAIL)`,
    `reportNewYarnLockProperty.set(true)`, `yarnLockAutoReplaceProperty.set(false)`.
    Source: [`wireapp/kalium` `build.gradle.kts`](https://github.com/wireapp/kalium/blob/a29d7848e011308fee21b1ce11b22a7808213b6c/build.gradle.kts)
    at `a29d784`; [`kotlinx-resources` `.gitattributes`](https://github.com/goncalossilva/kotlinx-resources/blob/1031c01dcf90995ec97e0fb96d01c1c762661865/.gitattributes):
    "Normalize line endings to LF on all platforms" / `* text=auto eol=lf`.

## Gaps

- No build was run. Everything about task order, the failure's position, CRLF behaviour and the
  per-command task list is read from source and needs the trials above; the Dokka task in
  particular is an inference from the absence of any link in the plugin.
- Whether this repository's lock (webpack, dev server, Compose HTML's own packages) contains
  platform-specific optional packages is not known; no lock was generated. The source reading says
  they are included on every system; the Windows trial plus a Linux CI run on the same committed
  file confirms it.
- Whether Compose HTML 1.12.1 declares npm packages was not checked. Kotlin's documentation and
  source give no sign that it does.
- KT-84782's claim that a project version change requires a lock update is JetBrains' wording;
  yarn 1 does not list workspace packages in its lock (`saveLockfileAndIntegrity` filters
  workspace patterns), so for yarn the claim is unverified.
- The Kotlin documentation page was read through a summarising fetch; the quoted lines in claims 1,
  2, 11 and 13 are from that read and need the page itself re-opened.
- The Slack threads on Renovate and lock failures (one source's opinion) could not be re-opened
  (HTTP 429), so F5's remark on automatic updates rests on a search summary, not a re-read; the
  repository evidence (kalium's bump commit, kotlinx-resources' lock commits) stands on its own.
- Whether a Dependabot alert actually appears for this repository's lock cannot be checked before
  the file is committed; F7 rests on other repositories.
- Kotlin release notes after 2.5.0 (no 2.5.x exists yet at the date of writing) and any plan by
  JetBrains beyond the roadmap page and KT-84782 are not known.
