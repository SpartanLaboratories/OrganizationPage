# Consequences: a Java floor apart from the toolchain

What this change does to its surroundings and what it leaves behind. The design is in [`plan.md`](plan.md);
what was built and measured is in [`final-implementation.md`](final-implementation.md).

## Published artifacts

None changes and no version moves: nothing is published from this repository. The modules compile to the same
class files, and the site and the server jar carry what they carried before
([measurements](final-implementation.md#measurements)). What is new is a declaration: `shared`'s JVM variants
name Java 21 as the release they run on (`org.gradle.jvm.version`), which only `server` reads.

## Blast radius

- **The three JVM modules.** The build files of `shared`, `server` and `workflow-checks` each gain the plugin's
  line and lose `jvmToolchain(21)`. None of the modules' source files changes.
- **What `check` refuses.** `./gradlew check`, and `./gradlew build` with it, now fails on a compiled class or a
  runtime dependency above the floor, on a JVM variant that does not declare it, and when one of the three modules
  has lost the plugin's line. The case to expect is a dependency update: a library compiled for a Java above 21
  fails the build of its pull request, also when its metadata names no Java release and no test loads it. What a
  multi-release jar keeps for releases above 21 does not count.
- **CI and the deploy build.** Their commands stay and run more: `build-logic`'s 29 tests and the three guards.
  The deploy build therefore also stops, before staging, when one of these fails. No workflow file changes, and
  staging and approval are as they were. A change to `build-logic/` alone starts a deployment to staging, as any
  other build change does.
- **Every Gradle command compiles `build-logic` first,** a dry run included, because the modules take a plugin
  from it; once compiled it is up to date. A machine or a job with nothing stored downloads 45 files more,
  104.5 MB ([plan, section 9](plan.md#9-risks-and-edge-cases)).
- **The build downloads a second Kotlin Gradle plugin,** 2.4.10, beside the modules' own 2.4.20. Gradle
  9.8.0's `kotlin-dsl` brings it to compile `build-logic`, and no module can be configured without it. So when
  its download is refused, any Gradle command ends before anything is compiled, as a CI job does when Maven
  Central answers 429 (too many requests). CI's Gradle cache, which the [plan](plan.md#9-risks-and-edge-cases)
  counts on for these files, is written by the deploy build on `main` alone, so a run on a branch finds them
  there only once `main` has stored them. Trying a refused download again is part of
  [#59](https://github.com/SpartanLaboratories/OrganizationPage/issues/59), and storing the files part of
  [#60](https://github.com/SpartanLaboratories/OrganizationPage/issues/60). The second plugin goes when
  `build-logic/` does ([follow-ups](#follow-ups)).
- **The image build** compiles `build-logic` too, without its tests, and what a local build keeps in `.gradle`
  and `.kotlin` folders stays out of it at any depth. Neither is tried in an image
  ([known gaps](#known-gaps)).
- **Moving either release** starts in one file,
  `build-logic/src/main/kotlin/organizationpage.java-floor.gradle.kts`. The `Dockerfile` and the workflows name
  their own ([known gaps](#known-gaps)).
- **The API reference** does not change: `build-logic` is no part of it.
- **Other repositories.** None uses this one's modules.

## Adoption

The plugin replaces `jvmToolchain(21)`, the one Java release the build files named. All three uses of it go with
this change. `web` takes nothing from the plugin, because it has no JVM output.

Two things the build files share stay outside `build-logic/`, which holds the two releases and the guard alone:

- **The hook with Dokka's settings** stays in the root build file, because the root applies Dokka itself. A
  convention plugin for those settings remains a
  [follow-up of #7](../7-dokka-and-project-site/consequences.md#follow-ups), for when they outgrow the one hook.
- **The functions that add a task per test set** stay in the three modules, one in each. `build-logic` has one of
  its own for its tests.

## Sibling units

None: the issue is one unit.

## Neighbouring issues

- **[#54](https://github.com/SpartanLaboratories/OrganizationPage/issues/54)**, the system type and
  adoption state of each system. The organization's standard build system is SpartanLabsBuildFramework, and
  `build-logic/` stands in for it here until it covers the three modules. The repository is then to move onto it
  ([follow-ups](#follow-ups)), so the framework is not declined. The state
  [*intended*](https://github.com/SpartanLaboratories/.github/blob/main/policy/nomenclature/systems.md#adoption-states)
  is for a standard system below 1.0, and the framework is at 1.0.0, so if #54 records the build as well, it has to
  settle which state says this.
- **[#37](https://github.com/SpartanLaboratories/OrganizationPage/issues/37)**, JVM tests on JUnit 5.
  `build-logic`'s tests run on it from the start. The catalog gains JUnit 5.14.5 (`junit-bom`, `junit-jupiter`,
  `junit-platform-launcher`), which the modules' tests can take when they move.
- **[#34](https://github.com/SpartanLaboratories/OrganizationPage/issues/34)**, grouped imports. The new Kotlin
  files have theirs grouped, and no import of an existing file changes.
- **[#58](https://github.com/SpartanLaboratories/OrganizationPage/issues/58)**, the yarn lock file. It also
  changes the root `build.gradle.kts`, `workflow-checks/build.gradle.kts`, the README and the CHANGELOG, so the
  second of the two to land merges them. The comment it names at `workflow-checks/build.gradle.kts:23` is at line
  20 after this change. The new `.dockerignore` patterns do not leave the lock file out.
- **[#59](https://github.com/SpartanLaboratories/OrganizationPage/issues/59)**, one definition for the Gradle
  jobs. It probes and fetches with a dry run, and that reaches `build-logic`: from an empty Gradle home, a dry run
  of `build-logic`'s `check` fetched all that it and its tests need, and that `check` then passed with
  `--offline`. One sentence of [its design](../12-untracked-yarn-lock/architecture.md#62-the-gradle-job) no longer
  holds to the letter, that what is repeated holds no compile: a dry run now compiles `build-logic`. A repeated
  attempt finds it up to date. An error in its sources costs every attempt, as one in a build script does.
- **[#60](https://github.com/SpartanLaboratories/OrganizationPage/issues/60)**, the store of dependencies. Its
  design has [a test](../12-untracked-yarn-lock/architecture.md#64-the-workflow-checks) that every Gradle build
  file is among the files that decide a stored set, so `build-logic`'s join that list. The stored Gradle part,
  put at about 455 MB there, grows by the 104.5 MB above.
- **[SpartanLabsBuildFramework#73](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73)**
  and **[WebTools#131](https://github.com/SpartanLaboratories/WebTools/issues/131)**, the floor checks of two
  other repositories. Both leave out every class under `META-INF/versions/`, so they pass a class that is too
  new for the floor although the floor's own Java loads it. The guard here holds such a class to the floor.
  For this repository only the framework's matters, once its check replaces this one
  ([follow-ups](#follow-ups)).

## Follow-ups

1. **Move the three modules onto SpartanLabsBuildFramework.** This repository is to adopt the framework once
   it covers them ([plan, section 4](plan.md#4-non-goals)), and `build-logic/` holds the floor until then. The
   framework's
   [roadmap](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/blob/main/docs/plans/65-roadmap-after-1-0-0/architecture.md#103-what-waits-and-for-what)
   has each application's move filed as an issue in its own repository once SpartanLabsBuildFramework#67 has
   landed, so none is filed here now.

   **What it waits for.** The framework is at 1.0.0 and has a plugin for none of the three:

   | Module | Waits for |
   |---|---|
   | `shared` | the multiplatform library plugin, [SpartanLabsBuildFramework#15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15) (open) |
   | `server` | the conventions for a JVM application, [SpartanLabsBuildFramework#67](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67) (open) |
   | `workflow-checks` | what a module that holds only tests takes, which [SpartanLabsBuildFramework#71](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71) is to settle (open) |

   `web`, a Kotlin/JS front end, has no plugin there either. It takes nothing from `build-logic/`, so the floor
   does not wait for it.

   **What it replaces.** The names and the report's path are the framework's own already (`javaFloor`,
   `javaToolchain`, `verifyJavaFloor`), so the move is a swap:

   - `build-logic/` as a whole;
   - its `includeBuild` line in `settings.gradle.kts`, the line in the root's `build.gradle.kts` that puts its
     tests in `check`, and the plugin's line in the three modules. The line beside it in the root's `check`, which
     names the three guards, stays;
   - the catalog's entries for it, as far as #37 does not use the JUnit ones by then;
   - what the README says of `build-logic/`.

   **What it must keep:**

   - **The floor at 21.** The framework's default is 11, so each module has to set `javaFloor = 21`. Its default
     toolchain is 21 already.
   - **The guard.** The framework's `verifyJavaFloor` comes with its publishing plugin alone, and nothing here
     is published. SpartanLabsBuildFramework#67 names the Java floor and no check of it. A plain swap would
     therefore drop the guard: the modules would still compile to the floor, and nothing would check their
     dependencies or the releases they declare. The framework has two issues open for this:
     [SpartanLabsBuildFramework#71](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/71),
     the check of a module that is not published, and
     [SpartanLabsBuildFramework#73](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/73),
     the versioned classes that its check leaves out and this guard does not. Until both are done, the move
     keeps this guard. The line that names the three guards in the root's `check` fails the build when a
     module has none, so it has to outlast the move. Nothing is lost when `./gradlew check` still runs a
     `verifyJavaFloor` in each of the three modules and every report names Java 21.

   The framework brings its own Kotlin plugin, version 2.5.0 in its release 1.0.0. This build is at 2.4.20, so the
   move updates Kotlin as well, and `web` with it, since the build has one Kotlin version.

## Known gaps

- **The image build is not tried.** No workflow builds the image: CI builds the server jar, and the deployment
  builds and uploads the static site alone. So nothing shows that the image still builds with `build-logic/`
  in it, or that `.dockerignore`'s new patterns leave out what they should. The plan's
  [assumption](plan.md#3-assumptions), that the image build behaves as the same Gradle command does outside
  it, is neither confirmed nor refuted; that command builds the jar outside an image
  ([measurements](final-implementation.md#measurements)). `docker build -t organization-page .` on a machine
  with Docker settles it. Nothing that is deployed uses the image.
- **A new JVM module that never takes the plugin's line has no floor,** and no check notices, because the root's
  `check` names the three modules there are. The README says to add both.
- **Nothing fails if the root's `check` loses its own block.** `build-logic`'s tests would then no longer run in CI
  and the deploy build, and a module without its floor would go unnoticed. The three guards would still run, each
  in its own module's `check`. A check of the block would be one more line of the same kind, which could be lost
  the same way ([plan, section 9](plan.md#9-risks-and-edge-cases)).
- **The guard does not read dependencies that only tests use.** It reads each module's runtime class path, so
  everything `workflow-checks` declares is outside it. With floor and toolchain both at 21, a test that loads a
  class above the floor fails by itself. That stops being so once the toolchain moves above the floor.
- **Nothing ties the other places that name Java 21 to the two values.** The workflows and the `Dockerfile` name
  their own. A toolchain raised alone shows at once: the build fails wherever that JDK is missing. A floor raised
  above the image's Java does not: the server no longer starts in the image, and no check says so.
