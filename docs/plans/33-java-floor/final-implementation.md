# As built: a Java floor apart from the toolchain

## Deviations

- **The site is compared with a copy of the change that matches the baseline's copy, not with the working tree's build.**
  Differs from the plan's [section 12](plan.md#12-stages), S3, `output`, which compares the baseline's site with `build`'s
  and expects `web.js` alone to differ. Compared that way, `web.js.map` differs too: it records each source's path relative
  to the folder it was built in, and the text of each source with its line endings, and the baseline's copy has another
  folder depth and, in `Layout.kt`, other line endings than the working tree. Built from a copy at the same depth with the
  same line endings, the change gives the same 209 files but for `web.js`, which has the same size and the same characters,
  some interface lists in another order. The class files are compared as the plan says, with `build`'s.
- **`build-logic` has 29 tests, and six of the planned ones hold more than their row says.** Differs from the plan's
  [section 8](plan.md#8-test-plan), which counts 26, and from the tables of [section 6.11](plan.md#611-the-tests).
  The gating set has 3 tests, the integration set 23 and the deterministic set 3. Each case holds something that would
  otherwise break with every test passing:
  - `JavaFloorGuardTest`: `aModuleAtItsFloorPasses` and `aModuleAboveItsFloorFails` run the task's actions, as Gradle does,
    instead of calling `verify()`, and the first expects the report. They hold that `verify()` is the task's action: without
    one, the task is up to date and checks nothing.
  - `JavaFloorScanTest` (integration): `aVersionedClassIsLeftOutOnlyWhenItsReleaseIsAboveTheFloor` scans the same classes as
    a folder and as a jar, with a class in a package under each release folder and `module-info.class` directly under `22`.
    It holds that the rule for versioned classes is the same for both, and for a class in a package and outside one.
  - `VerifyJavaFloorTest`: `aDependencyThatIsMissingFails` is added. A folder of the module's own classes may be
    missing, but a missing entry of the runtime class path stops the guard with `cannot read` and its path.
  - `VerifyJavaFloorTest`: `everyFolderAndEveryDependencyIsChecked` is added. The class above the floor is in the first of
    two class folders, and in the first of two jars, and both are named: what a later one gives does not take the place of
    what an earlier one gave.
  - `VerifyJavaFloorTest`: `aRunThatCannotReadADependencyLeavesNoReportOfAnEarlierPass` is added. The report goes at the
    start of a run, so a run that stops at a missing jar leaves none either.
  - `VerifyJavaFloorTest`: `aModuleWithNothingToCheckFails` gives the guard a class folder that does not exist, instead of no
    folder, because the plugin always gives it folders. It holds that classes are counted, not folders.
  - `VerifyJavaFloorTest`: `aDependencyThatCannotBeReadFails` also expects the `ZipException` as the failure's cause, which
    [section 5.6](plan.md#56-failure-mutability-and-logging) promises.
  - `VerifyJavaFloorTest`: `gradleTracksAllItReadsAndWrites` also expects that the task declares no source files. With them
    declared, Gradle would skip the guard of a module that has none, and `no class to check` would never be reported.
