/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 32,
  "slug": "32-log-unhandled-errors",
  "folder": "docs/plans/32-log-unhandled-errors",
  "kind": "issue",
  "title": "Log unhandled errors",
  "issueTitle": "Log the server's unhandled errors through kotlin-logging",
  "function": "The organization's logging policy has all Kotlin code log through kotlin-logging, applications included, at one version, 8.0.7, with slf4j underneath on the JVM. The server logs one message of its own, `Unhandled error`, when a request ends in an exception nothing else handled, and it logs it through Ktor's application log, an slf4j logger. This work logs that message through a kotlin-logging logger instead, keeping its text and its cause. Ktor's own call logging, which takes an slf4j level, is Ktor's and stays as it is.",
  "status": "built",
  "sized": "2026-12-24T01:02:30Z",
  "parent": null,
  "fixOf": null,
  "branch": "fix/issue-32-log-errors-with-kotlin-logging",
  "baseline": {
    "ref": "main",
    "sha": "b19d74be637d42a8886f62938564c82f6d0a39a0",
    "date": "2026-12-23"
  },
  "asBuilt": {
    "sha": "992b3a6eb2756a1df914b6b0da3dfee1b931095b",
    "merge": "992b3a6eb2756a1df914b6b0da3dfee1b931095b",
    "pr": 101,
    "date": "2026-12-24",
    "at": "2026-12-24T03:20:37Z",
    "footprint": {
      "computed": {
        "base": "6229789",
        "merge": "992b3a6",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 25,
        "add": 14157,
        "del": 613,
        "byKind": {
          "code": {
            "files": 1,
            "add": 41,
            "del": 2
          },
          "tests": {
            "files": 2,
            "add": 133,
            "del": 0
          },
          "build": {
            "files": 2,
            "add": 10,
            "del": 4
          },
          "documents": {
            "files": 5,
            "add": 410,
            "del": 0
          },
          "boards": {
            "files": 15,
            "add": 13563,
            "del": 607
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 19,
          "add": 13972,
          "del": 607,
          "kinds": {
            "documents": 409,
            "boards": 14170
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 15,
              "add": 13688,
              "del": 560,
              "kinds": {
                "documents": 409,
                "boards": 13839
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/32-log-unhandled-errors/",
                  "files": 7,
                  "add": 9772,
                  "del": 0,
                  "kinds": {
                    "documents": 409,
                    "boards": 9363
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/32-log-unhandled-errors/superseded/",
                      "files": 1,
                      "add": 104,
                      "del": 0,
                      "kinds": {
                        "documents": 104
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/14-link-boards-from-footer/",
                  "files": 3,
                  "add": 2406,
                  "del": 351,
                  "kinds": {
                    "boards": 2757
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/org-work-board/",
                  "files": 2,
                  "add": 800,
                  "del": 138,
                  "kinds": {
                    "boards": 938
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 284,
              "del": 47,
              "kinds": {
                "boards": 331
              },
              "system": null
            }
          ]
        },
        {
          "path": "server/",
          "files": 4,
          "add": 182,
          "del": 6,
          "kinds": {
            "code": 43,
            "tests": 133,
            "build": 12
          },
          "system": "server",
          "children": [
            {
              "path": "server/src/",
              "files": 3,
              "add": 174,
              "del": 2,
              "kinds": {
                "code": 43,
                "tests": 133
              },
              "system": "server",
              "children": [
                {
                  "path": "server/src/test/",
                  "files": 2,
                  "add": 133,
                  "del": 0,
                  "kinds": {
                    "tests": 133
                  },
                  "system": "server",
                  "children": [
                    {
                      "path": "server/src/test/kotlin/",
                      "files": 2,
                      "add": 133,
                      "del": 0,
                      "kinds": {
                        "tests": 133
                      },
                      "system": "server"
                    }
                  ]
                },
                {
                  "path": "server/src/main/",
                  "files": 1,
                  "add": 41,
                  "del": 2,
                  "kinds": {
                    "code": 43
                  },
                  "system": "server",
                  "children": [
                    {
                      "path": "server/src/main/kotlin/",
                      "files": 1,
                      "add": 41,
                      "del": 2,
                      "kinds": {
                        "code": 43
                      },
                      "system": "server"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "gradle/",
          "files": 1,
          "add": 2,
          "del": 0,
          "kinds": {
            "build": 2
          },
          "system": null
        }
      ],
      "largest": [
        {
          "path": "docs/plans/32-log-unhandled-errors/dashboard.html",
          "add": 6890,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/plan.js",
          "add": 1238,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/plan.json",
          "add": 1235,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/dashboard.html",
          "add": 802,
          "del": 117,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/plan.js",
          "add": 802,
          "del": 117,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/plan.json",
          "add": 802,
          "del": 117,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/org-work-board/board.json",
          "add": 400,
          "del": 69,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/org-work-board/index.html",
          "add": 400,
          "del": 69,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 270,
          "del": 33,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 238,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 236,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 236,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/plan.md",
          "add": 157,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/superseded/plan-2026-12-23.md",
          "add": 104,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/consequences.md",
          "add": 78,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/final-implementation.md",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "server/src/test/kotlin/com/spartanlaboratories/testing/gating/server/plugins/HttpTest.kt",
          "add": 68,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "server"
        },
        {
          "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/plugins/UnhandledErrorLoggingTest.kt",
          "add": 65,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "server"
        },
        {
          "path": "server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt",
          "add": 41,
          "del": 2,
          "bin": false,
          "kind": "code",
          "system": "server"
        },
        {
          "path": "server/build.gradle.kts",
          "add": 8,
          "del": 4,
          "bin": false,
          "kind": "build",
          "system": "server"
        },
        {
          "path": "docs/dashboards/state.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/dashboards/workspace.dsl",
          "add": 4,
          "del": 4,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "gradle/libs.versions.toml",
          "add": 2,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "CHANGELOG.md",
          "add": 1,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        }
      ],
      "rest": {
        "files": 0,
        "add": 0,
        "del": 0
      }
    }
  },
  "systems": [
    {
      "slug": "server",
      "name": "server",
      "slot": 2,
      "top": "server",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-24T03:24:04Z",
    "updated": "2026-12-24T03:24:04Z",
    "detail": "Landed in PR #101.",
    "steps": [
      "sizing",
      "plan",
      "branch",
      "implementation",
      "qa",
      "remediation",
      "document",
      "landing",
      "merge",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-24T01:25:49Z"
    },
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-24T03:24:04Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-24T01:02:30Z",
          "endedBy": "sized",
          "to": "plan"
        }
      ],
      "plan": [
        {
          "since": "2026-12-24T01:02:30Z",
          "ended": "2026-12-24T01:16:04Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "sized",
            "at": "2026-12-24T01:02:30Z"
          },
          "detail": "The server logs its one message, an unhandled error, through Ktor's application log instead of kotlin-logging; the fix stays inside the server's HTTP setup and its build.",
          "plan": {
            "state": "writing",
            "since": "2026-12-24T01:02:30Z"
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-24T01:16:04Z",
          "ended": "2026-12-24T01:17:35Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-24T01:16:04Z"
          },
          "detail": "The plan is written: a file-level kotlin-logging logger in Http.kt, kotlin-logging 8.0.7 in the server's build, and an integration test that fails on today's code by the logger's name.",
          "branch": "fix/issue-32-log-errors-with-kotlin-logging"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-24T01:17:35Z",
          "ended": "2026-12-24T01:20:38Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T01:20:38Z"
          },
          "detail": "The change is built as planned, with no deviation: the regression test failed on the earlier code by the logger's name and passes now, and all 20 of the server's tests pass."
        }
      ],
      "qa": [
        {
          "since": "2026-12-24T01:20:38Z",
          "ended": "2026-12-24T01:25:49Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T01:20:38Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T01:25:49Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "32-log-unhandled-errors/ca070e8d/tests/index.html",
              "note": "The code check found nothing. The test check has one finding: the change edits `configureHttp`, and no gating test covers it; only the integration test `UnhandledErrorLoggingTest` holds the new log call, and the plan does not say why that is enough. All 20 of the server's tests pass: 16 integration tests, and the 4 of `ApplicationTest`, which is in no test set. The plan is revised first, then the Correction, then the next Quality Review."
            }
          ]
        },
        {
          "since": "2026-12-24T01:37:26Z",
          "ended": "2026-12-24T01:44:07Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-24T01:37:26Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-24",
              "at": "2026-12-24T01:44:07Z",
              "findings": {
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "32-log-unhandled-errors/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-24T01:25:49Z",
          "ended": "2026-12-24T01:37:26Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-24T01:37:26Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "A gating test runs `configureHttp` on its own, and the server has a `gatingTest` task; the test fails on the earlier log call and passes now, with all 21 of the server's tests passing.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "The plan adds a gating test",
                "state": "done",
                "finished": "2026-12-24T01:35:26Z",
                "report": "The plan settles the gating gap with a gating test of `configureHttp` and a `gatingTest` task; both are being built."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-24T01:35:26Z",
                "finished": "2026-12-24T01:37:26Z",
                "report": "A gating test runs `configureHttp` on its own, and the server has a `gatingTest` task; the test fails on the earlier log call and passes now, with all 21 of the server's tests passing."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-24T01:37:26Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-24",
              "at": "2026-12-24T01:25:49Z",
              "findings": {
                "test": 1,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 1
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "32-log-unhandled-errors/ca070e8d/tests/index.html",
              "note": "The code check found nothing. The test check has one finding: the change edits `configureHttp`, and no gating test covers it; only the integration test `UnhandledErrorLoggingTest` holds the new log call, and the plan does not say why that is enough. All 20 of the server's tests pass: 16 integration tests, and the 4 of `ApplicationTest`, which is in no test set. The plan is revised first, then the Correction, then the next Quality Review."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-24T01:44:07Z",
          "ended": "2026-12-24T02:33:05Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-24T02:30:07Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-24T01:59:11Z",
                "finished": "2026-12-24T02:06:38Z",
                "report": "The API reference has no findings; the source comments of the server's HTTP setup and its two tests are being completed."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-24T02:06:38Z",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-24T02:09:44Z",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-24T02:21:42Z",
                "finished": "2026-12-24T02:26:30Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-24T02:26:30Z",
                "finished": "2026-12-24T02:30:07Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Merge this change to main now, which starts a deploy to staging?",
              "options": [
                "Merge it",
                "Not now"
              ],
              "answer": null,
              "asked": "2026-12-24T02:33:05Z",
              "answered": "2026-12-24T03:14:11Z"
            }
          ]
        },
        {
          "since": "2026-12-24T03:14:11Z",
          "ended": "2026-12-24T03:14:49Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "resumed",
            "at": "2026-12-24T03:14:11Z"
          },
          "detail": "The owner said to merge it.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-24T01:59:11Z",
                "finished": "2026-12-24T02:06:38Z",
                "report": "The API reference has no findings; the source comments of the server's HTTP setup and its two tests are being completed."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-24T02:06:38Z",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-24T02:09:44Z",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "finished": "2026-12-24T02:18:29Z",
                "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-24T02:21:42Z",
                "finished": "2026-12-24T02:26:30Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-24T02:26:30Z",
                "finished": "2026-12-24T02:30:07Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-24T03:14:49Z",
          "ended": "2026-12-24T03:17:56Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-24T03:14:49Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-24T03:17:56Z",
          "ended": "2026-12-24T03:24:04Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-24T03:17:56Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-24",
        "at": "2026-12-24T01:25:49Z",
        "findings": {
          "test": 1,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 1
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "32-log-unhandled-errors/ca070e8d/tests/index.html",
        "note": "The code check found nothing. The test check has one finding: the change edits `configureHttp`, and no gating test covers it; only the integration test `UnhandledErrorLoggingTest` holds the new log call, and the plan does not say why that is enough. All 20 of the server's tests pass: 16 integration tests, and the 4 of `ApplicationTest`, which is in no test set. The plan is revised first, then the Correction, then the next Quality Review."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-24",
        "at": "2026-12-24T01:44:07Z",
        "findings": {
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "32-log-unhandled-errors/949b5d33/tests/index.html"
      }
    ],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": null,
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-24T01:59:11Z",
          "finished": "2026-12-24T02:06:38Z",
          "report": "The API reference has no findings; the source comments of the server's HTTP setup and its two tests are being completed."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-24T02:06:38Z",
          "finished": "2026-12-24T02:18:29Z",
          "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-24T02:18:29Z",
          "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-24T02:09:44Z",
          "finished": "2026-12-24T02:18:29Z",
          "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "finished": "2026-12-24T02:18:29Z",
          "report": "The source comments are final, the API reference generates with no warning, the gating and integration tests pass on the final files, the plan documents match the build, and the changelog has its entry. The README needs no change."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-24T02:21:42Z",
          "finished": "2026-12-24T02:26:30Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-24T02:26:30Z",
          "finished": "2026-12-24T02:30:07Z"
        }
      ]
    },
    "asked": [
      {
        "step": "document",
        "text": "Merge this change to main now, which starts a deploy to staging?",
        "options": [
          "Merge it",
          "Not now"
        ],
        "answer": null,
        "asked": "2026-12-24T02:33:05Z",
        "answered": "2026-12-24T03:14:11Z"
      }
    ],
    "waits": [
      {
        "step": "document",
        "since": "2026-12-24T02:33:05Z",
        "ended": "2026-12-24T03:14:11Z",
        "by": "halted"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-24",
      "ref": "#32",
      "note": "nothing to research: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "where the logger lives and its name, how the build names the library, and what the test holds, weighed in plan.md §4 and §5"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-24",
      "ref": "plan.md",
      "note": "plan.md: the log call, the dependency, a regression test and a changelog entry; no separate consequences document"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-24",
      "ref": "PR #101",
      "note": "merged as 992b3a6"
    }
  ],
  "trail": [
    {
      "date": "2026-12-24",
      "column": "gap",
      "label": "Sized; the plan starts"
    },
    {
      "date": "2026-12-24",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Branch `fix/issue-32-log-errors-with-kotlin-logging` cut; implementation starts"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Implementation stage reported"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 1: changes requested, 1 finding (1 other; 1 test)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Reconcile documentation, Reconcile plan in parallel"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The owner's go-ahead to merge, because the merge starts a deploy to staging.)"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-24",
      "column": "built",
      "label": "Landed in PR #101, merge 992b3a6",
      "ref": "PR #101"
    }
  ],
  "rows": [
    {
      "id": "unhandled-error-log",
      "group": "Code",
      "system": "server",
      "name": "The unhandled error's log call",
      "where": "`configureHttp` in `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt`",
      "gap": {
        "kind": "debt",
        "summary": "The server's one log call goes around kotlin-logging. When a request ends in an exception, the `StatusPages` handler writes `Unhandled error` and the cause through `call.application.log`, Ktor's application log and an slf4j logger, where the logging policy has all Kotlin code log through kotlin-logging, applications included.",
        "evidence": [
          "`server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt:51-54` — the handler logs through `call.application.log`, then answers 500 with a fixed message",
          "`server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt:8` — the import of Ktor's `log`, used by this call alone",
          "[Logging: Kotlin code logs through kotlin-logging](https://github.com/SpartanLaboratories/.github/blob/main/policy/logging/README.md#kotlin-code-logs-through-kotlin-logging) — the policy the call does not meet"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The handler logs an unhandled exception through a kotlin-logging logger, at `ERROR`, with the message `Unhandled error` and the exception as its cause.",
            "ref": "plan.md#42-the-log-call",
            "excerpt": {
              "ref": "plan.md#42-the-log-call",
              "heading": "4.2 The log call",
              "paragraph": "In `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt`:",
              "hash": "d566cfa3f01d"
            }
          },
          {
            "text": "The logger is a private top-level value of `Http.kt`, named after the file.",
            "ref": "plan.md#42-the-log-call",
            "excerpt": {
              "ref": "plan.md#42-the-log-call",
              "heading": "4.2 The log call",
              "paragraph": "In `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt`:",
              "hash": "d566cfa3f01d"
            }
          },
          {
            "text": "The request is still answered 500 with `{\"message\":\"Internal server error\"}`.",
            "ref": "plan.md#1-requirements",
            "excerpt": {
              "ref": "plan.md#1-requirements",
              "heading": "1. Requirements",
              "paragraph": "The server logs an unhandled error through a kotlin-logging logger (8.0.7), with slf4j and logback underneath: the logging policy has all Kotlin code log through kotlin-logging. · The record keeps its level (ERROR), its message (`Unhandled error`) and its cause (the exception). · The request is still answered 500 with `{\"message\":\"Internal server error\"}`. · Regression tests hold the record and the answer, and fail on the code as it is today: one in the integration tests, and one in the gating tests, where a changed function is covered before it is committed.",
              "hash": "c19ef6eafc99"
            }
          },
          {
            "text": "`configureHttp` gains KDoc that states the error answer and what is logged.",
            "ref": "plan.md#42-the-log-call",
            "excerpt": {
              "ref": "plan.md#42-the-log-call",
              "heading": "4.2 The log call",
              "paragraph": "In `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt`:",
              "hash": "d566cfa3f01d"
            }
          }
        ],
        "defense": "A fix inside one file of one system. It changes which logger writes the record and nothing else about it: the level, the message, the cause and the 500 answer stay. The logger is private to `Http.kt`, since only this file logs through it, and it takes the file's name, so the output says where the record comes from.",
        "steps": [
          {
            "id": "4.2",
            "what": "Declare the private logger at the top of the file, log the unhandled error through it, drop the import of Ktor's `log`, group the file's imports and give `configureHttp` its KDoc.",
            "files": [
              "server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt"
            ],
            "check": "`UnhandledErrorLoggingTest` passes, and `./gradlew dokkaGeneratePublicationHtml` renders the reference with no warning",
            "link": "plan.md#42-the-log-call"
          },
          {
            "id": "4.3",
            "what": "Record the change and the record's new logger name in the changelog, under Unreleased, Changed. The README describes no logging and stays as it is.",
            "files": [
              "CHANGELOG.md"
            ],
            "link": "plan.md#43-the-changelog"
          }
        ],
        "tests": [
          "integration — `UnhandledErrorLoggingTest`, new: the record's logger, level, message and cause, and the 500 answer",
          "the server's other tests, unchanged: all run with `./gradlew :server:test`"
        ],
        "risks": [
          "The logger's name in the output changes from `Application` to `com.spartanlaboratories.server.plugins.Http`, so a filter keyed on `Application` no longer matches this record; `logback.xml` names only the root and `io.netty`, so its level and appender stay",
          "kotlin-logging prints one line of its own to standard output, outside logback's pattern, when the first logger is made; `KOTLIN_LOGGING_STARTUP_MESSAGE=false` turns it off",
          "The handler still answers every exception with 500, a request path Ktor cannot decode included, and logs it as unhandled: that behaviour is not part of this fix"
        ],
        "source": "plan.md §3, §4.2, §4.3, §6",
        "link": "plan.md#42-the-log-call"
      },
      "options": [
        {
          "id": "file-level-kotlin-logging",
          "name": "A file-level kotlin-logging logger",
          "verdict": "accepted",
          "signature": "private val logger = KotlinLogging.logger {}",
          "summary": "A private top-level logger in `Http.kt`, which kotlin-logging names after the file, `com.spartanlaboratories.server.plugins.Http`.",
          "source": "plan.md §4.2",
          "link": "plan.md#42-the-log-call"
        },
        {
          "id": "keep-application-log",
          "name": "Keep Ktor's application log",
          "why": "It is the gap itself: the logging policy has Kotlin code log through kotlin-logging.",
          "verdict": "declined",
          "summary": "The call as it stands: Ktor's application logger, an slf4j logger named `Application`.",
          "source": "plan.md §3",
          "link": "plan.md#3-root-cause"
        },
        {
          "id": "injected-logger",
          "name": "Pass the logger into `configureHttp`",
          "why": "Nothing would supply a different logger, and logback's configuration already decides where records go.",
          "verdict": "declined",
          "summary": "`configureHttp` takes the logger as a parameter, and its caller supplies it.",
          "wins": "If a caller had a different logger to supply, which none has.",
          "source": "plan.md §4.2",
          "link": "plan.md#42-the-log-call"
        },
        {
          "id": "logger-named-application",
          "name": "Name the logger `Application`",
          "why": "It would leave the output as it was and hide where the record comes from.",
          "verdict": "declined",
          "summary": "A kotlin-logging logger given Ktor's name, so the output reads as before.",
          "wins": "If a filter keyed on `Application` had to go on matching this record; `logback.xml` holds none.",
          "source": "plan.md §4.2, §6",
          "link": "plan.md#42-the-log-call"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          "server/src/main/kotlin/com/spartanlaboratories/server/plugins/Http.kt",
          "CHANGELOG.md"
        ],
        "verified": "`UnhandledErrorLoggingTest` and `HttpTest` pass, all 21 of the server's tests pass, the API reference renders with no Dokka warning and carries the description of `configureHttp`, and the packaged server jar logs an exception as `ERROR c.s.server.plugins.Http - Unhandled error`.",
        "statements": [
          {
            "text": "The `StatusPages` handler in `configureHttp` was changed to log with `logger.error(cause) { \"Unhandled error\" }`, through a kotlin-logging logger: `ERROR`, the message `Unhandled error` and the exception as the cause.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          },
          {
            "text": "The logger was declared as a private top-level value of `Http.kt`; its records reach logback under the name `com.spartanlaboratories.server.plugins.Http`. The changelog's entry, under Unreleased, Changed, gives that name.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          },
          {
            "text": "The 500 answer with `{\"message\":\"Internal server error\"}` was left as it was; both new tests assert the status and the decoded body.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "91439d6f3471"
            }
          },
          {
            "text": "`configureHttp` was given the planned KDoc, with the error answer and what is logged, and more: what a caller must do, the format of `site.corsOrigins` and security notes. `ApiError`, the body of the error answer, was given KDoc too.",
            "state": "amended",
            "ref": "final-implementation.md#deviations",
            "excerpt": {
              "ref": "final-implementation.md#deviations",
              "heading": "Deviations",
              "paragraph": "Both are documentation only; the code and the tests are as planned.",
              "hash": "0091c570776e"
            }
          }
        ],
        "changes": [
          {
            "what": "The KDoc of `configureHttp` says more than the planned paragraph, which it keeps: call it once per application and install `configureSerialization` too, when the record is written and when a response is compressed, the format of `site.corsOrigins` and what a listed origin may send, and what the headers, the CORS list and the fixed error body protect. A line comment marks an origin without a scheme.",
            "why": "The documentation standard asks for a function's preconditions, the format of what crosses a boundary, the thread its work runs on, and security notes on security-sensitive code. Documentation only: the code is as planned.",
            "when": "Document",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "`ApiError` has KDoc, which the plan does not name.",
            "why": "The documentation standard asks for KDoc on every public class and for the wire format of a serializable type, and `ApiError` is the body of the error answer the new tests hold.",
            "when": "Document",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "kotlin-logging-dependency",
      "group": "Code",
      "system": "server",
      "name": "kotlin-logging in the server's build",
      "where": "`gradle/libs.versions.toml` and `server/build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "The build does not declare kotlin-logging. The version catalog holds no entry for it and no module depends on it, so the server has no kotlin-logging logger to call. The backend is in place: the server already depends on logback, which writes what slf4j receives to the console.",
        "evidence": [
          "`gradle/libs.versions.toml:1-28` — the versions and libraries, logback among them and no kotlin-logging",
          "`server/build.gradle.kts:23-40` — the server's dependencies: `shared`, Ktor, logback and the test libraries",
          "`server/src/main/resources/logback.xml:7-9` — the root logger, at `INFO`, writes to the console"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The version catalog declares kotlin-logging 8.0.7 by its JVM artifact, `io.github.oshai:kotlin-logging-jvm`.",
            "ref": "plan.md#41-the-build",
            "excerpt": {
              "ref": "plan.md#41-the-build",
              "heading": "4.1 The build",
              "paragraph": "`gradle/libs.versions.toml`: `kotlin-logging = \"8.0.7\"` under `[versions]`, and `kotlin-logging = { module = \"io.github.oshai:kotlin-logging-jvm\", version.ref = \"kotlin-logging\" }` under `[libraries]`. The server is a JVM module, so the entry names the JVM artifact. · `server/build.gradle.kts`: `implementation(libs.kotlin.logging)` after `implementation(libs.logback.classic)`. · No slf4j dependency is declared. kotlin-logging-jvm 8.0.7 brings only `kotlin-stdlib`; `slf4j-api` 2.0.19 is already on the server's classpaths through `logback-classic` and Ktor, and kotlin-logging logs to slf4j by …",
              "hash": "d82de9be3e33"
            }
          },
          {
            "text": "The server takes it as an `implementation` dependency.",
            "ref": "plan.md#41-the-build",
            "excerpt": {
              "ref": "plan.md#41-the-build",
              "heading": "4.1 The build",
              "paragraph": "`gradle/libs.versions.toml`: `kotlin-logging = \"8.0.7\"` under `[versions]`, and `kotlin-logging = { module = \"io.github.oshai:kotlin-logging-jvm\", version.ref = \"kotlin-logging\" }` under `[libraries]`. The server is a JVM module, so the entry names the JVM artifact. · `server/build.gradle.kts`: `implementation(libs.kotlin.logging)` after `implementation(libs.logback.classic)`. · No slf4j dependency is declared. kotlin-logging-jvm 8.0.7 brings only `kotlin-stdlib`; `slf4j-api` 2.0.19 is already on the server's classpaths through `logback-classic` and Ktor, and kotlin-logging logs to slf4j by …",
              "hash": "d82de9be3e33"
            }
          },
          {
            "text": "No slf4j dependency is declared: slf4j is already on the server's classpath through logback and Ktor.",
            "ref": "plan.md#41-the-build",
            "excerpt": {
              "ref": "plan.md#41-the-build",
              "heading": "4.1 The build",
              "paragraph": "`gradle/libs.versions.toml`: `kotlin-logging = \"8.0.7\"` under `[versions]`, and `kotlin-logging = { module = \"io.github.oshai:kotlin-logging-jvm\", version.ref = \"kotlin-logging\" }` under `[libraries]`. The server is a JVM module, so the entry names the JVM artifact. · `server/build.gradle.kts`: `implementation(libs.kotlin.logging)` after `implementation(libs.logback.classic)`. · No slf4j dependency is declared. kotlin-logging-jvm 8.0.7 brings only `kotlin-stdlib`; `slf4j-api` 2.0.19 is already on the server's classpaths through `logback-classic` and Ktor, and kotlin-logging logs to slf4j by …",
              "hash": "d82de9be3e33"
            }
          }
        ],
        "defense": "The log call needs the library, at the one version the logging policy sets, and the server is the only module that logs. The backend is already there: kotlin-logging writes to slf4j by default on the JVM, and logback receives it as it does today, so one catalog entry and one dependency line are the whole change to the build.",
        "steps": [
          {
            "id": "4.1",
            "what": "Add the version and the library to the version catalog, and the `implementation` dependency to the server, after logback's.",
            "files": [
              "gradle/libs.versions.toml",
              "server/build.gradle.kts"
            ],
            "check": "`./gradlew :server:test`: the server compiles against the library and all its tests pass",
            "link": "plan.md#41-the-build"
          }
        ],
        "tests": [
          "integration — `UnhandledErrorLoggingTest`: the record written through kotlin-logging reaches logback"
        ],
        "risks": [
          "The server jar and the Docker image carry one more jar; its one dependency, `kotlin-stdlib` 2.1.21, is older than the build's, so nothing else on the classpath moves"
        ],
        "source": "plan.md §4.1, §6",
        "link": "plan.md#41-the-build"
      },
      "options": [
        {
          "id": "jvm-artifact",
          "name": "Declare the JVM artifact",
          "verdict": "accepted",
          "summary": "`io.github.oshai:kotlin-logging-jvm` 8.0.7 in the version catalog, taken by the server alone.",
          "source": "plan.md §4.1",
          "link": "plan.md#41-the-build"
        },
        {
          "id": "multiplatform-coordinates",
          "name": "Declare `io.github.oshai:kotlin-logging`, the multiplatform coordinates",
          "why": "The server is a JVM module, so the JVM artifact is named directly.",
          "verdict": "declined",
          "summary": "The library's multiplatform module, named without a platform.",
          "wins": "If a multiplatform module logged; only the JVM server does.",
          "source": "plan.md §4.1",
          "link": "plan.md#41-the-build"
        },
        {
          "id": "declare-slf4j-api",
          "name": "Also declare `slf4j-api`",
          "why": "slf4j is already on the server's classpath through logback and Ktor.",
          "verdict": "declined",
          "summary": "A second entry in the version catalog, for the API kotlin-logging writes to.",
          "wins": "If nothing else brought slf4j; `slf4j-api` 2.0.19 comes with `logback-classic` and Ktor.",
          "source": "plan.md §4.1",
          "link": "plan.md#41-the-build"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The version catalog gained kotlin-logging 8.0.7 and its library entry, `io.github.oshai:kotlin-logging-jvm`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          },
          {
            "text": "`server/build.gradle.kts` took it as an `implementation` dependency, directly after logback's.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          },
          {
            "text": "No slf4j dependency was declared.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          }
        ],
        "files": [
          "gradle/libs.versions.toml",
          "server/build.gradle.kts"
        ],
        "verified": "The server compiled against the library and all 21 of its tests pass; `UnhandledErrorLoggingTest` finds the record in logback."
      }
    },
    {
      "id": "unhandled-error-test",
      "group": "Tests",
      "system": "server",
      "name": "A test of the unhandled error",
      "where": "`server/src/test/kotlin/com/spartanlaboratories/`",
      "gap": {
        "kind": "missing",
        "summary": "No test reaches the unhandled error. The server's tests cover the API's answers, an unknown path's 404 and the served site; none makes a request fail, so neither the logged message and its cause nor the 500 answer is held by a test.",
        "evidence": [
          "`server/src/test/kotlin/com/spartanlaboratories/server/ApplicationTest.kt:25-51` — the health, organization, unknown path and frontend tests",
          "`server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt` — the served API reference and web bundle, no failing request"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An integration test sends a request to a route that throws and reads the record that reaches logback.",
            "ref": "plan.md#5-regression-test",
            "excerpt": {
              "ref": "plan.md#5-regression-test",
              "heading": "5. Regression test",
              "paragraph": "Two classes hold the change, each in the package of its set. Both use `kotlin.test`, as the module's other classes do, and group their imports.",
              "hash": "ea0d211b0c2a"
            }
          },
          {
            "text": "It holds the logger's name, which is what fails on today's code.",
            "ref": "plan.md#5-regression-test",
            "excerpt": {
              "ref": "plan.md#5-regression-test",
              "heading": "5. Regression test",
              "paragraph": "Two classes hold the change, each in the package of its set. Both use `kotlin.test`, as the module's other classes do, and group their imports.",
              "hash": "ea0d211b0c2a"
            }
          },
          {
            "text": "It holds the record's level, message and cause, and the 500 answer.",
            "ref": "plan.md#5-regression-test",
            "excerpt": {
              "ref": "plan.md#5-regression-test",
              "heading": "5. Regression test",
              "paragraph": "Two classes hold the change, each in the package of its set. Both use `kotlin.test`, as the module's other classes do, and group their imports.",
              "hash": "ea0d211b0c2a"
            }
          }
        ],
        "defense": "The logger's name is the one thing the fix changes in what comes out, so it is the assertion that fails today and passes after. The others pass today and hold what must not change. The test is written first and run on the unchanged code, so its failure is seen before the fix.",
        "steps": [
          {
            "id": "5",
            "what": "Add the test, see it fail on the logger's name on the unchanged `Http.kt`, make the fix, then run it again and the server's whole test run.",
            "files": [
              "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/plugins/UnhandledErrorLoggingTest.kt"
            ],
            "check": "`./gradlew :server:integrationTest` for the class, failing before the fix and passing after it, then `./gradlew :server:test`",
            "link": "plan.md#5-regression-test"
          }
        ],
        "tests": [
          "integration — `UnhandledErrorLoggingTest`, new: a route that throws, the record in logback and the 500 answer"
        ],
        "risks": [
          "The cause is compared by its class and message, not its identity: under the test JVM the handler receives a copy of the thrown exception",
          "Under the test host Ktor's application logger is `io.ktor.test`, not `Application`, so that is the name the test reports when it fails today"
        ],
        "source": "plan.md §5",
        "link": "plan.md#5-regression-test"
      },
      "options": [
        {
          "id": "integration-record-and-name",
          "name": "An integration test of the record and its logger's name",
          "verdict": "accepted",
          "summary": "`UnhandledErrorLoggingTest` drives the whole server module with a route that throws, and reads the record from an appender on logback's root logger.",
          "source": "plan.md §5",
          "link": "plan.md#5-regression-test"
        },
        {
          "id": "message-only",
          "name": "Check only that the message is logged",
          "why": "It passes on today's code, so it would not hold the change.",
          "verdict": "declined",
          "summary": "A test that looks for `Unhandled error` in the log and nothing more.",
          "source": "plan.md §5",
          "link": "plan.md#5-regression-test"
        },
        {
          "id": "component-test",
          "name": "A component test",
          "why": "The test drives the whole server and reads what reaches the logging backend with nothing mocked, which is what the integration tests are for.",
          "verdict": "declined",
          "summary": "The same check placed among the component tests.",
          "source": "plan.md §5",
          "link": "plan.md#5-regression-test"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`UnhandledErrorLoggingTest` was added to the integration tests with one test, `unhandledErrorIsLoggedAndAnswered500`: it runs the whole server module with a route that throws and reads the record from an appender on logback's root logger. `HttpTest` was added beside it in the gating tests, with the server's new `gatingTest` task.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The build, as planned. `gradle/libs.versions.toml` has the `kotlin-logging` version, 8.0.7, and the library entry for `io.github.oshai:kotlin-logging-jvm`; `server/build.gradle.kts` has `implementation(libs.kotlin.logging)`. No slf4j dependency is declared. · The log call, as planned. `Http.kt` declares a private top-level `logger`, and the `StatusPages` handler in `configureHttp` logs with `logger.error(cause) { \"Unhandled error\" }`. The file's imports are grouped. `configureHttp` and `ApiError` have KDoc, which goes beyond the plan's (deviations 1 and 2). · The regression tests, as planned, …",
              "hash": "35702f02ecd0"
            }
          },
          {
            "text": "It asserts the logger's name, `com.spartanlaboratories.server.plugins.Http`; on the earlier code it failed there, on `io.ktor.test`.",
            "state": "as-planned",
            "ref": "final-implementation.md#measurements",
            "excerpt": {
              "ref": "final-implementation.md#measurements",
              "heading": "Measurements",
              "paragraph": "All were measured on Windows.",
              "hash": "94e7bbd75b51"
            }
          },
          {
            "text": "It asserts `ERROR`, the message `Unhandled error`, the exception's class and message, the 500 status and the decoded error body.",
            "state": "as-planned",
            "ref": "final-implementation.md#acceptance",
            "excerpt": {
              "ref": "final-implementation.md#acceptance",
              "heading": "Acceptance",
              "paragraph": "",
              "hash": "91439d6f3471"
            }
          }
        ],
        "files": [
          "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/plugins/UnhandledErrorLoggingTest.kt",
          "server/src/test/kotlin/com/spartanlaboratories/testing/gating/server/plugins/HttpTest.kt",
          "server/build.gradle.kts"
        ],
        "verified": "Each test fails with the earlier log call, `UnhandledErrorLoggingTest` on the logger's name and `HttpTest` because no record reaches the file's logger, and passes as built; `:server:test` passes, 21 of 21, none skipped.",
        "summary": null,
        "changes": [
          {
            "what": "A gating test, `HttpTest`, and a `gatingTest` task for the server were added to the plan and built. The test installs `configureHttp` with only the serialization its error answer needs, and holds the 500 answer and exactly one record on the file's logger.",
            "why": "Quality Review 1 found that the change edits `configureHttp` and no gating test covers it, and that the plan did not say why the integration test alone was enough. The testing policy has the gating tests cover a changed function before it is committed, and the server had no task for them.",
            "when": "Quality Review 1 · Resolution",
            "link": "plan.md#52-the-gating-test-and-its-task"
          }
        ]
      }
    },
    {
      "id": "call-logging",
      "group": "Left for later",
      "system": "server",
      "name": "Ktor's call logging",
      "where": "`configureMonitoring` in `server/src/main/kotlin/com/spartanlaboratories/server/plugins/Monitoring.kt`",
      "gap": {
        "kind": "debt",
        "summary": "The server names slf4j in one more place. The `CallLogging` plugin, which logs each request under `/api`, is set to an slf4j `Level`. The plugin and the type its setting takes are Ktor's, not the server's own logging, and the issue leaves them as they are.",
        "evidence": [
          "`server/src/main/kotlin/com/spartanlaboratories/server/plugins/Monitoring.kt:7-13` — `CallLogging` with `Level.INFO` from slf4j, for paths under `/api`",
          "#32 — the call logging \"is Ktor's and stays\""
        ]
      },
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "Ktor's `CallLogging` keeps its slf4j level: the plugin and the type its setting takes are Ktor's.",
            "ref": "plan.md#2-non-goals",
            "excerpt": {
              "ref": "plan.md#2-non-goals",
              "heading": "2. Non-goals",
              "paragraph": "Ktor's call logging (`CallLogging` in `Monitoring.kt`) keeps its slf4j `Level`: the plugin and the type its setting takes are Ktor's. · The record gains no structured fields. · The handler still answers every exception with 500, Ktor's own client errors included (SpartanLaboratories/OrganizationPage#94): a request path Ktor cannot decode (`GET /%zz`) is answered 500 and logged as unhandled. · Grouping the imports of files this change does not edit (#34), moving the server's tests to JUnit 5 (#37), the new `gatingTest` task with them, and moving `ApplicationTest` into a test set's package …",
              "hash": "9deb627a9699"
            }
          }
        ],
        "defense": "The logging policy is about what the server's own code logs. Here the server only sets an option of Ktor's plugin, whose type is slf4j's `Level`, so there is no log call to move. The issue leaves it as it is too.",
        "tests": [],
        "risks": [],
        "source": "plan.md §2",
        "link": "plan.md#2-non-goals"
      },
      "options": [
        {
          "id": "keep-call-logging",
          "name": "Leave Ktor's call logging as it is",
          "verdict": "accepted",
          "summary": "`Monitoring.kt` stays unedited: `CallLogging` at `INFO` for the paths under `/api`.",
          "source": "plan.md §2",
          "link": "plan.md#2-non-goals"
        },
        {
          "id": "replace-call-logging",
          "name": "Log requests through kotlin-logging instead",
          "why": "The plugin is Ktor's, and the logging of requests is no part of this fix.",
          "verdict": "declined",
          "summary": "A request log of the server's own in place of Ktor's plugin.",
          "source": "plan.md §2",
          "link": "plan.md#2-non-goals"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "`Monitoring.kt` was left unedited: `CallLogging` keeps slf4j's `Level.INFO` for the paths under `/api`.",
            "state": "as-planned"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A server fix with nothing published. Whoever reads the server's log sees the unhandled error under a new logger name, and one line from kotlin-logging at start-up, which a setting turns off; the message, its level and its cause stay. Visitors and callers of the API see no difference. The server jar and the Docker image carry one more jar, the API reference gains two descriptions, and the server's build gains a task for its gating tests.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "nothing is published from this repository; the build's version, 0.1.0, does not move"
    },
    "downstream": [
      {
        "who": "Readers of the server's log",
        "kind": "operator",
        "effect": "behaviour",
        "system": "server",
        "summary": "The `Unhandled error` record comes from `com.spartanlaboratories.server.plugins.Http` instead of `Application`; the console pattern prints it as `c.s.server.plugins.Http`. kotlin-logging prints one line of its own to standard output at start-up, which `KOTLIN_LOGGING_STARTUP_MESSAGE=false` turns off.",
        "link": "consequences.md#what-the-server-prints"
      },
      {
        "who": "Callers of the API",
        "kind": "consumer",
        "effect": "none",
        "system": "server",
        "summary": "The server's answers are the same: a request that ends in an exception is still answered 500 with `{\"message\":\"Internal server error\"}`, and the response headers, the compression and CORS did not change.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The server jar and the Docker image",
        "kind": "artifact",
        "effect": "additive",
        "system": "server",
        "summary": "Both carry one more jar, `kotlin-logging-jvm` 8.0.7; its one dependency, `kotlin-stdlib` 2.1.21, is older than the build's, so no other version moves.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "The site's API reference",
        "kind": "system",
        "effect": "additive",
        "system": "server",
        "summary": "The pages of `configureHttp` and `ApiError` gain descriptions. The reference ships in the site and in the server jar, so the next deployment shows them.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site's deployment",
        "kind": "system",
        "effect": "none",
        "system": null,
        "summary": "No workflow changed. The merge starts `OrganizationPage Deploy` as any change outside `docs/` does, and production still waits for approval. The deployment publishes the static site alone, so it looks as before but for the API reference's new descriptions and the commit `build-info.json` names.",
        "link": "plan.md#6-risks"
      },
      {
        "who": "The Gradle build and the server's tests",
        "kind": "system",
        "effect": "additive",
        "system": "server",
        "summary": "The version catalog gains the kotlin-logging entry, which only `server` uses. `server` has a `gatingTest` task beside `integrationTest`, which keeps its name and its filter; `check` and `test` run every test as before, the two new ones included, with no workflow change.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "A log filter keyed on `Application`",
        "need": "optional",
        "system": "server",
        "summary": "A filter or `<logger>` entry keyed on `Application` no longer matches this record; one meant to catch it names `com.spartanlaboratories.server.plugins.Http` instead. The repository's own `logback.xml` holds none and did not change.",
        "link": "consequences.md#what-the-server-prints"
      }
    ],
    "api": [],
    "conversion": [],
    "changes": [
      {
        "what": "The API reference gains two descriptions, not one: `ApiError` has its own beside `configureHttp`, whose description says more than planned.",
        "why": "The documentation standard asks for a description of every public class, the wire format of a serializable type, a function's preconditions and security notes; the plan named `configureHttp` alone (deviations 1 and 2).",
        "when": "Document",
        "ref": "final-implementation.md#deviations",
        "entry": "downstream.3",
        "system": "server"
      },
      {
        "what": "The build and the server's tests are now named among what the change reaches: `server` gained a `gatingTest` task beside `integrationTest`, and the version catalog the kotlin-logging entry.",
        "why": "The planned impact named no effect on the build. Quality Review 1 found that no gating test covered `configureHttp`, and the server had no task for that set.",
        "when": "Quality Review 1 · Resolution",
        "ref": "final-implementation.md#what-was-built",
        "entry": "downstream.5",
        "system": "server"
      }
    ],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius",
    "dump": {
      "computed": {
        "base": "6229789",
        "merge": "992b3a6",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "base": "b19d74be637d42a8886f62938564c82f6d0a39a0",
    "updated": "2026-12-24T01:44:07Z",
    "added": [
      {
        "class": "com.spartanlaboratories.testing.integration.server.plugins.UnhandledErrorLoggingTest",
        "module": "server",
        "testSet": "integration",
        "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/plugins/UnhandledErrorLoggingTest.kt",
        "tests": 1,
        "rows": [
          "unhandled-error-log",
          "unhandled-error-test"
        ],
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T01:44:07Z"
        },
        "stage": null
      },
      {
        "class": "com.spartanlaboratories.testing.gating.server.plugins.HttpTest",
        "module": "server",
        "testSet": "gating",
        "path": "server/src/test/kotlin/com/spartanlaboratories/testing/gating/server/plugins/HttpTest.kt",
        "tests": 1,
        "rows": [
          "unhandled-error-log",
          "unhandled-error-test"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T01:44:07Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "com.spartanlaboratories.testing.integration.server.ApiReferenceServingTest",
        "module": "server",
        "testSet": "integration",
        "tests": 15,
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T01:44:07Z"
        }
      },
      {
        "class": "com.spartanlaboratories.server.ApplicationTest",
        "module": "server",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-24T01:44:07Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "shared": {
          "gating": 1,
          "component": 1
        },
        "workflow-checks": {
          "gating": 2,
          "integration": 2
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "issue": 34,
      "title": "Group imports as the Commenting page sets out",
      "note": "`Http.kt` and the new tests group their imports here; the files this change does not edit are left to it."
    },
    {
      "issue": 37,
      "title": "JVM tests run on JUnit 4, not JUnit 5",
      "note": "The new tests use only `kotlin.test`, as the server's other test classes do; moving the module, its new `gatingTest` task included, is left to it."
    },
    {
      "issue": 66,
      "title": "Two test classes sit outside the packages of the test sets",
      "note": "The new tests sit in the packages of their sets from the start; moving `ApplicationTest` is left to it."
    },
    {
      "issue": 94,
      "title": "The server answers Ktor's client errors with 500 and logs them as unhandled",
      "note": "The handler takes every exception, a request path Ktor cannot decode among them. This fix keeps that behaviour and changes only the logger; which errors reach the log is left to it."
    },
    {
      "issue": 95,
      "title": "No test covers the server's CORS origins, default headers or compression",
      "note": "This change's tests hold the handling of exceptions alone. The CORS tests should also hold the methods a listed origin may send: `GET`, `HEAD` and `POST`, with `PUT` and `DELETE` refused."
    }
  ],
  "documents": [
    {
      "label": "plan.md",
      "path": "plan.md",
      "note": "the requirements, the root cause, the fix file by file, the regression tests and the risks"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the server prints, the blast radius, adoption, the neighbouring issues and two follow-ups"
    },
    {
      "label": "superseded/plan-2026-12-23.md",
      "path": "superseded/plan-2026-12-23.md",
      "note": "the plan before its revision after Quality Review 1, with the integration test alone"
    },
    {
      "label": "final-implementation.md",
      "path": "final-implementation.md",
      "note": "what was built, the acceptance of each requirement, the measurements and two deviations, both documentation only"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Tests Tab named the fixes after Quality Review 1 as the stage that added `UnhandledErrorLoggingTest`. The class was added before that review, which ran it, and the fixes did not change it, so it now names no stage: the first implementation report named none. Established from the review's recorded result and the file's last write, before the review's findings.",
        "when": "2026-12-24T01:40:40Z"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
