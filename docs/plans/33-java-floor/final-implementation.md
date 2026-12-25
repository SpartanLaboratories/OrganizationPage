# Final implementation: a Java floor apart from the toolchain

**Covers:** [SpartanLaboratories/OrganizationPage#33](https://github.com/SpartanLaboratories/OrganizationPage/issues/33),
"Set a Java floor apart from the toolchain".
**Plan:** [`plan.md`](plan.md). **Consequences:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `bbdd5d5`. **Version:** no bump; nothing is published, and `version` stays `0.1.0`.

## What was built

- **The shared build**, as [planned](plan.md#51-two-values-in-one-place): `build-logic/`, an included build with one
  convention plugin, `organizationpage.java-floor`. The plugin holds `javaFloor = 21` and `javaToolchain = 21` side by
  side. From them, `configureJavaReleases` sets a module's compilers and toolchain, the release its JVM variants
  declare, and its guard.
- **The guard**, as [planned](plan.md#54-the-guard): the task `verifyJavaFloor`, part of each module's `check`. It reads
  the module's compiled classes, its runtime dependencies and its JVM variants. It fails on a class above the floor, on
  a variant that declares another release or none, and when it finds no class or no variant to check.
- **The three modules**, as [planned](plan.md#68-the-three-modules): `shared`, `server` and `workflow-checks` each have
  the plugin's line and no `jvmToolchain(21)`.
- **The root's `check`**, as [planned](plan.md#69-buildgradlekts): it runs `build-logic`'s tests and names the guard of
  each of the three modules.
- **`.dockerignore`**, as [planned](plan.md#610-dockerignore): it leaves out `.gradle` and `.kotlin` folders at any
  depth.
- **The tests of `build-logic`**: 29, where the plan has 26 ([deviation 2](#deviations)).

The code of the build is the plan's. Its comments and KDoc differ from the plan's text ([deviation 3](#deviations)).

## Acceptance

| [Requirement](plan.md#1-requirements) | State |
|---|---|
| 1. The three modules have a Java floor of 21 | Met: the guard of each passes and names Java 21 |
| 2. The floor and the toolchain are two values side by side, and either moves without the other | Met: one file holds both, and the guards pass with either one moved alone. No build file has `jvmToolchain` any more |
| 3. The floor sets the compilers' releases, for main and test code | Met: `JavaReleasesTest` reads `jvmTarget`, `-Xjdk-release` and `--release` with a floor of 17 under a toolchain of 21, on a Kotlin/JVM module and on a multiplatform one |
| 4. The JVM variants declare the floor | Met: the guards read two variants of `shared`, three of `server` and two of `workflow-checks`, all at 21 |
| 5. `verifyJavaFloor` guards the floor in `check`, and its tests run in CI | Met: each way to fail has a test, and breaks made in the build itself fail `check`. CI's `./gradlew build` runs `build-logic`'s tests |
| 6. An included build with nothing else in it, one line in each module, the framework's names | Met: `build-logic/` holds the plugin, the function behind it, the guard with its scan, and their tests |
| 7. The README states which Java runs the server | Met: [*Requirements*](../../../README.md#requirements) has JDK 21 to build, and Java 21 or later to run the server jar |
| 8. The class files, the site and the server jar are unchanged, and the path through staging and approval is not weakened | Met: the comparisons below find one difference, the order of some lists in `web.js`. No workflow file changes |

## Measurements

| Check | Result |
|---|---|
| `./gradlew build :server:buildFatJar`, without the tests of `shared`, `server` and `workflow-checks` | Passes. It runs `build-logic`'s 29 tests and the three guards |
| Each test set of `build-logic` on its own | `gatingTest` 3 of 3, `integrationTest` 23 of 23, `deterministicTest` 3 of 3 |
| The guards' reports | The three lines the [plan](plan.md#54-the-guard) gives, with the same counts |
| `./gradlew verifyJavaFloor`, twice after that build | All three guards are up to date, and the second run reuses the configuration cache |
| `javaFloor = 17`, the toolchain still 21 | The guards pass and name Java 17. All 87 class files carry major version 61 |
| `javaToolchain = 23`, the floor still 21 | JDK 23 compiles, and the guards pass and name Java 21. All 87 class files carry major version 65 |
| `server` with a runtime jar that holds classes of Java 22, and `shared` with variants that declare 17 | `check --continue`, the modules' own tests left out, fails on these two guards and on nothing else. They name the class at the top of the jar, the one under `META-INF/versions/21/` and both variants, and not the one under `META-INF/versions/22/`. Neither leaves a report |
| The plugin's line taken out of one module, for each of the three | `check` fails before any module's task runs: `Task with name 'verifyJavaFloor' not found in project ':shared'`, and the same for `':server'` and `':workflow-checks'` |
| The class files, against the baseline's | All 87 are the same, byte for byte: 32 of `shared`, 46 of `server`, 9 of `workflow-checks` |
| The site, against the baseline's | The same 209 files, all equal but `web.js` ([deviation 1](#deviations)) |
| The server jar, against the baseline's | The same 12,987 files, all equal but the `web.js` in it |
| The server jar, run | On Java 21 and 23, `/api/health` and `/` answer 200. Java 17 refuses it: `UnsupportedClassVersionError`, class-file version 65.0 |
| The image's Gradle command, `./gradlew --no-daemon :server:buildFatJar`, run on JDK 21 without an image, in a copy that lacks what `.dockerignore` names | Builds the jar. `build-logic` is compiled, and its tests do not run. The image itself is [not tried](consequences.md#known-gaps) |
| `./gradlew dokkaGeneratePublicationHtml`, built afresh | Passes with no Dokka warning |

All were measured on Windows.

## Deviations

The first is about a check, the second about tests and the third about comments. The plan has no research files and no
architecture behind it, so each names the plan's own section.

1. **The site is compared with a copy of the change that matches the baseline's copy, not with the working tree's
   build.** Differs from the plan's [section 12](plan.md#12-stages), S3, `output`, which compares the baseline's site
   with `build`'s and expects `web.js` alone to differ. Compared that way, `web.js.map` differs too: it records each
   source's path relative to the folder it was built in, and the text of each source with its line endings, and the
   baseline's copy has another folder depth and, in `Layout.kt`, other line endings than the working tree. Built from a
   copy at the same depth with the same line endings, the change gives the same 209 files but for `web.js`, which has
   the same size and the same characters, some interface lists in another order. The class files are compared as the
   plan says, with `build`'s.
2. **`build-logic` has 29 tests, and six of the planned ones hold more than their row says.** Differs from the plan's
   [section 8](plan.md#8-test-plan), which counts 26, and from the tables of [section 6.11](plan.md#611-the-tests). The
   gating set has 3 tests, the integration set 23 and the deterministic set 3. Each case holds something that would
   otherwise break with every test passing:
   - `JavaFloorGuardTest`: `aModuleAtItsFloorPasses` and `aModuleAboveItsFloorFails` run the task's actions, as Gradle
     does, instead of calling `verify()`, and the first expects the report. They hold that `verify()` is the task's
     action: without one, the task is up to date and checks nothing.
   - `JavaFloorScanTest` (integration): `aVersionedClassIsLeftOutOnlyWhenItsReleaseIsAboveTheFloor` scans the same
     classes as a folder and as a jar, with a class in a package under each release folder and `module-info.class`
     directly under `22`. It holds that the rule for versioned classes is the same for both, and for a class in a
     package and outside one.
   - `VerifyJavaFloorTest`: `aDependencyThatIsMissingFails` is added. A folder of the module's own classes may be
     missing, but a missing entry of the runtime class path stops the guard with `cannot read` and its path.
   - `VerifyJavaFloorTest`: `everyFolderAndEveryDependencyIsChecked` is added. The class above the floor is in the first
     of two class folders, and in the first of two jars, and both are named: what a later one gives does not take the
     place of what an earlier one gave.
   - `VerifyJavaFloorTest`: `aRunThatCannotReadADependencyLeavesNoReportOfAnEarlierPass` is added. The report goes at
     the start of a run, so a run that stops at a missing jar leaves none either.
   - `VerifyJavaFloorTest`: `aModuleWithNothingToCheckFails` gives the guard a class folder that does not exist, instead
     of no folder, because the plugin always gives it folders. It holds that classes are counted, not folders.
   - `VerifyJavaFloorTest`: `aDependencyThatCannotBeReadFails` also expects the `ZipException` as the failure's cause,
     which [section 5.6](plan.md#56-failure-mutability-and-logging) promises.
   - `VerifyJavaFloorTest`: `gradleTracksAllItReadsAndWrites` also expects that the task declares no source files. With
     them declared, Gradle would skip the guard of a module that has none, and `no class to check` would never be
     reported.
3. **The comments and the KDoc are not the plan's text; the code is.** The plan's sections
   [6.5](plan.md#65-javareleaseskt), [6.6](plan.md#66-javafloorscankt), [6.7](plan.md#67-verifyjavafloorkt),
   [6.9](plan.md#69-buildgradlekts), [6.10](plan.md#610-dockerignore) and [6.11](plan.md#611-the-tests) give the
   comments word for word. As built, most of them say more: the order in which the guard reads classes, that it ignores
   a class file's minor version, everything it counts as a finding and which twenty it lists, the thread it runs on,
   that the toolchain's JDK has to be installed, and why `.dockerignore` matches at any depth. The regular expression in
   `JavaFloorScan.kt` has a `//language=RegExp` hint, which spreads it over four lines, and `VerifyJavaFloorTest.kt` is
   grouped with `//region`. One comment says less: the plan rewords the root build file's sentence on why the Dokka hook
   is there, and the build leaves it out, because the plan gives that reason ([section 4](plan.md#4-non-goals)). *Based
   on:* the organization's
   [documentation standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md#level-1-inline-documentation),
   which asks for a declaration's preconditions, for the format, order and thread of code that reads files, for the hint
   on a regular expression and for regions in a long file.
