# Research: letting the npm install finish while the npm registry cannot be reached

> **Corrected on 2026-12-13 by trial builds.** Two points below need a condition. The folder serves
> the package `karma` without a request only when an install with the lock file filled it (F1). And
> `--offline`, which the bottom line advises against, reaches yarn whenever Gradle runs with it, which
> is what a stored set older than a day needs. See
> [What the trial builds corrected](README.md#what-the-trial-builds-corrected).

## Question

What lets the `kotlinNpmInstall` step of a Kotlin/JS build (Kotlin Gradle plugin 2.4.20, yarn 1.22.22)
finish while the npm registry cannot be reached, and what has to be stored of the npm packages
between CI runs for that?

An answer has to meet these requirements of the work:

- With `kotlin-js-store/yarn.lock` committed, packages that are stored cause no request to a registry.
- A package that is not stored is still fetched when the registry answers.
- A stored package is checked against the lock's checksum before it is used.
- It works through the tasks of Kotlin 2.4.20's plugin with the configuration cache on, and it adds
  as little custom machinery as possible to a repository with one web module.

Options compared: (a) yarn's package folder restored, nothing else; (b) the same with
`--prefer-offline` or `--offline`; (c) yarn's offline mirror; (d) the installed `node_modules`
restored; (e) npm in yarn's place with its own cache and lock.

All source reading below is of yarn at tag `v1.22.22` (commit `740c38c3a962c30ddb344a919bbfb7065620714b`,
2024-03-09) and of the Kotlin Gradle plugin at tag `v2.4.20` (commit
`890ac1d94fdb80eb85f0eeb5be5e4352df987b2f`). No build was run with an unreachable registry; section
"Trials that settle the remaining doubt" says which outcomes prove or refute the reading.

## Bottom line

- **Option (a) is enough.** With a committed lock whose entries carry `resolved` and `integrity`,
  and a yarn package folder holding those packages, `yarn install` makes no request to any registry:
  the resolve step returns the lock entry without asking for metadata, and the fetch step finds the
  stored package and never reaches the network. The audit is a flag that is off, the self-update
  check is skipped on a non-terminal, and the one GitHub-hosted package (`karma`, from
  `codeload.github.com`) is also returned from the lock. The lock is a precondition: without it yarn
  asks the registry for metadata of every package, which is where the one npm failure in the logs
  (run 42567549204, `504`, "No lockfile found", during "Resolving packages") happened.
- **Do not add `--prefer-offline` or `--offline`.** With a lock they change nothing that matters
  (`--prefer-offline`), or they forbid fetching a package that is missing (`--offline`), which
  breaks "still fetched when the registry answers". Without a lock `--prefer-offline` silently picks
  an older cached version. Kotlin already adds `--offline` itself when Gradle runs with `--offline`.
- **Where and what:** yarn's folder is `~/.cache/yarn/v6` on Linux (`$XDG_CACHE_HOME/yarn/v6` if that
  variable is set), moved by `YARN_CACHE_FOLDER`, `--cache-folder` or a `cache-folder` line in a
  `.yarnrc`. The environment variable set on a workflow step reaches yarn (the Gradle client sends
  its environment to the daemon, and the plugin's process start inherits it). Store that folder,
  keyed on the hash of `kotlin-js-store/yarn.lock`. For this build's lock (437 packages) the folder
  is about 98 MB on disk, of which the archives are 12 MiB. Only the jobs that run
  `kotlinNpmInstall` need it: `build` in `ci.yml` and `build` in `deploy-spaceship.yml`. The `docs`
  job does not install npm packages at all (run 49139312652).
- **The check against the lock's checksum is real but shallow for the folder.** A package taken
  from yarn's folder is accepted only if the integrity string recorded when it was stored matches
  the lock's `integrity`; a mismatch is an error, not a silent re-download. The extracted files are
  not hashed again. Only the offline mirror (option (c)) hashes the archive again at every use. The
  `karma` entry has no `integrity` in the lock at all and is pinned by a commit hash in its URL.
- **Rejected:** (d) `node_modules` carries a platform, CPU and Node ABI stamp, links to folders
  outside itself, and no per-package check; the `actions/cache` examples advise against it. (c)
  adds a `.yarnrc` or environment variable plus a folder for a benefit option (a) mostly has already.
  (e) changes the package manager and the lock format for the whole repository.
- **Nothing else needs installing.** At 2.4.20 the second install of tools ("npm tooling" with its
  own lock) is registered for the Wasm target only; this build has no Wasm target. Webpack, the
  Node.js test run, `kotlinStoreYarnLock`, `kotlinRestoreYarnLock` and `kotlinNpmCachesSetup` make
  no network request. Node.js and yarn themselves are downloaded through Gradle's repositories and
  live in Gradle's store, not in yarn's folder.

## Findings

Evidence tiers: **established** (primary source code at a pinned tag or official documentation, read
directly), **common practice** (what real projects visibly do), **opinion** (one source). Every
finding is a reading of the source, not an observed run, unless it says "log" or "measured".

### F1. With a lock and a filled folder, yarn asks no registry for anything (established)

Version: yarn 1.22.22. Sources are under `https://github.com/yarnpkg/yarn/blob/v1.22.22/`.

- **Metadata.** `NpmResolver.resolve` in `src/resolvers/registries/npm-resolver.js` reads the lock
  entry with `this.request.getLocked('tarball')` and returns it when
  `(shrunk._remote.integrity || this.config.offline || !this.config.autoAddIntegrity)` holds. Only
  after that `if` does it call `resolveRequest`, which asks `config.registries.npm.request(...)`.
  `autoAddIntegrity` is `!boolifyWithDefault(String(this.getOption('unsafe-disable-integrity-migration')), true)`
  in `Config.init` (`src/config.js`); the option has no default in `DEFAULTS`
  (`src/registries/yarn-registry.js`), `String(undefined)` is `"undefined"`, which `boolify`
  (`src/util/conversion.js`) reads as true, so `autoAddIntegrity` is false by default. A lock entry
  without `integrity` therefore also returns without a request.
- **GitHub-hosted packages.** `HostedGitResolver.resolve` (`src/resolvers/exotics/hosted-git-resolver.js`)
  begins with "If we already have the tarball, just return it without having to make any HTTP
  requests." and returns the lock entry. This build's lock has one such entry
  (`"karma@github:Kotlin/karma#6.4.5"`, `resolved "https://codeload.github.com/Kotlin/karma/tar.gz/<commit>"`).
- **Tarballs.** `fetchOneRemote` in `src/package-fetcher.js` computes the folder with
  `config.generateModuleCachePath`; if `config.isValidModuleDest(dest)` (the folder exists and holds
  `.yarn-metadata.json`) it calls `fetchCache` and does not touch the network. Otherwise
  `TarballFetcher._fetch` (`src/fetchers/tarball-fetcher.js`) runs
  `this.fetchFromLocal().catch(err => this.fetchFromExternal())`: the local archive in the offline
  mirror or the cached `.yarn-tarball.tgz` first, the registry only if neither exists.
- **Audit.** `install.js` builds `audit: !!rawFlags.audit`, and the audit step runs only
  `if (this.flags.audit)`. Kotlin does not pass `--audit` (F7).
- **Self-update check.** `Install.checkUpdate` returns at once when `this.config.nonInteractive`,
  and `Config._init` sets `this.nonInteractive = !!opts.nonInteractive || isCi || !process.stdout.isTTY`.
  Under Gradle's process execution stdout is not a terminal, and `CI` is set on GitHub runners. The
  request it would make is to `https://yarnpkg.com/latest-version` (`SELF_UPDATE_VERSION_URL` in
  `src/constants.js`).
- **The "disclaimer".** It is `yarn licenses generate-disclaimer` (`src/cli/commands/licenses.js`),
  not part of `install`. No font or integrity look-up exists in `install`.
- **Nothing to check at start.** `src/cli/index.js` only warns (`networkWarning`) when the machine
  has no non-loopback interface; it does not stop.

### F2. The lock is a precondition; a stale lock still reaches the registry (established; log)

- Without a lock entry for a pattern, `NpmResolver.resolveRequest` asks the registry for the
  package's metadata (`config.registries.npm.request(escapedName)`). That is the "Resolving packages"
  step. In run 42567549204 the install printed "info No lockfile found." and "[1/4] Resolving
  packages..." and then died with `ResponseError: Request failed "504 Gateway Timeout"`.
- With a lock that lacks a pattern (a new or changed dependency), yarn asks for that package's
  metadata and fetches it; Kotlin's `kotlinStoreYarnLock` fails the build only after the install
  has run (F7). Registry reachability is therefore needed whenever the declared packages and the
  lock disagree, which is the case the work already treats as "needs something new".
- The lock's `resolved` URLs in this repository's local build are on `registry.yarnpkg.com` (437
  entries) and `codeload.github.com` (1 entry). `registry.yarnpkg.com` is yarn's default registry
  (`YARN_REGISTRY` in `src/constants.js`) and `NpmResolver.cleanRegistry` rewrites
  `registry.npmjs.org` to it. A trial that blocks "npm" must block these two hosts.

### F3. What `--offline` and `--prefer-offline` change (established)

`src/cli/index.js` passes `preferOffline: commander.preferOffline` and
`offline: commander.preferOffline || commander.offline` to `config.init`. So `--prefer-offline` sets
`config.offline` and `config.preferOffline`; `--offline` sets `config.offline` only.
`Config._init` gives the request manager `offline: !!opts.offline && !opts.preferOffline`: only
`--offline` makes the manager refuse every request (`RequestManager.request` rejects with
`cantRequestOffline`, "Can't make a request in offline mode ($0)").

| Case | no flag | `--prefer-offline` | `--offline` |
|------|---------|--------------------|-------------|
| Lock entry present, package in folder | no request | no request | no request |
| Lock entry present, package not in folder | fetched from registry | fetched from registry | error `cantRequestOffline` |
| No lock entry, package in folder | metadata from registry | newest cached version that satisfies the range (`resolveRequestOffline`); registry only if none does | same, but error `couldntFindPackageInCache` if none does |
| No lock entry, package not in folder | metadata from registry | registry | error |

Consequences: with a lock, `--prefer-offline` changes nothing observable and `--offline` is
harmful for the second requirement. Without a lock, `--prefer-offline` resolves to whatever is
cached, not the newest version, so the resulting tree and lock depend on what happened to be stored.
`NpmResolver.resolveRequestOffline` also treats only folders whose name contains `npm-` and whose
metadata has `remote` as candidates.

### F4. Where the folder is, what moves it, what its versioning means (established)

- **Default.** `getCacheDir` in `src/util/user-dirs.js`: Windows
  `%LOCALAPPDATA%\Yarn\Cache` (falling back to `~\AppData\Local\Yarn\Cache`); on every other
  system `$XDG_CACHE_HOME/yarn` if that variable is set (tested before the system, so it also applies
  on macOS); otherwise macOS `~/Library/Caches/Yarn` and Linux `~/.cache/yarn`.
  `PREFERRED_MODULE_CACHE_DIRECTORIES` in `src/constants.js` lists that, then
  `os.tmpdir()/.yarn-cache-<uid>`, then `os.tmpdir()/.yarn-cache`; `Config.init` takes the first one
  that is writable (`fs.getFirstSuitableFolder`) and only warns when it skipped one. A folder that is
  not writable therefore moves the cache silently into the temporary directory.
- **Overrides**, strongest first: the `--cache-folder` option (`opts.cacheFolder`), then the
  `cache-folder` setting, which comes from the environment variable `YARN_CACHE_FOLDER`
  (`BaseRegistry.init` runs `this.mergeEnv('yarn_')`, which lower-cases the name, drops the prefix and
  turns `_` into `-`), then a `cache-folder` line in a `.yarnrc` (`YarnRegistry.loadConfig` keeps an
  existing value: `this.config = Object.assign({}, config, this.config)`). Yarn's documentation names
  the setting, the flag and the variable. A `.yarnrc` is found by walking up from the working
  directory (`NpmRegistry.getPossibleConfigLocations`: "npmrc --> ../.npmrc, ../../.npmrc, etc.";
  documentation: "Yarn will merge `.yarnrc` files up the file tree"); Kotlin runs yarn in
  `build/js`, so a `.yarnrc` at the repository root applies to it and to every local build too.
- **Versioning.** The folder in use is `<root>/v6`: `this.cacheFolder = path.join(this._cacheRootFolder, 'v' + String(constants.CACHE_VERSION))`
  with `CACHE_VERSION = 6` ("bump whenever we make backwards incompatible changes"). `yarn cache dir`
  prints this `v6` path. A saved copy is valid for exactly this yarn cache version: a yarn release that
  bumps it ignores the old folder and starts empty (the old one is not read, not migrated). Kotlin
  2.4.20 downloads yarn 1.22.22 (`KgpBuildConstants.DEFAULT_YARN_VERSION`; the CI logs show
  `yarn-v1.22.22`), so a Kotlin upgrade that moves yarn is the event that costs a cold fetch.
- **Entry layout.** One folder per package: `npm-<name>-<version>-<sha1 of the archive>-integrity/node_modules/<name>/`,
  holding the extracted files, `.yarn-metadata.json` (the validity marker written last: "We output a
  yarn metadata file when we've successfully setup a folder so use this as a marker.") and
  `.yarn-tarball.tgz` (the archive, written next to the extraction by
  `TarballFetcher.fetchFromExternal`). A failed download is removed (`fetchOneRemote` and
  `fetchFromExternal` both `unlink` on error), so a half-written package is not taken for a good one.
  Yarn never removes entries on its own; only `yarn cache clean` does.

### F5. How a stored package is checked against the lock (established)

- **From the folder.** `fetchCache` in `src/package-fetcher.js` reads the stored `.yarn-metadata.json`,
  takes `cacheRemote.cacheIntegrity || cacheRemote.integrity`, and throws a `SecurityError`
  (`fetchBadIntegrityCache`) unless `ssri.parse(cacheIntegrity).match(remote.integrity)` where
  `remote.integrity` is the lock's value; the same for `remote.hash` (`fetchBadHashCache`). So the
  check compares two recorded strings. It does not hash the extracted files again, and a failure
  stops the install rather than falling back to the network.
- **On download.** `TarballFetcher.createExtractor` pipes the archive through two `ssri.integrityStream`
  hashers (sha1 and the lock's `integrity`) and rejects with `fetchBadHashWithPath` on a mismatch.
- **From the offline mirror or a stored `.yarn-tarball.tgz`.** `fetchFromLocal` sends the archive
  through the same `createExtractor`, so an archive that is read from disk is hashed again each time
  it is used. This happens only when the extracted folder is missing or invalid; with a good folder
  the mirror is never read.
- **Entries without an `integrity` field** (here `karma`) skip both checks; the lock pins them by the
  commit in the URL, and `cacheIntegrity` is then only what yarn computed itself.

### F6. One Linux-filled folder serves another Linux runner (established for the format; not run)

Entries are keyed by name, version and the archive hash from the lock, and contain the package files
as published, since the plugin passes `--ignore-scripts` (F7) and no install script ever runs. The
metadata holds an absolute `_loc` (observed in a local entry), but a search of yarn's source shows
`_loc` is read only for the root manifest, workspaces, `import` and `version`, not for fetched
packages. No operating-system, CPU or Node stamp is stored in the folder; that stamp
(`systemParams`) belongs to `node_modules/.yarn-integrity` (F10). All three CI jobs run
`ubuntu-24.04` on x64, so the same set of packages is requested each time.

### F7. How Kotlin 2.4.20 calls yarn (established)

Sources are under `https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/`.

- **Command.** `YarnBasics.packageManagerExec` (`js/yarn/YarnBasics.kt`) runs
  `node <yarn>/bin/yarn.js <args> [--verbose] [--ignore-scripts] --network-concurrency 1 --mutex network`
  with working directory `build/js` (`YarnWorkspaces.resolveRootProject`). The argument list passed
  in is `KotlinNpmInstallTask.args`, so a plain install is `yarn install` (yarn's default command)
  without `--frozen-lockfile`. `--verbose` is added only when Gradle's log level is debug;
  `--ignore-scripts` follows `ignoreScripts`, which is on by default.
- **Environment and rc files.** The plugin sets only `PATH` (when scripts are enabled) and otherwise
  uses `ExecOperations` defaults, which inherit the Gradle process's environment. A search of the
  plugin's common sources for `yarnrc` and `npmrc` finds nothing: the plugin writes and copies no
  rc file. It writes `package.json` files and copies the lock (see below).
- **Does a step's environment variable reach yarn?** Yes in the normal case: Gradle's documentation
  says "The Gradle Client sends the Gradle Daemon build information such as command line arguments,
  project directories, and environment variables so that it can run the build." The variable is read
  by the child process at execution time, so the configuration cache (which tracks configuration-time
  reads) neither captures nor invalidates it. `kotlinNpmInstall` is `@DisableCachingByDefault`, so it
  never comes from the build cache either. (Reasoned from the documentation; see the trials.)
- **The lock.** `YarnPluginApplier` (`js/yarn/YarnPluginApplier.kt`) wires `kotlinRestoreYarnLock`
  as a pre-install task (copies `kotlin-js-store/yarn.lock` to `build/js/yarn.lock` when it exists)
  and `kotlinStoreYarnLock` as a post-install task (copies back and compares; defaults
  `YarnLockMismatchReport.FAIL`, `reportNewYarnLock = false`, `yarnLockAutoReplace = false` in
  `web/yarn/BaseYarnRootEnvSpec.kt`). `kotlinUpgradeYarnLock` passes `--force` to the install
  (`withForce`).
- **Where yarn and Node.js come from.** `YarnSetupTask` and `AbstractSetupTask`
  (`js/yarn/YarnSetupTask.kt`, `js/AbstractSetupTask.kt`) add an Ivy repository at
  `https://github.com/yarnpkg/yarn/releases/download` (`BaseYarnRootExtension`) and resolve the
  archive as a Gradle dependency, so it is stored in Gradle's own dependency store; the extracted copy
  goes to `<gradle user home>/yarn`. Neither is in yarn's folder.

### F8. Adding an argument, and what `./gradlew --offline` changes (established)

- `KotlinNpmInstallTask` (`js/npm/tasks/KotlinNpmInstallTask.kt`) declares
  `@Input val args: MutableList<String> = mutableListOf()`. Its action builds
  `buildList { addAll(args); if (isOffline) add("--offline"); if (withForce.get()) add("--force") }`,
  where `private val isOffline = project.gradle.startParameter.isOffline()` is read when the task is
  created. So `./gradlew --offline` makes yarn run with `--offline`, and a package missing from yarn's
  folder then fails the build with `cantRequestOffline`.
- The task lives only in the root project (`init { check(project == project.rootProject) }`). In
  Gradle Kotlin DSL, in the root `build.gradle.kts`, which already has the multiplatform plugin on
  its classpath through `plugins { alias(libs.plugins.kotlin.multiplatform) apply false }`:

  ```kotlin
  import org.jetbrains.kotlin.gradle.targets.js.npm.tasks.KotlinNpmInstallTask

  tasks.withType<KotlinNpmInstallTask>().configureEach {
      args.add("--network-timeout=60000") // example only; none is needed for option (a)
  }
  ```

  `configureEach` is lazy and picks up the task whichever script registers it. Kotlin's
  documentation page on project setup contains no example of this property (checked 2026-12-13); the
  class and property are public, but their use is documented only by source.
- For yarn's own settings the alternative is the environment variable, or a `.yarnrc` (F4).

### F9. Other tasks that use npm packages; a second install of tools; Dokka (established; log)

- Tasks of this build that read the installed packages: `:web:jsBrowserProductionWebpack` (webpack,
  run by `jsBrowserDistribution`), `:shared:jsNodeTest` (mocha), and the Kotlin/JS browser-test
  tasks if enabled. They run `node` on files in `build/js/node_modules` and make no request.
  `kotlinNpmCachesSetup` only sets up a file hasher. `kotlinStoreYarnLock` and `kotlinRestoreYarnLock`
  copy files. In run 49139312652 the `build` job ran, in this order, `kotlinNpmCachesSetup`,
  `kotlinNodeJsSetup`, `kotlinRestoreYarnLock` (skipped, no lock yet), `kotlinYarnSetup`,
  `kotlinNpmInstall`, `kotlinStoreYarnLock`, `:shared:jsNodeTest`, `:web:jsBrowserProductionWebpack`.
- **Second install of tools.** `KotlinToolingSetupTask` (`js/npm/tasks/KotlinToolingSetupTask.kt`)
  installs "Kotlin tooling dependencies" into `<userKotlinPersistentDir>/<NPM_TOOLING_DIR_NAME>/<package manager>`,
  with the package manager's own bundled lock (`prepareTooling`). It is registered only in
  `WasmNodeJsRootPlugin` (`wasm/nodejs/WasmNodeJsRootPlugin.kt`, `beforePackageManager = { rootProject -> kotlinToolingSetup(rootProject) }`).
  `NodeJsRootPlugin` (`js/nodejs/NodeJsRootPlugin.kt`) passes no such hook (the applier's default is
  `{}`). The location is the Kotlin persistent directory (`~/.kotlin`, or `kotlin.user.home`), not the
  Gradle user home. With only `js` targets, as here, the task does not exist.
- **Dokka.** In run 49139312652 the `docs` job ran only compile and Dokka tasks (`:shared:compileKotlinJs`,
  `:shared:dokkaGenerateModuleHtml`, `:web:dokkaGenerateModuleHtml`, and so on); the log contains no
  `kotlinNpmInstall`, `yarn` or `kotlin*NodeJsSetup` line. So the `docs` job needs none of yarn's
  folder. The same run's `build` job does run `kotlinNpmInstall`, because `check` runs the Node test
  and the distribution runs webpack.
- **Packages that are not from npm.** `html-core-js` and `kotlin-web-helpers` appear as workspace
  links into `build/js/packages_imported/` in a local build: they are made by the plugin from Gradle
  (Maven) artifacts and are not in the lock or in yarn's folder.

### F10. Option (d), `node_modules` restored (established; one local observation)

- `kotlinNpmInstall` is up to date only when `node_modules` exists
  (`outputs.upToDateWhen { npmInstall.nodeModules.getFile().exists() }` in `NodeJsRootPluginApplier`),
  but Gradle's record of earlier runs lives in the project's `.gradle` folder, which a fresh
  checkout lacks, so the task is expected to run and yarn decides.
  Yarn skips the work only when `node_modules/.yarn-integrity` matches
  (`Install.bailout`, `IntegrityChecker.check`), and that file records `systemParams`
  (`getSystemParams()`: platform, CPU and Node ABI; a local file reads `win32-x64-137`), the module
  folders, the top-level patterns and the lock's entries. A different Node, or a different set of
  workspaces, brings the full install back, which then needs the registry.
- In a local build, `node_modules` holds links to folders outside itself
  (`build/js/packages/*`, `build/js/packages_imported/html-core-js/1.12.1`); restoring it alone leaves
  those unresolved. It was 82 MB here.
- No per-package check against the lock happens when it is restored, and the `actions/cache`
  examples say "It is not recommended to cache `node_modules`, as it can break across Node versions
  and won't work with `npm ci`". `setup-node` documents that it "caches global cache on the machine
  instead of `node_modules`".

### F11. Option (c), the offline mirror (established)

- It is a `yarn-offline-mirror` setting (`.yarnrc` line, an `.npmrc` line, or the environment variable
  `YARN_YARN_OFFLINE_MIRROR` through `mergeEnv`). `Config.getOfflineMirrorPath` returns it;
  `TarballFetcher.getTarballMirrorPath` names each file `<scope>-<basename>.tgz`; `fetchFromLocal`
  reads the mirror first, then `.yarn-tarball.tgz`. When the mirror lacks a file but yarn's folder
  has it, `setupMirrorFromCache` copies it over. Yarn's blog says the offline flag "will make sure
  yarn does not reach out to the network" and that the mirror "can be shared between build servers
  or development machines in any way that is convenient".
- What it adds over (a): the archive is hashed again at every use (F5), and a saved mirror holds
  only archives (12 MiB here against 98 MB for the folder). What it costs: a `.yarnrc` that every
  local build and the Docker build also read, or an environment variable plus a folder that must
  exist (only a `.yarnrc` path is created by `mkdirp` in `YarnRegistry.loadConfig`; for the
  environment variable `fetchFromExternal` writes with `createWriteStream` and does not create it),
  `yarn-offline-mirror-pruning` to stop growth, and the same save-and-restore step as (a). The
  mirror does not replace yarn's folder: a fresh runner with only the mirror re-extracts every
  package and then has a full folder anyway.

### F12. Option (e), npm in yarn's place (established for facts read; behaviour offline not read)

- Kotlin's documentation: "Instead of Yarn, you can make the plugin use the npm package manager to
  download and install dependencies. In this case, the plugin creates a `package-lock.json` file
  instead of a `yarn.lock`", switched by `kotlin.js.yarn=false`; it carries a warning about leftover
  `node_modules` (KT-88943).
- Kotlin's `Npm.packageManagerExec` (`js/npm/Npm.kt`) runs `npm install` (not `npm ci`) plus
  `--ignore-scripts`; the package-manager's own defaults apply: `audit` is on by default ("When
  "true" submit audit reports alongside the current npm command to the default registry"),
  `fetch-retries` is 2, `fetch-timeout` 5 minutes. npm's cache (`~/.npm/_cacache`) is content
  addressed, and "All data that passes through the cache is fully verified for integrity on both
  insertion and extraction", which is stronger than yarn's folder; `prefer-offline` is documented as
  "staleness checks for cached data will be bypassed, but missing data will be requested from the
  server" and `offline` as "no network requests will be done during install".
- Not established here: whether `npm install` with a lock and a full cache makes any request (the
  audit request in particular, and whether its failure fails the install). Switching also changes
  the lock file, its format and review diff, and the Gradle plumbing for the whole repository, and
  needs trials the other options do not.

### F13. What yarn does when the registry misbehaves (established; one line, for completeness)

`RequestManager.execute` (`src/util/request-manager.js`) retries a response with `408` or `>= 500`
and some connection errors (`ECONNRESET`, `ETIMEDOUT`, `ESOCKETTIMEDOUT`, `ENOTFOUND` when the
network used to work) up to `maxRetryAttempts = 5`, queued with a 3000 ms pause
(`initOfflineRetry`). Any other status `>= 400`, a `429` included, is rejected at once. Default
network timeout is 30 s (`NETWORK_TIMEOUT`). That is a matter of how long a build rides out an
outage (a separate question), but it bears here: the stored copy is what makes an outage harmless,
not yarn's retries.

## How comparable projects do it

- **konform** (a Kotlin Multiplatform library with a JS target) saves and restores yarn's folder
  with `actions/cache`:
  [`test.yml`](https://github.com/konform-kt/konform/blob/a7642b944c4fba7f2944cd85521311a87dce6ae1/.github/workflows/test.yml)
  gets the path with `echo "dir=$(yarn cache dir)" >> $GITHUB_OUTPUT`, caches `~/.konan`, `~/.npm`
  and that folder, with
  `key: kotlin-native-${{ runner.os }}-${{ hashFiles('build.gradle.kts', '**/gradle-wrapper.properties', 'settings.gradle.kts', 'kotlin-js-store/yarn.lock') }}`.
  [`release.yml`](https://github.com/konform-kt/konform/blob/a7642b944c4fba7f2944cd85521311a87dce6ae1/.github/workflows/release.yml)
  restores the same key with `actions/cache/restore` and `fail-on-cache-miss: true`
  ("There should've been at least one test run that creates the cache at this point"). It uses
  neither `--offline`, nor a mirror, nor `node_modules` (common practice, two workflows of one
  project).
- **Identity-Development-Kit** (Sphereon, npm mode) caches `kotlin-js-store` folders and `~/.npm`
  with
  `key: kotlin-js-${{ runner.os }}-${{ hashFiles('**/kotlin-js-store/package-lock.json', ...) }}` and
  `restore-keys: kotlin-js-${{ runner.os }}-`
  ([`CI-public.yaml`](https://github.com/Sphereon-Opensource/Identity-Development-Kit/blob/84a814ad42eeb784b53c62dae083e21b92d7039b/.github/workflows/CI-public.yaml)):
  the same shape for option (e).
- **actions/cache** documents the yarn pattern (`yarn cache dir`, key on `hashFiles('**/yarn.lock')`,
  `restore-keys` of the OS prefix) and advises against `node_modules`
  ([`examples.md`](https://github.com/actions/cache/blob/main/examples.md)); **actions/setup-node**
  does the same for its `cache: yarn` option
  ([`advanced-usage.md`](https://github.com/actions/setup-node/blob/main/docs/advanced-usage.md)).
- **Size.** No project reports a size for a Kotlin/JS yarn folder. Measured here, on a Windows
  checkout whose `build/js/yarn.lock` is this build's lock (shared module plus the Compose HTML web
  module, 437 locked archives): the 437 matching folders in yarn's `v6` folder total about 98 MB by
  `du` (allocation), of which the `.yarn-tarball.tgz` files are 12.2 MiB; `build/js/node_modules` is
  82 MB. Linux figures will differ a little; a compressed save is smaller than the folder.
- **Official Kotlin position.** Kotlin's documentation recommends committing the lock ("commit
  `kotlin-js-store` and its contents to your version control system. It ensures that your application
  is being built with the exact same dependency tree on all machines") and says nothing about caching
  yarn's folder.
- **Kotlin Slack thread** reporting trouble with yarn caches in GitHub Actions after Kotlin 2.2.0 was
  found in a search result but could not be read (the site answered `429`); it is not relied on.

## Pitfalls and regrets

- **`--prefer-offline` looks like the outage switch and is not.** With a lock it is a no-op; without
  one it selects the newest *cached* version satisfying a range, so two runners with different
  folders produce different trees and lock files (F3). `--offline` makes "new package, registry up"
  fail (F3, F8).
- **`./gradlew --offline` already adds `--offline` to yarn.** A CI step must not use it for the
  builds that may need a new package (F8).
- **The folder check is metadata-deep.** A restored folder is trusted if its recorded integrity
  matches the lock (F5). The protection against a damaged entry is that GitHub's cache restores what
  was saved, not that yarn hashes it again. Where re-hashing matters, only the mirror or npm's cache
  gives it.
- **One lock entry has no checksum** (`karma`, from `codeload.github.com`; F2, F5). It is outside the
  npm registry, so an npm outage does not touch it, but it is pinned only by a commit hash in the URL.
- **The folder never shrinks.** Yarn keeps every version ever stored; with a `restore-keys` prefix that
  restores the previous set before saving under the next lock's key, old versions accumulate. An exact
  key per lock hash starts clean at each lock change (at the price of re-downloading all of it).
- **Silent fallback of the path.** If `~/.cache/yarn` is not writable, yarn moves to
  `os.tmpdir()/.yarn-cache-<uid>` and only warns (F4); a saved path would then be empty.
- **A yarn change of `CACHE_VERSION` voids the saved copy** (F4). Kotlin's default yarn version moves
  with Kotlin releases.
- **A `.yarnrc` is global to the checkout.** Walking up from `build/js` it also governs local builds
  and anything else that runs yarn in the tree (F4).
- **A stale lock reaches the registry before it fails the build** (F2, F7): the install runs, then
  `kotlinStoreYarnLock` reports the mismatch.

## Recommendation for this repository

Take **option (a)**: commit the lock, store yarn's package folder for the two jobs that run
`kotlinNpmInstall` (`build` in `ci.yml` and `build` in `deploy-spaceship.yml`), and change nothing
else about how yarn is called. Concretely:

- **No flag, no `.yarnrc`, no `args` change, no mirror.** The lock plus a filled folder already
  gives zero registry requests for stored packages (F1) and still fetches a missing package when the
  registry answers (F3). The Kotlin plugin needs no extension code; `KotlinNpmInstallTask.args`
  stays available (F8) if a later question wants a yarn setting.
- **What to store:** the folder `~/.cache/yarn` (the parent of `v6`, so the saved path does not
  encode yarn's cache version; the restored `v6` is simply unused if yarn ever moves to another
  version). Key it on `hashFiles('kotlin-js-store/yarn.lock')` alone, with the OS in front, as
  konform does; the `docs` job does not need it. If the first trial shows yarn writing somewhere
  else on the runner image (for example because `XDG_CACHE_HOME` is set), pin the place with
  `YARN_CACHE_FOLDER` on the step that runs Gradle and use the same path in the cache step; the
  variable reaches yarn (F7).
- **Why not the others.** (b) adds nothing with a lock and can break the second requirement; (d) is
  platform-stamped, incomplete without `build/js/packages*` and discouraged by the cache action's own
  documentation; (c) trades one cache folder for a configuration file plus a mirror folder and still
  leaves yarn's folder to fill; (e) swaps the package manager and the lock format for a benefit
  (npm's re-hashing cache) that this build's requirement, checksum comparison against the lock, does
  not need, and its offline behaviour is not established here.
- **If byte-level re-hashing of stored packages is required**, the smallest step beyond (a) is the
  offline mirror (F11), not a flag; say so before building (a), because it changes what is stored.
- **When the lock changes** the new key starts cold, so a new package needs the registry once; the
  build then saves the new folder. This matches "a build that needs something new rides out a short
  refusal by trying again".

## Trials that settle the remaining doubt

Run with the committed lock, once to fill the folder, then with `build/js` removed and the registry
hosts (`registry.yarnpkg.com`, `codeload.github.com`; also `registry.npmjs.org` for safety)
unreachable, the Gradle task `kotlinNpmInstall` run at debug level so the plugin adds `--verbose`:

1. **Proves F1.** The task passes; the yarn output has no line `Performing GET request to ...`
   (`verboseRequestStart` in `src/reporters/lang/en.js`), no "trouble with your network connection"
   and none of "Can't make a request in offline mode", "Tarball is not in network and can not be
   located in cache". **Refutes F1:** any request line to `registry.yarnpkg.com` or
   `codeload.github.com`, or one of those errors. A request line for the `karma` archive specifically
   would refute the GitHub-hosted claim.
2. **Shows a missing package is still fetched.** Delete one folder from yarn's folder, make the
   registry reachable: the build passes and the folder reappears. With the registry unreachable it
   fails with that archive's URL in the message.
3. **Shows the integrity comparison.** Edit one `cacheIntegrity` in a `.yarn-metadata.json`:
   expected failure naming `fetchBadIntegrityCache` (the integrity of the cached copy differs). Edit
   one extracted file instead: expected pass, which confirms the check is metadata-deep.
4. **Shows the environment variable arrives.** Set `YARN_CACHE_FOLDER` to an empty folder on the
   step: afterwards `<folder>/v6` is populated and `~/.cache/yarn` is not created. Refuted if the
   default folder is used; then the variable does not reach yarn through the daemon.
5. **Shows `--prefer-offline` is a no-op with a lock.** The same run with the flag added through
   `args` produces the same request lines (none) and the same tree.
6. **The default path on the runner.** One `yarn cache dir`-equivalent check (the folder that appears
   after a cold install) tells whether `XDG_CACHE_HOME` is set on `ubuntu-24.04`.

## Load-bearing claims

1. **A locked entry is returned without asking the registry.** Yarn 1.22.22,
   [`src/resolvers/registries/npm-resolver.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/resolvers/registries/npm-resolver.js),
   `NpmResolver.resolve`: "`(shrunk._remote.integrity || this.config.offline || !this.config.autoAddIntegrity)`"
   guards the `return shrunk;` that precedes the call to `this.resolveRequest(desiredVersion)`.
2. **`autoAddIntegrity` is false unless the option is set.** Yarn 1.22.22,
   [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js): "`this.autoAddIntegrity = !boolifyWithDefault(String(this.getOption('unsafe-disable-integrity-migration')), true);`"
   with [`src/util/conversion.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/conversion.js):
   "`const FALSY_STRINGS = new Set(['0', 'false']);`".
3. **A GitHub-hosted locked package makes no request.** Yarn 1.22.22,
   [`src/resolvers/exotics/hosted-git-resolver.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/resolvers/exotics/hosted-git-resolver.js):
   "If we already have the tarball, just return it without having to make any HTTP requests."
4. **A valid folder entry is used without the network and compared with the lock.** Yarn 1.22.22,
   [`src/package-fetcher.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/package-fetcher.js):
   "`if (!cacheIntegrity || !ssri.parse(cacheIntegrity).match(remote.integrity)) {`" followed by
   "`throw new SecurityError(`", and in `fetchOneRemote`: "`if (await config.isValidModuleDest(dest)) {`
   `return fetchCache(dest, fetcher, config, remote);`".
5. **The validity marker is the metadata file.** Yarn 1.22.22,
   [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js), `isValidModuleDest`:
   "We output a yarn metadata file when we've successfully setup a folder so use this as a marker."
6. **Archive on disk first, network second, and archives read from disk are hashed.** Yarn 1.22.22,
   [`src/fetchers/tarball-fetcher.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/fetchers/tarball-fetcher.js):
   "`return this.fetchFromLocal().catch(err => this.fetchFromExternal());`", and `fetchFromLocal`
   pipes the stream "`stream.pipe(hashValidateStream);`" "`hashValidateStream.pipe(integrityValidateStream);`".
7. **`--offline` refuses every request; `--prefer-offline` does not.** Yarn 1.22.22,
   [`src/cli/index.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/index.js):
   "`offline: commander.preferOffline || commander.offline,`";
   [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js):
   "`offline: !!opts.offline && !opts.preferOffline,`";
   [`src/util/request-manager.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/request-manager.js):
   "`if (this.offlineNoRequests) {`" followed by "`return Promise.reject(new MessageError(this.reporter.lang('cantRequestOffline', params.url)));`".
8. **`--prefer-offline` without a lock takes cached versions.** Yarn 1.22.22,
   [`src/resolvers/registries/npm-resolver.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/resolvers/registries/npm-resolver.js),
   `resolveRequestOffline`: "`} else if (!this.config.preferOffline) {`" (throw `couldntFindPackageInCache`)
   "`} else {`" "`return null;`", and `resolveRequest`: "`if (this.config.offline) {`
   `const res = await this.resolveRequestOffline();`".
9. **The self-update check is skipped on a non-terminal or CI.** Yarn 1.22.22,
   [`src/cli/commands/install.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/commands/install.js):
   "don't show upgrade dialog on CI or non-TTY terminals" (`if (this.config.nonInteractive) { return; }`);
   [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js):
   "`this.nonInteractive = !!opts.nonInteractive || isCi || !process.stdout.isTTY;`".
10. **The audit runs only on request.** Yarn 1.22.22,
    [`src/cli/commands/install.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/cli/commands/install.js):
    "`audit: !!rawFlags.audit,`".
11. **Default folder and versioning.** Yarn 1.22.22,
    [`src/util/user-dirs.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/user-dirs.js):
    "`const FALLBACK_CACHE_DIR = path.join(userHome, '.cache', 'yarn');`", "`return path.join(process.env.XDG_CACHE_HOME, 'yarn');`",
    "`return path.join(userHome, 'Library', 'Caches', 'Yarn');`";
    [`src/constants.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/constants.js):
    "`// cache version, bump whenever we make backwards incompatible changes`" "`export const CACHE_VERSION = 6;`";
    [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js):
    "`this.cacheFolder = path.join(this._cacheRootFolder, 'v' + String(constants.CACHE_VERSION));`".
12. **Overrides.** Yarn 1.22.22, [`src/config.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/config.js):
    "`let cacheRootFolder = opts.cacheFolder || this.getOption('cache-folder', true);`";
    [`src/registries/base-registry.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/registries/base-registry.js):
    "`this.mergeEnv('yarn_');`". Documentation
    ([`yarn cache`](https://classic.yarnpkg.com/en/docs/cli/cache)): "You can also specify the cache
    directory by environment variable `YARN_CACHE_FOLDER`".
13. **`.yarnrc` files are merged up the tree.** Documentation
    ([yarnrc](https://classic.yarnpkg.com/en/docs/yarnrc)): "Yarn will merge `.yarnrc` files up the file tree."
14. **Yarn does not retry a `429`.** Yarn 1.22.22,
    [`src/util/request-manager.js`](https://github.com/yarnpkg/yarn/blob/v1.22.22/src/util/request-manager.js):
    "`if (res.statusCode === 408 || res.statusCode >= 500) {`" (retry) and "`} else if (res.statusCode >= 400) {`"
    "`const errMsg = (body && body.message) || reporter.lang('requestError', params.url, res.statusCode);`"
    "`reject(new Error(errMsg));`"; "`this.maxRetryAttempts = 5;`".
15. **Kotlin adds `--offline` from Gradle's `--offline` and exposes `args`.** Kotlin 2.4.20,
    [`KotlinNpmInstallTask.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt):
    "`val args: MutableList<String> = mutableListOf()`", "`private val isOffline = project.gradle.startParameter.isOffline()`",
    "`if (isOffline) add("--offline")`".
16. **Kotlin's yarn command line.** Kotlin 2.4.20,
    [`YarnBasics.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnBasics.kt):
    "`// It is necessary for different Yarn processes to not interfere with each other`" followed by
    `"--network-concurrency", "1", "--mutex", "network"`, and "`if (environment.ignoreScripts) "--ignore-scripts"`".
17. **The plugin writes no `.yarnrc` or `.npmrc`.** Kotlin 2.4.20, a text search of
    `libraries/tools/kotlin-gradle-plugin/src/common` at the tag for `yarnrc` and `npmrc` finds no
    occurrence; the only files `YarnBasics.prepareTooling` and `YarnWorkspaces` write are
    `yarn.lock` and `package.json`
    ([`YarnWorkspaces.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnWorkspaces.kt)).
18. **Lock copy tasks and report defaults.** Kotlin 2.4.20,
    [`YarnPluginApplier.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/yarn/YarnPluginApplier.kt):
    "`yarnRootExtension.preInstallTasks.value(`" "`listOf(yarnRootExtension.restoreYarnLockTaskProvider)`";
    [`BaseYarnRootEnvSpec.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootEnvSpec.kt):
    "Default: [YarnLockMismatchReport.FAIL]".
19. **The second install of tools is Wasm only.** Kotlin 2.4.20,
    [`WasmNodeJsRootPlugin.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/wasm/nodejs/WasmNodeJsRootPlugin.kt):
    "`beforePackageManager = { rootProject ->`" "`kotlinToolingSetup(rootProject)`"; the JS plugin
    ([`NodeJsRootPlugin.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/nodejs/NodeJsRootPlugin.kt))
    passes `yarnPlugin = YarnPlugin::class,` and `platformType = KotlinPlatformType.js,` with no
    `beforePackageManager` argument, whose default in
    [`NodeJsRootPluginApplier.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/nodejs/NodeJsRootPluginApplier.kt)
    is "`private val beforePackageManager: (project: Project) -> Unit = {},`".
20. **Yarn and Node.js are downloaded through Gradle.** Kotlin 2.4.20,
    [`BaseYarnRootExtension.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootExtension.kt):
    "`.value("https://github.com/yarnpkg/yarn/releases/download")`";
    [`AbstractSetupTask.kt`](https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/AbstractSetupTask.kt):
    "`project.repositories.ivy { repo ->`".
21. **The Gradle client sends its environment to the daemon.** Gradle documentation,
    [Gradle Daemon](https://docs.gradle.org/current/userguide/gradle_daemon.html) (read 2026-12-13):
    "The Gradle Client sends the Gradle Daemon build information such as command line arguments,
    project directories, and environment variables so that it can run the build."
22. **The lock is to be committed.** Kotlin documentation,
    [Set up a Kotlin/JS project](https://kotlinlang.org/docs/js-project-setup.html) (read 2026-12-13):
    "To follow a recommended practice, commit `kotlin-js-store` and its contents to your version
    control system. It ensures that your application is being built with the exact same dependency
    tree on all machines."
23. **Kotlin can use npm instead.** Same page: "Instead of Yarn, you can make the plugin use the npm
    package manager to download and install dependencies. In this case, the plugin creates a
    `package-lock.json` file instead of a `yarn.lock`."
24. **Do not cache `node_modules`.** `actions/cache`,
    [`examples.md`](https://github.com/actions/cache/blob/main/examples.md) (main, read 2026-12-13):
    "It is not recommended to cache `node_modules`, as it can break across Node versions and won't work with `npm ci`".
25. **The yarn pattern for CI.** Same file: "The yarn cache directory will depend on your operating
    system and version of `yarn`." and `run: echo "dir=$(yarn cache dir)" >> $GITHUB_OUTPUT`.
26. **The mirror is not required to be committed and avoids the network.** Yarn blog,
    [Running Yarn offline](https://classic.yarnpkg.com/blog/2016/11/24/offline-mirror/) (2016): "The
    offline flag will make sure yarn does not reach out to the network".
27. **A process started through Gradle inherits the Gradle process's environment.** Gradle javadoc,
    [`ProcessForkOptions.environment`](https://docs.gradle.org/current/javadoc/org/gradle/process/ProcessForkOptions.html)
    (read 2026-12-13): "The environment variables to use for the process. Defaults to the
    environment of this process."
28. **npm's cache is verified and has offline switches.** npm documentation (v11),
    [`npm cache`](https://docs.npmjs.com/cli/v11/commands/npm-cache): "All data that passes through the
    cache is fully verified for integrity on both insertion and extraction.";
    [config](https://docs.npmjs.com/cli/v11/using-npm/config): "If true, staleness checks for cached
    data will be bypassed, but missing data will be requested from the server." and "Force offline
    mode: no network requests will be done during install."

## Gaps

- **No run was made.** Everything about what yarn requests, and where its folder lands, is a reading
  of source and documentation; the trials above are the proof. In particular the claims that a step's
  environment variable reaches yarn through the daemon and the configuration cache (F7) and that the
  default folder on the runner image is `~/.cache/yarn` (no check that `XDG_CACHE_HOME` is unset
  there) rest on documentation and on the logs' `/home/runner/.gradle/yarn/...` paths only.
- **The reading of `autoAddIntegrity`** depends on `String(undefined)` being `"undefined"`; claim 2
  quotes the lines, the trial (a lock with one `integrity` removed, registry unreachable) would
  confirm it. The lock in this build has only one entry without `integrity`, the GitHub one.
- **npm (option e):** its behaviour with a lock and a full cache and no registry was not read in
  npm's source; whether the default audit request can fail an install was not established.
- **Optional, platform-filtered packages:** whether yarn skips fetching an archive for another
  operating system (so a Linux-filled folder would lack it) was not examined. It does not matter for
  three Linux jobs on one architecture, but it does for any later Windows or macOS job that would
  share the folder.
- **Size** is from one Windows checkout using `du` (allocated, not byte, size) and covers this
  build's lock as it stood in a local build; the file in `kotlin-js-store` may differ after it is
  generated and committed. A compressed size of the saved entry was not measured.
- **Kotlin's documentation** has no example of `KotlinNpmInstallTask.args`; its use is read from
  source only, and the class is public, not marked as internal API.
- **Gradle's own downloads** (Node.js and yarn archives, Maven artifacts, the plugin's POMs) are not
  covered here; they are Gradle-store questions with their own failure modes (the saved-entry and
  restore failures in the CI logs).
- **The Kotlin Slack thread** on yarn caches in GitHub Actions could not be read (`429`).
- **Yarn's behaviour on a `.yarnrc` of the form `--install.prefer-offline true`** was read in
  `src/rc.js` (`buildRcArgs`) but not exercised; it is not needed by the recommendation.
