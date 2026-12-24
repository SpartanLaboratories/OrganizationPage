# Plan: log the server's unhandled errors through kotlin-logging

- **Covers:** SpartanLaboratories/OrganizationPage#32, "Log the server's unhandled errors through kotlin-logging".
- **Architecture:** none; a fix inside the server's HTTP setup and its build.
- **Branch:** `fix/issue-32-log-errors-with-kotlin-logging`, cut from `main` at `b19d74b`.
- **Status:** planning only. The build's version (0.1.0) does not move: nothing is published from this repository.

## 1. Requirements

1. The server logs an unhandled error through a kotlin-logging logger (8.0.7), with slf4j and logback underneath: the [logging policy](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md#kotlin-code-logs-through-kotlin-logging) has all Kotlin code log through kotlin-logging.
2. The record keeps its level (ERROR), its message (`Unhandled error`) and its cause (the exception).
3. The request is still answered 500 with `{"message":"Internal server error"}`.
4. Regression tests hold the record and the answer, and fail on the code as it is today: one in the integration tests, and one in the gating tests, where a changed function is covered before it is committed.

## 2. Non-goals

- Ktor's call logging (`CallLogging` in `Monitoring.kt`) keeps its slf4j `Level`: the plugin and the type its setting takes are Ktor's.
- The record gains no structured fields.
- The handler still answers every exception with 500, Ktor's own client errors included (SpartanLaboratories/OrganizationPage#94): a request path Ktor cannot decode (`GET /%zz`) is answered 500 and logged as unhandled.
- Grouping the imports of files this change does not edit (#34), moving the server's tests to JUnit 5 (#37), the new `gatingTest` task with them, and moving `ApplicationTest` into a test set's package (#66).

## 3. Root cause

`server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt:52` logs through `call.application.log`, Ktor's application logger, an slf4j `Logger` named `Application` when the server runs. The build declares no kotlin-logging for it to use instead: `gradle/libs.versions.toml` has no entry and `server/build.gradle.kts` no dependency. It is the only log call in the repository's Kotlin code, and dates from the commit that scaffolded the modules, `de82de2`.

## 4. Fix

### 4.1 The build

- `gradle/libs.versions.toml`: `kotlin-logging = "8.0.7"` under `[versions]`, and `kotlin-logging = { module = "io.github.oshai:kotlin-logging-jvm", version.ref = "kotlin-logging" }` under `[libraries]`. The server is a JVM module, so the entry names the JVM artifact.
- `server/build.gradle.kts`: `implementation(libs.kotlin.logging)` after `implementation(libs.logback.classic)`.
- No slf4j dependency is declared. kotlin-logging-jvm 8.0.7 brings only `kotlin-stdlib`; `slf4j-api` 2.0.19 is already on the server's classpaths through `logback-classic` and Ktor, and kotlin-logging logs to slf4j by default on the JVM.

### 4.2 The log call

In `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt`:

- Declare `private val logger = KotlinLogging.logger {}` at the top level, after the imports. kotlin-logging names it after the file, `com.spartanlaboratories.server.plugins.Http`. It is private because only this file logs through it. It is not passed into `configureHttp`: nothing would supply a different one, and where records go is logback's configuration. It is given no name of its own: naming it `Application`, to leave the output as it was, would hide where the record comes from.
- Replace line 52 with `logger.error(cause) { "Unhandled error" }`.
- Drop the import of `io.ktor.server.application.log`, add `io.github.oshai.kotlinlogging.KotlinLogging`, and group the file's imports as the [Commenting page](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/commenting.md) sets out: `io.ktor` under 2, `kotlinx.serialization.Serializable` under 3.2.2, `KotlinLogging` under 4.1.
- Give `configureHttp` the KDoc a changed public function owes ([documentation levels](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md#api-contracts-and-interface-boundaries)):

```kotlin
/**
 * Installs the server's HTTP behaviour on the application: the `X-Content-Type-Options` and `Referrer-Policy`
 * response headers, gzip and deflate compression, CORS for the origins that `site.corsOrigins` lists (no CORS
 * when it lists none), and the handling of exceptions. A request that ends in one is answered 500 with
 * `{"message":"Internal server error"}`, and the exception is logged at ERROR with the message `Unhandled error`.
 */
```

### 4.3 The changelog

`CHANGELOG.md`, under `## [Unreleased]`, `### Changed`: "The server logs an unhandled error through kotlin-logging. The record's logger is `com.spartanlaboratories.server.plugins.Http` instead of Ktor's application logger, `Application`." `README.md` does not change: the project's external shape stays as it was, and the README describes no logging.

## 5. Regression test

Two classes hold the change, each in the package of its set. Both use `kotlin.test`, as the module's other classes do, and group their imports.

- **Integration tests**, `UnhandledErrorLoggingTest`: the whole server module, read where the record reaches the logging backend, with nothing mocked.
- **Gating tests**, `HttpTest`: `configureHttp` on its own. The [testing policy](https://github.com/SpartanLaboratories/.github/blob/main/policy/testing/README.md#the-seven-sets) has the gating tests cover new and changed classes and functions before they are committed, and `configureHttp` changes.

### 5.1 The integration test

`server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/plugins/UnhandledErrorLoggingTest.kt`. The module's `integrationTest` task picks it up by its package, and `test` runs it with the rest.

```kotlin
// root: logback's root Logger; appender: a started ListAppender<ILoggingEvent>, attached to root and
// detached in a finally block around testApplication.
testApplication {
    application { module() }
    routing { get("/unhandled-error") { throw IllegalStateException("thrown by the test route") } }
    val response = client.get("/unhandled-error")
    assertEquals(HttpStatusCode.InternalServerError, response.status)
    assertEquals(
        ApiError("Internal server error"),
        ApiJson.decodeFromString(ApiError.serializer(), response.bodyAsText()),
    )
}
val event = appender.list.single { it.formattedMessage == "Unhandled error" }
assertEquals(Level.ERROR, event.level)
assertEquals(IllegalStateException::class.java.name, event.throwableProxy.className)
assertEquals("thrown by the test route", event.throwableProxy.message)
assertEquals("com.spartanlaboratories.server.plugins.Http", event.loggerName)
```

### 5.2 The gating test and its task

`server/src/test/kotlin/com/spartanlaboratories/testing/gating/server/plugins/HttpTest.kt`, named after the file it tests, with one test, `configureHttpAnswers500AndLogsTheException`. It installs `configureSerialization`, which the error answer needs, and `configureHttp`, and reads the records of that file's own logger.

```kotlin
// logger: logback's Logger named "com.spartanlaboratories.server.plugins.Http"; appender: a started
// ListAppender<ILoggingEvent>, attached to logger and detached in a finally block around testApplication.
testApplication {
    application {
        configureSerialization()
        configureHttp()
    }
    routing { get("/unhandled-error") { throw IllegalStateException("thrown by the test route") } }
    val response = client.get("/unhandled-error")
    assertEquals(HttpStatusCode.InternalServerError, response.status)
    assertEquals(
        ApiError("Internal server error"),
        ApiJson.decodeFromString(ApiError.serializer(), response.bodyAsText()),
    )
}
val event = appender.list.single()
assertEquals(Level.ERROR, event.level)
assertEquals("Unhandled error", event.formattedMessage)
assertEquals(IllegalStateException::class.java.name, event.throwableProxy.className)
assertEquals("thrown by the test route", event.throwableProxy.message)
```

It holds two things the integration test does not: `configureHttp` answers and records a failed request without the call logging and routing that `module()` adds, and one failed request leaves exactly one record on the file's logger, whatever that record says.

`server` has no task for the gating tests. In `server/build.gradle.kts`, the `integrationTest` registration and its comment become the form that `shared` and `workflow-checks` use:

```kotlin
// One task per test set, by package; `test` runs every test.
fun registerLevelTest(name: String, level: String) = tasks.register<Test>(name) {
    description = "Runs the $level tests of the server."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$level.*") }
}

registerLevelTest("gatingTest", "gating")
registerLevelTest("integrationTest", "integration")
```

`check` does not depend on these two tasks; it runs both classes through `test`. Like every test task of the module, `gatingTest` builds the production web bundle first, which the module's resources hold.

### 5.3 Order of work

**The assertions that fail today and pass after the fix.** In the integration test it is the last: today the record's logger is `io.ktor.test`, Ktor's application logger under `testApplication`. In the gating test it is `single()`: today no record reaches the file's logger. The others hold what must not change. Both tests compare the cause by class and message, not identity, because the handler receives a copy of the thrown exception under the test JVM.

1. Add the integration test and run `./gradlew :server:integrationTest --tests "com.spartanlaboratories.testing.integration.server.plugins.UnhandledErrorLoggingTest"` on the unchanged `Http.kt`: it fails on the logger's name.
2. Make [4.1](#41-the-build) and [4.2](#42-the-log-call) and run it again: it passes.
3. Add the gating test and its task, and run `./gradlew :server:gatingTest :server:integrationTest`: `gatingTest` runs `HttpTest` alone, `integrationTest` runs `UnhandledErrorLoggingTest` and `ApiReferenceServingTest`, and all pass.
4. Run `./gradlew :server:test` and `./gradlew dokkaGeneratePublicationHtml`: all server tests pass and the reference renders with no warning.

No test of `shared`, `web` or `workflow-checks` is run: the change touches none of them.

## 6. Risks

- **The logger's name in the output changes** from `Application` to `com.spartanlaboratories.server.plugins.Http`, which `logback.xml`'s pattern prints as `c.s.server.plugins.Http`. A filter or `<logger>` entry keyed on `Application` would no longer match this record. `logback.xml` names only the root and `io.netty`, so the record's level and appender stay.
- **One new line at start-up.** kotlin-logging prints `kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory` to standard output, outside logback's pattern, when the first logger is made. It is the library's default and stays; `KOTLIN_LOGGING_STARTUP_MESSAGE=false` turns it off.
- **Classpath.** One jar is added. Its one dependency, `kotlin-stdlib` 2.1.21, is older than the build's, so nothing else moves. The server jar and the Docker image carry it.
- **Deployment.** A merge changes files outside `docs/`, so `OrganizationPage Deploy` runs as for any such change: the build runs `check` (the new tests included), stages, and uploads to production only after approval. No workflow changes. The staged site holds the web bundle and the API reference and no server, so it looks as before, save the reference's entry for `configureHttp`, which gains its description, and `build-info.json`, which names the new commit.

## 7. Version control

- **Branch:** `fix/issue-32-log-errors-with-kotlin-logging`.
- **One `fix:` change,** subject `fix: log the server's unhandled errors through kotlin-logging`: the build files, `Http.kt`, the two test classes, `CHANGELOG.md` and this plan. The board files in this folder are generated and are committed with the boards.
- **No version moves:** nothing is published, so no consumer of a published artifact sees a difference.
- The pull request that lands it closes SpartanLaboratories/OrganizationPage#32.
