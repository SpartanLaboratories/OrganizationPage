# Plan: set a Java floor apart from the toolchain

- **Covers:** SpartanLaboratories/OrganizationPage#33, "Set a Java floor apart from the toolchain".
- **Architecture:** none; one included build and one line in each JVM module.
- **Branch:** `feat/issue-33-java-floor`, cut from `main` at `bbdd5d5`.
- **Status:** planning only. The build's version (0.1.0) does not move: nothing is published from this repository.

## 1. Requirements

1. `shared`, `server` and `workflow-checks` have a Java floor of 21: the oldest Java release their compiled output runs on. The [Java floor policy](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md) has the floor set on its own, apart from the toolchain, with none below 11; a repository may set a higher one.
2. The floor and the toolchain's release, 21, are two separate values side by side in one place the three modules share, and either can move without the other. The three `jvmToolchain(21)` lines are gone.
3. The floor sets the Kotlin `jvmTarget` and `-Xjdk-release`, and the Java compiler's `--release`, for main and test code.
4. Each module's JVM variants declare the floor as `org.gradle.jvm.version` (Gradle's `TargetJvmVersion` attribute).
5. A task, `verifyJavaFloor`, guards the floor in `check`: a compiled class above it, a runtime dependency above it, or a variant that declares another release or none fails the build. The guard has tests of its own that run in CI.
6. The shared build is an included build, `build-logic/`, that holds the floor, the toolchain and the guard and nothing else, and each module takes it with one line. It uses the names and meanings of the organization's build framework, SpartanLabsBuildFramework (`javaFloor`, `javaToolchain`, `verifyJavaFloor`, the report `build/reports/java-floor/verifyJavaFloor.txt`), so moving onto the framework is a swap.
7. The README states which Java runs the server, apart from the JDK that builds it.
8. What the modules compile to, the site and the server jar are unchanged, and nothing in the path through staging and approval is weakened.

## 2. Current state

Baseline `bbdd5d5`.

