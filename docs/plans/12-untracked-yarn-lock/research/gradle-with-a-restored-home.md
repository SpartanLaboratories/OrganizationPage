# Gradle 9.8.0 with a restored user home: what it still asks of a repository, and the two "Binary store" failures

> **Corrected on 2026-12-13 by trial builds.** Five conclusions below do not hold: that no version in
> this build is open (F1), that a refused download cannot be behind the two failures (F3), that the
> restore does not matter to them (F4), that `--stacktrace` prints the hidden cause and `--info` does
> not help (F9 and recommendation 3), and the advice to keep `--offline` out of the normal run
> (recommendations 1 and 4). A stored set that is older than 24 hours asks the registries again, and
> a refusal then ends in the text of the two failures. See
> [What the trial builds corrected](README.md#what-the-trial-builds-corrected).

## Question

What does Gradle 9.8.0 still ask of a repository when its user home was restored from an earlier
run, and why did two builds fail right after a restore with "Problems writing to Binary store"?

An answer has to hold for this build: Gradle 9.8.0, Kotlin 2.4.20 (Kotlin/JS, so Node.js and yarn
come from the Kotlin plugin), Compose HTML 1.12.1, Ktor 3.6.0, Dokka 2.3.0, JDK 21, configuration
cache on and not saved between runs, plugins from the Plugin Portal then Maven Central then
Google, libraries from Maven Central then Google. Three jobs restore a home saved by
`setup-gradle` v5 on `main`: `build` and `docs` in `ci.yml`, `build` in `deploy-spaceship.yml`.
A build whose dependencies were downloaded before has to pass while npm and Maven Central cannot
be reached, however long that lasts; a build that needs something new may try again for a few
minutes; nothing is added that needs a second source, a secret, an account or a new host.

## Bottom line

- **The cause of the two failures is not proven. It is not a refused download.** At `v9.8.0` the
  message is a generic wrapper: `DefaultBinaryStore.write` catches any `Exception` thrown by the
  code that serialises the already built dependency graph and rethrows it as
  `RuntimeException("Problems writing to ...", e)`. That code reads only in-memory graph state,
  so it cannot download anything; a failed download is a `ModuleVersionResolveException`, which
  the console prints in full (the five `429` runs show it). The "POM gone, description present,
  429 hidden behind the message" hypothesis is refuted by the source. What remains is a plain
  exception inside Gradle (the upstream reports of this message from 9.4 to 9.7 whose cause is
  known are `IllegalStateException`s about graph shape, fixed before 9.8.0 but of the same family,
  and the Kotlin plugin's BOM is in one of their traces) or an I/O error on the temporary file.
  Status: refuted
  for the network explanation, unknown for the real one; "a Gradle-internal defect" is the likely
  class. The next failure prints its cause if the three Gradle commands carry `--stacktrace`.
- **The restore is not shown to matter.** 0 of 58 cold-home jobs and 2 of 87 restored-home jobs
  hit the message; if the failures were spread evenly over the 145 jobs, both would fall on the
  restored side with probability about 0.36. Do not drop the restored home because of them.
- **A restored home alone is enough for what it holds, and Gradle then asks no repository for a
  module with a fixed version.** A cached description of a non-changing module is trusted without
  limit, cached "missing in this repository" records for such a module too; only dynamic
  versions, changing modules and missing artifacts expire (24 hours). A missing POM or module
  file is never asked for again while the parsed description is present; a missing jar is
  downloaded again. This build has no dynamic or changing versions in its catalog, and none in
  the top-level metadata of the Kotlin, Compose, Ktor and Dokka plugins.
- **The home is not complete by construction.** `setup-gradle` deletes every file in
  `files-2.1` that the saving job did not touch, and leaves the parsed descriptions
  (`metadata-2.107`) alone. The next job then finds a description, no jar, and goes to the
  network for the jar. Whatever the other jobs need and the saving job did not use (Dokka's
  generator for the `docs` job is the likely case) is asked for again after every restore.
  This is the real answer to "what does it still ask": jars (and POMs) that the cleanup removed,
  and anything new.
- **`--offline` always is not an option; `--offline` as a second attempt is sound for Gradle but
  not for the web build on its own.** `--offline` makes every cached entry valid whatever its age
  and turns every remote access into an immediate "No cached version of X available for offline
  mode" naming the module, so it is also the best diagnostic. But the Kotlin plugin adds
  `--offline` to `yarn install` when Gradle is offline, so the npm packages must then be
  restorable from yarn's own cache. It cannot download what is new, so it does not replace
  waiting and trying again.
- **A read-only copy (`GRADLE_RO_DEP_CACHE`) would behave as described but changes neither
  failure.** It is read after the job's own cache, is never written or cleaned, and is
  incubating. It helps only if the copy is saved from a build that touched everything.
- **Node.js and yarn are artifacts, not side downloads.** The Kotlin plugin resolves
  `org.nodejs:node:<v>:<platform>@tar.gz` and `com.yarnpkg:yarn:<v>@tar.gz` through a temporary
  Ivy repository in a Gradle configuration, so the archives live in `files-2.1` and are restored
  with the rest. The unpacked folders (`~/.gradle/nodejs`, `~/.gradle/yarn`) are outside the
  saved folders and are extracted again from the stored archive, which needs no network while the
  archive and its description survive.

## Findings

### F1. What the dependency cache keeps, and for how long it is trusted

Evidence tier: established (Gradle's documentation and source agree). Gradle 9.8.0.

Two stores under `caches/modules-2`: `files-2.1` holds downloaded files, "including binaries
like jars as well as raw downloaded meta-data like POM files and Ivy files"; `metadata-2.107`
holds binary records of resolved metadata. The metadata store is a set of indexes
(`module-metadata`, `module-artifact`, `module-artifacts`, `module-versions`, `resource-at-url`)
plus the parsed descriptions as `descriptors/<group>/<module>/<version>/<repository id>/descriptor.bin`
(`ModuleMetadataStore.getFilePath`). Every entry is keyed by the repository it came from.

| Kept | Where | Trusted for | Source symbol |
|------|-------|-------------|---------------|
| Parsed description of a module (merged POM or module file) | `metadata-2.107`, per repository | without limit for a non-changing module | `CachingModuleComponentRepository.LocateInCacheRepositoryAccess.resolveComponentMetaDataFromCache`, `DefaultCacheExpirationControl.mustRefreshModule` |
| "Module missing in this repository" | `module-metadata` index (`ModuleMetadataCacheEntry.isMissing`) | without limit for a non-changing module | `DefaultCachePolicySpec`: "never expires missing module for non changing module" |
| Jar and other artifact files | `files-2.1`, indexed in `module-artifact` | while the file exists | `AbstractCachedIndex.lookup` |
| "Artifact missing in this repository" | `module-artifact` index | 24 hours | `DefaultCachePolicy.DEFAULT_MISSING_ARTIFACT_RULE` |
| Result of a dynamic version | `module-versions` | 24 hours | `DefaultCachePolicy.DEFAULT_DYNAMIC_VERSIONS_RULE` |
| Changing module and its artifacts | `module-metadata`, `module-artifact` | 24 hours | `DEFAULT_CHANGING_MODULE_RULE`, `DEFAULT_CHANGING_MODULE_ARTIFACT_RULE` |
| A fetched resource (POM, `.module`) by URL | `resource-at-url`, file in `files-2.1` | only if fetched in this very build (`ageMillis != 0` means refresh) | `DefaultExternalResourceCachePolicy.mustRefreshExternalResource` |

Consequences for a build with fixed versions:

- A module with a cached description, found in the first repository that has any record for it,
  causes no request. Gradle never asks again for its POM or module file.
- A "missing" record for a non-changing module never expires, so the earlier repositories of the
  chain (Plugin Portal, then Central) cost nothing once recorded.
- The repository chain is walked in order and **asks the network at the first repository that has
  no record at all**, before it looks at the cache of a later repository:
  `ComponentMetaDataResolveState.resolve` does a local lookup, and "If unknown, try a remote
  search" in the same call; `RepositoryChainComponentMetaDataResolver.findBestMatch` calls it for
  each repository in turn. A module cached from Central therefore needs a record (positive or
  missing) at the Plugin Portal; both are written the first time the module is resolved, so this
  matters only for a module first met under a different repository list.
- A resource that is fetched again (because no description exists) is always revalidated against
  the server, even if its file is present.
- `--refresh-dependencies` and `--offline` switch these rules (F5).

Current-ness: the logic is the same in the documentation at `v9.8.0`
(`dependency_caching.adoc`: "Every entry in the metadata cache includes a record of the
repository that provided the information as well as a timestamp that can be used for cache
expiry."). No change to these files between 9.8.0 and 9.9.4 was found (commit listing for
`ivyservice/modulecache` and `ivyservice/resolutionstrategy` is empty after 2026-09-24; only
`ivyresolve` changed, for optional artifacts and dependency verification of changing modules).

**This build has no changing or dynamic versions.** `gradle/libs.versions.toml` has fixed
versions only, and no module build file uses `+`, a range, `latest` or `SNAPSHOT`. The module
files at their latest-checked state: `kotlin-gradle-plugin-2.4.20.module` requires exact versions
(`"requires": "2.4.20"`) of its nine Kotlin modules, including `kotlin-gradle-plugins-bom`;
Compose's `compose-gradle-plugin-1.12.1.module` has one soft preference
(`"prefers": "1.2.0"` for `hot-reload-gradle-plugin`, not a dynamic version); the Ktor
`plugin-3.6.0.module` requires `shadow-gradle-plugin 9.1.0`, `jib-gradle-plugin 3.5.4`,
`native-gradle-plugin 0.10.6` and `kotlin-stdlib 2.3.21`; Dokka's
`dokka-gradle-plugin-2.3.0.module` requires `dokka-core 2.3.0` and `kotlinx-serialization-bom
1.6.0`. Their transitive POMs were not all read (see Gaps). A direct check on a restored home is
cheap: if `module-versions.bin` holds no entry, nothing dynamic was ever resolved.

### F2. Parsed description present, POM, module file or jar gone

Evidence tier: established (source at `v9.8.0`).

- **POM or `.module` file gone, description present:** nothing happens. The description is read
  by `PersistentModuleMetadataCache.get` from `descriptor.bin`; the POM is not opened, and the
  description already contains the merged parent and BOM content. This refutes the first
  hypothesis directly. The 121 files the clean-up removed from `files-2.1` (run 45085170658) and
  the 0 it removed from `metadata-2.107` are consistent with this: a warm build never opens the
  POMs, so the access tracker sees them as unused (`fileAccessTracker.markAccessed` is called only
  when a cached file is looked up), and the clean-up removes them.
- **Description gone (the file `descriptor.bin`), index entry present:** "Descriptor file has been
  deleted - ignore the entry"; the index entry is removed and Gradle resolves remotely.
- **Jar gone, index entry present:** `AbstractCachedIndex.lookup` treats an entry whose file does
  not exist as no entry, removes it, and the lookup falls through to a download
  (`CachingModuleComponentRepository.ResolveAndCacheRepositoryAccess.resolveArtifact`). The
  failure, if the repository cannot be reached, is an `ArtifactResolveException`.

The clean-up that creates this state is `setup-gradle`'s, not Gradle's:
`CacheCleaner.forceCleanupFilesOlderThan` (gradle/actions `v5.0.2`) runs a dummy build whose init
script calls `downloadedResources.setRemoveUnusedEntriesOlderThan(cleanupTime)` with the job's
start time. Gradle's own clean-up (documentation, "Cache cleanup") only removes artifacts "that
haven't been used in over 30 days", scanned at most once every 24 hours. The metadata store gets
only `UnusedVersionsCacheCleanup` (whole old version directories), so descriptors and indexes
outlive their files (`WritableArtifactCacheLockingAccessCoordinator.createCleanupAction`).

### F3. The source behind "Problems writing to Binary store"

Evidence tier: established for the mechanics, unknown for what was thrown in the two runs.

- **Where.** `DefaultBinaryStore` (`ivyservice/resolveengine/store`) is the temporary file
  `gradle<digits>.bin` in the `.tmp` folder of Gradle's home, created by
  `ResolutionResultsStoreFactory.createBinaryStore` through `TemporaryFileProvider`. Each
  resolution of a configuration writes its resolved graph into it as it visits the graph, and
  reads it back later. `DefaultBinaryStore.write(WriteAction)` is the only place with this text:
  it runs the action on a Kryo encoder over a `FileOutputStream` and wraps any `Exception` as
  `RuntimeException("Problems writing to " + diagnose(), e)`, where `diagnose()` is the store's
  `toString` plus `(exist: <file.exists()>)`. The "(exist: true)" is a hint about the file, not a
  finding.
- **What runs inside the write.** The callers are `StreamingResolutionResultBuilder.start`,
  `visitNode` and `finish`, reached from `ResolutionExecutor.resolveGraph`. `visitNode` writes a
  component (`component.getResolveState().isAdHoc()`, `getSelectionReason()`,
  `graphElementStore.storeComponentReference`) and a node (`node.getResolveState()`,
  `getExternalVariant()`, every outgoing edge through `writeEdge`). All of these read graph
  objects that already exist. `writeEdge` throws `IllegalStateException("Edge ... has no target
  nodes.")` for an edge with neither a failure nor a target. `EdgeState.getFailure` can throw
  `IllegalStateException("Expected to find a selector with a failure but none was found")`.
  Fields hold `ComponentState`s that are already resolved (a node exists only after its component
  resolved), and `ComponentState.getResolveState` calls `resolve()` (the only network path in
  reach) only for a component that is neither resolved nor failed. No download is started inside
  the write.
- **Where a download happens instead.** During the traversal, before the write for that node:
  `DependencyGraphBuilder.maybeDownloadMetadataInParallel` queues
  `DownloadMetadataOperation`s only for components for which
  `isFetchingMetadataCheap` is false, which a cached description is not. With a warm cache the
  metadata work is therefore sequential and the graph is built in a fixed order.
- **Why the console leaves out the cause.** `BuildExceptionReporter` prints a failure through
  `ContextAwareExceptionHandler`. `findNearestContextual` walks a single-cause chain looking for
  an exception annotated `@Contextual` (or a `MultiCauseException`), prints that one and the
  contextual ones below it, and otherwise prints only "the direct cause of the last contextual
  cause". The wrapper `RuntimeException` is not contextual, so its message is printed and its own
  cause (the real exception) is not. Anything contextual in the chain would have been printed;
  `ModuleVersionResolveException`, `ArtifactResolveException` and `MetaDataParseException` are
  all `@Contextual`, which is how the five `429` runs (run 47276515951 and four others) show
  "Could not GET ... Received status code 429". The two "Binary store" failures show nothing
  below the wrapper, so the hidden exception is not one of those: not a download or parse
  failure. The documentation says stacktraces are printed "only in case of internal exceptions"
  unless `--stacktrace` is given, and the build error here is not treated as internal.
- **Same message upstream (issues in `gradle/gradle`).** The message has covered many unrelated
  causes since 2018 (#5437 and #7481 on IDE sync with composite builds, closed without a cause;
  #7701 a `NullPointerException` with dependency substitution). The recent ones:
  - #37192 (Gradle 9.4.1, closed, milestone 9.6.0 RC1): "IllegalStateException: No target
    component for edge", with the trace line `Problems writing to Binary store` over
    `EdgeState.getTargetComponentId`, and in a comment an edge from
    `org.jetbrains.kotlin:kotlin-gradle-plugins-bom:2.2.10` to `kotlin-gradle-plugin`. Fixed by
    PR #37788 ("Ensure constraints attach to replaced node").
  - #38151 (9.6.0 milestone, closed): "Edge ... has no target nodes." Fixed by PR #38158 (edges
    moved by a capability conflict and then retargeted).
  - #38361 (9.6.1, closed, milestone 9.7.0 RC1, "Problems loading the resolution results"): a
    stale replacement pointer after a capability conflict; PR #38522.
  - #36795 (open, `a:bug`): the message with a malformed version in `gradle.properties`; the
    maintainer's note is "Here the failure indicates we tried to serialize the resolution
    result, meaning Gradle considered it valid."
  - #36543 (closed for lack of feedback): "Corrupted state in resolution results", flaky on
    Windows, a data race suspected by a maintainer, no fix found.
  All three fixes are ancestors of `v9.8.0` (GitHub compare: `v9.8.0` is "ahead" of each commit).
  The same family of builds, a Kotlin Gradle plugin classpath whose metadata asks for a BOM and
  has version conflicts, is what the 2.4.20 plugin and this build have: the Ktor plugin asks for
  `kotlin-stdlib 2.3.21` and the Kotlin plugin brings 2.4.20; Dokka asks for
  `kotlinx-serialization-bom 1.6.0`. Whether this classpath contains a capability conflict (the
  trigger of the fixed bugs) was not established.
- **Newer than 9.8.0.** 9.9.4 (2026-12-10) is current. Commits after 9.8.0 touch the same graph
  builder: "Do not attach edges that failed substitution" (2026-10-02, `EdgeState`), "Fix false
  warning about unstable graph" (#39454, `SelectorState`; the issue reports that 9.8.0 and 9.8.1
  print a false warning), and a lazy, parallel resolution of optional artifacts. None names this
  message. Whether 9.9.x removes the failure was not tested.

What this establishes about the two runs: not the network; the two logs show the failure 2 to 4
seconds into resolving the root project's `classpath` (the plugin classpath) and nothing is
downloaded in that time. What was thrown is not recoverable from them.

### F4. The statistics of the restore

Evidence tier: established arithmetic on the numbers in the brief. Cold home: 53 passed, 5 failed
on a `429` (a different message), 0 "Binary store". Restored home: 84 passed, 2 "Binary store", 1
npm `504`. Both "Binary store" failures restored the same saved entry; in each run the other job
restored the same entry and passed. With 2 failures in 145 jobs and 87 of them restored, the
chance that both fall on the restored side by luck is (87/145)(86/144), about 0.36. The data
neither blames nor clears the restore. A warm home does change the code path (sequential,
cache-only metadata, F3), a cold one downloads in parallel, so the two populations are not the
same test.

### F5. `--offline`

Evidence tier: established (source at `v9.8.0` and documentation).

`StartParameter.isOffline` has three effects:

1. `ResolutionStrategyFactory.createCachePolicy` sets `CachePolicy.setOffline()`, so
   `DefaultCacheExpirationControl.applyOfflineRule` calls `useCachedResult()` for every module,
   artifact and version list, whatever its age and whether it records a hit or a miss.
2. `StartParameterResolutionOverride.overrideExternalResourceCachePolicy` returns
   `ageMillis -> false`, so a cached POM or module file is used without revalidating.
3. `OfflineModuleComponentRepository` swaps each repository's remote access for
   `FailedRemoteAccess`, which fails at once: "No cached version of %s available for offline
   mode.", "No cached version listing for %s available for offline mode.", "No cached version
   available for offline mode" (artifacts), and, for the raw connector, "No cached resource '%s'
   available for offline mode." The repository is not marked disabled, so in
   `RepositoryChainComponentMetaDataResolver.findBestMatch` a later repository's cached hit still
   wins and the failure is discarded ("Discarding resolve failure.").

Differences that matter for a first attempt on the network and a second with `--offline`:

- Sound as a second attempt for Gradle's own resolution: it can only succeed from the cache, and
  it passes in the one case where the online attempt fails with the network down although
  everything is stored: a repository ahead in the chain with no record (F1) is asked remotely
  online, and when that repository has been disabled by a connection failure and is not set to
  continue (`isRepositoryDisabled`, `isContinueOnConnectionFailure`) the search ends with
  `markFatalError` although a later repository has the module cached; offline it is skipped. That
  a connection failure disables the repository was not traced.
- It cannot download. A build that needs something new fails with a message that names the
  module or URL, which doubles as the list of what the home lacks.
- The Kotlin plugin forwards it: `KotlinNpmInstallTask.resolve` adds `--offline` to the yarn
  arguments when `project.gradle.startParameter.isOffline()` is true. The second attempt of the
  web build is then only as good as yarn's own cache.
- It does not touch the Gradle wrapper's download of the distribution.

### F6. The configuration cache

Evidence tier: established (Gradle documentation, `configuration_cache.adoc`).

The cache is not saved between runs, so every run is a miss ("Calculating task graph as no cached
configuration is available" appears in each log). "On a cache miss ... Gradle runs the
configuration phase as it would without the cache", and the plugin classpath is resolved during
it, as the two failing logs show. On a hit the configuration phase is skipped and the plugin
classpath is not resolved at all. Either way, no extra or earlier download is caused. The
documented "always-load" behaviour (the task graph is stored and read back before execution) is
the reason `Configuration cache entry stored.` is printed before the failure text in the two
logs; it says nothing about the failure.

### F7. How the Kotlin plugin 2.4.20 fetches Node.js and yarn

Evidence tier: established (source at `v2.4.20`).

- **Through Gradle repositories.** `NodeJsPluginApplier` registers `NodeJsSetupTask` with
  `it.configuration = ... project.configurations.detachedConfiguration(project.dependencies.create(ivyDependency))`.
  `AbstractSetupTask.dist` evaluates `configuration!!.get().files.single()`. While it does, the
  task adds `project.repositories.ivy { ... }` with the plugin's `downloadBaseUrl`, a pattern
  layout and `metadataSources { it.artifact() }`, restricted by `includeModule` to the one
  module, and removes the repository afterwards (`withUrlRepo`).
- **Coordinates and hosts.** Node.js: `org.nodejs:node:<version>:<name>-<arch>@tar.gz` from
  `https://nodejs.org/dist` (`BaseNodeJsEnvSpec.getIvyDependency`,
  `BaseNodeJsRootExtension.downloadBaseUrl`). yarn: `com.yarnpkg:yarn:<version>@tar.gz` from
  `https://github.com/yarnpkg/yarn/releases/download` (`BaseYarnRootEnvSpec`,
  `BaseYarnRootExtension`).
- **Kept in `modules-2`.** Being Gradle resolutions, the archives are stored in `files-2.1` and
  their descriptions in `metadata-2.107`, under the Ivy repository's id. They are restored with
  the rest, and the same F1 to F2 rules apply.
- **Unpacked elsewhere.** The folders are `~/.gradle/nodejs` (`installationDir`) and
  `~/.gradle/yarn` (`installationDirectory`), outside `caches`, which `setup-gradle` does not
  save by default ("By default, this is the 'caches' and 'notifications' directories"). So after a
  restore both are missing. `AbstractSetupTask.exec` then runs `extractWithUpToDate`, which finds
  no hash file ("no hash file ...") and extracts from the archive. That needs the archive and its
  description (cached, no request) but no network. If the archive was removed by the clean-up,
  the download is repeated from `nodejs.org` or `github.com`.
- **`--offline`.** It reaches yarn (F5).

Whether a restored run really skips the Node.js and yarn downloads was inferred from the source,
not observed: the logs hold no `--info` output for it.

### F8. The read-only dependency cache (`GRADLE_RO_DEP_CACHE`)

Evidence tier: established (documentation and source at `v9.8.0`); the feature is incubating.

- Layout: `$GRADLE_RO_DEP_CACHE/modules-2` must exist, else the cache is disabled with a warning
  (`DefaultArtifactCaches.validateReadOnlyCache`).
- Lookups: the job's own cache first, then the read-only one (`TwoStageModuleMetadataCache.get`,
  `TwoStageModuleArtifactCache.lookup`); "If a dependency is present in the read-only cache, it
  will not be downloaded"; a missing one is downloaded into the job's own cache. Writes to it are
  refused, and the "clear" of a stale index entry is a no-op (`ReadOnlyModuleArtifactCache.clear`).
- It is never cleaned. The seed must be a copy of `modules-2` of a compatible Gradle ("`metadata-2.107`
  for Gradle 8.11 and above"), without `*.lock` and `gc.properties`, and "You shouldn't use an
  existing Gradle installation cache as the read-only cache, because this directory may contain
  locks and may be modified by the seeding build."
- It changes neither the clean-up (a copy saved after the clean-up is as thin as the home) nor
  the graph-writing failure.

### F9. Printing the hidden cause next time

Evidence tier: established (documentation, source).

`--stacktrace` (or `-s`; the property `org.gradle.logging.stacktrace=all`) prints a truncated
stacktrace with the `Caused by:` chain on a failed build, which shows the exception wrapped by
the store. A build that passes prints nothing more, and a Gradle failure of this kind is
typically a trace of a few hundred lines, once. `--full-stacktrace` is longer and not needed. The
command line is the safer place: the property in `gradle.properties` also changes local runs.
A build scan would show it too, but needs an outside service. `--info` does not help; it adds
volume, not the cause.

## How comparable projects do it

- **Gradle's own advice for ephemeral CI** (`dependency_caching.adoc`, "Dealing with ephemeral
  builds", `v9.8.0`): copy `caches/modules-2` into each container, or mount it read-only with
  `GRADLE_RO_DEP_CACHE`; seed it from "one build which 'seeds' a Gradle dependency cache". It
  says nothing about outages and asks for a compatible Gradle version for seed and consumer.
- **`gradle/actions` `setup-gradle` v5.0.2:** saves `caches` and `notifications` (the
  `gradle-home-cache-includes` default, `GradleUserHomeCache.getCachePath`), splits the large
  parts into separate entries keyed by content (the logs show `gradle-dependencies-v1-<hash>`
  for `modules-*/files-*/*/*/*/*`, kept apart from the 4 MB `gradle-home-v1` entry, which by its
  size can hold the metadata but not the files), and before saving runs the clean-up that removes files not used by the job
  (`cache-cleanup: on-success`). This is the origin of the home that has descriptions without
  files.
- **Other Gradle builds hit the same message** (above): nobody in those threads found a download
  cause; each was a graph-state bug in Gradle that its team fixed and shipped in a minor release.
  The reporters' workaround in #37192 was a constraint at the root for the failing module.

## Pitfalls and regrets

- Reading "Problems writing to Binary store" as an I/O or network problem. It has been neither in
  any report found; the text is a wrapper and hides the cause by design (F3).
- Treating `--offline` as free. It turns on yarn's offline mode in the Kotlin plugin, and the
  second attempt hides every failure that is a real gap, behind a more precise message.
- Trusting that a restored home holds what every job needs. The clean-up keeps what the saving
  run used and deletes the rest; the survivors' descriptions make Gradle believe the rest is
  present until it looks for the jar.
- Expecting a "missing in this repository" record to expire. It does not for non-changing
  modules, so a module published late to a repository stays missing until the record is removed
  (`--refresh-dependencies` or a new home).
- A record gap: a repository earlier in the chain with no record for a module is asked first,
  and a connection failure there can end the resolution although a later repository has the
  module cached.
- Locks: Gradle's documentation says not to copy `*.lock` and `gc.properties`. Whether
  `setup-gradle` removes them was not checked (it has no default exclusion in `action.yml`).
- Believing a repeat of the build will not help: both runs' partner jobs passed with the same
  entry, so a second attempt would very likely have passed. That is a statement about these two
  runs, not a proof of the cause.

## Recommendation for this repository

1. **Rely on the restored home, and do not add `--offline` to the normal run.** The cache logic
   asks no repository for a stored fixed-version module, which is what a build whose
   dependencies were downloaded before needs, and the home is not what failed. Keep the three
   jobs on the default `setup-gradle` home; do not drop the restore because of the two failures.
2. **Make the saved home complete for all three jobs.** This is the part that decides whether a
   build passes with no repository in reach. The saving job (the deploy workflow's `build`) must
   touch what `ci.yml`'s `build` and `docs` need, or the clean-up must be switched off or
   shortened (its measure is "not used since this job began"). Dokka's generator classpath is the
   known gap by construction. This belongs to the "which entries serve which job" question and is
   only flagged here.
3. **Add `--stacktrace` to the three Gradle commands**, so the next "Binary store" failure
   prints the hidden exception. It costs nothing on a passing build and needs no account or host.
   If the stack trace names an `IllegalStateException` in `EdgeState` or `DependencyGraphBuilder`
   it is the same family as #37192/#38151 and the options are a rerun of the Gradle step (the
   failure is not stable between runs of the same entry) or a Gradle update.
4. **Use `--offline` only as a second attempt, and only for failures that are download
   failures.** Its worth here is the precise list of what is not stored and the immunity to a
   record gap; it cannot replace waiting and trying again for something new. For the web build it
   needs yarn's cache to be restored as well, or it will fail on the npm install. Whether it is
   worth its added step is for the design of the retry; the Gradle source says it is sound.
5. **Do not use the read-only cache** for this repository. It needs a seeded copy of a home that
   is saved and restored by a job of its own, is incubating, and neither repairs the clean-up's
   thinning nor the failure. A restored writable home with the stored descriptions is simpler.
6. **Do not exclude any part of the home from what is saved** on account of these failures:
   nothing in the saved home is shown to cause them.
7. **Trials to run on a runner, with a restored home and the repositories unreachable** (the
   outcomes below are what each result would prove):
   - *T1, no `--offline`, `--stacktrace`, repositories blocked.* Passes: everything the job needs
     is stored; a failure "Could not GET <url>" or "Could not resolve ..." lists exactly what the
     cleanup removed or never recorded (read the URLs; read the file types). A failure with
     "Binary store" and a stack trace settles the cause.
   - *T2, the same with `--offline`.* A pass proves the stored set is complete in Gradle's terms;
     "No cached version of X available for offline mode" names the gaps. A different outcome from
     T1 (T1 fails, T2 passes) shows a record gap.
   - *T3, delete every `*.pom` and `*.module` file under `files-2.1` from a restored home and
     repeat T1.* A pass refutes the first hypothesis for this build; "Could not GET ...pom" would
     confirm that Gradle needs it again and would name the module.
   - *T4, delete the jars of one module and repeat T1.* Confirms that a missing jar, not a missing
     POM, is the file Gradle asks for ("Could not download ...").
   - *T5, a loop of 150 or more fresh JVMs (for example `./gradlew help --stacktrace`, which
     resolves the plugin classpath) with the restored home and a second loop with an empty home.*
     At 2 in 87 a loop of 150 shows at least one failure with about 96 percent chance. The first
     failure's stack trace proves the cause; zero failures in 150 neither proves nor refutes it
     and argues for the rate being lower on the second kind of start.
   - Also record in T1: the file counts by type in `files-2.1` before and after a clean-up, the
     size of `module-versions.bin`, and whether the Node.js and yarn archives are present under
     `org.nodejs/node` and `com.yarnpkg/yarn`.

## Load-bearing claims

1. **The message is a wrapper that hides the cause.** `DefaultBinaryStore.write` at
   `v9.8.0`:
   > `throw new RuntimeException("Problems writing to " + diagnose(), e);`
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/store/DefaultBinaryStore.java
   (Gradle 9.8.0.)
2. **The console prints only contextual causes.** `ContextAwareExceptionHandler.visitContextual`:
   > `// Show the direct cause of the last contextual cause only`
   and `findNearestContextual`: "`// Not multicause, so at most one cause.`"
   https://github.com/gradle/gradle/blob/v9.8.0/subprojects/core/src/main/java/org/gradle/internal/buildevents/ContextAwareExceptionHandler.java
   (Gradle 9.8.0.)
3. **The write only serialises the built graph.** `StreamingResolutionResultBuilder.visitNode`:
   > `boolean adhoc = component.getResolveState().isAdHoc();`
   and `writeEdge`: "`throw new IllegalStateException("Edge " + edge + " has no target nodes.");`"
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/result/StreamingResolutionResultBuilder.java
   (Gradle 9.8.0.)
4. **Metadata of a non-changing module and missing records do not expire.**
   `DefaultCachePolicySpec`:
   > `def 'never expires missing module for non changing module'() {`
   and `DefaultCachePolicy`: the only module rule, `DEFAULT_CHANGING_MODULE_RULE`, is
   "`moduleCacheRuleFor(SECONDS_IN_DAY, TimeUnit.SECONDS)`", which `moduleCacheRuleFor` applies
   `if (moduleResolutionControl.isChanging())`.
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/test/groovy/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultCachePolicySpec.groovy
   and
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultCachePolicy.java
   (Gradle 9.8.0.)
5. **Missing artifacts, dynamic versions and changing modules last 24 hours.**
   `DefaultCachePolicy`:
   > `artifactResolutionControl.cacheFor(SECONDS_IN_DAY, TimeUnit.SECONDS);`
   under `DEFAULT_MISSING_ARTIFACT_RULE` (`if (artifactResolutionControl.getCachedResult() == null)`)
   and the documentation: "By default, Gradle caches these dependencies (including dynamic
   versions and changing modules) for 24 hours".
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/reference/dependency-management/dependency-management/dependency_caching.adoc
   (Gradle 9.8.0.)
6. **A cached POM is revalidated unless fetched in this build.**
   `DefaultExternalResourceCachePolicy.mustRefreshExternalResource`:
   > `return ageMillis != 0;`
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolutionstrategy/DefaultExternalResourceCachePolicy.java
   (Gradle 9.8.0.)
7. **A missing file of a cached artifact makes Gradle download it; a missing description makes
   it resolve again.** `AbstractCachedIndex.lookup`:
   > `} else if (found.isMissing() || found.getCachedFile().exists()) {`
   and `PersistentModuleMetadataCache.get`: "`// Descriptor file has been deleted - ignore the entry`".
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/internal/resource/cached/AbstractCachedIndex.java
   and
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/modulecache/PersistentModuleMetadataCache.java
   (Gradle 9.8.0.)
8. **A repository without a record is asked remotely at once.**
   `ComponentMetaDataResolveState.resolve`:
   > `// If unknown, try a remote search`
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/ComponentMetaDataResolveState.java
   (Gradle 9.8.0.)
9. **Metadata is downloaded in parallel only when it is not cached.**
   `DependencyGraphBuilder.maybeDownloadMetadataInParallel`:
   > `if (!componentMetaDataResolver.isFetchingMetadataCheap(targetComponent.getComponentId())) {`
   https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/resolveengine/graph/builder/DependencyGraphBuilder.java
   (Gradle 9.8.0.)
10. **`--offline` uses the cache whatever its age and fails remote access at once.**
    `StartParameterResolutionOverride`:
    > `return ageMillis -> false;`
    and `FailedRemoteAccess`: "`String.format("No cached version of %s available for offline mode.", moduleComponentIdentifier.getDisplayName())`"; the documentation: "The `--offline`
    command-line switch instructs Gradle to use dependency modules from the cache, regardless of
    whether they are due to be checked again."
    https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/ivyresolve/StartParameterResolutionOverride.java
    and the `dependency_caching.adoc` link in claim 5. (Gradle 9.8.0.)
11. **The Kotlin plugin forwards Gradle's `--offline` to yarn.** `KotlinNpmInstallTask.resolve`:
    > `if (isOffline) add("--offline")`
    https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/npm/tasks/KotlinNpmInstallTask.kt
    (Kotlin 2.4.20.)
12. **Node.js and yarn are resolved as artifacts through a temporary Ivy repository.**
    `AbstractSetupTask`:
    > `configuration!!.get().files.single().also {`
    with `project.repositories.ivy { repo ->` in `withUrlRepo`; `BaseYarnRootEnvSpec`:
    "`ivyDependency = "com.yarnpkg:yarn:${version.get()}@tar.gz",`"; `BaseNodeJsEnvSpec`:
    "`return "org.nodejs:node:$versionValue:$name-$architecture@$type"`".
    https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/js/AbstractSetupTask.kt
    https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/yarn/BaseYarnRootEnvSpec.kt
    https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/nodejs/BaseNodeJsEnvSpec.kt
    (Kotlin 2.4.20.)
13. **The unpacked Node.js folder is under the Gradle user home, outside `caches`.**
    `BaseNodeJsRootExtension`:
    > `var installationDir: File = gradleHome.resolve("nodejs")`
    https://github.com/JetBrains/kotlin/blob/v2.4.20/libraries/tools/kotlin-gradle-plugin/src/common/kotlin/org/jetbrains/kotlin/gradle/targets/web/nodejs/BaseNodeJsRootExtension.kt
    and `setup-gradle` saves only `caches` and `notifications` by default,
    `GradleUserHomeCache.getCachePath`: "By default, this is the 'caches' and 'notifications'
    directories,"
    https://github.com/gradle/actions/blob/v5.0.2/sources/src/caching/gradle-user-home-cache.ts
    (Kotlin 2.4.20; gradle/actions 5.0.2.)
14. **`setup-gradle` deletes files unused by the saving job, and leaves metadata.**
    `CacheCleaner.forceCleanupFilesOlderThan`:
    > `downloadedResources.setRemoveUnusedEntriesOlderThan(cleanupTime)`
    https://github.com/gradle/actions/blob/v5.0.2/sources/src/caching/cache-cleaner.ts
    and `WritableArtifactCacheLockingAccessCoordinator.createCleanupAction`, where only
    `UnusedVersionsCacheCleanup` is added for the metadata store directory.
    https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/WritableArtifactCacheLockingAccessCoordinator.java
    (gradle/actions 5.0.2; Gradle 9.8.0.)
15. **The read-only cache is read after the job's own cache and never written.**
    `TwoStageModuleMetadataCache.get`:
    > `CachedMetadata writeEntry = writableCache.get(key);`
    and the documentation: "If a dependency is present in the read-only cache, it will not be
    downloaded." and "NOTE: The shared read-only dependency cache is an incubating feature."
    https://github.com/gradle/gradle/blob/v9.8.0/platforms/software/dependency-management/src/main/java/org/gradle/api/internal/artifacts/ivyservice/modulecache/TwoStageModuleMetadataCache.java
    and the `dependency_caching.adoc` link in claim 5. (Gradle 9.8.0.)
16. **Configuration cache miss behaves as if there were no cache.** `configuration_cache.adoc`:
    > On a cache miss (the first build with the Configuration Cache enabled, or any build whose configuration inputs have changed), Gradle runs the configuration phase as it would without the cache:
    https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/optimizing-builds/configuration-cache/configuration_cache.adoc
    (Gradle 9.8.0.)
17. **Stacktraces are off by default for such errors; `--stacktrace` turns them on.**
    `logging.adoc`: "No stacktraces are printed to the console in case of a build error (e.g., a
    compile error). Only in case of internal exceptions will stacktraces be printed." and the row
    "`--stacktrace` or `-s` | `org.gradle.logging.stacktrace=all`".
    https://github.com/gradle/gradle/blob/v9.8.0/platforms/documentation/docs/src/docs/userguide/reference/runtime-configuration/logging.adoc
    (Gradle 9.8.0.)
18. **The same message has had plain `IllegalStateException`s behind it in 9.x, fixed before
    9.8.0.** Issue #37192, comment trace:
    > `Problems writing to Binary store in ~/.gradle/.tmp/gradle2055236464216405849.bin (exist: true)`
    > `Caused by: java.lang.IllegalStateException: No target component for edge 'org.jetbrains.kotlin:kotlin-gradle-plugins-bom:2.2.10' (apiElements) -> org.jetbrains.kotlin:kotlin-gradle-plugin:2.2.10`
    https://github.com/gradle/gradle/issues/37192 (closed, milestone 9.6.0 RC1); issue #38151:
    "`Problems writing to Binary store in /Users/jendrik/.gradle/.tmp/gradle4986786473702261583.bin (exist: true)`
    / `IllegalStateException: Edge 'org.slf4j:slf4j-bom:2.0.18' (platform-compile) -> dependency: org.slf4j:slf4j-log4j12:2.0.18, scope: Compile, optional: false has no target nodes.`"
    https://github.com/gradle/gradle/issues/38151 (closed, milestone 9.6.0 RC2); PR #38522:
    "This corrupted the resolution graph, surfacing as "Cannot find node index for target node"
    during result assembly, or as a graph-shape assertion failure when assertions are enabled."
    https://github.com/gradle/gradle/pull/38522 (merged 2026-07-15, base `release`); the open
    issue #36795 with the maintainers' note "Here the failure indicates we tried to serialize the
    resolution result, meaning Gradle considered it valid."
    https://github.com/gradle/gradle/issues/36795 (open, 2026-02-18). (Gradle 9.4 to 9.8.)
19. **The Kotlin plugin's metadata asks for the BOM.** `kotlin-gradle-plugin-2.4.20.module`:
    > `"module": "kotlin-gradle-plugins-bom",` ... `"requires": "2.4.20"`
    https://repo1.maven.org/maven2/org/jetbrains/kotlin/kotlin-gradle-plugin/2.4.20/kotlin-gradle-plugin-2.4.20.module
    (Kotlin 2.4.20.)
20. **Gradle 9.9.4 is current, v9.8.0 was published 2026-09-24.**
    https://services.gradle.org/versions/current: "`"version" : "9.9.4",`"; the release list of
    `gradle/gradle` ("v9.9.4 2026-12-10"). (2026-12-13.)

## Gaps

- **The cause of the two failures is not established.** Nothing in the two logs distinguishes an
  `IllegalStateException` of the graph builder from an I/O error on the temporary file or another
  plain exception. "A Gradle-internal graph-state defect" is the likely class (same message and
  Kotlin BOM in upstream traces, builder changed in 9.8, a false warning from the same code in
  9.8.0), but it is an inference. No public issue was found for 9.8.0 with this message.
- Whether this plugin classpath contains a capability conflict or other trigger of the fixed
  upstream bugs was not established. Neither was whether 9.9.x removes the failure.
- The hidden exception cannot be recovered from the logs; only a stack trace from a new failure
  (or a loop reproduction) settles it.
- "Every build with a restored home needs nothing but the home" is not proven for the `docs` job.
  That Dokka's generator artifacts are removed by the clean-up of the deploy job is an inference
  (the log gives only the count of 121 deleted files, not their names). Trial T1 shows it.
- The transitive POMs of the four plugins were not all read, so a dynamic version deeper in the
  plugin classpath is not excluded. T1's `module-versions.bin` check settles it.
- Whether the five init scripts that `setup-gradle` writes to `~/.gradle/init.d` (build result
  capture, dependency graph, Develocity injection) touch dependency resolution was not read; they
  are present in passing runs as well.
- Whether `setup-gradle` removes `*.lock` and `gc.properties` from the saved home was not
  checked.
- The behaviour of `yarn install --offline` with the saved caches belongs to the question on npm
  packages; only the forwarding of the flag is established here.
- How the Gradle wrapper behaves offline (it ignores `--offline`) and its restore were not
  examined.
