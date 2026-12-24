# Final implementation: the server's unhandled errors are logged through kotlin-logging

**Covers:** [SpartanLaboratories/OrganizationPage#32](https://github.com/SpartanLaboratories/OrganizationPage/issues/32),
"Log the server's unhandled errors through kotlin-logging".
**Plan:** [`plan.md`](plan.md). **Consequences:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `b19d74b`. **Version:** no bump; nothing is published, and `version` stays `0.1.0`.

## What was built

- **The build**, as [planned](plan.md#41-the-build). `gradle/libs.versions.toml` has the `kotlin-logging`
  version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`;
  `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared.
- **The log call**, as [planned](plan.md#42-the-log-call). `Http.kt` declares a private top-level `logger`,
  and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { "Unhandled error" }`. The
  file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's
  ([deviations 1 and 2](#deviations)).
- **The regression tests**, as [planned](plan.md#5-regression-test), one class in each of two sets:
  - `UnhandledErrorLoggingTest` in the integration tests, with one test,
    `unhandledErrorIsLoggedAndAnswered500`: the whole server module, read at logback's root logger.
  - `HttpTest` in the gating tests, with one test, `configureHttpAnswers500AndLogsTheException`:
    `configureHttp` with only `configureSerialization` beside it, read at the file's own logger, which
    holds exactly one record after one failed request.
- **The test tasks**, as [planned](plan.md#52-the-gating-test-and-its-task). `server/build.gradle.kts`
  registers `gatingTest` and `integrationTest` through `registerLevelTest`, the form `shared` and
  `workflow-checks` use. `test` still runs every test of the module.
- **The changelog**, as [planned](plan.md#43-the-changelog): the entry under `## [Unreleased]`, `### Changed`.
  `README.md` does not change.

## Acceptance

| [Requirement](plan.md#1-requirements) | State |
|---|---|
| 1. The record goes through a kotlin-logging logger, over slf4j and logback | Met: both tests find it in logback, from the logger `com.spartanlaboratories.server.plugins.Http` |
| 2. Its level, message and cause are kept | Met: both tests assert ERROR, `Unhandled error`, and the exception's class and message |
| 3. The request is answered 500 with `{"message":"Internal server error"}` | Met: both tests assert the status and the decoded body |
| 4. A test in the integration tests and one in the gating tests hold the record and the answer, and fail on the earlier log call | Met: see [Measurements](#measurements) |

## Measurements

| Check | Result |
|---|---|
| `UnhandledErrorLoggingTest` with the earlier build files and `Http.kt` | 1 test, 1 fails, on the logger's name: expected `com.spartanlaboratories.server.plugins.Http`, actual `io.ktor.test` |
| `HttpTest` with the earlier log call in `Http.kt` | 1 test, 1 fails, on `single()`: `NoSuchElementException: List is empty.`, because no record reaches the file's logger |
| `:server:gatingTest` as built | 1 of 1 passes: `HttpTest` |
| `:server:integrationTest` as built | 16 of 16 pass: `ApiReferenceServingTest` 15, `UnhandledErrorLoggingTest` 1 |
| `:server:test` as built | 21 of 21 pass, none skipped: `ApplicationTest` 4, `HttpTest` 1, `ApiReferenceServingTest` 15, `UnhandledErrorLoggingTest` 1 |
| `dokkaGeneratePublicationHtml` as built | Passes with no Dokka warning; the page for `configureHttp` carries its description |
| The jar of `:server:buildFatJar`, run | Starts, answers `/api/health` with 200, and logs an exception as `ERROR c.s.server.plugins.Http - Unhandled error` |
| CORS on a running server with `CORS_ORIGINS=' https://a.example , , b.example '` | A listed origin may send `GET`, `HEAD` and `POST`, and is answered 403 for `PUT` and `DELETE`; `b.example` works as `https` only; an unlisted origin is refused. A `*` entry allows every origin |
| Compression on a running server, by the request's `Accept-Encoding` | `gzip` and `*` are answered with gzip, `deflate` with deflate; `br`, `identity` and no header are answered uncompressed |

All were measured on Windows.

## Deviations

Both are documentation only; the code and the tests are as planned.

1. **The KDoc of `configureHttp` says more than the planned text.** [Plan 4.2](plan.md#42-the-log-call) gives
   one paragraph, which the build keeps. The build adds what a caller must do (call it once per application,
   and install `configureSerialization` too), when the record is written and when a response is compressed, the
   format of `site.corsOrigins` and what a listed origin may send, and what the response headers, the CORS list
   and the fixed error body protect. The
   [documentation standard](https://github.com/SpartanLaboratories/.github/blob/main/policy/documentation/README.md#level-1-inline-documentation)
   asks for a function's preconditions, the format of what crosses a boundary and the thread its work runs on,
   and security notes on security-sensitive code. The KDoc names `GET`, `HEAD` and `POST` for a listed origin,
   though the code names `GET` alone, because Ktor's CORS plugin always allows those three. A line comment also
   marks the case of an origin without a scheme. *Based on:* that standard and Ktor 3.6.0's `CORSConfig`.
2. **`ApiError` has KDoc.** The [plan](plan.md#42-the-log-call) does not name it. The same standard asks for
   KDoc on every public class and for the wire format of a serializable type, and `ApiError` is the body of the
   error answer this change's tests hold. *Based on:* that standard.
