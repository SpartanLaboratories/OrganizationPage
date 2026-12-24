# Consequences: the server's unhandled errors are logged through kotlin-logging

What this change does to its surroundings and what it leaves behind. The design is in [`plan.md`](plan.md)
and what was built in [`final-implementation.md`](final-implementation.md).

## Published artifacts

None changes and no version moves: nothing is published from this repository. The server jar, and the Docker
image built from it, carry one library more, kotlin-logging-jvm 8.0.7. Its one dependency, `kotlin-stdlib`
2.1.21, is older than the build's, so no other version moves.

## What the server prints

The deployment publishes the static site alone, so this reaches whoever runs the server jar or the image.

- **The record's logger** is `com.spartanlaboratories.server.plugins.Http`, no longer Ktor's application
  logger, `Application`; `logback.xml`'s pattern prints it as `c.s.server.plugins.Http`. A filter or
  `<logger>` entry keyed on `Application` no longer matches this record. `logback.xml` names only the root and
  `io.netty`, so the record's level and appender stay.
- **One more line at start-up,** on standard output and outside logback's pattern:
  `kotlin-logging: initializing... active logger factory: Slf4jLoggerFactory`.
  `KOTLIN_LOGGING_STARTUP_MESSAGE=false` turns it off.

## Blast radius

- **Callers.** `configureHttp` keeps its signature, and `module()` is its one caller outside the tests. The
  server's answers are the same: the 500 and its body, the response headers, the compression and CORS.
- **The build.** The version catalog, which every module reads, gains the kotlin-logging entry; only `server`
  uses it. `server` has a `gatingTest` task beside `integrationTest`, which keeps its name and its filter.
  `check` and `test` run every test as before, so CI and the deploy build run the new tests with no workflow
  change.
- **The API reference.** The pages of `configureHttp` and `ApiError` gain descriptions. The reference ships in
  the site and in the server jar, so the next deployment shows them.
- **Other repositories.** None uses this one's modules.

## Adoption

The change replaces logging through Ktor's application logger. The handler's call was the only log call in
the repository's Kotlin code, so none is left to move. The one other slf4j name in the code outside the
tests, the `Level` that `CallLogging` is set to in `Monitoring.kt`, is a setting of Ktor's plugin and stays
([plan, non-goals](plan.md#2-non-goals)).

## Sibling units

None: the issue is one unit.

## Neighbouring issues

- **[#34](https://github.com/SpartanLaboratories/OrganizationPage/issues/34)**, grouped imports. `Http.kt` and
  both new test classes have theirs grouped; the server's other files are left to it.
- **[#37](https://github.com/SpartanLaboratories/OrganizationPage/issues/37)**, JVM tests on JUnit 5. Both new
  classes use `kotlin.test` on the JUnit 4 binding, as the module's others do, so they move with them.
  `server` now has two tasks for single test sets, `gatingTest` and `integrationTest`, which that move covers
  along with `test`.
- **[#66](https://github.com/SpartanLaboratories/OrganizationPage/issues/66)**, `ApplicationTest` outside the
  packages of the test sets. It is unchanged. `server` now has a task for the gating tests and one for the
  integration tests, so moving its tests into either set needs no new task.

## Follow-ups

Both are open, and both are older than this change.

1. **Ktor's client errors are answered 500 and logged as unhandled**
   ([#94](https://github.com/SpartanLaboratories/OrganizationPage/issues/94)), which the
   [plan](plan.md#2-non-goals) leaves as it is. The packaged jar shows it: `GET /%zz` is answered 500. The
   issue proposes that such errors keep their 4xx status, with an `ApiError` body and no ERROR record.
2. **No test covers the CORS origins, the default headers or the compression** of `configureHttp`
   ([#95](https://github.com/SpartanLaboratories/OrganizationPage/issues/95)); this change's tests hold the
   handling of exceptions alone. The CORS tests should also hold the methods a listed origin may send: `GET`,
   `HEAD` and `POST`, with `PUT` and `DELETE` refused. `allowMethod(HttpMethod.Get)` reads as if `GET` alone
   were allowed, but Ktor's plugin always allows `HEAD` and `POST` as well, and none of its settings takes them
   away. No route acts on a `POST`, so nothing is reachable through it today; a route that did would be open to
   every listed origin. This belongs with #95 and is no known gap of this change: the CORS setup is as it was,
   its KDoc names the three methods, and what is missing is a test that holds them.

## Known gaps

None of this change's own.
