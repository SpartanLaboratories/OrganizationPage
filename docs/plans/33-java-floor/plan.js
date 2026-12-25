/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 33,
  "slug": "33-java-floor",
  "folder": "docs/plans/33-java-floor",
  "kind": "issue",
  "title": "Java floor",
  "issueTitle": "Set a Java floor apart from the toolchain",
  "function": "The organization's build policy has every repository that builds for the JVM set a Java floor, the oldest Java release its compiled output runs on, apart from the toolchain that runs the build, and no lower than 11. The three modules that compile for the JVM, `shared`, `server` and `workflow-checks`, set a toolchain of 21 and nothing else, so 21 is their floor by default and not by choice. This work chooses the floor, compiles the three modules to it from one place, publishes it as the `TargetJvmVersion` attribute and has `check` guard it. `web` compiles to JavaScript and has no Java floor.",
  "status": "built",
  "sized": "2026-12-25T02:51:48Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-33-java-floor",
  "baseline": {
    "ref": "main",
    "sha": "bbdd5d56b222302804ef9e45d9fcbbddac8df84f",
    "date": "2026-12-24"
  },
  "asBuilt": {
    "sha": "bc8cbb2e816771ce8cb8aa928a9ba2ce9afb6456",
    "merge": "bc8cbb2e816771ce8cb8aa928a9ba2ce9afb6456",
    "pr": 123,
    "date": "2026-12-25",
    "at": "2026-12-25T20:27:39Z",
    "footprint": {
      "computed": {
        "base": "4d70ccb",
        "merge": "bc8cbb2",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 42,
        "add": 21451,
        "del": 1049,
        "byKind": {
          "code": {
            "files": 1,
            "add": 3,
            "del": 2
          },
          "tests": {
            "files": 7,
            "add": 669,
            "del": 0
          },
          "build": {
            "files": 12,
            "add": 431,
            "del": 11
          },
          "documents": {
            "files": 6,
            "add": 2547,
            "del": 6
          },
          "boards": {
            "files": 16,
            "add": 17801,
            "del": 1030
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 20,
          "add": 20323,
          "del": 1030,
          "kinds": {
            "documents": 2522,
            "boards": 18831
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 15,
              "add": 20179,
              "del": 928,
              "kinds": {
                "documents": 2522,
                "boards": 18585
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/33-java-floor/",
                  "files": 7,
                  "add": 15792,
                  "del": 0,
                  "kinds": {
                    "documents": 2522,
                    "boards": 13270
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/33-java-floor/superseded/",
                      "files": 1,
                      "add": 1097,
                      "del": 0,
                      "kinds": {
                        "documents": 1097
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/32-log-unhandled-errors/",
                  "files": 3,
                  "add": 2606,
                  "del": 546,
                  "kinds": {
                    "boards": 3152
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/org-work-board/",
                  "files": 2,
                  "add": 848,
                  "del": 282,
                  "kinds": {
                    "boards": 1130
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 5,
              "add": 144,
              "del": 102,
              "kinds": {
                "boards": 246
              },
              "system": null
            }
          ]
        },
        {
          "path": "build-logic/",
          "files": 13,
          "add": 1079,
          "del": 0,
          "kinds": {
            "tests": 669,
            "build": 410
          },
          "system": null,
          "children": [
            {
              "path": "build-logic/src/",
              "files": 11,
              "add": 1037,
              "del": 0,
              "kinds": {
                "tests": 669,
                "build": 368
              },
              "system": null,
              "children": [
                {
                  "path": "build-logic/src/test/",
                  "files": 7,
                  "add": 669,
                  "del": 0,
                  "kinds": {
                    "tests": 669
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "build-logic/src/test/kotlin/",
                      "files": 7,
                      "add": 669,
                      "del": 0,
                      "kinds": {
                        "tests": 669
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "build-logic/src/main/",
                  "files": 4,
                  "add": 368,
                  "del": 0,
                  "kinds": {
                    "build": 368
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "build-logic/src/main/kotlin/",
                      "files": 4,
                      "add": 368,
                      "del": 0,
                      "kinds": {
                        "build": 368
                      },
                      "system": null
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
          "add": 7,
          "del": 0,
          "kinds": {
            "build": 7
          },
          "system": null
        },
        {
          "path": "server/",
          "files": 1,
          "add": 1,
          "del": 4,
          "kinds": {
            "build": 5
          },
          "system": "server"
        },
        {
          "path": "workflow-checks/",
          "files": 1,
          "add": 1,
          "del": 4,
          "kinds": {
            "build": 5
          },
          "system": "deployment"
        },
        {
          "path": "shared/",
          "files": 1,
          "add": 1,
          "del": 2,
          "kinds": {
            "build": 3
          },
          "system": "shared"
        }
      ],
      "largest": [
        {
          "path": "docs/plans/33-java-floor/dashboard.html",
          "add": 8227,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/plan.js",
          "add": 2523,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/plan.json",
          "add": 2520,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/plan.md",
          "add": 1146,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/superseded/plan-2026-12-25.md",
          "add": 1097,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/dashboard.html",
          "add": 870,
          "del": 182,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/plan.js",
          "add": 868,
          "del": 182,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/32-log-unhandled-errors/plan.json",
          "add": 868,
          "del": 182,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/org-work-board/board.json",
          "add": 424,
          "del": 141,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/org-work-board/index.html",
          "add": 424,
          "del": 141,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 333,
          "del": 50,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 300,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 300,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/VerifyJavaFloorTest.kt",
          "add": 228,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/consequences.md",
          "add": 168,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/JavaReleasesTest.kt",
          "add": 159,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaFloorScan.kt",
          "add": 146,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 81,
          "del": 60,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/VerifyJavaFloor.kt",
          "add": 118,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "docs/plans/33-java-floor/final-implementation.md",
          "add": 111,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt",
          "add": 91,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/JavaFloorScanTest.kt",
          "add": 83,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/gating/buildlogic/JavaFloorGuardTest.kt",
          "add": 72,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "docs/dashboards/content.json",
          "add": 44,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/deterministic/buildlogic/JavaFloorScanTest.kt",
          "add": 51,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/support/buildlogic/ClassFiles.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "build-logic/build.gradle.kts",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/support/buildlogic/InMemoryProject.kt",
          "add": 31,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": null
        },
        {
          "path": "README.md",
          "add": 24,
          "del": 6,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 9,
          "del": 9,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "build-logic/src/main/kotlin/organizationpage.java-floor.gradle.kts",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build-logic/settings.gradle.kts",
          "add": 11,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": "build.gradle.kts",
          "add": 9,
          "del": 1,
          "bin": false,
          "kind": "build",
          "system": null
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
          "path": "docs/dashboards/workspace.dsl",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "gradle/libs.versions.toml",
          "add": 7,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": null
        },
        {
          "path": ".dockerignore",
          "add": 3,
          "del": 2,
          "bin": false,
          "kind": "code",
          "system": null
        },
        {
          "path": "server/build.gradle.kts",
          "add": 1,
          "del": 4,
          "bin": false,
          "kind": "build",
          "system": "server"
        },
        {
          "path": "workflow-checks/build.gradle.kts",
          "add": 1,
          "del": 4,
          "bin": false,
          "kind": "build",
          "system": "deployment"
        },
        {
          "path": "shared/build.gradle.kts",
          "add": 1,
          "del": 2,
          "bin": false,
          "kind": "build",
          "system": "shared"
        },
        {
          "path": "settings.gradle.kts",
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
      "slug": "shared",
      "name": "shared",
      "slot": 1,
      "top": "shared",
      "status": "built",
      "board": null
    },
    {
      "slug": "server",
      "name": "server",
      "slot": 2,
      "top": "server",
      "status": "built",
      "board": null
    },
    {
      "slug": "deployment",
      "name": "deployment",
      "slot": 4,
      "top": "deployment",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-25T20:30:59Z",
    "updated": "2026-12-25T20:30:59Z",
    "detail": "Landed in PR #123.",
    "steps": [
      "sizing",
      "interview",
      "research",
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
    "interview": [
      {
        "text": "Which Java release should be the floor?",
        "options": [
          "11, the organization's minimum",
          "17",
          "21"
        ],
        "answer": "The third option: 21. The compiled output still needs Java 21, now by decision, and a later toolchain raise no longer raises it.",
        "asked": "2026-12-25T03:08:23Z",
        "answered": "2026-12-25T08:17:13Z"
      },
      {
        "text": "Where should the one place the three modules share live?",
        "options": [
          "An included build, build-logic/, with one convention plugin the three modules apply",
          "The root build.gradle.kts, as a second hook beside Dokka's"
        ],
        "answer": "The first option: an included build, `build-logic/`, whose one convention plugin the three modules apply.",
        "asked": "2026-12-25T03:08:23Z",
        "answered": "2026-12-25T08:17:13Z"
      },
      {
        "text": "Should the toolchain's release, 21, move into that same place?",
        "options": [
          "Yes: the toolchain and the floor sit side by side as two separate values",
          "No: the three module lines stay, and only the floor is shared"
        ],
        "answer": "The first option: yes. The toolchain's 21 moves there beside the floor, as a separate value.",
        "asked": "2026-12-25T03:08:23Z",
        "answered": "2026-12-25T08:17:13Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-25T17:28:34Z"
    },
    "stages": [
      {
        "id": "S1",
        "name": "The shared build",
        "state": "done",
        "rows": [
          "floor-in-one-place",
          "shared-jvm-target",
          "published-floor",
          "floor-check"
        ],
        "brief": "One included build holds the floor, the toolchain and the guard, with tests that break the floor in each way.",
        "kind": "work",
        "steps": [
          {
            "id": "catalog",
            "name": "The catalog entries",
            "state": "done",
            "finished": "2026-12-25T16:58:02Z"
          },
          {
            "id": "build",
            "name": "The included build",
            "state": "done",
            "finished": "2026-12-25T16:58:22Z"
          },
          {
            "id": "scan",
            "name": "The class-file scan",
            "state": "done",
            "finished": "2026-12-25T16:58:38Z"
          },
          {
            "id": "guard",
            "name": "The guard task",
            "state": "done",
            "finished": "2026-12-25T16:58:48Z"
          },
          {
            "id": "releases",
            "name": "The two releases and their plugin",
            "state": "done",
            "finished": "2026-12-25T16:59:03Z"
          },
          {
            "id": "tests",
            "name": "The tests",
            "state": "done",
            "finished": "2026-12-25T16:59:39Z"
          }
        ],
        "started": "2026-12-25T16:56:30Z",
        "finished": "2026-12-25T16:59:53Z",
        "report": "The included build build-logic/ is in place as planned: the catalog entries, the convention plugin organizationpage.java-floor with javaFloor and javaToolchain both 21, the class-file scan and the task verifyJavaFloor. Its own check passes with all 24 tests (gating 3, component 9, integration 5, deterministic 7), and each set's own task runs its set. No module takes it yet."
      },
      {
        "id": "S2",
        "name": "The modules",
        "state": "done",
        "rows": [
          "floor-in-one-place",
          "shared-jvm-target",
          "server-jvm-target",
          "workflow-checks-jvm-target",
          "published-floor",
          "floor-check"
        ],
        "brief": "The three JVM modules take their Java releases from the shared build, and check runs its tests.",
        "kind": "work",
        "steps": [
          {
            "id": "include",
            "name": "The include line",
            "state": "done",
            "finished": "2026-12-25T17:00:15Z"
          },
          {
            "id": "modules",
            "name": "The three modules",
            "state": "done",
            "finished": "2026-12-25T17:00:56Z"
          },
          {
            "id": "check",
            "name": "The root's check",
            "state": "done",
            "finished": "2026-12-25T17:01:21Z"
          },
          {
            "id": "image",
            "name": "What the image build copies",
            "state": "done",
            "finished": "2026-12-25T17:01:28Z"
          }
        ],
        "started": "2026-12-25T16:59:53Z",
        "finished": "2026-12-25T17:01:35Z",
        "report": "The root build includes build-logic, and shared, server and workflow-checks take organizationpage.java-floor with one line each; their jvmToolchain(21) lines are gone. verifyJavaFloor passes on all three with the lines the plan measured (32, 46 and 9 classes). The root's check runs the shared build's tests: dry runs of the five commands of section 5.5 reach the tests and the three guards exactly where its table says. The image build's ignore list now matches .gradle and .kotlin at any depth."
      },
      {
        "id": "S3",
        "name": "Checks",
        "state": "done",
        "rows": [
          "floor-in-one-place",
          "shared-jvm-target",
          "server-jvm-target",
          "workflow-checks-jvm-target",
          "published-floor",
          "floor-check"
        ],
        "brief": "The build passes with the guard in it, the guard fails on each break, and what the modules compile to is unchanged.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "The build with the guard",
            "state": "done",
            "finished": "2026-12-25T17:04:35Z"
          },
          {
            "id": "output",
            "name": "Classes and site against the baseline",
            "state": "done",
            "finished": "2026-12-25T17:06:36Z"
          },
          {
            "id": "apart",
            "name": "The floor and the toolchain apart",
            "state": "done",
            "finished": "2026-12-25T17:06:36Z"
          },
          {
            "id": "breaks",
            "name": "The guard failing in the build",
            "state": "done",
            "finished": "2026-12-25T17:05:19Z"
          },
          {
            "id": "server",
            "name": "The server jar on three Java releases",
            "state": "done",
            "finished": "2026-12-25T17:05:44Z"
          },
          {
            "id": "status",
            "name": "Stray files",
            "state": "done",
            "finished": "2026-12-25T17:07:29Z"
          }
        ],
        "started": "2026-12-25T17:01:35Z",
        "finished": "2026-12-25T17:07:36Z",
        "report": "All six checks hold. The build passes with the guard and the shared build's 24 tests in it, and a repeated guard run is up to date from the configuration cache. All 87 class files are byte for byte the baseline's, and the site's 209 files are the same but for web.js, of the same size. With the floor at 17 the guard passes at class-file major 61; with the floor at 21 and the toolchain at 23 it passes at 65, compiled by JDK 23. A dependency for Java 22 and a variant declaring 17 fail exactly server's and shared's guard, with no report left. The server jar answers on Java 21 and 23 and is refused by Java 17. No stray file is left.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "on-the-spot",
      "steps": [
        {
          "id": "fixes",
          "name": "Fixes for Quality Review 3's findings",
          "state": "done",
          "started": "2026-12-25T19:08:25Z",
          "finished": "2026-12-25T19:12:02Z",
          "report": "The three cases are tested, two by new tests and one by a test there was, and each fault they are for makes its test fail. All 29 tests pass."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-25T20:30:59Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-25T02:51:48Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-25T02:51:48Z",
          "ended": "2026-12-25T03:08:23Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-25T02:51:48Z"
          },
          "detail": "Sized; the interview starts.",
          "interview": [
            {
              "text": "Which Java release should be the floor?",
              "options": [
                "11, the organization's minimum",
                "17",
                "21"
              ],
              "answer": "The third option: 21. The compiled output still needs Java 21, now by decision, and a later toolchain raise no longer raises it.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            },
            {
              "text": "Where should the one place the three modules share live?",
              "options": [
                "An included build, build-logic/, with one convention plugin the three modules apply",
                "The root build.gradle.kts, as a second hook beside Dokka's"
              ],
              "answer": "The first option: an included build, `build-logic/`, whose one convention plugin the three modules apply.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            },
            {
              "text": "Should the toolchain's release, 21, move into that same place?",
              "options": [
                "Yes: the toolchain and the floor sit side by side as two separate values",
                "No: the three module lines stay, and only the floor is shared"
              ],
              "answer": "The first option: yes. The toolchain's 21 moves there beside the floor, as a separate value.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-25T08:17:13Z",
          "ended": "2026-12-25T08:20:22Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "resumed",
            "at": "2026-12-25T08:17:13Z"
          },
          "detail": "The floor is Java 21. It lives in an included build, build-logic/, whose one convention plugin the three modules apply, and the toolchain's release moves there beside it as a separate value.",
          "interview": [
            {
              "text": "Which Java release should be the floor?",
              "options": [
                "11, the organization's minimum",
                "17",
                "21"
              ],
              "answer": "The third option: 21. The compiled output still needs Java 21, now by decision, and a later toolchain raise no longer raises it.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            },
            {
              "text": "Where should the one place the three modules share live?",
              "options": [
                "An included build, build-logic/, with one convention plugin the three modules apply",
                "The root build.gradle.kts, as a second hook beside Dokka's"
              ],
              "answer": "The first option: an included build, `build-logic/`, whose one convention plugin the three modules apply.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            },
            {
              "text": "Should the toolchain's release, 21, move into that same place?",
              "options": [
                "Yes: the toolchain and the floor sit side by side as two separate values",
                "No: the three module lines stay, and only the floor is shared"
              ],
              "answer": "The first option: yes. The toolchain's 21 moves there beside the floor, as a separate value.",
              "asked": "2026-12-25T03:08:23Z",
              "answered": "2026-12-25T08:17:13Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-25T08:20:22Z",
          "ended": "2026-12-25T16:51:20Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-25T16:48:29Z"
          },
          "detail": "The consequences are written: nothing published changes, check refuses more than before, six neighbouring issues are touched, the move onto the build framework is the one follow-up, and four known gaps stay.",
          "plan": {
            "state": "writing",
            "since": "2026-12-25T08:20:22Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-25T08:20:22Z",
                "finished": "2026-12-25T09:17:17Z",
                "report": "The plan is drafted: one included build holds the Java floor, the toolchain's release and the guard, and each JVM module takes them with one line."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-25T09:17:17Z",
                "finished": "2026-12-25T09:26:18Z",
                "report": "The plan's code and diffs match the files that were tried in a copy of the repository; the check added a gating test of the one line a module takes, corrected three sentences and left nothing open.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-25T09:26:18Z",
                "finished": "2026-12-25T16:48:29Z",
                "report": "The consequences are written: nothing published changes, check refuses more than before, six neighbouring issues are touched, the move onto the build framework is the one follow-up, and four known gaps stay."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-25T16:48:29Z",
                "finished": "2026-12-25T16:51:20Z",
                "report": "The plan stands as written, with no open question: one included build holds the Java floor and the toolchain's release, both 21, and guards the floor."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-25T16:51:20Z",
          "ended": "2026-12-25T16:56:30Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-25T16:51:20Z"
          },
          "detail": "The plan stands as written, with no open question: one included build holds the Java floor and the toolchain's release, both 21, and guards the floor.",
          "branch": "feat/issue-33-java-floor"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-25T16:56:30Z",
          "ended": "2026-12-25T17:08:24Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T17:07:36Z",
            "note": "S3 reported done; Quality Review next"
          },
          "detail": "All six checks hold. The build passes with the guard and the shared build's 24 tests in it, and a repeated guard run is up to date from the configuration cache. All 87 class files are byte for byte the baseline's, and the site's 209 files are the same but for web.js, of the same size. With the floor at 17 the guard passes at class-file major 61; with the floor at 21 and the toolchain at 23 it passes at 65, compiled by JDK 23. A dependency for Java 22 and a variant declaring 17 fail exactly server's and shared's guard, with no report left. The server jar answers on Java 21 and 23 and is refused by Java 17. No stray file is left.",
          "stages": [
            {
              "id": "S1",
              "name": "The shared build",
              "state": "done",
              "rows": [
                "floor-in-one-place",
                "shared-jvm-target",
                "published-floor",
                "floor-check"
              ],
              "brief": "One included build holds the floor, the toolchain and the guard, with tests that break the floor in each way.",
              "kind": "work",
              "steps": [
                {
                  "id": "catalog",
                  "name": "The catalog entries",
                  "state": "done",
                  "finished": "2026-12-25T16:58:02Z"
                },
                {
                  "id": "build",
                  "name": "The included build",
                  "state": "done",
                  "finished": "2026-12-25T16:58:22Z"
                },
                {
                  "id": "scan",
                  "name": "The class-file scan",
                  "state": "done",
                  "finished": "2026-12-25T16:58:38Z"
                },
                {
                  "id": "guard",
                  "name": "The guard task",
                  "state": "done",
                  "finished": "2026-12-25T16:58:48Z"
                },
                {
                  "id": "releases",
                  "name": "The two releases and their plugin",
                  "state": "done",
                  "finished": "2026-12-25T16:59:03Z"
                },
                {
                  "id": "tests",
                  "name": "The tests",
                  "state": "done",
                  "finished": "2026-12-25T16:59:39Z"
                }
              ],
              "started": "2026-12-25T16:56:30Z",
              "finished": "2026-12-25T16:59:53Z",
              "report": "The included build build-logic/ is in place as planned: the catalog entries, the convention plugin organizationpage.java-floor with javaFloor and javaToolchain both 21, the class-file scan and the task verifyJavaFloor. Its own check passes with all 24 tests (gating 3, component 9, integration 5, deterministic 7), and each set's own task runs its set. No module takes it yet."
            },
            {
              "id": "S2",
              "name": "The modules",
              "state": "done",
              "rows": [
                "floor-in-one-place",
                "shared-jvm-target",
                "server-jvm-target",
                "workflow-checks-jvm-target",
                "published-floor",
                "floor-check"
              ],
              "brief": "The three JVM modules take their Java releases from the shared build, and check runs its tests.",
              "kind": "work",
              "steps": [
                {
                  "id": "include",
                  "name": "The include line",
                  "state": "done",
                  "finished": "2026-12-25T17:00:15Z"
                },
                {
                  "id": "modules",
                  "name": "The three modules",
                  "state": "done",
                  "finished": "2026-12-25T17:00:56Z"
                },
                {
                  "id": "check",
                  "name": "The root's check",
                  "state": "done",
                  "finished": "2026-12-25T17:01:21Z"
                },
                {
                  "id": "image",
                  "name": "What the image build copies",
                  "state": "done",
                  "finished": "2026-12-25T17:01:28Z"
                }
              ],
              "started": "2026-12-25T16:59:53Z",
              "finished": "2026-12-25T17:01:35Z",
              "report": "The root build includes build-logic, and shared, server and workflow-checks take organizationpage.java-floor with one line each; their jvmToolchain(21) lines are gone. verifyJavaFloor passes on all three with the lines the plan measured (32, 46 and 9 classes). The root's check runs the shared build's tests: dry runs of the five commands of section 5.5 reach the tests and the three guards exactly where its table says. The image build's ignore list now matches .gradle and .kotlin at any depth."
            },
            {
              "id": "S3",
              "name": "Checks",
              "state": "done",
              "rows": [
                "floor-in-one-place",
                "shared-jvm-target",
                "server-jvm-target",
                "workflow-checks-jvm-target",
                "published-floor",
                "floor-check"
              ],
              "brief": "The build passes with the guard in it, the guard fails on each break, and what the modules compile to is unchanged.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "The build with the guard",
                  "state": "done",
                  "finished": "2026-12-25T17:04:35Z"
                },
                {
                  "id": "output",
                  "name": "Classes and site against the baseline",
                  "state": "done",
                  "finished": "2026-12-25T17:06:36Z"
                },
                {
                  "id": "apart",
                  "name": "The floor and the toolchain apart",
                  "state": "done",
                  "finished": "2026-12-25T17:06:36Z"
                },
                {
                  "id": "breaks",
                  "name": "The guard failing in the build",
                  "state": "done",
                  "finished": "2026-12-25T17:05:19Z"
                },
                {
                  "id": "server",
                  "name": "The server jar on three Java releases",
                  "state": "done",
                  "finished": "2026-12-25T17:05:44Z"
                },
                {
                  "id": "status",
                  "name": "Stray files",
                  "state": "done",
                  "finished": "2026-12-25T17:07:29Z"
                }
              ],
              "started": "2026-12-25T17:01:35Z",
              "finished": "2026-12-25T17:07:36Z",
              "report": "All six checks hold. The build passes with the guard and the shared build's 24 tests in it, and a repeated guard run is up to date from the configuration cache. All 87 class files are byte for byte the baseline's, and the site's 209 files are the same but for web.js, of the same size. With the floor at 17 the guard passes at class-file major 61; with the floor at 21 and the toolchain at 23 it passes at 65, compiled by JDK 23. A dependency for Java 22 and a variant declaring 17 fail exactly server's and shared's guard, with no report left. The server jar answers on Java 21 and 23 and is refused by Java 17. No stray file is left.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-25T17:08:24Z",
          "ended": "2026-12-25T17:28:34Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T17:08:24Z",
            "note": "Quality Review 1: running"
          },
          "detail": "All three stages are built and the plan's checks hold; the tests and the code are under review.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T17:28:34Z",
              "findings": {
                "test": 7,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 8
              },
              "route": "re-plan-then-remediation",
              "note": "All 24 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested, with eight findings. The one in the code: the guard skips every class under `META-INF/versions/`, though Java 21 loads the ones there for release 21 and below, so a class above the floor among them goes unseen. The seven in the tests: several ways the guard's wiring could break have no test. The plan is corrected first, because it leaves those classes out too, and the code follows it. The findings touch the guard and the included build that sets it up."
            }
          ]
        },
        {
          "since": "2026-12-25T18:02:40Z",
          "ended": "2026-12-25T18:25:15Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:02:40Z",
            "note": "Quality Review 2: running"
          },
          "detail": "The corrected guard and its tests are under review.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:25:15Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 1
              },
              "route": "remediation",
              "note": "The code is right: all 26 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested for five cases that no test covers: that Gradle runs the guard's check at all, a versioned class in a folder or in a package, a missing runtime dependency, the cause the guard gives when it cannot read a file, and the guard still running when it has no class to read. The correction adds the missing cases to the tests and leaves the guard as it is."
            }
          ]
        },
        {
          "since": "2026-12-25T18:30:18Z",
          "ended": "2026-12-25T18:53:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-25T18:30:18Z",
            "note": "Quality Review 3: running"
          },
          "detail": "The guard with its completed tests is under review.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:53:47Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "note": "The code is right, and all 27 tests of the included build pass. Changes requested for three cases that no test covers: that the guard counts every class folder and every jar, not only the last; a module whose class folders are all missing; and a dependency that cannot be read, which must leave no report of an earlier run of the guard."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-25T17:28:34Z",
          "ended": "2026-12-25T18:02:40Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:02:40Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The build is at the corrected plan. All 26 tests pass, the guard holds in the three modules, and each fault put in on purpose is caught.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Plan re-pass for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-25T17:28:34Z",
                "finished": "2026-12-25T17:55:55Z",
                "report": "The plan is corrected. The guard leaves out a class under META-INF/versions/N/ only when N is above the floor, the root's check names the three modules' guards so a module that loses its floor fails the build, and the tests that read files move to the integration tests."
              },
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 1's findings",
                "state": "done",
                "started": "2026-12-25T17:55:55Z",
                "finished": "2026-12-25T18:02:40Z",
                "report": "The build is at the corrected plan. All 26 tests pass, the guard holds in the three modules, and each fault put in on purpose is caught."
              },
              {
                "id": "review",
                "name": "Quality Review 2",
                "state": "current",
                "started": "2026-12-25T18:02:40Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T17:28:34Z",
              "findings": {
                "test": 7,
                "code": 1
              },
              "severity": {
                "minor": 0,
                "other": 8
              },
              "route": "re-plan-then-remediation",
              "note": "All 24 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested, with eight findings. The one in the code: the guard skips every class under `META-INF/versions/`, though Java 21 loads the ones there for release 21 and below, so a class above the floor among them goes unseen. The seven in the tests: several ways the guard's wiring could break have no test. The plan is corrected first, because it leaves those classes out too, and the code follows it. The findings touch the guard and the included build that sets it up."
            }
          ]
        },
        {
          "since": "2026-12-25T18:25:15Z",
          "ended": "2026-12-25T18:30:18Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T18:30:18Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The five missing cases are tested, one by a new test and the others by widening tests there were. All 27 tests pass, and the guard itself did not change.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 2's findings",
                "state": "done",
                "started": "2026-12-25T18:25:22Z",
                "finished": "2026-12-25T18:30:18Z",
                "report": "The five missing cases are tested, one by a new test and the others by widening tests there were. All 27 tests pass, and the guard itself did not change."
              },
              {
                "id": "review",
                "name": "Quality Review 3",
                "state": "current",
                "started": "2026-12-25T18:30:18Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:25:15Z",
              "findings": {
                "test": 5,
                "code": 0
              },
              "severity": {
                "minor": 4,
                "other": 1
              },
              "route": "remediation",
              "note": "The code is right: all 26 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested for five cases that no test covers: that Gradle runs the guard's check at all, a versioned class in a folder or in a package, a missing runtime dependency, the cause the guard gives when it cannot read a file, and the guard still running when it has no class to read. The correction adds the missing cases to the tests and leaves the guard as it is."
            }
          ]
        },
        {
          "since": "2026-12-25T19:08:25Z",
          "ended": "2026-12-25T19:12:21Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-25T19:12:02Z",
            "note": "1 of 1 stage done"
          },
          "detail": "The three cases are tested, two by new tests and one by a test there was, and each fault they are for makes its test fail. All 29 tests pass.",
          "remediation": {
            "pass": 3,
            "route": "on-the-spot",
            "steps": [
              {
                "id": "fixes",
                "name": "Fixes for Quality Review 3's findings",
                "state": "done",
                "started": "2026-12-25T19:08:25Z",
                "finished": "2026-12-25T19:12:02Z",
                "report": "The three cases are tested, two by new tests and one by a test there was, and each fault they are for makes its test fail. All 29 tests pass."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-25",
              "at": "2026-12-25T18:53:47Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 2
              },
              "note": "The code is right, and all 27 tests of the included build pass. Changes requested for three cases that no test covers: that the guard counts every class folder and every jar, not only the last; a module whose class folders are all missing; and a dependency that cannot be read, which must leave no report of an earlier run of the guard.",
              "route": "on-the-spot"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-25T19:12:21Z",
          "ended": "2026-12-25T20:23:57Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-25T20:21:40Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-25T19:17:26Z",
                "finished": "2026-12-25T19:28:31Z",
                "report": "Eleven corrections to comments and KDoc are being made: what the guard does with an unreadable class or an odd folder name, the class-file format it reads, and a few comments that say too little or too much."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-25T19:28:31Z",
                "finished": "2026-12-25T19:44:30Z",
                "report": "The comments and KDoc are corrected after two reviews; no code changed, and all 29 tests pass."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-25T19:44:30Z",
                "finished": "2026-12-25T19:45:11Z",
                "report": "The API reference builds with no warning; the plan's documents are being brought in line with the build."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-25T19:45:11Z",
                "finished": "2026-12-25T20:07:25Z",
                "report": "The plan's documents match the build: three deviations are recorded, and five known gaps and one follow-up are written down."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-25T20:07:25Z",
                "finished": "2026-12-25T20:08:59Z",
                "report": "The README says which Java builds the project and which runs the server jar, and the CHANGELOG has the Java floor under Unreleased."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-25T20:10:21Z",
                "finished": "2026-12-25T20:16:49Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-25T20:16:49Z",
                "finished": "2026-12-25T20:21:40Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-25T20:23:57Z",
          "ended": "2026-12-25T20:24:33Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-25T20:23:57Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-25T20:24:33Z",
          "ended": "2026-12-25T20:30:59Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-25T20:24:33Z",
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
        "date": "2026-12-25",
        "at": "2026-12-25T17:28:34Z",
        "findings": {
          "test": 7,
          "code": 1
        },
        "severity": {
          "minor": 0,
          "other": 8
        },
        "route": "re-plan-then-remediation",
        "note": "All 24 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested, with eight findings. The one in the code: the guard skips every class under `META-INF/versions/`, though Java 21 loads the ones there for release 21 and below, so a class above the floor among them goes unseen. The seven in the tests: several ways the guard's wiring could break have no test. The plan is corrected first, because it leaves those classes out too, and the code follows it. The findings touch the guard and the included build that sets it up."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:25:15Z",
        "findings": {
          "test": 5,
          "code": 0
        },
        "severity": {
          "minor": 4,
          "other": 1
        },
        "route": "remediation",
        "note": "The code is right: all 26 tests of the included build pass, and `verifyJavaFloor` passes in the three modules. Changes requested for five cases that no test covers: that Gradle runs the guard's check at all, a versioned class in a folder or in a package, a missing runtime dependency, the cause the guard gives when it cannot read a file, and the guard still running when it has no class to read. The correction adds the missing cases to the tests and leaves the guard as it is."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-25",
        "at": "2026-12-25T18:53:47Z",
        "findings": {
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 2
        },
        "note": "The code is right, and all 27 tests of the included build pass. Changes requested for three cases that no test covers: that the guard counts every class folder and every jar, not only the last; a module whose class folders are all missing; and a dependency that cannot be read, which must leave no report of an earlier run of the guard.",
        "route": "on-the-spot"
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
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-25T03:08:23Z",
        "ended": "2026-12-25T08:17:13Z",
        "by": "halted"
      },
      {
        "step": "remediation",
        "since": "2026-12-25T18:53:47Z",
        "ended": "2026-12-25T19:08:25Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "remediation",
        "text": "Three cases of the Java floor check still have no test, though the code is right in each. How should the work go on?",
        "options": [
          "Add the three tests and go on to the documents",
          "Add the three tests and review the change once more",
          "Go on as it is and record the three as known gaps"
        ],
        "answer": null,
        "asked": "2026-12-25T18:53:47Z",
        "answered": "2026-12-25T19:08:25Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-25T19:17:26Z",
          "finished": "2026-12-25T19:28:31Z",
          "report": "Eleven corrections to comments and KDoc are being made: what the guard does with an unreadable class or an odd folder name, the class-file format it reads, and a few comments that say too little or too much."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-25T19:28:31Z",
          "finished": "2026-12-25T19:44:30Z",
          "report": "The comments and KDoc are corrected after two reviews; no code changed, and all 29 tests pass."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-25T19:44:30Z",
          "finished": "2026-12-25T19:45:11Z",
          "report": "The API reference builds with no warning; the plan's documents are being brought in line with the build."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-25T19:45:11Z",
          "finished": "2026-12-25T20:07:25Z",
          "report": "The plan's documents match the build: three deviations are recorded, and five known gaps and one follow-up are written down."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-25T20:07:25Z",
          "finished": "2026-12-25T20:08:59Z",
          "report": "The README says which Java builds the project and which runs the server jar, and the CHANGELOG has the Java floor under Unreleased."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-25T20:10:21Z",
          "finished": "2026-12-25T20:16:49Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-25T20:16:49Z",
          "finished": "2026-12-25T20:21:40Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-25",
      "ref": "#33",
      "note": "nothing to research: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "where the two releases live, which release is the floor, how it is declared and what guards it, weighed in plan.md §5"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-25",
      "ref": "plan.md",
      "note": "plan.md and consequences.md; three stages, S1 to S3, the last a check"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-25",
      "ref": "PR #123",
      "note": "merged as bc8cbb2"
    }
  ],
  "trail": [
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (the answers to three questions about the design)"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-25",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted: one included build holds the Java floor, the toolchain's release and the guard, and each JVM module takes them with one line."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The plan's code and diffs match the files that were tried in a copy of the repository; the check added a gating test of the one line a module takes, corrected three sentences and left nothing open."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — The consequences are written: nothing published changes, check refuses more than before, six neighbouring issues are touched, the move onto the build framework is the one follow-up, and four known gaps stay."
    },
    {
      "date": "2026-12-25",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Branch `feat/issue-33-java-floor` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S1 done; S2 current: The modules"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "S2 done; S3 current: Checks"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Implementation done (3 stages); Quality Review next"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 1: changes requested, 8 findings (8 other; 7 test, 1 code)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: Plan re-pass for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes for Quality Review 1's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resolution: 2 stages done; Quality Review 2 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 2: changes requested, 5 findings (4 minor, 1 other; 5 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: Fixes for Quality Review 2's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Quality Review 3 current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Quality Review 3: changes requested, 3 findings (1 minor, 2 other; 3 test)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Halted at Correction: waiting on you (how the last three missing test cases of the floor check are handled)"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Resumed at the Correction of Quality Review 3"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: Fixes for Quality Review 3's findings current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Correction of Quality Review 3: 1 stage done; every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 0 of 7 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: 5 of 7 stages done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-25",
      "column": "built",
      "label": "Landed in PR #123, merge bc8cbb2",
      "ref": "PR #123"
    }
  ],
  "rows": [
    {
      "id": "floor-in-one-place",
      "group": "Code",
      "system": "shared",
      "name": "The floor, in one place",
      "where": "the root build, `build.gradle.kts`",
      "gap": {
        "kind": "missing",
        "summary": "The repository states no Java floor. The only Java release in its Gradle build is the toolchain's 21, written out in three module build files, and there is no place the three share for a value like this: the build has no convention plugin.",
        "evidence": [
          "`shared/build.gradle.kts:8`, `server/build.gradle.kts:10`, `workflow-checks/build.gradle.kts:8` — `jvmToolchain(21)`, three times, the only Java release any Gradle file names",
          "`build.gradle.kts:28` — \"The build has no convention plugin, so the hook lives here\", of the Dokka configuration the root build applies to every module",
          "[The Java floor: a floor apart from the toolchain](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#a-floor-apart-from-the-toolchain) — the policy the build does not meet"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An included build, `build-logic/`, holds the Java releases of the three modules that build for the JVM.",
            "ref": "plan.md#51-two-values-in-one-place",
            "excerpt": {
              "ref": "plan.md#51-two-values-in-one-place",
              "heading": "5.1 Two values in one place",
              "paragraph": "The convention plugin `organizationpage.java-floor` holds `javaFloor = 21` and `javaToolchain = 21` and passes them to one function, `configureJavaReleases`.",
              "hash": "04ab06ff2ff3"
            }
          },
          {
            "text": "The Java floor and the toolchain's release are two separate values, each 21 today.",
            "ref": "plan.md#51-two-values-in-one-place",
            "excerpt": {
              "ref": "plan.md#51-two-values-in-one-place",
              "heading": "5.1 Two values in one place",
              "paragraph": "The convention plugin `organizationpage.java-floor` holds `javaFloor = 21` and `javaToolchain = 21` and passes them to one function, `configureJavaReleases`.",
              "hash": "04ab06ff2ff3"
            }
          },
          {
            "text": "Each of the three modules takes both with one line in its `plugins` block.",
            "ref": "plan.md#52-what-a-module-takes",
            "excerpt": {
              "ref": "plan.md#52-what-a-module-takes",
              "heading": "5.2 What a module takes",
              "paragraph": "One line in its `plugins` block:",
              "hash": "8b0b697ae803"
            }
          }
        ],
        "defense": "One file comes to hold both Java releases, so moving either starts in one place and neither drags the other along. An included build is where the organization's policy has a multiplatform library keep its shared build configuration, and it can test the guard. It uses the build framework's own names, so the later move onto the framework is a swap.",
        "steps": [
          {
            "id": "6.1",
            "what": "Add the Kotlin Gradle plugin and JUnit 5.14.5 to the version catalog, for the included build alone.",
            "files": [
              "gradle/libs.versions.toml"
            ],
            "check": "`./gradlew -p build-logic check`",
            "link": "plan.md#61-gradlelibsversionstoml"
          },
          {
            "id": "6.3",
            "what": "Create the included build: it reads the root's catalog, compiles against the Kotlin plugin without carrying a copy of it, and has one task per test set.",
            "files": [
              "build-logic/settings.gradle.kts",
              "build-logic/build.gradle.kts"
            ],
            "check": "`./gradlew -p build-logic check`",
            "link": "plan.md#63-build-logicsettingsgradlekts-and-build-logicbuildgradlekts"
          },
          {
            "id": "6.4",
            "what": "Add the convention plugin `organizationpage.java-floor` with its two values, `javaFloor` and `javaToolchain`, passed to one function.",
            "files": [
              "build-logic/src/main/kotlin/organizationpage.java-floor.gradle.kts"
            ],
            "check": "`JavaFloorGuardTest` applies the plugin by its id",
            "link": "plan.md#64-the-convention-plugin"
          },
          {
            "id": "6.5",
            "what": "Add `configureJavaReleases`, which sets the toolchain, the compilations' release, the declared release and the guard on a module.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt"
            ],
            "check": "`JavaReleasesTest`, with a floor of 17 under a toolchain of 21",
            "link": "plan.md#65-javareleaseskt"
          },
          {
            "id": "6.2",
            "what": "Include the shared build from the root's settings.",
            "files": [
              "settings.gradle.kts"
            ],
            "check": "`./gradlew build` (stage S3)",
            "link": "plan.md#62-settingsgradlekts"
          },
          {
            "id": "6.10",
            "what": "Leave `.gradle` and `.kotlin` folders at any depth out of what the image build copies.",
            "files": [
              ".dockerignore"
            ],
            "check": "none: no CI job builds the image",
            "link": "plan.md#610-dockerignore"
          }
        ],
        "tests": [
          "gating — `JavaFloorGuardTest`, new: the plugin's one line puts a module at its floor and under the guard",
          "integration — `JavaReleasesTest`, new: with a floor of 17 under a toolchain of 21, each value goes where it belongs, whichever plugin comes first"
        ],
        "risks": [
          "A build with nothing stored downloads 45 files more, 104.5 MB, from the two hosts it already uses; failed downloads are the most common cause of failed runs (#59)",
          "Raising the toolchain needs that JDK wherever the build runs: CI, the deploy build and the image's build stage install 21 alone",
          "The image build is not tried: no CI job builds it"
        ],
        "source": "plan.md §5.1, §5.2, §6.1–6.5, §6.10, §9",
        "link": "plan.md#51-two-values-in-one-place"
      },
      "options": [
        {
          "id": "included-build",
          "name": "A convention plugin in an included build",
          "summary": "`build-logic/` holds one convention plugin with the two values and the guard, and nothing else.",
          "why": "The guard can have tests of its own there, and the build at 21 over 21 never shows it failing.",
          "verdict": "accepted",
          "signature": "id(\"organizationpage.java-floor\")",
          "link": "plan.md#51-two-values-in-one-place",
          "source": "plan.md §5.1"
        },
        {
          "id": "root-build-hook",
          "name": "A hook in the root build file, as Dokka's settings have",
          "why": "Code in a build script can have no tests, and with floor and toolchain equal the build itself never shows the guard failing.",
          "wins": "If the floor needed no guard, or a guard that could go without tests.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "A second hook in the root `build.gradle.kts` sets the releases on every module, with no line in each.",
          "source": "plan.md §5.1"
        },
        {
          "id": "build-src",
          "name": "`buildSrc`",
          "why": "With the Kotlin plugin on its class path the root's versioned plugin requests fail, and without it `buildSrc` cannot set the compiler options.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "The plugin lives in Gradle's `buildSrc` folder, whose class path reaches every build script.",
          "source": "plan.md §5.1"
        },
        {
          "id": "build-framework",
          "name": "SpartanLabsBuildFramework now",
          "why": "It has no plugin yet for any of the three modules: SpartanLabsBuildFramework#15 and SpartanLabsBuildFramework#67 are open, and nothing covers a module that holds only tests.",
          "wins": "Once its plugins cover the three modules and check the floor of a module that is not published. The names here are its own already, so the move is a swap.",
          "verdict": "deferred",
          "link": "consequences.md#follow-ups",
          "summary": "The three modules take their Java releases and the guard from the organization's build framework, with nothing of this repository's own.",
          "source": "plan.md §2, §4; consequences.md, Follow-ups"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The included build `build-logic/` was added with one convention plugin, `organizationpage.java-floor`, and the root build includes it. CI's build command passed with it, without the tests of the modules whose code did not change."
          },
          {
            "state": "as-planned",
            "text": "The plugin's script holds `javaFloor` and `javaToolchain` as two values, both 21. In a copy each moved without the other: a floor of 17 under the toolchain of 21, and a toolchain of 23 over the floor of 21, both passed the guard."
          },
          {
            "state": "as-planned",
            "text": "`shared`, `server` and `workflow-checks` each took the line `id(\"organizationpage.java-floor\")`, and the three `jvmToolchain(21)` lines went."
          }
        ]
      }
    },
    {
      "id": "shared-jvm-target",
      "group": "Code",
      "system": "shared",
      "name": "What `shared` compiles to on the JVM",
      "where": "`shared/build.gradle.kts`, the `jvm()` target",
      "gap": {
        "kind": "debt",
        "summary": "The JVM side of `shared` runs on Java 21 or later only because the build runs on 21. The toolchain sets both the class-file version and the JDK whose API the code compiles against, and nothing sets either on its own.",
        "evidence": [
          "`shared/build.gradle.kts:7-10` — `jvmToolchain(21)` and a bare `jvm()`: no `jvmTarget`, no `-Xjdk-release`",
          "the module's compiled JVM classes, `ApiRoutes.class` among them, carry class-file version 65, which is Java 21's"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The JVM side of `shared` compiles to the Java floor, 21, and no longer to whatever the toolchain is.",
            "ref": "plan.md#52-what-a-module-takes",
            "excerpt": {
              "ref": "plan.md#52-what-a-module-takes",
              "heading": "5.2 What a module takes",
              "paragraph": "One line in its `plugins` block:",
              "hash": "8b0b697ae803"
            }
          },
          {
            "text": "The JavaScript side of `shared` takes no floor.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Moving the modules onto SpartanLabsBuildFramework. This repository will move onto it once its plugins cover these modules (SpartanLaboratories/SpartanLabsBuildFramework#15, SpartanLaboratories/SpartanLabsBuildFramework#67 and SpartanLaboratories/SpartanLabsBuildFramework#71); until then `build-logic/` holds the floor. The move is a follow-up. · Any other convention in `build-logic/`: the Dokka hook stays in the root build file (the root applies Dokka itself), and the modules keep their own functions for the tasks of single test sets. · `web` and the JavaScript side of `shared`: no JVM output, …",
              "hash": "c7dbc1dab1ea"
            }
          }
        ],
        "defense": "The class files come out as they are today; what changes is that 21 is chosen. The compilations also see Java 21's API alone, so a later toolchain cannot let a newer call in unnoticed. The JavaScript side has no JVM output, so a floor would mean nothing there.",
        "steps": [
          {
            "id": "6.5",
            "what": "Set `jvmTarget`, `-Xjdk-release` and the Java compiler's `--release` to the floor on every JVM compilation, the tests' included, and leave a multiplatform module's other targets alone.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt"
            ],
            "check": "`JavaReleasesTest`",
            "link": "plan.md#65-javareleaseskt"
          },
          {
            "id": "6.8",
            "what": "Give the module the plugin's line and drop `jvmToolchain(21)`.",
            "files": [
              "shared/build.gradle.kts"
            ],
            "check": "stage S3 compares every class file with the baseline's, byte for byte",
            "link": "plan.md#68-the-three-modules"
          }
        ],
        "tests": [
          "integration — `JavaReleasesTest`, new: a multiplatform module's JVM side compiles to the floor on the toolchain, and its JavaScript side declares no Java release",
          "The module's own tests are not run for this change: its 32 class files are compared with the baseline's instead"
        ],
        "risks": [
          "A build script of the module could still override `jvmTarget`; Kotlin's own check that its Java and Kotlin targets agree, or the guard, fails the build then"
        ],
        "source": "plan.md §4, §5.2, §6.5, §6.8, §9",
        "link": "plan.md#52-what-a-module-takes"
      },
      "options": [
        {
          "id": "java-21",
          "name": "A floor of 21",
          "why": "Everything here builds and runs on Java 21, and nothing takes the output on an older one.",
          "verdict": "accepted",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile the JVM side for Java 21, as the toolchain happens to do today.",
          "source": "plan.md §5.1"
        },
        {
          "id": "java-17",
          "name": "A floor of 17",
          "why": "It would promise a Java that nothing here runs on.",
          "wins": "If something took the modules' output on Java 17.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile for Java 17 on the Java 21 toolchain.",
          "source": "plan.md §5.1"
        },
        {
          "id": "java-11",
          "name": "A floor of 11, the organization's lowest",
          "why": "It would promise a Java that nothing here runs on, and the modules share one floor, which below 17 needs an exception in the guard for one file of kotlin-logging.",
          "wins": "If something took the modules' output on Java 11.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile for Java 11, the lowest the policy allows, on the Java 21 toolchain.",
          "source": "plan.md §5.1"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The JVM side of `shared` was set to compile to the floor, 21. Its 32 class files came out byte for byte the baseline's."
          },
          {
            "state": "as-planned",
            "text": "The JavaScript side took no floor. The site built from it kept its 209 files, all the same but `web.js`, which has the same size and the same characters, with some interface lists in another order."
          }
        ],
        "changes": [
          {
            "what": "The site was compared with one built from a copy of the change, at the baseline copy's folder depth and with its line endings, in place of the working tree's build.",
            "why": "The source map `web.js.map` records each source's path relative to the build folder and its text with its line endings, so between two unlike folders it differs whatever the code. What the change builds is as planned; only this check differs.",
            "when": "S3",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "server-jvm-target",
      "group": "Code",
      "system": "server",
      "name": "What `server` compiles to",
      "where": "`server/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The server jar needs Java 21 or later without anyone having decided it. It is the one JVM artifact the repository packages, and the Java release its host must have follows from the toolchain: raising the toolchain would raise it too, unannounced.",
        "evidence": [
          "`server/build.gradle.kts:9-11` — `jvmToolchain(21)` alone: no `jvmTarget`, no `-Xjdk-release`",
          "the module's compiled classes, `ApplicationKt.class` among them, carry class-file version 65, which is Java 21's",
          "`Dockerfile:3` and `Dockerfile:8` — the image builds on a Java 21 JDK and runs the jar on a Java 21 JRE"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`server` compiles to the Java floor, 21, whichever JDK builds it.",
            "ref": "plan.md#52-what-a-module-takes",
            "excerpt": {
              "ref": "plan.md#52-what-a-module-takes",
              "heading": "5.2 What a module takes",
              "paragraph": "One line in its `plugins` block:",
              "hash": "8b0b697ae803"
            }
          },
          {
            "text": "Raising the toolchain no longer raises the Java release the server jar needs.",
            "ref": "plan.md#51-two-values-in-one-place",
            "excerpt": {
              "ref": "plan.md#51-two-values-in-one-place",
              "heading": "5.1 Two values in one place",
              "paragraph": "The convention plugin `organizationpage.java-floor` holds `javaFloor = 21` and `javaToolchain = 21` and passes them to one function, `configureJavaReleases`.",
              "hash": "04ab06ff2ff3"
            }
          }
        ],
        "defense": "The jar needs Java 21 today and goes on needing it, now because the repository says so. The image already runs it on Java 21, so no host has to change, and a newer JDK can build the project later without asking anything of whoever hosts the jar.",
        "steps": [
          {
            "id": "6.8",
            "what": "Give the module the plugin's line and drop its `kotlin { }` block, which held `jvmToolchain(21)` alone.",
            "files": [
              "server/build.gradle.kts"
            ],
            "check": "stage S3 compares the class files with the baseline's and starts the jar on Java 21 and 23, and on 17, where it must refuse to start",
            "link": "plan.md#68-the-three-modules"
          }
        ],
        "tests": [
          "integration — `JavaReleasesTest`, new: a Kotlin/JVM module compiles to the floor on the toolchain",
          "The module's own tests are not run for this change: its 46 class files are compared with the baseline's instead"
        ],
        "risks": [
          "Raising the floor later needs the image's runtime and every host of the jar to follow, and no check says so when they do not"
        ],
        "source": "plan.md §2, §5.1, §6.8, §9, §12",
        "link": "plan.md#52-what-a-module-takes"
      },
      "options": [
        {
          "id": "java-21",
          "name": "A floor of 21",
          "why": "The image already runs the server on Java 21, and every dependency holds to it as it is.",
          "verdict": "accepted",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile the server for Java 21, the release its image runs.",
          "source": "plan.md §2, §5.1"
        },
        {
          "id": "java-17",
          "name": "A floor of 17",
          "why": "No host runs the server on Java 17, so the floor would promise a Java no one uses.",
          "wins": "If a host of the server jar had only Java 17.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile the server for Java 17 on the Java 21 toolchain.",
          "source": "plan.md §2, §5.1"
        },
        {
          "id": "java-11",
          "name": "A floor of 11, the organization's lowest",
          "why": "No host runs the server on Java 11, and the guard would need an exception for the `module-info.class` of `kotlin-logging-jvm`, which is Java 17's.",
          "wins": "If a host of the server jar had only Java 11.",
          "verdict": "declined",
          "link": "plan.md#51-two-values-in-one-place",
          "summary": "Compile the server for Java 11, the lowest the policy allows.",
          "source": "plan.md §2, §5.1"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`server` was set to compile to the floor, 21, and its `kotlin { }` block went. Its 46 class files came out byte for byte the baseline's, and the jar answered on Java 21 and 23 and was refused by Java 17."
          },
          {
            "state": "as-planned",
            "text": "In a copy with the toolchain at 23 and the floor at 21, JDK 23 compiled the module and the guard still read class-file version 65, which is Java 21's."
          }
        ]
      }
    },
    {
      "id": "workflow-checks-jvm-target",
      "group": "Code",
      "system": "deployment",
      "name": "What `workflow-checks` compiles to",
      "where": "`workflow-checks/build.gradle.kts`",
      "gap": {
        "kind": "debt",
        "summary": "The workflow tests take their Java release from the toolchain too. The module holds only tests and ships nothing, so no consumer meets its floor, but it builds for the JVM and sets none.",
        "evidence": [
          "`workflow-checks/build.gradle.kts:7-9` — `jvmToolchain(21)` alone: no `jvmTarget`, no `-Xjdk-release`",
          "`workflow-checks/build.gradle.kts:1-2` — the module \"holds only tests\"",
          "the module's compiled test classes carry class-file version 65, which is Java 21's"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`workflow-checks` takes the same floor, 21, for its compiled tests.",
            "ref": "plan.md#52-what-a-module-takes",
            "excerpt": {
              "ref": "plan.md#52-what-a-module-takes",
              "heading": "5.2 What a module takes",
              "paragraph": "One line in its `plugins` block:",
              "hash": "8b0b697ae803"
            }
          }
        ],
        "defense": "The module ships nothing, but it builds for the JVM, and leaving it out would take more than putting it in. The guard reads compiled test classes for this reason, so a module that holds only tests is held to the same rule as the others.",
        "steps": [
          {
            "id": "6.8",
            "what": "Give the module the plugin's line and drop its `kotlin { }` block, which held `jvmToolchain(21)` alone.",
            "files": [
              "workflow-checks/build.gradle.kts"
            ],
            "check": "stage S3 compares every class file with the baseline's, byte for byte",
            "link": "plan.md#68-the-three-modules"
          }
        ],
        "tests": [
          "integration — `JavaReleasesTest`, new: the test compilations take the floor and their class folders are under the guard",
          "The module's own tests are not run for this change: its 9 class files are compared with the baseline's instead"
        ],
        "risks": [
          "The guard reads the runtime class path, so the libraries only this module's tests use are outside it; with floor and toolchain both at 21 a test that loads a class above the floor fails by itself"
        ],
        "source": "plan.md §5.2, §5.4, §6.8, §9",
        "link": "plan.md#52-what-a-module-takes"
      },
      "options": [
        {
          "id": "same-floor",
          "name": "The floor of the other two modules",
          "why": "It builds for the JVM, so one rule covers it as it covers the others.",
          "verdict": "accepted",
          "link": "plan.md#54-the-guard",
          "summary": "The module takes the plugin's line as `shared` and `server` do.",
          "source": "plan.md §5.2, §5.4"
        },
        {
          "id": "no-floor",
          "name": "No floor, because it ships nothing",
          "why": "The repository's floor covers what it builds for the JVM, and an exception would take more than the one line the plugin needs.",
          "verdict": "declined",
          "link": "plan.md#52-what-a-module-takes",
          "summary": "The module stays outside the plugin, on the toolchain's release.",
          "source": "plan.md §5.2"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`workflow-checks` took the same floor, 21, and its `kotlin { }` block went. Its 9 class files, all of them tests, came out byte for byte the baseline's."
          }
        ]
      }
    },
    {
      "id": "published-floor",
      "group": "Code",
      "system": "shared",
      "name": "The floor a consumer reads",
      "where": "the `TargetJvmVersion` attribute of the modules' JVM variants",
      "gap": {
        "kind": "missing",
        "summary": "`shared` does not declare the Java release its output needs. Gradle matches a JVM consumer to a library by the `TargetJvmVersion` attribute. It derives the attribute for `server` and `workflow-checks` from the toolchain and writes none on the JVM variants of `shared`, so the one such match inside the repository, `server` taking `shared`, says nothing about Java.",
        "evidence": [
          "no Gradle file in the repository names `TargetJvmVersion`",
          "`server/build.gradle.kts:24` — `implementation(projects.shared)`, the dependency the attribute is matched on",
          "[The Java floor: the worked example](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#the-worked-example) — WebTools publishes its floor as this attribute"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The JVM variants of `shared` declare the floor as `org.gradle.jvm.version`, set on its JVM target.",
            "ref": "plan.md#53-the-declared-release",
            "excerpt": {
              "ref": "plan.md#53-the-declared-release",
              "heading": "5.3 The declared release",
              "paragraph": "On a Kotlin/JVM module, Gradle writes the floor on the variants from the Java compile task's `--release`. On a multiplatform module, the function sets the attribute on the JVM target. The effect: Gradle now matches `server`'s request against `shared`'s declaration.",
              "hash": "06fd91e483fe"
            }
          },
          {
            "text": "The variants of `server` and `workflow-checks` declare the floor too, which Gradle reads from their Java compile task.",
            "ref": "plan.md#53-the-declared-release",
            "excerpt": {
              "ref": "plan.md#53-the-declared-release",
              "heading": "5.3 The declared release",
              "paragraph": "On a Kotlin/JVM module, Gradle writes the floor on the variants from the Java compile task's `--release`. On a multiplatform module, the function sets the attribute on the JVM target. The effect: Gradle now matches `server`'s request against `shared`'s declaration.",
              "hash": "06fd91e483fe"
            }
          }
        ],
        "defense": "Only `shared` needs the attribute set by hand, because the multiplatform plugin leaves it out; on the other two modules it follows from the compile task's release, now the floor. With both sides declared, Gradle itself refuses `shared` for `server` if `shared` ever needs a newer Java.",
        "steps": [
          {
            "id": "6.5",
            "what": "Set `org.gradle.jvm.version` to the floor on the JVM target of a multiplatform module; a Kotlin/JVM module takes it from its Java compile task.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt"
            ],
            "check": "`JavaReleasesTest` reads the variants of both kinds of module",
            "link": "plan.md#65-javareleaseskt"
          }
        ],
        "tests": [
          "integration — `JavaReleasesTest`, new: the library variants of both kinds of module declare the floor, and the JavaScript variant declares no Java release",
          "component — `VerifyJavaFloorTest`, new: a variant of another release, or of none, fails the guard"
        ],
        "risks": [
          "Gradle now refuses `shared` for `server` if `shared` declares a newer release than `server` asks for; both come from one value, so only an override in a module could cause it"
        ],
        "source": "plan.md §2, §5.3, §6.5, §9",
        "link": "plan.md#53-the-declared-release"
      },
      "options": [
        {
          "id": "set-on-target",
          "name": "Set the attribute on the JVM target",
          "why": "Gradle then matches what `server` asks for against what `shared` declares.",
          "verdict": "accepted",
          "signature": "attributes.attribute(TargetJvmVersion.TARGET_JVM_VERSION_ATTRIBUTE, javaFloor)",
          "link": "plan.md#53-the-declared-release",
          "summary": "The shared function writes the floor on the JVM target of `shared`, and its variants carry it.",
          "source": "plan.md §5.3"
        },
        {
          "id": "leave-to-gradle",
          "name": "Leave it to Gradle",
          "why": "The multiplatform plugin writes no release on its JVM variants, so `shared` would go on declaring none.",
          "verdict": "declined",
          "link": "plan.md#2-current-state",
          "summary": "Set nothing and rely on what Gradle derives for each module.",
          "source": "plan.md §2, §5.3"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The JVM variants of `shared` declare 21 as `org.gradle.jvm.version`, set on its JVM target. In a copy where they declared 17, the guard of `shared` failed."
          },
          {
            "state": "as-planned",
            "text": "The variants of `server` and `workflow-checks` declare 21 too, taken from the `--release` of their Java compile task. The guard read 3 variants on `server` and 2 on `workflow-checks`, each at the floor."
          }
        ]
      }
    },
    {
      "id": "floor-check",
      "group": "Code",
      "system": "server",
      "name": "The guard on the floor",
      "where": "`check`, in the three JVM modules",
      "gap": {
        "kind": "risk",
        "summary": "Nothing would notice compiled output that needs a newer Java than intended. `check` runs the tests on the toolchain's Java 21, where any class file up to version 65 loads, and no task reads the class files' version.",
        "evidence": [
          "no Gradle file in the repository registers a task that reads class files, and none adds one to `check`",
          "`.github/workflows/ci.yml:28` and `.github/workflows/ci.yml:56` — CI sets up Java 21 and no other release",
          "[The Java floor: the worked example](https://github.com/SpartanLaboratories/.github/blob/main/policy/build/jvm/java-floor.md#the-worked-example) — WebTools guards its floor with a `verifyJavaFloor` task in `check`"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "In each of the three modules `verifyJavaFloor` fails `check` when a compiled class or a runtime dependency is above the floor, or a JVM variant does not declare it.",
            "ref": "plan.md#54-the-guard",
            "excerpt": {
              "ref": "plan.md#54-the-guard",
              "heading": "5.4 The guard",
              "paragraph": "`verifyJavaFloor` reads what the build produced, not the settings that should have produced it, because the compiler settings say nothing about a dependency or a variant. It reads:",
              "hash": "ca114f5db7ca"
            }
          },
          {
            "text": "It reads what the build produced, not the compiler settings.",
            "ref": "plan.md#54-the-guard",
            "excerpt": {
              "ref": "plan.md#54-the-guard",
              "heading": "5.4 The guard",
              "paragraph": "`verifyJavaFloor` reads what the build produced, not the settings that should have produced it, because the compiler settings say nothing about a dependency or a variant. It reads:",
              "hash": "ca114f5db7ca"
            }
          },
          {
            "text": "The guard's own tests run with `./gradlew check` and `./gradlew build`, so CI and the deploy build run them.",
            "ref": "plan.md#55-how-the-build-reaches-the-shared-build",
            "excerpt": {
              "ref": "plan.md#55-how-the-build-reaches-the-shared-build",
              "heading": "5.5 How the build reaches the shared build",
              "paragraph": "The root's `check` depends on `:build-logic:check`.",
              "hash": "ec5fcbc38059"
            }
          }
        ],
        "defense": "The guard reads what the build made, so it also catches a library compiled for a newer Java and a release that was never declared. At 21 over 21 the build cannot show it failing, so tests of its own break the floor in each way. It uses the name and the report path of the build framework's guard.",
        "steps": [
          {
            "id": "6.6",
            "what": "Add `JavaFloorScan`, which reads the first eight bytes of every class in a folder or a jar and the release each variant declares.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaFloorScan.kt"
            ],
            "check": "`JavaFloorScanTest`",
            "link": "plan.md#66-javafloorscankt"
          },
          {
            "id": "6.7",
            "what": "Add the task `VerifyJavaFloor`: it fails on any finding, on nothing to check and on a floor below 11, and writes one line to its report when it passes.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/VerifyJavaFloor.kt"
            ],
            "check": "`VerifyJavaFloorTest`",
            "link": "plan.md#67-verifyjavafloorkt"
          },
          {
            "id": "6.5",
            "what": "Register `verifyJavaFloor` in each module, over its class folders, its runtime class path and its library variants, and put it in `check`.",
            "files": [
              "build-logic/src/main/kotlin/com/spartanlaboratories/buildlogic/JavaReleases.kt"
            ],
            "check": "`JavaReleasesTest` and `JavaFloorGuardTest`",
            "link": "plan.md#65-javareleaseskt"
          },
          {
            "id": "6.11",
            "what": "Write the four test classes and their shared helpers.",
            "files": [
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/gating/buildlogic/JavaFloorGuardTest.kt",
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/component/buildlogic/VerifyJavaFloorTest.kt",
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/JavaReleasesTest.kt",
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/deterministic/buildlogic/JavaFloorScanTest.kt",
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/support/buildlogic/ClassFiles.kt",
              "build-logic/src/test/kotlin/com/spartanlaboratories/testing/support/buildlogic/InMemoryProject.kt"
            ],
            "check": "`./gradlew -p build-logic check`",
            "link": "plan.md#611-the-tests"
          },
          {
            "id": "6.9",
            "what": "Have the root's `check` depend on the included build's, which it does not reach by itself.",
            "files": [
              "build.gradle.kts"
            ],
            "check": "stage S3 runs CI's build command, then breaks the floor in a copy: exactly two guards must fail",
            "link": "plan.md#69-buildgradlekts"
          }
        ],
        "tests": [
          "gating — `JavaFloorGuardTest`, new, 3 tests: the guard passes a module at its floor and fails one above it",
          "component — `VerifyJavaFloorTest`, new, 9 tests: each way the guard fails, what it says, and its report",
          "integration — `JavaReleasesTest`, new, 5 tests: what the guard is given on the real Kotlin plugins",
          "deterministic — `JavaFloorScanTest`, new, 7 tests: the scans of jars, folders and variants, and what cannot be read"
        ],
        "risks": [
          "A library compiled for a Java above 21 fails the build of the pull request that brings it, even when no test loads it",
          "The guard reads class-file versions: a library compiled for Java 21 that calls a newer Java API passes it",
          "The included build's tests add about 20 seconds to a clean `check`"
        ],
        "source": "plan.md §5.4–5.6, §6.5–6.7, §6.9, §6.11, §8, §9",
        "link": "plan.md#54-the-guard"
      },
      "options": [
        {
          "id": "read-the-output",
          "name": "A task that reads the build's output",
          "why": "It sees a dependency and a declared release as well as the modules' own classes.",
          "verdict": "accepted",
          "signature": "internal abstract class VerifyJavaFloor : DefaultTask()",
          "link": "plan.md#54-the-guard",
          "summary": "`verifyJavaFloor` reads the compiled classes, the runtime class path and the declared variants of each module.",
          "source": "plan.md §5.4"
        },
        {
          "id": "trust-the-settings",
          "name": "Trust the compiler settings",
          "why": "They say nothing about a dependency or a declared release.",
          "verdict": "declined",
          "link": "plan.md#54-the-guard",
          "summary": "No task of its own: `jvmTarget` and `--release` are taken to have done their work.",
          "source": "plan.md §5.4"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "statements": [
          {
            "state": "amended",
            "text": "`verifyJavaFloor` was put in the `check` of all three modules and passes on each. In a copy, a runtime dependency compiled for Java 22 and a variant declaring 17 failed exactly the guards of `server` and `shared`, and neither left a report. After Quality Review 1 it also holds a class under `META-INF/versions/N/` to the floor, unless N is above the floor."
          },
          {
            "state": "as-planned",
            "text": "It reads the compiled classes, the runtime class path and the declared variants. With the floor lowered to 17 in a copy it read class-file version 61, which is Java 17's."
          },
          {
            "state": "amended",
            "text": "The root's `check` depends on the included build's, so CI's build command runs its tests with the guards. There are 29 tests after Quality Review 3, all passing. Since Quality Review 1 the root's `check` also names the guards of the three modules, so a module that loses the plugin's line fails the build. A repeated run of the guard was up to date and reused the configuration cache."
          }
        ],
        "changes": [
          {
            "what": "A class under `META-INF/versions/N/` is left out only when N is above the floor, in place of leaving out every class there.",
            "why": "Java 21 loads the versioned classes for release 21 and below, so one above the floor among them would stop it, and the guard would not have seen it.",
            "when": "Quality Review 1 · Resolution",
            "link": "plan.md#54-the-guard"
          },
          {
            "what": "The root's `check` names the `verifyJavaFloor` of `shared`, `server` and `workflow-checks`, beside the included build's tests.",
            "why": "A module that loses the plugin's line loses its guard with it. `server` or `workflow-checks` would then compile for whatever Java release runs Gradle, and the build would pass; now Gradle does not find the task and the build fails.",
            "when": "Quality Review 1 · Resolution",
            "link": "plan.md#55-how-the-build-reaches-the-shared-build"
          },
          {
            "what": "The included build has 26 tests, in place of 24, and no component test: `VerifyJavaFloorTest` (11) and the part of `JavaFloorScanTest` that reads files (4) are integration tests, and the deterministic part keeps 3.",
            "why": "Quality Review 1 found several ways the guard's wiring could break with no test. The integration set holds the tests that read files.",
            "when": "Quality Review 1 · Resolution",
            "link": "plan.md#8-test-plan"
          },
          {
            "what": "The included build has 27 tests, in place of 26: the added one, `aDependencyThatIsMissingFails`, holds that a missing entry of the runtime class path stops the guard with `cannot read` and its path.",
            "why": "Quality Review 2 found no test for it. A folder of the module's own classes may be missing, a dependency may not.",
            "when": "Quality Review 2 · Correction",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "Five of the planned tests hold more than the plan says: that Gradle runs the guard's check at all, that a versioned class is treated alike in a folder and in a jar, in a package and outside one, that a file that cannot be read is named with its cause, and that the guard also runs in a module with no class to read.",
            "why": "Each of these could have broken with every test passing. The guard itself did not change.",
            "when": "Quality Review 2 · Correction",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The included build has 29 tests, in place of 27: `everyFolderAndEveryDependencyIsChecked` holds that a class above the floor is named in the first of two class folders and in the first of two jars, and `aRunThatCannotReadADependencyLeavesNoReportOfAnEarlierPass` that a run stopped by a missing jar leaves no report.",
            "why": "Quality Review 3 found no test for either: a later folder or jar could have taken the place of an earlier one, and an earlier run's report could have stayed. The guard itself did not change.",
            "when": "Quality Review 3 · Correction",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "A sixth planned test holds more than the plan says: `aModuleWithNothingToCheckFails` gives the guard a class folder that does not exist, in place of no folder.",
            "why": "The plugin always gives the guard folders, so the test has to hold that classes are counted, not folders.",
            "when": "Quality Review 3 · Correction",
            "link": "final-implementation.md#deviations"
          },
          {
            "what": "The comments and KDoc of the included build and of the root's build files are not the plan's text; the code is. Most say more, one says less, the regular expression that reads a versioned folder's name has a language hint, and the longest test class is grouped into regions.",
            "why": "The organization's documentation standard asks for a declaration's preconditions and for the format, order and thread of code that reads files, for the hint on a regular expression and for regions in a long file.",
            "when": "Document · Reconcile documentation",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "stated-java-release",
      "group": "Documents",
      "system": "server",
      "name": "The Java release the documents state",
      "where": "`README.md`, Requirements and Hosting on Spaceship",
      "gap": {
        "kind": "missing",
        "summary": "The README says which JDK builds the project and not which Java runs the server. Its Requirements name JDK 21, and its hosting section sends the server jar to \"a host that runs a JVM\", with no release.",
        "evidence": [
          "`README.md:32` — \"JDK 21\", the one Java release the README names",
          "`README.md:69-70` — the server jar is deployed \"to a host that runs a JVM or containers\""
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The README names Java 21 or later as what runs the server jar.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Level 1, inline: KDoc on `build-logic`'s `internal` declarations, the shared test helpers among them, and comments on the plugin's two values and in the build files, as 6.3 to 6.7 and 6.11 give them; the root build file's comment on the Dokka hook (6.9). · Level 2, the API reference: none. `build-logic` is not part of the Dokka aggregate, and no documented declaration of `shared`, `server` or `web` changes. · Level 3, `README.md`: · *Modules*, a new paragraph after the diagram's block: \"`build-logic/` is not a module: it is an included build with one convention plugin, …",
              "hash": "64ad6279ba20"
            }
          },
          {
            "text": "The README names JDK 21, apart from that, as what builds the project.",
            "ref": "plan.md#7-documentation-impact",
            "excerpt": {
              "ref": "plan.md#7-documentation-impact",
              "heading": "7. Documentation impact",
              "paragraph": "Level 1, inline: KDoc on `build-logic`'s `internal` declarations, the shared test helpers among them, and comments on the plugin's two values and in the build files, as 6.3 to 6.7 and 6.11 give them; the root build file's comment on the Dokka hook (6.9). · Level 2, the API reference: none. `build-logic` is not part of the Dokka aggregate, and no documented declaration of `shared`, `server` or `web` changes. · Level 3, `README.md`: · *Modules*, a new paragraph after the diagram's block: \"`build-logic/` is not a module: it is an included build with one convention plugin, …",
              "hash": "64ad6279ba20"
            }
          }
        ],
        "defense": "Two readers need two answers: whoever builds the project needs a JDK 21, and whoever hosts the jar needs Java 21 or later. The two happen to be equal today and may part, so the README states them apart and names the file that sets both.",
        "steps": [
          {
            "id": "7a",
            "what": "State the two releases in the README's Requirements and Hosting on Spaceship; say in Modules, Common tasks and Continuous integration what `build-logic/` is and what `check` now runs.",
            "files": [
              "README.md"
            ],
            "check": "read against the build once stage S3 has passed",
            "link": "plan.md#7-documentation-impact"
          },
          {
            "id": "7b",
            "what": "Add the Java floor to the changelog's unreleased entries.",
            "files": [
              "CHANGELOG.md"
            ],
            "check": "read against the build once stage S3 has passed",
            "link": "plan.md#7-documentation-impact"
          }
        ],
        "tests": [
          "None: documentation only"
        ],
        "risks": [
          "No check holds the README's releases to the two values, so raising either means changing the README by hand"
        ],
        "source": "plan.md §7, §12",
        "link": "plan.md#7-documentation-impact"
      },
      "options": [
        {
          "id": "state-both",
          "name": "State both releases",
          "why": "Whoever hosts the jar and whoever builds the project need different ones.",
          "verdict": "accepted",
          "link": "plan.md#7-documentation-impact",
          "summary": "The Requirements name JDK 21 to build and Java 21 or later to run the server jar, and the hosting section repeats the second.",
          "source": "plan.md §7"
        },
        {
          "id": "jdk-alone",
          "name": "Leave the JDK line alone",
          "why": "The host of the server jar would still not learn which Java it needs.",
          "verdict": "declined",
          "link": "plan.md#7-documentation-impact",
          "summary": "The README goes on naming JDK 21 as the one Java release.",
          "source": "plan.md §7"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The README's Requirements name Java 21 or later to run the server jar, and its hosting section sends the jar to a host that runs that. The changelog has the Java floor among its unreleased entries."
          },
          {
            "state": "as-planned",
            "text": "The Requirements name JDK 21 to build, on a line of its own, and say which file sets both releases and what `./gradlew check` refuses."
          }
        ]
      }
    },
    {
      "id": "java-in-image-and-workflows",
      "group": "Left for later",
      "system": "deployment",
      "name": "The Java release the image and the workflows name",
      "where": "`Dockerfile`, `.github/workflows/ci.yml`, `.github/workflows/deploy-spaceship.yml`",
      "gap": {
        "kind": "debt",
        "summary": "Java 21 is also written in the `Dockerfile` and in two workflows. Each of these five places names the release on its own, and nothing ties them to what the Gradle build uses.",
        "evidence": [
          "`Dockerfile:3` and `Dockerfile:8` — the image builds on `eclipse-temurin:21-jdk` and runs on `eclipse-temurin:21-jre`",
          "`.github/workflows/ci.yml:28` and `.github/workflows/ci.yml:56` — `java-version: 21` in both jobs",
          "`.github/workflows/deploy-spaceship.yml:68` — `java-version: 21` in the deploy build"
        ]
      },
      "options": [
        {
          "id": "leave-written-there",
          "name": "Leave the 21 written where it is",
          "verdict": "accepted",
          "summary": "The `Dockerfile` and the workflows stay unedited, and whoever moves either release changes them by hand.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "The `Dockerfile` and the workflows go on naming Java 21 themselves.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Moving the modules onto SpartanLabsBuildFramework. This repository will move onto it once its plugins cover these modules (SpartanLaboratories/SpartanLabsBuildFramework#15, SpartanLaboratories/SpartanLabsBuildFramework#67 and SpartanLaboratories/SpartanLabsBuildFramework#71); until then `build-logic/` holds the floor. The move is a follow-up. · Any other convention in `build-logic/`: the Dokka hook stays in the root build file (the root applies Dokka itself), and the modules keep their own functions for the tasks of single test sets. · `web` and the JavaScript side of `shared`: no JVM output, …",
              "hash": "c7dbc1dab1ea"
            }
          },
          {
            "text": "CI gains no test run on another Java release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Moving the modules onto SpartanLabsBuildFramework. This repository will move onto it once its plugins cover these modules (SpartanLaboratories/SpartanLabsBuildFramework#15, SpartanLaboratories/SpartanLabsBuildFramework#67 and SpartanLaboratories/SpartanLabsBuildFramework#71); until then `build-logic/` holds the floor. The move is a follow-up. · Any other convention in `build-logic/`: the Dokka hook stays in the root build file (the root applies Dokka itself), and the modules keep their own functions for the tasks of single test sets. · `web` and the JavaScript side of `shared`: no JVM output, …",
              "hash": "c7dbc1dab1ea"
            }
          }
        ],
        "defense": "This work changes nothing under `.github/` and leaves the image on the release it has. The two failures differ: a toolchain raised alone shows at once, because the build fails wherever that JDK is missing, while a floor raised above the image's Java leaves the server unable to start there, and no check says so. The second is recorded as a known gap.",
        "tests": [],
        "risks": [
          "A floor raised above the image's Java goes unnoticed until the image is started"
        ],
        "source": "plan.md §4, §9; consequences.md, Known gaps",
        "link": "plan.md#4-non-goals"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "state": "as-planned",
            "text": "The `Dockerfile` and the workflows were left unedited: each of the five places goes on naming Java 21 itself."
          },
          {
            "state": "as-planned",
            "text": "CI gained no test run on another Java release."
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "Nothing published changes and no version moves: the modules compile to the same class files, and the site and the server jar carry what they carried before. What is new is what the build says and refuses: `shared` declares Java 21 as the release it runs on, and `./gradlew check` fails on a class, a runtime dependency or a JVM variant that breaks the floor, and when one of the three modules has lost the plugin's line. CI and the deploy build run that check with their commands unchanged.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "nothing is published from this repository; the build's version, 0.1.0, does not move"
    },
    "downstream": [
      {
        "who": "Whoever updates a dependency",
        "kind": "operator",
        "effect": "behaviour",
        "system": "server",
        "summary": "A library compiled for a Java above 21 fails the build of its pull request, even when its metadata names no Java release and no test loads it. What a multi-release jar keeps for releases above 21 does not count. Before, nothing noticed.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "CI and the deploy build",
        "kind": "system",
        "effect": "behaviour",
        "system": "deployment",
        "summary": "Their commands stay and run more: the included build's 29 tests and the three guards. The deploy build therefore also stops, before staging, when one of these fails. No workflow file changes, and staging and approval are as they were.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "`server`, which takes `shared`",
        "kind": "system",
        "effect": "additive",
        "system": "shared",
        "summary": "The JVM variants of `shared` name Java 21 as the release they run on, so Gradle now matches what `server` asks for against what `shared` declares.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "The server jar and the site",
        "kind": "artifact",
        "effect": "none",
        "system": "server",
        "summary": "They carry what they carried before: the class files are the same, and the jar needs Java 21 as it does today, now by decision.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "Every Gradle command",
        "kind": "system",
        "effect": "additive",
        "system": "shared",
        "summary": "It compiles `build-logic` first, a dry run included, and finds it up to date after that. A machine or a job with nothing stored downloads 45 files more, 104.5 MB, a second Kotlin Gradle plugin among them, and when that download is refused the command ends before anything is compiled. A CI run on a branch finds these files stored only once `main` has stored them.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The image build",
        "kind": "system",
        "effect": "additive",
        "system": "deployment",
        "summary": "It compiles `build-logic` too, without running its tests, and copies no `.gradle` or `.kotlin` folder at any depth. It has not been tried: no CI job builds the image, and the deployment does not use it.",
        "link": "consequences.md#known-gaps"
      },
      {
        "who": "The work planned on the Gradle jobs, #59 and #60",
        "kind": "system",
        "effect": "additive",
        "system": "deployment",
        "summary": "The dry run #59 fetches with now compiles `build-logic` as well, and an error in its sources costs every attempt. The set #60 stores grows by the 104.5 MB, and the included build's files join those that decide it.",
        "link": "consequences.md#neighbouring-issues"
      },
      {
        "who": "Other open issues here, #37, #54 and #58",
        "kind": "system",
        "effect": "additive",
        "system": null,
        "summary": "The catalog gains JUnit 5.14.5, which the modules' tests can take when #37 moves them. #54, if it records the build as well, has to say how the build framework stands here. #58 changes four of the same files, so the second of the two to land merges them.",
        "link": "consequences.md#neighbouring-issues"
      },
      {
        "who": "Other repositories",
        "kind": "repository",
        "effect": "none",
        "system": null,
        "summary": "None uses this one's modules.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever adds a module that builds for the JVM",
        "need": "required",
        "system": "shared",
        "summary": "Give it the plugin's line, `id(\"organizationpage.java-floor\")`, and name its `verifyJavaFloor` in the root's `check`. Without the line the module has no floor, and no check notices, because the root's `check` names the three modules there are; the README says to add both.",
        "link": "consequences.md#known-gaps"
      },
      {
        "who": "Whoever raises the toolchain",
        "need": "required",
        "system": "deployment",
        "summary": "Change `javaToolchain` in the plugin and the JDK in the workflows and the image's build stage; the build fails wherever that JDK is missing.",
        "link": "consequences.md#known-gaps"
      },
      {
        "who": "Whoever raises the floor",
        "need": "required",
        "system": "deployment",
        "summary": "Change `javaFloor` in the plugin, then the image's runtime and every host of the server jar. The image is not checked: the server would no longer start in it.",
        "link": "consequences.md#known-gaps"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius",
    "changes": [
      {
        "what": "A class that a multi-release jar keeps for Java 21 or an older release is held to the floor as well; only what it keeps for releases above 21 does not count.",
        "why": "Java 21 loads those classes, and the first plan left out every class a jar keeps for a certain release.",
        "when": "Quality Review 1 · Resolution",
        "ref": "consequences.md#blast-radius",
        "entry": "downstream.0",
        "system": "server"
      },
      {
        "what": "`check` also fails when one of the three modules has lost the plugin's line, and a new JVM module's guard is to be named in the root's `check` as well.",
        "why": "Without it, a module that lost its floor would build with no failure.",
        "when": "Quality Review 1 · Resolution",
        "ref": "consequences.md#known-gaps",
        "entry": "adaptation.0",
        "system": "shared"
      },
      {
        "what": "CI and the deploy build run 26 tests of the included build, in place of 24.",
        "why": "Quality Review 1 found several ways the guard's wiring could break with no test.",
        "when": "Quality Review 1 · Resolution",
        "ref": "plan.md#8-test-plan",
        "entry": "downstream.1",
        "system": "deployment"
      },
      {
        "what": "CI and the deploy build run 27 tests of the included build, in place of 26.",
        "why": "Quality Review 2 asked for a test of a missing runtime dependency.",
        "when": "Quality Review 2 · Correction",
        "ref": "final-implementation.md#deviations",
        "entry": "downstream.1",
        "system": "deployment"
      },
      {
        "what": "CI and the deploy build run 29 tests of the included build, in place of 27.",
        "why": "Quality Review 3 asked for three more cases; two of them took a new test.",
        "when": "Quality Review 3 · Correction",
        "ref": "final-implementation.md#deviations",
        "entry": "downstream.1",
        "system": "deployment"
      },
      {
        "what": "No Gradle command can start without the second Kotlin Gradle plugin that compiles `build-logic`, and a run on a branch finds the new files stored only once `main` has stored them.",
        "why": "The plan counted on CI's Gradle cache to keep these files. Only the deploy build on `main` writes that cache, so a refused download can end a branch's run before anything is compiled.",
        "when": "Document · Reconcile plan",
        "ref": "consequences.md#blast-radius",
        "entry": "downstream.4",
        "system": "shared"
      }
    ],
    "dump": {
      "computed": {
        "base": "4d70ccb",
        "merge": "bc8cbb2",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "updated": "2026-12-25T19:12:02Z",
    "added": [
      {
        "class": "JavaFloorGuardTest",
        "module": "build-logic",
        "testSet": "gating",
        "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/gating/buildlogic/JavaFloorGuardTest.kt",
        "tests": 3,
        "rows": [
          "floor-check"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-25T19:12:02Z"
        }
      },
      {
        "class": "VerifyJavaFloorTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/VerifyJavaFloorTest.kt",
        "tests": 14,
        "rows": [
          "floor-check"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 14,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-25T19:12:02Z"
        }
      },
      {
        "class": "JavaReleasesTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/JavaReleasesTest.kt",
        "tests": 5,
        "rows": [
          "floor-in-one-place",
          "shared-jvm-target",
          "published-floor",
          "floor-check"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 5,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-25T19:12:02Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.buildlogic.JavaFloorScanTest",
        "module": "build-logic",
        "testSet": "integration",
        "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/integration/buildlogic/JavaFloorScanTest.kt",
        "tests": 4,
        "rows": [
          "floor-check"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-25T19:12:02Z",
          "pass": null
        }
      },
      {
        "class": "com.spartanlaboratories.testing.deterministic.buildlogic.JavaFloorScanTest",
        "module": "build-logic",
        "testSet": "deterministic",
        "path": "build-logic/src/test/kotlin/com/spartanlaboratories/testing/deterministic/buildlogic/JavaFloorScanTest.kt",
        "tests": 3,
        "rows": [
          "floor-check"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-25T19:12:02Z",
          "pass": null
        }
      }
    ],
    "amended": [],
    "relevant": [],
    "other": {
      "byModule": {
        "server": {
          "gating": {
            "classes": 1,
            "tests": 1
          },
          "integration": {
            "classes": 2,
            "tests": 16
          }
        },
        "shared": {
          "gating": {
            "classes": 1,
            "tests": 3
          },
          "component": {
            "classes": 1,
            "tests": 3
          }
        },
        "workflow-checks": {
          "gating": {
            "classes": 2,
            "tests": 6
          },
          "integration": {
            "classes": 2,
            "tests": 15
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "Move the three modules onto SpartanLabsBuildFramework",
      "note": "Once the framework covers them: `shared` waits for SpartanLaboratories/SpartanLabsBuildFramework#15, `server` for SpartanLaboratories/SpartanLabsBuildFramework#67, and `workflow-checks`, which holds only tests, for SpartanLaboratories/SpartanLabsBuildFramework#71, which is also to check the floor of a module that is not published. The move has to keep the floor at 21, where the framework's default is 11, and a guard in each of the three modules: this repository's own until SpartanLaboratories/SpartanLabsBuildFramework#71 is done and SpartanLaboratories/SpartanLabsBuildFramework#73 too, the versioned classes the framework's check leaves out. It also updates Kotlin. The framework's roadmap has the move filed as an issue here once SpartanLaboratories/SpartanLabsBuildFramework#67 has landed, so no issue here tracks it yet."
    }
  ],
  "documents": [
    {
      "label": "Issue #33",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/33",
      "note": "the missing floor and the policy that asks for one"
    },
    {
      "label": "plan.md",
      "path": "plan.md",
      "note": "the requirements, the design of the shared build and its guard, the file-by-file changes, the tests, the risks and the stages"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what check refuses, the blast radius, adoption, the neighbouring issues, one follow-up and five known gaps"
    },
    {
      "label": "final-implementation.md",
      "path": "final-implementation.md",
      "note": "the as-built record: what was built, the acceptance of each requirement, the measurements and three deviations, in how the site was compared, in the tests and in the comments"
    },
    {
      "label": "superseded/plan-2026-12-25.md",
      "path": "superseded/plan-2026-12-25.md",
      "note": "the plan before its correction after Quality Review 1"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Gap of \"The floor a consumer reads\" said that no module declares the Java release its output needs. Gradle derives the attribute for `server` and `workflow-checks` from the toolchain, so their variants already declare 21; only the JVM variants of `shared` declare none. The summary now says so. Established from plan.md §2, the current state at the baseline.",
        "when": "2026-12-25T16:55:03Z"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