- **The only Java release any Gradle file names is the toolchain's:** `shared/build.gradle.kts:8`, `server/build.gradle.kts:10`, `workflow-checks/build.gradle.kts:8`. Class files carry major version 65, Java 21's, only because the toolchain is 21. (A class file's major version is its Java release plus 44.)
- **Declared releases.** `server`'s and `workflow-checks`' variants already declare 21, because Gradle derives it from the Java compile task. `shared`'s JVM variants declare none, because the multiplatform plugin writes none. So the match of `server` to `shared` (`server/build.gradle.kts:24`) says nothing about Java today.
- **No check.** No task reads what the build produced for its Java release.
- **No JVM output.** `web` and the JavaScript side of `shared` have none.
- **What runs the server.** The server jar needs Java 21: Java 17 refuses it (`UnsupportedClassVersionError`, 65.0 against 61.0), Java 21 and 23 run it. The image builds on `eclipse-temurin:21-jdk` and runs on `eclipse-temurin:21-jre` (`Dockerfile:3`, `Dockerfile:8`). CI and the deploy build set up Java 21 (`.github/workflows/ci.yml:28` and `:56`, `.github/workflows/deploy-spaceship.yml:68`). The deployment publishes the static site alone, so today the jar runs only where someone starts it or the image.
- **Runtime dependencies.** `kotlin-logging-jvm` 8.0.7 has a `module-info.class` of Java 17 (major 61), logback 1.6.4 is Java 11's, and every other class is Java 8's or older, save those that multi-release jars keep for newer runtimes: 39 on `server`'s class path, in `META-INF/versions/9` and `11`, all Java 9's. A floor from 17 up passes them all; below 17 the guard would need an exception for that one file.
- **Gradle and the compiler.**
  - `-Xjdk-release` limits the Java API to the release, and the compiler refuses one that differs from `jvmTarget` ([compiler reference](https://kotlinlang.org/docs/compiler-reference.html#xjdk-release-version)).
  - `check` does not run an included build's `check` by itself: a root task has to depend on it ([composite builds](https://docs.gradle.org/9.8.0/userguide/composite_builds.html#included_build_task_dependencies)).
  - `org.gradle.jvm.version` is the attribute, and a consumer accepts a library of its own release or a lower one ([variant attributes](https://docs.gradle.org/9.8.0/userguide/variant_attributes.html#sec:jvm-default-attributes)).
  - Of a multi-release jar, a runtime loads the classes under `META-INF/versions/N/` for every N up to its own release ([JAR specification](https://docs.oracle.com/en/java/javase/21/docs/specs/jar/jar.html#multi-release-jar-files)). A class of major 66 (Java 22) under `versions/17` or `versions/21` stops Java 21 with an `UnsupportedClassVersionError`; under `versions/22` Java 21 never looks at it.
  - Without a toolchain resolver, which this build has not, Gradle does not download a missing JDK and fails ([toolchains](https://docs.gradle.org/9.8.0/userguide/toolchains.html#sec:provisioning)).
- **Versions.** Gradle 9.8.0 (its `kotlin-dsl` plugin is 6.7.6 and compiles with Kotlin 2.4.10), Kotlin 2.4.20. The configuration cache is on (`gradle.properties:4`).
- **The build framework** is at 1.0.0. It has no plugin for a multiplatform library (SpartanLaboratories/SpartanLabsBuildFramework#15, open), none for a JVM application (SpartanLaboratories/SpartanLabsBuildFramework#67, open), and none for a module that holds only tests. Its `verifyJavaFloor` comes with its publishing plugin alone (both SpartanLaboratories/SpartanLabsBuildFramework#71, open).

## 3. Assumptions

- The image build behaves as the same Gradle command does outside it. No CI job builds the image, so nothing here shows it. If this is false, only the image build is affected: the deployment does not use the image.

## 4. Non-goals

- Moving the modules onto SpartanLabsBuildFramework. This repository will move onto it once its plugins cover these modules (SpartanLaboratories/SpartanLabsBuildFramework#15, SpartanLaboratories/SpartanLabsBuildFramework#67 and SpartanLaboratories/SpartanLabsBuildFramework#71); until then `build-logic/` holds the floor. The move is a [follow-up](consequences.md#follow-ups).
- Any other convention in `build-logic/`: the Dokka hook stays in the root build file (the root applies Dokka itself), and the modules keep their own functions for the tasks of single test sets.
- `web` and the JavaScript side of `shared`: no JVM output, no floor.
- Publishing: nothing is published, and no version moves.
- A floor for `build-logic/` itself: it runs only inside Gradle, on the JDK that runs Gradle, and ships nothing.
- The 21 in the `Dockerfile` and in the workflows stays written there; no test run on another Java release is added to CI.
- The modules' existing tests stay on JUnit 4 (#37); only `build-logic/`'s new tests use JUnit 5.
- Grouping the imports of files this change does not touch (#34).
- Nothing under `.github/` changes.

## 5. Design

### 5.1 Two values in one place

The convention plugin `organizationpage.java-floor` holds `javaFloor = 21` and `javaToolchain = 21` and passes them to one function, `configureJavaReleases`.

- `javaFloor` is the oldest Java release the compiled output runs on.
- `javaToolchain` is the JDK release that compiles and tests the modules, whatever JDK runs Gradle. It is never below the floor.

**The floor is 21** because everything here builds and runs on Java 21 and nothing consumes the output on an older one. A floor of 17 or 11 would promise a Java no one uses, and below 17 the guard would need an exception for `kotlin-logging-jvm`'s `module-info.class`.

**The shared build is an included build,** `build-logic/`, which is where the organization's policy has a multiplatform library keep its shared build configuration ([convention plugins](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/multiplatform.md#convention-plugins)). It is this repository's own because the build framework has no plugin yet for any of the three modules (section 2). The other places for it do not fit:

- A hook in the root build file, as Dokka's is, would reach the modules without a line in each. But code in a build script can have no tests, and with floor and toolchain equal the build itself never shows the guard failing.
- `buildSrc` puts what it depends on on the class path of every build script. With the Kotlin plugin there, the root's versioned plugin requests fail; without it, `buildSrc` cannot set the compiler options.

### 5.2 What a module takes

One line in its `plugins` block:

```kotlin
    id("organizationpage.java-floor")
```

`configureJavaReleases` then sets, for the module:

- the toolchain that compiles and tests it;
- `--release` of every Java compilation;
- `jvmTarget` and `-Xjdk-release` of every Kotlin/JVM compilation;
- the declared release (5.3) and the guard (5.4).

It works in either order with the Kotlin plugin, on a Kotlin/JVM module and on the JVM target of a multiplatform module, whose other targets it leaves alone. The toolchain is set on Gradle's Java extension, which the Kotlin compilations and the test tasks follow, so `jvmToolchain` is not needed.

```mermaid
flowchart LR
    module["shared, server, workflow-checks"] --> plugin["organizationpage.java-floor"]
    plugin --> fn["configureJavaReleases"]
    fn --> compile["compile and test tasks"]
    fn --> variant["the release the JVM variants declare"]
    fn --> guard["verifyJavaFloor"]
    guard --> modulecheck["the module's check"]
    rootcheck["the root's check"] --> logic[":build-logic:check"]
    rootcheck --> guard
```

### 5.3 The declared release

On a Kotlin/JVM module, Gradle writes the floor on the variants from the Java compile task's `--release`. On a multiplatform module, the function sets the attribute on the JVM target. The effect: Gradle now matches `server`'s request against `shared`'s declaration.

### 5.4 The guard

`verifyJavaFloor` reads what the build produced, not the settings that should have produced it, because the compiler settings say nothing about a dependency or a variant. It reads:

- the module's compiled JVM classes, its tests' included, so `workflow-checks`, which holds only tests, is guarded by the same rule;
- the module's resolved runtime class path;
- the variants another project compiles against or runs with.

A variant must declare the floor itself: an older release would promise a Java the output does not run on, and a newer one would turn away a consumer that can use it.

**Classes for newer runtimes.** A class under `META-INF/versions/N/` is left out only when N is above the floor: a runtime of the floor's release never loads it, so it does not keep that runtime from using the jar. With N at the floor or below, that runtime does load it, and it is held to the floor like any other class. A class in a folder there whose name is no number is checked too. No jar here has one, and checking it can at worst stop the build without need.

**What counts as a pass.** A guard that finds no class of the module or no variant fails (`no class to check`, `no variant to check`). An empty runtime class path passes with a count of 0, because a module may have no dependency; that each module's own runtime class path is what the guard gets is held by a test ([section 8](#8-test-plan)). A floor below 11 is refused.

**When it runs.** The task is part of `check` and works with the configuration cache. All it reads is declared to Gradle as an input, the class folders with the tasks that fill them, and its report as its output. So it is up to date, or taken from the build cache, only when nothing it reads has changed.

A pass writes one line to `build/reports/java-floor/verifyJavaFloor.txt`. Measured on Gradle 9.8.0 with the change applied to the baseline:

- `shared`: `Java 21 floor (class-file major 65, org.gradle.jvm.version 21): 32 classes, 1394 runtime dependency classes, 2 variants`
- `server`: `Java 21 floor (class-file major 65, org.gradle.jvm.version 21): 46 classes, 12567 runtime dependency classes, 3 variants`
- `workflow-checks`: `Java 21 floor (class-file major 65, org.gradle.jvm.version 21): 9 classes, 1027 runtime dependency classes, 2 variants`

### 5.5 How the build reaches the shared build

The root's `check` depends on `:build-logic:check`.

It also names the `verifyJavaFloor` of `shared`, `server` and `workflow-checks` by path. Each of the three is in its own module's `check` already, so `./gradlew check` and `./gradlew build` run no task more for it. It is there for a module that loses the plugin's line: Gradle does not find the task it names, and the build fails before any of the modules' tasks runs. Without it, `server` or `workflow-checks` would then compile for whatever Java release runs Gradle, and the build would pass. The framework's task has the same name, so the line stays when the modules move onto it.

| Command | Who runs it | `build-logic`'s tests and the three guards |
|---|---|---|
| `./gradlew build :server:buildFatJar` | CI's `build` job (`.github/workflows/ci.yml:34`) | run |
| `./gradlew check :web:jsBrowserDistribution` | the deploy build (`.github/workflows/deploy-spaceship.yml:74`) | run |
| `./gradlew build`, `./gradlew check` | a developer | run |
| `./gradlew dokkaGeneratePublicationHtml` | CI's `docs` job (`.github/workflows/ci.yml:62`) | `build-logic` is only compiled |
| `./gradlew :server:buildFatJar` | the image build (`Dockerfile:6`) | `build-logic` is only compiled |
| `./gradlew :workflow-checks:test` | a developer | `build-logic` is only compiled |

The deploy workflow's push filter starts with `'**'` and excludes only `docs/**`, with two folders under it put back (`.github/workflows/deploy-spaceship.yml:24-28`; `DeployPushFilterTest` holds the list), so a change to `build-logic/` alone starts a deployment as any other build change does. Staging and approval are untouched: no workflow file changes, and the deploy build now stops before staging on two more things, a failing test of `build-logic` and a floor that is broken or missing.

### 5.6 Failure, mutability and logging

| Case | What happens |
|---|---|
| A root of the scan is missing or cannot be read | An expected failure: `JavaFloorScan.classFiles` returns `Result<FloorScan>`, and the task unwraps it into a `GradleException` with the cause |
| The floor is broken, or there is nothing to check | The task throws `VerificationException`, so Gradle treats it as a failed verification and `--continue` goes on |
| The floor is below 11 | The task throws `InvalidUserDataException` |
| A module has lost the plugin's line | Gradle cannot work out what the root's `check` depends on: `Task with name 'verifyJavaFloor' not found in project ':server'` |
| The toolchain is below the floor | The Kotlin compiler refuses it, for example `'-Xjdk-release=23' option is not supported by used JDK` |

All data types are immutable and the scan object has no state. The task runs on Gradle's worker thread and shares nothing. It logs nothing: a pass writes its line to the report, and a failure is the exception's message, which lists at most twenty findings.

Every declaration in `build-logic`'s main sources is `internal` or `private`. It is not a library and no consumer can reach it, so no stability tier applies.

## 6. File-by-file changes

New main and build files are given in full, changes to existing files as diffs against the baseline. New Kotlin files group their imports with region markers, as shown.

### 6.1 gradle/libs.versions.toml

```diff
@@ -7,6 +7,7 @@
 logback = "1.6.4"
 kotlin-logging = "8.0.7"
 dokka = "2.3.0"
+junit = "5.14.5"
 
 [libraries]
 kotlinx-serialization-json = { module = "org.jetbrains.kotlinx:kotlinx-serialization-json", version.ref = "kotlinx-serialization" }
@@ -29,6 +30,12 @@
 logback-classic = { module = "ch.qos.logback:logback-classic", version.ref = "logback" }
 kotlin-logging = { module = "io.github.oshai:kotlin-logging-jvm", version.ref = "kotlin-logging" }
 
+# What build-logic compiles against and tests with; no module depends on these.
+kotlin-gradle-plugin = { module = "org.jetbrains.kotlin:kotlin-gradle-plugin", version.ref = "kotlin" }
+junit-bom = { module = "org.junit:junit-bom", version.ref = "junit" }
+junit-jupiter = { module = "org.junit.jupiter:junit-jupiter" }
+junit-platform-launcher = { module = "org.junit.platform:junit-platform-launcher" }
+
 [plugins]
 kotlin-multiplatform = { id = "org.jetbrains.kotlin.multiplatform", version.ref = "kotlin" }
 kotlin-jvm = { id = "org.jetbrains.kotlin.jvm", version.ref = "kotlin" }
```

JUnit 5.14.5 is the version the build framework tests with. The four library entries are `build-logic`'s alone; #37 can use the JUnit ones.

### 6.2 settings.gradle.kts

```diff
@@ -1,6 +1,8 @@
 rootProject.name = "OrganizationPage"
 
 pluginManagement {
+    // build-logic: the build's own convention plugin and its tests; an included build, not a module
+    includeBuild("build-logic")
     repositories {
         gradlePluginPortal()
         mavenCentral()
```

### 6.3 build-logic/settings.gradle.kts and build-logic/build.gradle.kts

`build-logic/settings.gradle.kts` (new):

```kotlin
dependencyResolutionManagement {
    repositories {
        mavenCentral()
    }
    // The root build's catalog, so the Kotlin version is written once.
    versionCatalogs {
        create("libs") { from(files("../gradle/libs.versions.toml")) }
    }
}

rootProject.name = "build-logic"
```

`build-logic/build.gradle.kts` (new):

```kotlin
// The build's own convention plugin and its tests. The root build includes this build (settings.gradle.kts); it is
// never published, and no module has it on a runtime classpath.
plugins {
    `kotlin-dsl`
}

dependencies {
    // compileOnly: each module applies the Kotlin plugin itself, so this build puts no second copy on its class path.
    compileOnly(libs.kotlin.gradle.plugin)

    testImplementation(libs.kotlin.gradle.plugin)
    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly(libs.junit.platform.launcher)
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }

// One task per test set, by package; `test` runs every test.
fun registerSetTest(name: String, set: String) = tasks.register<Test>(name) {
    description = "Runs the $set tests of the build's convention plugin."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$set.*") }
}

registerSetTest("gatingTest", "gating")
registerSetTest("integrationTest", "integration")
registerSetTest("deterministicTest", "deterministic")
```

The Kotlin Gradle plugin is `compileOnly`: each module applies it itself, so `build-logic` puts no second copy on a module's class path. `kotlin-dsl` comes from the Gradle Plugin Portal, which the root's plugins already use. `build-logic/` has no `gradle.properties` or wrapper of its own: the root's wrapper runs it, also alone (`./gradlew -p build-logic check`). A test set has a task when it has tests, as in the modules, so there is none for the component set ([section 8](#8-test-plan)).

### 6.4 The convention plugin

`build-logic/src/main/kotlin/organizationpage.java-floor.gradle.kts` (new):

```kotlin
//region 1. Organization Internal
// 1.1 Spartan Laboratories
import com.spartanlaboratories.buildlogic.configureJavaReleases
//endregion

// The Java releases of every module that builds for the JVM. A module takes them with one line in its plugins block:
// id("organizationpage.java-floor"). The two values are apart, so either can move without the other.
configureJavaReleases(
    // The Java floor: the oldest Java release the compiled output runs on. The organization allows none below 11.
    javaFloor = 21,
    // The JDK release that compiles and tests the modules, whatever JDK runs Gradle. Never below the floor.
    javaToolchain = 21,
)
```

### 6.5 JavaReleases.kt

`build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt` (new):

```kotlin
package com.spartanlaboratories.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
import org.gradle.api.attributes.Category
import org.gradle.api.attributes.Usage
import org.gradle.api.attributes.java.TargetJvmVersion
import org.gradle.api.plugins.JavaPluginExtension
import org.gradle.api.tasks.compile.JavaCompile
import org.gradle.jvm.toolchain.JavaLanguageVersion
import org.gradle.kotlin.dsl.configure
import org.gradle.kotlin.dsl.register
import org.gradle.kotlin.dsl.withType
import org.jetbrains.kotlin.gradle.dsl.JvmTarget
import org.jetbrains.kotlin.gradle.dsl.KotlinJvmProjectExtension
import org.jetbrains.kotlin.gradle.dsl.KotlinMultiplatformExtension
import org.jetbrains.kotlin.gradle.plugin.KotlinTarget
import org.jetbrains.kotlin.gradle.targets.jvm.KotlinJvmTarget
import org.jetbrains.kotlin.gradle.tasks.KotlinJvmCompile
//endregion

/**
 * Sets the two Java releases of a module and guards the floor.
 *
 * Every Java and Kotlin/JVM compilation of the module, its tests' included, runs on [javaToolchain], writes class files
 * of [javaFloor] and sees [javaFloor]'s Java API alone; the tests run on [javaToolchain] too. The module's JVM variants
 * declare [javaFloor] as `org.gradle.jvm.version`, and its `check` runs `verifyJavaFloor` ([VerifyJavaFloor]).
 *
 * It works on a Kotlin/JVM module and on a multiplatform one, called before or after the Kotlin plugin is applied, and
 * leaves a multiplatform module's other targets as they are.
 *
 * @param javaFloor the oldest Java release the module's compiled output runs on, such as 21.
 * @param javaToolchain the JDK release that compiles and tests the module, such as 21. The Kotlin compiler refuses one
 *   below [javaFloor].
 */
internal fun Project.configureJavaReleases(javaFloor: Int, javaToolchain: Int) {
    //region the releases
    pluginManager.withPlugin("java-base") {
        extensions.configure<JavaPluginExtension> {
            toolchain.languageVersion.set(JavaLanguageVersion.of(javaToolchain))
        }
    }
    // Gradle also declares this release on a Kotlin/JVM module's variants, whether the module has Java source or not.
    tasks.withType<JavaCompile>().configureEach { options.release.set(javaFloor) }
    tasks.withType<KotlinJvmCompile>().configureEach {
        compilerOptions {
            jvmTarget.set(JvmTarget.fromTarget(javaFloor.toString()))
            // Limits the Java API to the floor's. The compiler refuses a release other than jvmTarget.
            freeCompilerArgs.add("-Xjdk-release=$javaFloor")
        }
    }
    //endregion

    //region the guard
    val verifyJavaFloor = tasks.register<VerifyJavaFloor>("verifyJavaFloor") {
        group = "verification"
        description = "Fails when a class or dependency is above the Java floor, or a JVM variant does not declare it."
        this.javaFloor.set(javaFloor)
        variants.set(provider { libraryVariants() })
        report.set(layout.buildDirectory.file("reports/java-floor/verifyJavaFloor.txt"))
    }
    pluginManager.withPlugin("lifecycle-base") { tasks.named("check") { dependsOn(verifyJavaFloor) } }

    fun guard(target: KotlinTarget, runtimeClasspath: String) = verifyJavaFloor.configure {
        classes.from(provider { target.compilations.map { it.output.classesDirs } })
        this.runtimeClasspath.from(configurations.named(runtimeClasspath))
    }
    pluginManager.withPlugin("org.jetbrains.kotlin.jvm") {
        extensions.configure<KotlinJvmProjectExtension> { guard(target, "runtimeClasspath") }
    }
    pluginManager.withPlugin("org.jetbrains.kotlin.multiplatform") {
        extensions.configure<KotlinMultiplatformExtension> {
            targets.withType<KotlinJvmTarget>().configureEach {
                // The Kotlin plugin declares no release on a multiplatform module's JVM variants by itself.
                attributes.attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, javaFloor)
                guard(this, "${name}RuntimeClasspath")
            }
        }
    }
    //endregion
}

// The variants another project compiles against or runs with. A sources or documentation variant holds no class file.
private fun Project.libraryVariants(): List<LibraryVariant> = configurations
    .filter { it.isCanBeConsumed }
    .filter { it.attributes.getAttribute(Usage.USAGE_ATTRIBUTE)?.name in setOf(Usage.JAVA_API, Usage.JAVA_RUNTIME) }
    .filter { it.attributes.getAttribute(Category.CATEGORY_ATTRIBUTE)?.name != Category.DOCUMENTATION }
    .map { LibraryVariant(it.name, it.attributes.getAttribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE)) }
```

### 6.6 JavaFloorScan.kt

`build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaFloorScan.kt` (new):

```kotlin
package com.spartanlaboratories.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.io.FileNotFoundException
import java.io.InputStream
import java.io.Serializable
import java.nio.ByteBuffer
import java.util.zip.ZipFile
//endregion

/**
 * A variant of a module that another project compiles against or runs with, as the Java-floor check reads it.
 * Immutable. Serializable, because Gradle stores the inputs of a task between builds.
 *
 * @property name the variant's name, such as `apiElements`.
 * @property javaRelease the Java release it declares as `org.gradle.jvm.version`, or `null` when it declares none.
 */
internal data class LibraryVariant(val name: String, val javaRelease: Int?) : Serializable

/**
 * What a scan looked at and what it found. Immutable: [plus] returns a new scan.
 *
 * @property checked how many classes or variants the scan examined.
 * @property violations one line for each that breaks the floor; empty when everything holds to it.
 */
internal data class FloorScan(val checked: Int, val violations: List<String>) {
    /**
     * This scan and another together.
     *
     * @param other the other scan.
     * @return a new scan with both counts added, and this scan's violations followed by [other]'s.
     */
    operator fun plus(other: FloorScan): FloorScan = FloorScan(checked + other.checked, violations + other.violations)

    companion object {
        /** A scan that examined nothing and found nothing. */
        val EMPTY: FloorScan = FloorScan(0, emptyList())
    }
}

/**
 * The scans of the Java-floor check. They touch no Gradle type, run on the caller's thread and keep no state between
 * calls.
 */
internal object JavaFloorScan {
    /** The four bytes every class file starts with. */
    private const val CLASS_MAGIC = 0xCAFEBABE.toInt()
    private const val HEADER_BYTES = 8

    /** A class file's major version is the Java release it was compiled for plus this. */
    private const val MAJOR_OFFSET = 44

    /** The path of a class a multi-release jar keeps for one Java release and later ones; the group is that release. */
    private val VERSIONED = Regex("""META-INF/versions/(\d+)/.*""")

    /**
     * The class-file major version of a Java release.
     *
     * @param javaRelease the Java release, such as 21.
     * @return its class-file major version, such as 65.
     */
    fun classFileMajor(javaRelease: Int): Int = javaRelease + MAJOR_OFFSET

    /**
     * Checks the class-file version of every class of a jar or a folder, from the first eight bytes of each. A class
     * under `META-INF/versions/N/` is left out when N is above [javaFloor], because a runtime of the floor's release
     * never loads it.
     *
     * @param root a jar, or a folder of class files.
     * @param javaFloor the Java release no class may be above.
     * @return the scan, with a violation for each class above [javaFloor] or without a class file's header; or a
     *   failure when [root] does not exist or cannot be read.
     */
    fun classFiles(root: File, javaFloor: Int): Result<FloorScan> = runCatching {
        val headers = when {
            root.isDirectory -> folderHeaders(root, javaFloor)
            root.isFile -> jarHeaders(root, javaFloor)
            else -> throw FileNotFoundException("$root does not exist")
        }
        FloorScan(
            checked = headers.size,
            violations = headers.mapNotNull { (path, header) -> violation("${root.name}!$path", header, javaFloor) },
        )
    }

    /**
     * Checks the Java release each variant declares.
     *
     * @param variants the module's JVM library variants.
     * @param javaFloor the Java release each variant must declare.
     * @return the scan, with a violation for each variant that declares another release or none.
     */
    fun variants(variants: List<LibraryVariant>, javaFloor: Int): FloorScan = FloorScan(
        checked = variants.size,
        violations = variants.filter { it.javaRelease != javaFloor }.map {
            "variant '${it.name}' declares org.gradle.jvm.version ${it.javaRelease ?: "nothing"}, not $javaFloor"
        },
    )

    //region reading class files
    private fun isCheckedClass(path: String, javaFloor: Int): Boolean {
        val release = VERSIONED.matchEntire(path)?.groupValues?.get(1)?.toIntOrNull()
        return path.endsWith(".class") && (release == null || release <= javaFloor)
    }

    private fun folderHeaders(folder: File, javaFloor: Int): List<Pair<String, ByteArray>> = folder.walkTopDown()
        .filter { it.isFile }
        .map { it.relativeTo(folder).invariantSeparatorsPath to it }
        .filter { (path, _) -> isCheckedClass(path, javaFloor) }
        .map { (path, file) -> path to file.inputStream().use(::header) }
        .toList()

    private fun jarHeaders(jar: File, javaFloor: Int): List<Pair<String, ByteArray>> = ZipFile(jar).use { zip ->
        zip.entries().asSequence()
            .filter { isCheckedClass(it.name, javaFloor) }
            .map { entry -> entry.name to zip.getInputStream(entry).use(::header) }
            .toList()
    }

    private fun header(classFile: InputStream): ByteArray = classFile.readNBytes(HEADER_BYTES)

    private fun violation(location: String, header: ByteArray, javaFloor: Int): String? {
        // Big-endian: the magic number in four bytes, then the minor and the major version in two bytes each.
        val fields = ByteBuffer.wrap(header)
        if (header.size < HEADER_BYTES || fields.getInt() != CLASS_MAGIC) return "$location: not a class file"
        val major = fields.getInt() and 0xFFFF
        val highest = classFileMajor(javaFloor)
        return if (major <= highest) null
        else "$location: class-file major $major (Java ${major - MAJOR_OFFSET}), above $highest (Java $javaFloor)"
    }
    //endregion
}
```

### 6.7 VerifyJavaFloor.kt

`build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/VerifyJavaFloor.kt` (new):

```kotlin
package com.spartanlaboratories.buildlogic

//region 2. Intended Function
import org.gradle.api.DefaultTask
import org.gradle.api.GradleException
import org.gradle.api.InvalidUserDataException
import org.gradle.api.file.ConfigurableFileCollection
import org.gradle.api.file.RegularFileProperty
import org.gradle.api.provider.ListProperty
import org.gradle.api.provider.Property
import org.gradle.api.tasks.CacheableTask
import org.gradle.api.tasks.Classpath
import org.gradle.api.tasks.Input
import org.gradle.api.tasks.OutputFile
import org.gradle.api.tasks.TaskAction
import org.gradle.api.tasks.VerificationException
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

/**
 * The task `verifyJavaFloor`: fails when the module is not at its Java floor.
 *
 * It reads what the build produced, not the compiler settings that should have produced it. It fails when a class of
 * [classes] or of [runtimeClasspath] is above the floor's class-file major version, save one under
 * `META-INF/versions/N/` with N above the floor; when a variant of [variants] declares an `org.gradle.jvm.version`
 * other than the floor, or none; and when there is no class in [classes] or no variant to check.
 *
 * It deletes [report] at the start of each run, so a failing run leaves none, and writes one line to it when it passes.
 */
@CacheableTask
internal abstract class VerifyJavaFloor : DefaultTask() {
    /** The oldest Java release the module's compiled output runs on; 11 or later. */
    @get:Input
    abstract val javaFloor: Property<Int>

    /** The folders of the module's compiled JVM classes, its tests' included. One that does not exist is skipped. */
    @get:Classpath
    abstract val classes: ConfigurableFileCollection

    /** The module's resolved runtime classpath: the jars and folders it runs with. */
    @get:Classpath
    abstract val runtimeClasspath: ConfigurableFileCollection

    /** The variants of the module that another project compiles against or runs with. */
    @get:Input
    abstract val variants: ListProperty<LibraryVariant>

    /** The line written when the module holds to its floor. */
    @get:OutputFile
    abstract val report: RegularFileProperty

    /**
     * Runs the check and writes [report].
     *
     * @throws InvalidUserDataException when [javaFloor] is below 11.
     * @throws VerificationException listing the findings when the module breaks its floor or has nothing to check.
     * @throws GradleException when an input cannot be read.
     */
    @TaskAction
    fun verify() {
        val reportFile = report.get().asFile
        reportFile.delete()
        val floor = javaFloor.get()
        if (floor < OLDEST_JAVA_FLOOR) {
            throw InvalidUserDataException(
                "$path: the Java floor is $floor, and the organization allows none below $OLDEST_JAVA_FLOOR",
            )
        }

        // A compilation with no Java source has no folder of Java classes.
        val own = scan(classes.filter(File::exists), floor)
        val dependencies = scan(runtimeClasspath, floor)
        val offered = JavaFloorScan.variants(variants.get(), floor)
        val findings = own.violations + dependencies.violations + offered.violations + listOfNotNull(
            "no class to check".takeIf { own.checked == 0 },
            "no variant to check".takeIf { offered.checked == 0 },
        )
        val major = JavaFloorScan.classFileMajor(floor)
        val held = "Java $floor floor (class-file major $major, org.gradle.jvm.version $floor)"
        if (findings.isNotEmpty()) {
            throw VerificationException("$path: the module breaks its $held:${listed(findings)}")
        }

        reportFile.parentFile.mkdirs()
        reportFile.writeText(
            "$held: ${own.checked} classes, ${dependencies.checked} runtime dependency classes, " +
                "${offered.checked} variants\n",
        )
    }

    private fun scan(roots: Iterable<File>, floor: Int): FloorScan = roots
        .map { root ->
            JavaFloorScan.classFiles(root, floor).getOrElse { throw GradleException("$path: cannot read $root", it) }
        }
        .fold(FloorScan.EMPTY, FloorScan::plus)

    // A floor broken by the build's own settings breaks for every class, so the list stops at twenty.
    private fun listed(findings: List<String>): String = findings.joinToString(
        separator = "",
        limit = MAX_LISTED,
        truncated = "\n  - and ${findings.size - MAX_LISTED} more",
    ) { "\n  - $it" }

    private companion object {
        /** The organization's lowest Java floor. */
        const val OLDEST_JAVA_FLOOR = 11

        /** How many findings a failure lists before it counts the rest. */
        const val MAX_LISTED = 20
    }
}
```

### 6.8 The three modules

The plugin line goes first in `plugins { }`, and `jvmToolchain(21)` goes. In `server` and `workflow-checks` the whole `kotlin { }` block goes with it. Nothing else in the three files changes.

`shared/build.gradle.kts`:

```diff
@@ -1,12 +1,11 @@
 plugins {
+    id("organizationpage.java-floor")
     alias(libs.plugins.dokka)
     alias(libs.plugins.kotlin.multiplatform)
     alias(libs.plugins.kotlin.serialization)
 }
 
 kotlin {
-    jvmToolchain(21)
-
     jvm()
     js {
         // Browser for the web module to consume; tests run on Node so CI needs no browser.
```

`server/build.gradle.kts`:

```diff
@@ -1,13 +1,10 @@
 plugins {
+    id("organizationpage.java-floor")
     alias(libs.plugins.dokka)
     alias(libs.plugins.kotlin.jvm)
     alias(libs.plugins.kotlin.serialization)
     alias(libs.plugins.ktor)
     application
-}
-
-kotlin {
-    jvmToolchain(21)
 }
 
 application {
```

`workflow-checks/build.gradle.kts`:

```diff
@@ -1,11 +1,8 @@
 // Tests of the GitHub Actions workflows. This module holds only tests: they need none of the
 // site's build, and they are the deployment workflows' regression guard.
 plugins {
+    id("organizationpage.java-floor")
     alias(libs.plugins.kotlin.jvm)
-}
-
-kotlin {
-    jvmToolchain(21)
 }
 
 dependencies {
```

### 6.9 build.gradle.kts

One sentence of the Dokka hook's comment changes, and the root's `check` gains its block (5.5).

```diff
@@ -25,7 +25,7 @@
 
 // One place for what every Dokka configuration must carry, the root aggregate and each module alike:
 // each module renders its own pages with its own configuration, and the root block styles only the
-// aggregate index. The build has no convention plugin, so the hook lives here.
+// aggregate index. The root applies Dokka itself, so the hook lives here and not in build-logic.
 //  - failOnWarning: without it a broken KDoc link is only a warning and the build passes.
 //  - reportUndocumented is left at its default (off): many existing public declarations carry no KDoc yet.
 allprojects {
@@ -50,3 +50,11 @@
         builtBy(tasks.named("dokkaGeneratePublicationHtml"))
     }
 }
+
+// `check` does not reach an included build by itself: this runs build-logic's tests with every other test, in
+// `./gradlew build` and `./gradlew check` alike. It names the guard of each JVM module as well, so a module that has
+// lost its Java floor fails the build.
+tasks.check {
+    dependsOn(gradle.includedBuild("build-logic").task(":check"))
+    dependsOn(":shared:verifyJavaFloor", ":server:verifyJavaFloor", ":workflow-checks:verifyJavaFloor")
+}
```

### 6.10 .dockerignore

```diff
@@ -1,5 +1,5 @@
 .git
 .github
-.gradle
-.kotlin
+**/.gradle
+**/.kotlin
 **/build
```

A local build now also leaves `build-logic/.gradle` and `build-logic/.kotlin`, and the patterns as they are match the root's folders alone, so the image build would copy a local build's state. `**/build` in the same file already has this form. `.gitignore` already matches at any depth and does not change.

### 6.11 The tests

The test sources go under `build-logic/src/test/kotlin/com/spartanlaboratories/testing/`, the shared helpers in `testing/support/buildlogic/`, as `workflow-checks` keeps its own in `testing/support/workflows/`. The test classes use `kotlin.test`'s `Test` and assertions and JUnit's `@TempDir`. The tests rest on three facts:

- The class files they write are headers of eight bytes, which is all the scan reads.
- `ProjectBuilder` with a Gradle user home inside the test's temporary folder keeps the machine's own out of it and downloads nothing.
- The integration tests look at the class path configuration the guard was given and never resolve it: resolving would need a repository and, on Windows, leaves files open that JUnit then cannot delete.

In `build-logic`'s code a `Project.apply { }` is Gradle's `apply(Action)`, so the helper that changes a project and returns it uses `also`.

#### Support files

`testing/support/buildlogic/ClassFiles.kt`:

```kotlin
package com.spartanlaboratories.testing.support.buildlogic

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
import java.nio.ByteBuffer
import java.util.zip.ZipEntry
import java.util.zip.ZipOutputStream
//endregion

/**
 * The eight-byte header of a class file, which is all of it the Java-floor check reads.
 *
 * @param major the class-file major version, such as 65 for Java 21.
 * @param minor the minor version, such as 65535 for a class that uses preview features.
 * @return the magic number, [minor] and [major], big-endian.
 */
internal fun classHeader(major: Int, minor: Int = 0): ByteArray =
    ByteBuffer.allocate(8).putInt(0xCAFEBABE.toInt()).putShort(minor.toShort()).putShort(major.toShort()).array()

/**
 * Writes files into this folder, creating it and the folders of each path.
 *
 * @param files each file's path in the folder and its bytes.
 * @return this folder.
 */
internal fun File.withFiles(vararg files: Pair<String, ByteArray>): File = apply {
    files.forEach { (path, bytes) -> resolve(path).apply { parentFile.mkdirs() }.writeBytes(bytes) }
}

/**
 * Writes this file as a jar, creating its folder.
 *
 * @param entries each entry's path in the jar and its bytes.
 * @return this file.
 */
internal fun File.asJar(vararg entries: Pair<String, ByteArray>): File = apply {
    parentFile.mkdirs()
    ZipOutputStream(outputStream()).use { zip ->
        entries.forEach { (path, bytes) ->
            zip.putNextEntry(ZipEntry(path))
            zip.write(bytes)
        }
    }
}
```

`testing/support/buildlogic/InMemoryProject.kt`:

```kotlin
package com.spartanlaboratories.testing.support.buildlogic

//region 2. Intended Function
import org.gradle.api.Project
//endregion

//region 3. Utility / Catch-all
// 3.1 Java Standard library
import java.io.File
//endregion

//region 4. Programming Infrastructure and Support
// 4.3 Testing
import org.gradle.testfixtures.ProjectBuilder
//endregion

/**
 * A Gradle project that exists only in the test's JVM: plugins and tasks work on it, but no task runs on its own.
 *
 * It has no repository, so a test cannot resolve a dependency, and nothing is downloaded.
 *
 * @param directory a folder of the test's own. The project sits in it, and so does the Gradle user home it uses, so the
 *   machine's own is never read or written.
 * @param plugins the ids of plugins of the test's class path, applied in this order.
 * @return the project.
 */
internal fun inMemoryProject(directory: File, vararg plugins: String): Project = ProjectBuilder.builder()
    .withProjectDir(directory.resolve("project").apply(File::mkdirs))
    .withGradleUserHomeDir(directory.resolve("home"))
    .build()
    .also { project -> plugins.forEach(project.pluginManager::apply) }
```

#### JavaFloorGuardTest (gating)

`testing/gating/buildlogic/JavaFloorGuardTest.kt`. Class KDoc and fixture:

```kotlin
/**
 * What the shared build exists for: one line puts a module under the guard, which passes a module at its floor and
 * fails one above it. Every module is compiled at the floor, so the build itself never shows the failing one.
 */
```

```kotlin
    @TempDir lateinit var directory: File

    private fun guard(major: Int): VerifyJavaFloor =
        inMemoryProject(directory).tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().apply {
            javaFloor.set(21)
            classes.from(directory.resolve("classes").withFiles("A.class" to classHeader(major)))
            variants.set(listOf(LibraryVariant("apiElements", 21)))
            report.set(directory.resolve("report.txt"))
        }
```

| Test | Given | Expected |
|---|---|---|
| `aModuleThatTakesThePluginIsCompiledToItsFloorAndGuarded` | a project that applies `organizationpage.java-floor`, then `org.jetbrains.kotlin.jvm` | its one `VerifyJavaFloor` task is a dependency of `check`, and the `jvmTarget` of every `KotlinJvmCompile` task is that task's `javaFloor` |
| `aModuleAtItsFloorPasses` | `guard(major = 65)` | `verify()` returns |
| `aModuleAboveItsFloorFails` | `guard(major = 66)` | `verify()` throws `VerificationException` |

#### VerifyJavaFloorTest (integration)

`testing/integration/buildlogic/VerifyJavaFloorTest.kt`. Class KDoc, fixture and constant:

```kotlin
/**
 * The guard task on its own, over class files of a header alone: what it passes, what it fails, what it says and what
 * makes Gradle run it again.
 */
```

```kotlin
    @TempDir lateinit var directory: File

    private val own by lazy { directory.resolve("classes").withFiles("a/Own.class" to classHeader(65)) }
    private val dependency by lazy {
        directory.resolve("libs/old.jar").asJar("b/Old.class" to classHeader(52), "b/Older.class" to classHeader(50))
    }
    private val declared = listOf("apiElements", "runtimeElements", "mainSourceElements").map { LibraryVariant(it, 21) }
    private val report get() = directory.resolve("report.txt")

    // A module that holds to a Java 21 floor, before the test changes it.
    private fun guard(change: VerifyJavaFloor.() -> Unit = {}): VerifyJavaFloor =
        inMemoryProject(directory).tasks.register("verifyJavaFloor", VerifyJavaFloor::class.java).get().apply {
            javaFloor.set(21)
            classes.from(own)
            runtimeClasspath.from(dependency)
            variants.set(declared)
            report.set(this@VerifyJavaFloorTest.report)
            change()
        }

    private fun findingsOf(change: VerifyJavaFloor.() -> Unit): List<String> {
        val lines = assertFailsWith<VerificationException> { guard(change).verify() }.message.orEmpty().lines()
        assertEquals(":verifyJavaFloor: the module breaks its $HELD:", lines.first())
        return lines.drop(1)
    }
```

```kotlin
    private companion object {
        const val HELD = "Java 21 floor (class-file major 65, org.gradle.jvm.version 21)"
    }
```

`findingsOf` returns a failure's lines after the first, so each finding starts with two spaces, a hyphen and a space. The module of the fixture has 1 class, 2 dependency classes and 3 variants, so a count in the wrong place shows.

| Test | Given | Expected |
|---|---|---|
| `aModuleAtItsFloorPassesAndIsReported` | `classes` also has the folder `no-java-source`, which does not exist | passes, and the report is `"$HELD: 1 classes, 2 runtime dependency classes, 3 variants\n"` |
| `theOrganizationsLowestFloorIsAccepted` | `javaFloor.set(11)`; `classes.setFrom` the folder `java-11` with `a/Own.class` of major 55; one variant, `apiElements` of 11 | passes, and the report is `"Java 11 floor (class-file major 55, org.gradle.jvm.version 11): 1 classes, 2 runtime dependency classes, 1 variants\n"` |
| `aFloorBelowTheOrganizationsIsRefused` | `javaFloor.set(10)` | `InvalidUserDataException`, message `":verifyJavaFloor: the Java floor is 10, and the organization allows none below 11"` |
| `aClassAboveTheFloorFails` | `own` also has `a/New.class` of major 66 | findings `listOf("  - classes!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)")` |
| `aDependencyAboveTheFloorFails` | the runtime class path also has `libs/too-new.jar` with `c/New.class` of major 69 | findings `listOf("  - too-new.jar!c/New.class: class-file major 69 (Java 25), above 65 (Java 21)")` |
| `aVariantOfAnotherReleaseOrOfNoneFails` | two more variants: `jvmApiElements` of `null`, `jvmRuntimeElements` of 23 | findings `"  - variant 'jvmApiElements' declares org.gradle.jvm.version nothing, not 21"`, `"  - variant 'jvmRuntimeElements' declares org.gradle.jvm.version 23, not 21"` |
| `aModuleWithNothingToCheckFails` | `classes.setFrom()` and `variants.empty()` | findings `"  - no class to check"`, `"  - no variant to check"` |
| `aDependencyThatCannotBeReadFails` | the runtime class path also has `libs/broken.jar` of four zero bytes, held in `broken` | `GradleException`, message `":verifyJavaFloor: cannot read $broken"` |
| `theListOfFindingsStopsAtTwenty` | 25 more variants, `v1` to `v25`, of `null` | 21 finding lines, the last `"  - and 5 more"` |
| `aFailureLeavesNoReportOfAnEarlierPass` | a pass, then `a/New.class` of major 66 added to `own` and a second run | the second run fails as `findingsOf` expects, and the report does not exist |
| `gradleTracksAllItReadsAndWrites` | `guard()`, which is not run | `inputs.files.files` is `setOf(own, dependency)`, `inputs.properties` is `mapOf("javaFloor" to 21, "variants" to declared)`, and `outputs.files.files` is `setOf(report)` |

#### JavaReleasesTest (integration)

`testing/integration/buildlogic/JavaReleasesTest.kt`. Class KDoc and fixture:

```kotlin
/**
 * What the build sets on the real Kotlin plugins, with a floor of 17 under a toolchain of 21: the two values are equal
 * in this build, so only a test that sets them apart shows that each goes where it belongs.
 */
```

```kotlin
    @TempDir lateinit var directory: File

    private fun kotlinJvm(): Project = inMemoryProject(directory, "org.jetbrains.kotlin.jvm").withReleasesApart()

    private fun multiplatform(): Project =
        inMemoryProject(directory, "org.jetbrains.kotlin.multiplatform").withReleasesApart().also {
            val kotlin = it.extensions.getByType(KotlinMultiplatformExtension::class.java)
            kotlin.jvm()
            kotlin.js { nodejs() }
        }

    private fun Project.withReleasesApart(): Project =
        also { it.configureJavaReleases(javaFloor = 17, javaToolchain = 21) }

    // Looking a task up this way evaluates the project first.
    private fun Project.guard(): VerifyJavaFloor = getTasksByName("verifyJavaFloor", false).single() as VerifyJavaFloor

    private fun assertCompilesToTheFloor(project: Project, compilations: Set<String>) {
        val kotlin = project.tasks.withType(KotlinJvmCompile::class.java)
        assertEquals(compilations, kotlin.names)
        kotlin.forEach {
            assertEquals(JvmTarget.JVM_17, it.compilerOptions.jvmTarget.get(), it.name)
            assertContains(it.compilerOptions.freeCompilerArgs.get(), "-Xjdk-release=17", it.name)
        }
        val java = project.tasks.withType(JavaCompile::class.java)
        assertTrue(java.isNotEmpty())
        java.forEach { assertEquals(17, it.options.release.get(), it.name) }
        val toolchain = project.extensions.getByType(JavaPluginExtension::class.java).toolchain
        assertEquals(21, toolchain.languageVersion.get().asInt())
    }

    // classFolders: each folder the guard reads and the task that fills it, which has to run first.
    private fun assertGuards(
        project: Project,
        runtimeClasspath: String,
        classFolders: Map<String, String>,
        variants: Set<String>,
    ) {
        val guard = project.guard()
        fun inProject(file: File): String = file.relativeTo(project.projectDir).invariantSeparatorsPath
        assertEquals(17, guard.javaFloor.get())
        assertEquals(classFolders.keys, guard.classes.files.map(::inProject).toSet())
        val runFirst = guard.taskDependencies.getDependencies(guard).map { it.name }
        assertTrue(runFirst.containsAll(classFolders.values), "$runFirst")
        // The configuration itself, not its files: resolving it would need a repository.
        assertEquals(
            listOf<Any?>(project.configurations.getByName(runtimeClasspath)),
            guard.runtimeClasspath.from.map { (it as Provider<*>).get() },
        )
        assertEquals(variants.map { LibraryVariant(it, 17) }.toSet(), guard.variants.get().toSet())
        assertEquals("build/reports/java-floor/verifyJavaFloor.txt", inProject(guard.report.get().asFile))
        val check = project.tasks.getByName("check")
        assertContains(check.taskDependencies.getDependencies(check), guard)
    }
```

| Test | Given | Expected |
|---|---|---|
| `aKotlinJvmModuleCompilesToTheFloorOnTheToolchain` | `kotlinJvm()` | `assertCompilesToTheFloor` with `setOf("compileKotlin", "compileTestKotlin")`: `JvmTarget.JVM_17`, `-Xjdk-release=17`, `release` 17 on every Java compilation, toolchain 21 |
| `aKotlinJvmModuleIsGuarded` | `kotlinJvm()` | `assertGuards` with `runtimeClasspath = "runtimeClasspath"`, the class folders `build/classes/kotlin/main` to `compileKotlin`, `build/classes/java/main` to `compileJava`, `build/classes/kotlin/test` to `compileTestKotlin` and `build/classes/java/test` to `compileTestJava`, variants `setOf("apiElements", "runtimeElements")` |
| `aMultiplatformModuleCompilesItsJvmSideToTheFloorOnTheToolchain` | `multiplatform()` | `assertCompilesToTheFloor` with `setOf("compileKotlinJvm", "compileTestKotlinJvm")` |
| `aMultiplatformModuleIsGuardedOnItsJvmSide` | `multiplatform()` | `assertGuards` with `runtimeClasspath = "jvmRuntimeClasspath"`, the class folders `build/classes/kotlin/jvm/main` to `compileKotlinJvm`, `build/classes/java/jvmMain` to `compileJvmMainJava`, `build/classes/kotlin/jvm/test` to `compileTestKotlinJvm` and `build/classes/java/jvmTest` to `compileJvmTestJava`, variants `setOf("jvmApiElements", "jvmRuntimeElements")`; and `jsRuntimeElements` has no `TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE` (`assertNull`) |
| `theConventionPluginSetsUpAModuleWhicheverPluginComesFirst` | `organizationpage.java-floor` with `org.jetbrains.kotlin.jvm` and with `org.jetbrains.kotlin.multiplatform`, each pair in both orders, each project under `directory.resolve("$index")`; the multiplatform ones have a `jvm()` target | in all four, `guard.classes.files.size` is 4, the two variants declare `guard.javaFloor`, the first Java compilation's `options.release` equals it, and the toolchain is set and not below it; the assertion message is `"$plugins"` |

The modules apply `organizationpage.java-floor` before their Kotlin plugin, `shared` before the multiplatform one. The last test holds that order; the other four apply the Kotlin plugin first.

#### JavaFloorScanTest (integration)

`testing/integration/buildlogic/JavaFloorScanTest.kt`: `JavaFloorScan.classFiles`, which reads files. Its one fixture is `@TempDir lateinit var directory: File`. Class KDoc:

```kotlin
/** The scan of class files in real jars and folders. */
```

| Test | Given | Expected |
|---|---|---|
| `aFolderAndAJarOfTheSameClassesScanAlike` | `a/Old.class` (52), `a/Floor.class` (65), `a/New.class` (66, with minor version 65535, as a class with preview features has) and `a/notes.txt` (one byte), written as the folder `f/out` and as the jar `j/out`; floor 21 | both are `FloorScan(3, listOf("out!a/New.class: class-file major 66 (Java 22), above 65 (Java 21)"))` |
| `aVersionedClassIsLeftOutOnlyWhenItsReleaseIsAboveTheFloor` | `multi.jar` with `A.class` (52) and `META-INF/versions/<folder>/A.class` (66) for the folders `17`, `21`, `22` and `next`; floor 21 | `FloorScan(4, …)` with `"multi.jar!META-INF/versions/<folder>/A.class: class-file major 66 (Java 22), above 65 (Java 21)"` for `17`, `21` and `next`, in this order |
| `aFileThatIsNoClassFileIsAViolation` | a folder `out` with `Text.class` holding the text `not a class` and `Cut.class` holding `classHeader(65).copyOf(7)`; floor 21 | violations, as a set, `"out!Text.class: not a class file"`, `"out!Cut.class: not a class file"` |
| `aRootThatCannotBeReadIsAFailure` | `missing.jar`, which does not exist, and `broken.jar` of four zero bytes | the first fails with a `FileNotFoundException`, the second is a failure |

#### JavaFloorScanTest (deterministic)

`testing/deterministic/buildlogic/JavaFloorScanTest.kt`: what in `JavaFloorScan` maps a value to a value. No class KDoc and no fixture.

| Test | Given | Expected |
|---|---|---|
| `aJavaReleaseHasItsClassFileMajorVersion` | releases 11, 17 and 21 | `listOf(55, 61, 65)` |
| `aVariantMustDeclareTheFloorItself` | variants `same` (21), `older` (17), `newer` (23), `none` (`null`); floor 21 | `FloorScan(4, listOf("variant 'older' declares org.gradle.jvm.version 17, not 21", "variant 'newer' declares org.gradle.jvm.version 23, not 21", "variant 'none' declares org.gradle.jvm.version nothing, not 21"))` |
| `scansAddUp` | `one = FloorScan(1, listOf("a"))` | `one + FloorScan(2, listOf("b"))` is `FloorScan(3, listOf("a", "b"))`, and `one + FloorScan.EMPTY` is `one` |

## 7. Documentation impact

- **Level 1, inline:** KDoc on `build-logic`'s `internal` declarations, the shared test helpers among them, and comments on the plugin's two values and in the build files, as 6.3 to 6.7 and 6.11 give them; the root build file's comment on the Dokka hook (6.9).
- **Level 2, the API reference:** none. `build-logic` is not part of the Dokka aggregate, and no documented declaration of `shared`, `server` or `web` changes.
- **Level 3, `README.md`:**
  - *Modules*, a new paragraph after the diagram's block: "`build-logic/` is not a module: it is an included build with one convention plugin, `organizationpage.java-floor`, which sets the Java releases of the three modules that build for the JVM and guards their Java floor. A new JVM module takes it with `id("organizationpage.java-floor")` in its `plugins` block and has its `verifyJavaFloor` added to the root's `check` in `build.gradle.kts`, which fails the build when a module it names has lost the plugin."
  - *Requirements*: the one item becomes these two, followed by a paragraph.
    - "JDK 21 to build (the Gradle wrapper downloads Gradle; the Kotlin plugin downloads Node.js for the web build)"
    - "Java 21 or later to run the server jar"
    - The paragraph: "Both releases are set in `build-logic/src/main/kotlin/organizationpage.java-floor.gradle.kts`: `javaToolchain` is the JDK that compiles and tests, `javaFloor` the oldest Java release the compiled output runs on. `./gradlew check` fails when a compiled class or a runtime dependency needs a newer Java than the floor, or when a module's JVM variants do not declare it."
  - *Common tasks*: two lines at the end of the block.

```bash
./gradlew verifyJavaFloor                # the Java floor of the three JVM modules
./gradlew :build-logic:check             # tests of the shared build (build-logic)
```

  - *Hosting on Spaceship*, item 2, its first paragraph: "**Full stack.** To run the Ktor backend, deploy the server jar to a host that runs Java 21 or later, or the `Dockerfile` image to a host that runs containers, such as a Spaceship VPS. That one process serves the API, the site and the reference at `/docs/api/`:"
  - *Continuous integration*, the first sentence: "`.github/workflows/ci.yml` runs `./gradlew build`, which also runs `build-logic`'s tests and the Java-floor check, and builds the server jar on pull requests and on pushes to branches other than `main`."
- **Level 3, `CHANGELOG.md`:** under `## [Unreleased]`, `### Added`, as the last item: "A Java floor for `shared`, `server` and `workflow-checks`: Java 21 is the oldest Java their compiled output runs on, set apart from the JDK 21 that builds them. One convention plugin in the new included build `build-logic/` holds both releases, and `shared`'s JVM variants declare the floor as `org.gradle.jvm.version`, which they did not before. `./gradlew check` fails when a compiled class or a runtime dependency needs a newer Java than the floor, or when a module's JVM variants do not declare it (`verifyJavaFloor`), and also runs `build-logic`'s tests."
- **`docs/DEPLOYMENT.md` does not change:** it names the deploy build's command, which stays, and `build-logic` is part of no deployment path of its own.
- **Level 4:** the boards are brought up to date when the change lands; no file of theirs is edited by hand.
- The repository's `CLAUDE.md` does not change here: it lists the three site modules, and `workflow-checks` is not in it either.

## 8. Test plan

Test paths are under `build-logic/src/test/kotlin/com/spartanlaboratories/testing/`.

| Set | Test | Path | What it holds |
|---|---|---|---|
| gating | `JavaFloorGuardTest` (new, 3 tests) | `gating/buildlogic/` | The plugin's line puts a module at its floor and under the guard, and the guard passes a module at its floor and fails one above it |
| component | none | — | The new code either reads files, which the integration set holds, or maps a value to a value, which the deterministic set holds. The set has no task in `build-logic` |
| integration | `VerifyJavaFloorTest` (new, 11 tests) | `integration/buildlogic/` | The guard task on its own, over real files: what it passes, each way it fails, what it says, the report, and what Gradle tracks for it |
| integration | `JavaFloorScanTest` (new, 4 tests) | `integration/buildlogic/` | The scan of class files: jars and folders, which versioned classes are left out, what is no class file, what cannot be read |
| integration | `JavaReleasesTest` (new, 5 tests) | `integration/buildlogic/` | What the function and the plugin set on the real Kotlin/JVM and multiplatform plugins, in either order: the compilers, the toolchain, the declared release, and what the guard is given and waits for |
| deterministic | `JavaFloorScanTest` (new, 3 tests) | `deterministic/buildlogic/` | Class-file majors, the releases the variants declare, adding up |
| e2e | none | — | No flow crosses the stack: the change is in the build |
| nonfunctional | none | — | No behaviour of the site or the server changes |
| uat | The staged site, viewed by a person | https://spartanlaboratories.org/staging/ | Section 11 |

**The floor below the toolchain.** Floor and toolchain are both 21 in the build, so the integration tests set 17 under 21 and check that each value goes where it belongs.

**The guard failing.** A class above the floor, a dependency above it, a variant of another release or of none, nothing to check, an unreadable dependency: each has a test, since the build at 21 never shows one. The limits have theirs as well: a floor of 11 is accepted and one of 10 refused, and a versioned class counts at the floor's own release and not at the next.

**A pass that should not be one.** An input Gradle does not know of, or class folders without the tasks that fill them, would leave the guard up to date, or taken from the build cache, after a change it has to see. Two tests hold this: `gradleTracksAllItReadsAndWrites`, and the class folders with their compile tasks in `JavaReleasesTest`.

**Runs.** `./gradlew :build-logic:check` runs all 26 tests; `./gradlew :build-logic:gatingTest`, `:build-logic:integrationTest` and `:build-logic:deterministicTest` run one set each. The modules' own tests are not run for this change: their code does not change and their 87 class files come out byte for byte the same ([S3](#12-stages), `output`), which proves them unaffected. CI runs them on the pull request as always.

**What no test covers:** the image build ([section 3](#3-assumptions)), a new JVM module that never takes the plugin's line, and the loss of the root's own `check` block ([section 9](#9-risks-and-edge-cases)). One of the three modules losing the plugin's line needs no test: the build itself fails then (5.5).

## 9. Risks and edge cases

- **New downloads:** 45 files, 104.5 MB (Gradle's `kotlin-dsl` plugin and its Kotlin 2.4.10 compiler, and the JUnit 5.14.5 files), from the two hosts the build already uses. CI keeps them in its Gradle cache; the image build downloads them each time. Failed downloads are the most common cause of failed runs (#59), and the store of dependencies of #60 has to hold these too.
- **Time:** `build-logic` and its tests take up to 20 seconds of a clean `check`, and nothing when nothing changed.
- **Moving a value later:** raising `javaToolchain` needs that JDK wherever the build runs, because the build has no toolchain resolver: CI, the deploy build and the image's build stage install 21 alone. Raising `javaFloor` needs the image's runtime and every host of the jar to follow. The releases are written in the plugin, the `Dockerfile` and the workflows separately (non-goal).
- **Matching:** Gradle now refuses `shared` for `server` if `shared` declares a newer release than `server` asks for. Both come from one value, so it takes a module that overrides it.
- **Overrides:** a module's own override of `jvmTarget` or of the attribute is caught, by Kotlin's check that Java and Kotlin targets agree, by the guard, or by Gradle's matching.
- **The guard reads class-file versions.** A dependency compiled for Java 21 that calls a newer Java API passes it. The modules' own code cannot, because `-Xjdk-release` and `--release` refuse the call.
- **Test-only dependencies are not read:** the guard reads each module's runtime class path, not its test runtime class path, so `workflow-checks`' test dependencies are outside it. The tests run on the toolchain, so one compiled for a release above the floor and no higher than the toolchain's goes unnoticed. It ships nothing.
- **A new JVM module** has no floor until it takes the plugin's line, and nothing notices, because the root's `check` names the three modules there are. The README says to add both.
- **The root's `check` block** is what runs `build-logic`'s tests and notices a module that lost its floor, and nothing fails if the block itself is lost. The modules' guards still run then, each in its own module's `check`. No second check watches the block: it would be one more line of the same kind, which could be lost the same way, and the shared build is kept small until the modules move onto the build framework.
- **A versioned class of a jar that does not mark itself multi-release** is held to the floor although no runtime loads it. All 38 jars that have such classes on the modules' runtime class paths are marked, so the guard does not read the mark.
- **One copy of the Kotlin plugin:** `build-logic` compiles against it and does not carry it, so the modules keep loading the copy the root declares.

## 10. Version control

- **Branch:** `feat/issue-33-java-floor`.
- **One coherent change** that closes #33, its type `build:`: `build-logic/`, the catalog, `settings.gradle.kts`, the four build files and `.dockerignore`. No part of it stands alone. `README.md`, `CHANGELOG.md` and this folder's documents land with it.
- **No version moves:** nothing is published and no output changes.
- **Kept out:** `kotlin-js-store/yarn.lock`, which a local JavaScript build leaves untracked (#12, #58), and the board files under `docs/plans/`, which are updated separately.

## 11. Staging and release

The change takes the repository's normal path (`docs/DEPLOYMENT.md`) and changes nothing about it: staging first, then production from `main` after a person approves it. A merge to `main` starts `OrganizationPage Deploy`, whose build now runs the guard and `build-logic`'s tests first. A manual run of the workflow can stage the branch before it is merged. Every deployment needs the owner's go-ahead. To look at on https://spartanlaboratories.org/staging/:

- The pages look as before.
- The API reference at `/docs/api/` is there.
- The staging mark is still shown.
- `build-info.json` names the new commit.

## 12. Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | The shared build | One included build holds the floor, the toolchain and the guard, with tests that break the floor in each way. | work | catalog: The catalog entries; build: The included build; scan: The class-file scan; guard: The guard task; releases: The two releases and their plugin; tests: The tests |
| S2 | The modules | The three JVM modules take their Java releases from the shared build, and check runs its tests. | work | include: The include line; modules: The three modules; check: The root's check; image: What the image build copies |
| S3 | Checks | The build passes with the guard in it, the guard fails on each break, and what the modules compile to is unchanged. | check | build: The build with the guard; output: Classes and site against the baseline; apart: The floor and the toolchain apart; breaks: The guard failing in the build; server: The server jar on three Java releases; status: Stray files |

- **S1's steps** are sections 6.1 (`catalog`), 6.3 (`build`), 6.6 (`scan`), 6.7 (`guard`), 6.5 with 6.4 (`releases`) and 6.11 (`tests`). S1 is run with `./gradlew -p build-logic check` before S2 includes it.
- **S2's steps** are sections 6.2 (`include`), 6.8 (`modules`), 6.9 (`check`) and 6.10 (`image`). S2 needs S1.
- **S3** needs S2.
- **`README.md` and `CHANGELOG.md`** (section 7) are part of no stage: they are written after S3, from what was built.

S3 in detail. `build`, `output`'s baseline, `apart` and `breaks` do not depend on each other and run at the same time, each in a copy of its own outside the repository (`build` in the working tree). `server` needs `build`'s jar. `status` is last.

1. **`build`.** `./gradlew build :server:buildFatJar -x :shared:jvmTest -x :shared:jsNodeTest -x :server:test -x :workflow-checks:test` passes: CI's command without the tests of the modules whose code does not change. It runs `:build-logic:check` and the three `verifyJavaFloor` tasks, and each module's report holds its line of 5.4. `./gradlew verifyJavaFloor`, run twice after it, finds all three up to date, and the second run reuses the configuration cache.
2. **`output`.** A copy of the baseline is built with `./gradlew :shared:jvmTestClasses :server:testClasses :workflow-checks:testClasses :web:jsBrowserDistribution`. Every class file under the three modules' `build/classes` (32, 46 and 9) is the same, byte for byte, as `build`'s. The site's files under `web/build/dist/js/productionExecutable` are the same but for `web.js`, which has the same size: the Kotlin/JS compiler orders some interface lists differently from one build to the next, of unchanged code too.
3. **`apart`.** In one copy, first set `javaFloor = 17`: `./gradlew verifyJavaFloor` passes and the reports read `Java 17 floor (class-file major 61, org.gradle.jvm.version 17)`. Then set `javaFloor = 21` and `javaToolchain = 23`: it passes with the Java 21 line, compiled by JDK 23. `./gradlew javaToolchains` lists the machine's JDKs.
4. **`breaks`.** In another copy, make two edits in the build files and add one jar:
   - `server/build.gradle.kts` gains `dependencies { runtimeOnly(files("libs/too-new.jar")) }`.
   - `server/libs/too-new.jar` is a jar holding `TooNew.class`, `META-INF/versions/21/Versioned.class` and `META-INF/versions/22/Versioned.class`, each of the eight bytes `CA FE BA BE 00 00 00 42` (major 66, Java 22).
   - `shared/build.gradle.kts` gains `afterEvaluate { kotlin.jvm().attributes.attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, 17) }`, with `org.gradle.api.attributes.java.TargetJvmVersion` imported.

   `./gradlew check --continue` with the same four `-x` fails on exactly two tasks: `:server:verifyJavaFloor` with `too-new.jar!TooNew.class: class-file major 66 (Java 22), above 65 (Java 21)` and the same for `META-INF/versions/21/Versioned.class`, and `:shared:verifyJavaFloor` with `variant 'jvmApiElements' declares org.gradle.jvm.version 17, not 21` and the same for `jvmRuntimeElements`. The class under `versions/22` is not named, and neither task leaves a report.

   Then take `id("organizationpage.java-floor")` out of `workflow-checks/build.gradle.kts`: `./gradlew check` fails before any of the modules' tasks runs, with `Task with name 'verifyJavaFloor' not found in project ':workflow-checks'`.
5. **`server`.** `java -jar server/build/libs/organization-page-server.jar`, with a free `PORT` in the environment, on Java 21 and on Java 23: `/api/health` and `/` answer 200. On Java 17 it does not start: `UnsupportedClassVersionError`, class-file version 65.0 against 61.0. Stop each server after its check.
6. **`status`.** `git status --untracked-files=all` lists only the files of section 6 and this folder's documents and board files. Delete `kotlin-js-store/yarn.lock` if the build left it, and delete the copies.

## 13. Follow-ups

In [`consequences.md`](consequences.md#follow-ups).

## 14. Considerations

None.
