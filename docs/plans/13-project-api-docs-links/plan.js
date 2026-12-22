/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 13,
  "slug": "13-project-api-docs-links",
  "folder": "docs/plans/13-project-api-docs-links",
  "kind": "issue",
  "title": "Project api docs links",
  "issueTitle": "Link other projects' API documentation from the project cards",
  "function": "The site links to no project's API documentation but its own: the header's `API docs` link opens this repository's reference, the WebTools card links only to GitHub, and MyGameTools appears nowhere, the Spartan Gaming card linking only to its GitHub organization. This work gives a project an optional API documentation address, absent by default so the existing entries are unchanged, draws an `API docs` link on a project card that has one, sets the address for WebTools, and gives MyGameTools a route to its published reference, as a project card of its own or as a link on the Spartan Gaming card. It reaches the live site through staging, as every site change does.",
  "status": "built",
  "sized": "2026-12-20T18:50:54Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-13-project-api-docs-links",
  "baseline": {
    "ref": "main",
    "sha": "53cb04302afb740fe7b1277b247c4ea1bef692b8",
    "date": "2026-12-13"
  },
  "asBuilt": {
    "sha": "ed1f7b610fe5f170b304c709e63ecce9b8fe3bc9",
    "merge": "ed1f7b610fe5f170b304c709e63ecce9b8fe3bc9",
    "pr": 69,
    "date": "2026-12-20",
    "at": "2026-12-20T20:35:10Z",
    "footprint": {
      "computed": {
        "base": "50bdfb5",
        "merge": "ed1f7b6",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 26,
        "add": 13334,
        "del": 269,
        "byKind": {
          "code": {
            "files": 4,
            "add": 48,
            "del": 2
          },
          "tests": {
            "files": 4,
            "add": 99,
            "del": 2
          },
          "build": {
            "files": 1,
            "add": 14,
            "del": 0
          },
          "documents": {
            "files": 4,
            "add": 387,
            "del": 0
          },
          "boards": {
            "files": 13,
            "add": 12786,
            "del": 265
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 16,
          "add": 13171,
          "del": 265,
          "kinds": {
            "documents": 385,
            "boards": 13051
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 12,
              "add": 13057,
              "del": 205,
              "kinds": {
                "documents": 385,
                "boards": 12877
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/13-project-api-docs-links/",
                  "files": 6,
                  "add": 11317,
                  "del": 0,
                  "kinds": {
                    "documents": 385,
                    "boards": 10932
                  },
                  "system": null
                },
                {
                  "path": "docs/plans/12-untracked-yarn-lock/",
                  "files": 3,
                  "add": 636,
                  "del": 115,
                  "kinds": {
                    "boards": 751
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 114,
              "del": 60,
              "kinds": {
                "boards": 174
              },
              "system": null
            }
          ]
        },
        {
          "path": "shared/",
          "files": 6,
          "add": 133,
          "del": 1,
          "kinds": {
            "code": 33,
            "tests": 87,
            "build": 14
          },
          "system": "shared",
          "children": [
            {
              "path": "shared/src/",
              "files": 5,
              "add": 119,
              "del": 1,
              "kinds": {
                "code": 33,
                "tests": 87
              },
              "system": "shared",
              "children": [
                {
                  "path": "shared/src/commonTest/",
                  "files": 3,
                  "add": 86,
                  "del": 1,
                  "kinds": {
                    "tests": 87
                  },
                  "system": "shared",
                  "children": [
                    {
                      "path": "shared/src/commonTest/kotlin/",
                      "files": 3,
                      "add": 86,
                      "del": 1,
                      "kinds": {
                        "tests": 87
                      },
                      "system": "shared"
                    }
                  ]
                },
                {
                  "path": "shared/src/commonMain/",
                  "files": 2,
                  "add": 33,
                  "del": 0,
                  "kinds": {
                    "code": 33
                  },
                  "system": "shared",
                  "children": [
                    {
                      "path": "shared/src/commonMain/kotlin/",
                      "files": 2,
                      "add": 33,
                      "del": 0,
                      "kinds": {
                        "code": 33
                      },
                      "system": "shared"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "web/",
          "files": 2,
          "add": 15,
          "del": 2,
          "kinds": {
            "code": 17
          },
          "system": "web",
          "children": [
            {
              "path": "web/src/",
              "files": 2,
              "add": 15,
              "del": 2,
              "kinds": {
                "code": 17
              },
              "system": "web",
              "children": [
                {
                  "path": "web/src/jsMain/",
                  "files": 2,
                  "add": 15,
                  "del": 2,
                  "kinds": {
                    "code": 17
                  },
                  "system": "web",
                  "children": [
                    {
                      "path": "web/src/jsMain/kotlin/",
                      "files": 2,
                      "add": 15,
                      "del": 2,
                      "kinds": {
                        "code": 17
                      },
                      "system": "web"
                    }
                  ]
                }
              ]
            }
          ]
        },
        {
          "path": "server/",
          "files": 1,
          "add": 13,
          "del": 1,
          "kinds": {
            "tests": 14
          },
          "system": "server",
          "children": [
            {
              "path": "server/src/",
              "files": 1,
              "add": 13,
              "del": 1,
              "kinds": {
                "tests": 14
              },
              "system": "server",
              "children": [
                {
                  "path": "server/src/test/",
                  "files": 1,
                  "add": 13,
                  "del": 1,
                  "kinds": {
                    "tests": 14
                  },
                  "system": "server",
                  "children": [
                    {
                      "path": "server/src/test/kotlin/",
                      "files": 1,
                      "add": 13,
                      "del": 1,
                      "kinds": {
                        "tests": 14
                      },
                      "system": "server"
                    }
                  ]
                }
              ]
            }
          ]
        }
      ],
      "largest": [
        {
          "path": "docs/plans/13-project-api-docs-links/dashboard.html",
          "add": 7403,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/plan.js",
          "add": 1766,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/plan.json",
          "add": 1763,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 368,
          "del": 30,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 368,
          "del": 30,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 368,
          "del": 30,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-untracked-yarn-lock/dashboard.html",
          "add": 226,
          "del": 45,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-untracked-yarn-lock/plan.js",
          "add": 205,
          "del": 35,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/12-untracked-yarn-lock/plan.json",
          "add": 205,
          "del": 35,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/plan.md",
          "add": 216,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 98,
          "del": 44,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/final-implementation.md",
          "add": 106,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/consequences.md",
          "add": 63,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/component/shared/model/ProjectTest.kt",
          "add": 45,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "shared"
        },
        {
          "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/gating/shared/content/ProjectApiDocsTest.kt",
          "add": 40,
          "del": 0,
          "bin": false,
          "kind": "tests",
          "system": "shared"
        },
        {
          "path": "shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt",
          "add": 20,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "shared"
        },
        {
          "path": "docs/dashboards/systems.json",
          "add": 7,
          "del": 7,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
          "add": 13,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "server"
        },
        {
          "path": "shared/build.gradle.kts",
          "add": 14,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "shared"
        },
        {
          "path": "shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt",
          "add": 13,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "shared"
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
          "path": "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt",
          "add": 8,
          "del": 2,
          "bin": false,
          "kind": "code",
          "system": "web"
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
          "path": "web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt",
          "add": 7,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "web"
        },
        {
          "path": "CHANGELOG.md",
          "add": 2,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt",
          "add": 1,
          "del": 1,
          "bin": false,
          "kind": "tests",
          "system": "shared"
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
      "slug": "web",
      "name": "web",
      "slot": 3,
      "top": "web",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-20T20:41:04Z",
    "updated": "2026-12-20T20:41:04Z",
    "detail": "Landed in PR #69.",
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
    "interview": [],
    "plan": null,
    "stages": [
      {
        "id": "S1",
        "name": "The address in the model and the copy",
        "state": "done",
        "rows": [
          "project-api-docs-address",
          "webtools-api-docs",
          "mygametools-route",
          "content-link-test"
        ],
        "brief": "Projects can carry an API reference address; WebTools has one and MyGameTools has a card.",
        "kind": "work",
        "steps": [
          {
            "id": "model",
            "name": "The model field",
            "state": "done",
            "finished": "2026-12-20T19:23:48Z"
          },
          {
            "id": "copy",
            "name": "The WebTools address and the MyGameTools card",
            "state": "done",
            "finished": "2026-12-20T19:23:58Z"
          },
          {
            "id": "tests",
            "name": "The shared tests",
            "state": "done",
            "finished": "2026-12-20T19:24:53Z"
          }
        ],
        "started": "2026-12-20T19:23:07Z",
        "finished": "2026-12-20T19:24:53Z",
        "report": "Project has an optional apiDocsUrl, absent by default and documented. WebTools carries the address of its API reference, and MyGameTools has a card, the third, with its repository and its reference. The HTTPS check covers the new address. The shared module's check passes: 10 tests on the JVM and the same 10 on Node, none skipped. Built as planned."
      },
      {
        "id": "S2",
        "name": "The link on the card",
        "state": "done",
        "rows": [
          "project-card-api-link"
        ],
        "brief": "Project cards show an API docs link beside the project link.",
        "kind": "work",
        "steps": [
          {
            "id": "style",
            "name": "The cardLinks style",
            "state": "done",
            "finished": "2026-12-20T19:25:14Z"
          },
          {
            "id": "card",
            "name": "The card link",
            "state": "done",
            "finished": "2026-12-20T19:25:24Z"
          },
          {
            "id": "bundle",
            "name": "The bundle test",
            "state": "done",
            "finished": "2026-12-20T19:26:17Z"
          }
        ],
        "started": "2026-12-20T19:24:53Z",
        "finished": "2026-12-20T19:26:29Z",
        "report": "A project card draws View project and API docs links in one wrapping row, and no row when the project has neither address. The served bundle carries the new link text. The server's tests pass, 17 with none skipped, and the production bundle and the API reference build with them. How the cards look in a browser has not been viewed yet. Built as planned."
      },
      {
        "id": "S3",
        "name": "Checks",
        "state": "done",
        "rows": [
          "project-api-docs-address",
          "project-card-api-link",
          "webtools-api-docs",
          "mygametools-route",
          "content-link-test"
        ],
        "brief": "The tests and builds pass and the cards look right at desktop and phone widths.",
        "kind": "check",
        "steps": [
          {
            "id": "builds",
            "name": "Tests and builds",
            "state": "done",
            "finished": "2026-12-20T19:26:56Z"
          },
          {
            "id": "view",
            "name": "The built page in a browser",
            "state": "done",
            "finished": "2026-12-20T19:27:30Z"
          },
          {
            "id": "status",
            "name": "Stray files",
            "state": "done",
            "finished": "2026-12-20T19:27:31Z"
          }
        ],
        "started": "2026-12-20T19:26:29Z",
        "finished": "2026-12-20T19:27:31Z",
        "report": "The shared and server tests pass, and the production bundle and the API reference build with them. On the page served locally, WebTools and MyGameTools show both links on one line at 1280, 700, 390 and 320 px, OrganizationPage shows only its project link, nothing overflows, and the project links of a row line up. The API carries an address for the two projects that have one and leaves the key out for the third. No stray file is left.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-20T20:41:04Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-20T18:50:54Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-20T18:50:54Z",
          "ended": "2026-12-20T19:02:04Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-20T18:50:54Z"
          },
          "detail": "One unit of work: an optional API documentation address on a project, shown as a link on its card, set for WebTools, and a route to the MyGameTools documentation. Both published references answer at their api/ path."
        }
      ],
      "plan": [
        {
          "since": "2026-12-20T19:02:04Z",
          "ended": "2026-12-20T19:20:42Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-20T19:20:06Z"
          },
          "detail": "Nothing published changes; the site comes to depend on two addresses of other projects, the WebTools description is left to #65, and a KotlinBottools card follows at that library's first release.",
          "plan": {
            "state": "writing",
            "since": "2026-12-20T19:02:04Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-20T19:02:04Z",
                "finished": "2026-12-20T19:13:34Z",
                "report": "The draft gives a project one optional API documentation address, shows it as a second link on the card, sets it for WebTools and for a new MyGameTools card, and names the tests that hold each part."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-20T19:13:34Z",
                "finished": "2026-12-20T19:18:07Z",
                "report": "Every line, address and card text the plan cites holds; its statements on card heights and on what the address checks cover were corrected, and no test depends on the order of the cards.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-20T19:18:07Z",
                "finished": "2026-12-20T19:20:06Z",
                "report": "Nothing published changes; the site comes to depend on two addresses of other projects, the WebTools description is left to #65, and a KotlinBottools card follows at that library's first release."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-20T19:20:06Z",
                "finished": "2026-12-20T19:20:42Z",
                "report": "The plan adds one optional address to a project, shows it as a second link on the project card, sets it for WebTools and gives MyGameTools a card of its own, with no open question left."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-20T19:20:42Z",
          "ended": "2026-12-20T19:23:07Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-20T19:20:42Z"
          },
          "detail": "The plan adds one optional address to a project, shows it as a second link on the project card, sets it for WebTools and gives MyGameTools a card of its own, with no open question left.",
          "branch": "feat/issue-13-project-api-docs-links"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-20T19:23:07Z",
          "ended": "2026-12-20T19:27:42Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T19:27:31Z",
            "note": "S3 reported done; Quality Review next"
          },
          "detail": "The shared and server tests pass, and the production bundle and the API reference build with them. On the page served locally, WebTools and MyGameTools show both links on one line at 1280, 700, 390 and 320 px, OrganizationPage shows only its project link, nothing overflows, and the project links of a row line up. The API carries an address for the two projects that have one and leaves the key out for the third. No stray file is left.",
          "stages": [
            {
              "id": "S1",
              "name": "The address in the model and the copy",
              "state": "done",
              "rows": [
                "project-api-docs-address",
                "webtools-api-docs",
                "mygametools-route",
                "content-link-test"
              ],
              "brief": "Projects can carry an API reference address; WebTools has one and MyGameTools has a card.",
              "kind": "work",
              "steps": [
                {
                  "id": "model",
                  "name": "The model field",
                  "state": "done",
                  "finished": "2026-12-20T19:23:48Z"
                },
                {
                  "id": "copy",
                  "name": "The WebTools address and the MyGameTools card",
                  "state": "done",
                  "finished": "2026-12-20T19:23:58Z"
                },
                {
                  "id": "tests",
                  "name": "The shared tests",
                  "state": "done",
                  "finished": "2026-12-20T19:24:53Z"
                }
              ],
              "started": "2026-12-20T19:23:07Z",
              "finished": "2026-12-20T19:24:53Z",
              "report": "Project has an optional apiDocsUrl, absent by default and documented. WebTools carries the address of its API reference, and MyGameTools has a card, the third, with its repository and its reference. The HTTPS check covers the new address. The shared module's check passes: 10 tests on the JVM and the same 10 on Node, none skipped. Built as planned."
            },
            {
              "id": "S2",
              "name": "The link on the card",
              "state": "done",
              "rows": [
                "project-card-api-link"
              ],
              "brief": "Project cards show an API docs link beside the project link.",
              "kind": "work",
              "steps": [
                {
                  "id": "style",
                  "name": "The cardLinks style",
                  "state": "done",
                  "finished": "2026-12-20T19:25:14Z"
                },
                {
                  "id": "card",
                  "name": "The card link",
                  "state": "done",
                  "finished": "2026-12-20T19:25:24Z"
                },
                {
                  "id": "bundle",
                  "name": "The bundle test",
                  "state": "done",
                  "finished": "2026-12-20T19:26:17Z"
                }
              ],
              "started": "2026-12-20T19:24:53Z",
              "finished": "2026-12-20T19:26:29Z",
              "report": "A project card draws View project and API docs links in one wrapping row, and no row when the project has neither address. The served bundle carries the new link text. The server's tests pass, 17 with none skipped, and the production bundle and the API reference build with them. How the cards look in a browser has not been viewed yet. Built as planned."
            },
            {
              "id": "S3",
              "name": "Checks",
              "state": "done",
              "rows": [
                "project-api-docs-address",
                "project-card-api-link",
                "webtools-api-docs",
                "mygametools-route",
                "content-link-test"
              ],
              "brief": "The tests and builds pass and the cards look right at desktop and phone widths.",
              "kind": "check",
              "steps": [
                {
                  "id": "builds",
                  "name": "Tests and builds",
                  "state": "done",
                  "finished": "2026-12-20T19:26:56Z"
                },
                {
                  "id": "view",
                  "name": "The built page in a browser",
                  "state": "done",
                  "finished": "2026-12-20T19:27:30Z"
                },
                {
                  "id": "status",
                  "name": "Stray files",
                  "state": "done",
                  "finished": "2026-12-20T19:27:31Z"
                }
              ],
              "started": "2026-12-20T19:26:29Z",
              "finished": "2026-12-20T19:27:31Z",
              "report": "The shared and server tests pass, and the production bundle and the API reference build with them. On the page served locally, WebTools and MyGameTools show both links on one line at 1280, 700, 390 and 320 px, OrganizationPage shows only its project link, nothing overflows, and the project links of a row line up. The API carries an address for the two projects that have one and leaves the key out for the third. No stray file is left.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-20T19:27:42Z",
          "ended": "2026-12-20T19:33:30Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T19:27:42Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T19:33:30Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "13-project-api-docs-links/ca070e8d/tests/index.html",
              "note": "No findings in the code or its documentation, and all 37 test runs pass across the shared and server modules. Two test gaps, one minor: no test held the project link the change draws in a new way beside the API docs link, and the shared module had no task that runs its new gating or component tests on their own. Both go to the Correction, which touches the project card's links, the API docs address and the content link test."
            }
          ]
        },
        {
          "since": "2026-12-20T19:34:40Z",
          "ended": "2026-12-20T19:39:41Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-20T19:34:40Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "approved",
              "date": "2026-12-20",
              "at": "2026-12-20T19:39:41Z",
              "findings": {
                "documentation": 0,
                "test": 0,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 0
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "13-project-api-docs-links/949b5d33/tests/index.html"
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-20T19:33:30Z",
          "ended": "2026-12-20T19:34:40Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-20T19:34:30Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "The bundle test now holds the text of both links of a project card, and the shared module has a task each for its gating and its component tests. The shared and server tests pass with the same counts as before.",
          "remediation": {
            "pass": 1,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "The two test gaps",
                "state": "done",
                "finished": "2026-12-20T19:34:30Z",
                "report": "The bundle test now holds the text of both links of a project card, and the shared module has a task each for its gating and its component tests. The shared and server tests pass with the same counts as before."
              },
              {
                "id": "review",
                "name": "The second review",
                "state": "current",
                "started": "2026-12-20T19:34:30Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-20",
              "at": "2026-12-20T19:33:30Z",
              "findings": {
                "documentation": 0,
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 1,
                "other": 1
              },
              "route": "remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "13-project-api-docs-links/ca070e8d/tests/index.html",
              "note": "No findings in the code or its documentation, and all 37 test runs pass across the shared and server modules. Two test gaps, one minor: no test held the project link the change draws in a new way beside the API docs link, and the shared module had no task that runs its new gating or component tests on their own. Both go to the Correction, which touches the project card's links, the API docs address and the content link test."
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-20T19:39:41Z",
          "ended": "2026-12-20T20:25:02Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "document",
            "at": "2026-12-20T20:23:05Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-20T19:39:41Z",
                "finished": "2026-12-20T19:47:23Z",
                "report": "The change is committed as 1815b69. The review of its documentation asks for five small wording changes, three of them to the description of a project's JSON form, and for none in the API reference's configuration."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-20T19:47:23Z",
                "finished": "2026-12-20T19:56:42Z",
                "report": "The inline documentation is settled after two reviews; the API reference is being generated to check that it has no warnings."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "started": "2026-12-20T19:56:42Z",
                "finished": "2026-12-20T19:57:43Z",
                "report": "The API reference of all three modules generates with no warnings; the plan documents are being brought in line with what was built."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-20T19:57:43Z",
                "finished": "2026-12-20T20:12:02Z",
                "report": "The as-built record and the consequences now match the build, with three deviations and two known gaps recorded; the CHANGELOG entry is being written."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-20T20:12:02Z",
                "finished": "2026-12-20T20:14:11Z",
                "report": "The CHANGELOG has the new links and the cards' link row under Unreleased, and the README needs no change; the state boards are being drawn."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-20T20:14:11Z",
                "finished": "2026-12-20T20:19:58Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-20T20:19:58Z",
                "finished": "2026-12-20T20:23:05Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-20T20:25:02Z",
          "ended": "2026-12-20T20:25:42Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-20T20:25:02Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        },
        {
          "since": "2026-12-20T20:30:13Z",
          "ended": "2026-12-20T20:38:00Z",
          "endedBy": "landed",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-20T20:30:13Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-20T20:25:42Z",
          "ended": "2026-12-20T20:30:13Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "merge",
            "at": "2026-12-20T20:25:42Z",
            "note": "merging"
          },
          "detail": "Merge: merging it."
        },
        {
          "since": "2026-12-20T20:38:00Z",
          "ended": "2026-12-20T20:41:04Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-20T20:38:00Z"
          },
          "detail": "Landed in PR #69."
        }
      ]
    },
    "next": null,
    "qa": [
      {
        "pass": 1,
        "verdict": "changes-requested",
        "date": "2026-12-20",
        "at": "2026-12-20T19:33:30Z",
        "findings": {
          "documentation": 0,
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 1,
          "other": 1
        },
        "route": "remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "13-project-api-docs-links/ca070e8d/tests/index.html",
        "note": "No findings in the code or its documentation, and all 37 test runs pass across the shared and server modules. Two test gaps, one minor: no test held the project link the change draws in a new way beside the API docs link, and the shared module had no task that runs its new gating or component tests on their own. Both go to the Correction, which touches the project card's links, the API docs address and the content link test."
      },
      {
        "pass": 2,
        "verdict": "approved",
        "date": "2026-12-20",
        "at": "2026-12-20T19:39:41Z",
        "findings": {
          "documentation": 0,
          "test": 0,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 0
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "13-project-api-docs-links/949b5d33/tests/index.html"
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
          "started": "2026-12-20T19:39:41Z",
          "finished": "2026-12-20T19:47:23Z",
          "report": "The change is committed as 1815b69. The review of its documentation asks for five small wording changes, three of them to the description of a project's JSON form, and for none in the API reference's configuration."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-20T19:47:23Z",
          "finished": "2026-12-20T19:56:42Z",
          "report": "The inline documentation is settled after two reviews; the API reference is being generated to check that it has no warnings."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "started": "2026-12-20T19:56:42Z",
          "finished": "2026-12-20T19:57:43Z",
          "report": "The API reference of all three modules generates with no warnings; the plan documents are being brought in line with what was built."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-20T19:57:43Z",
          "finished": "2026-12-20T20:12:02Z",
          "report": "The as-built record and the consequences now match the build, with three deviations and two known gaps recorded; the CHANGELOG entry is being written."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-20T20:12:02Z",
          "finished": "2026-12-20T20:14:11Z",
          "report": "The CHANGELOG has the new links and the cards' link row under Unreleased, and the README needs no change; the state boards are being drawn."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-20T20:14:11Z",
          "finished": "2026-12-20T20:19:58Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-20T20:19:58Z",
          "finished": "2026-12-20T20:23:05Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-20",
      "ref": "#13",
      "note": "nothing to research: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "two options for each part, weighed in plan.md §2.1 and §5; the card's layout measured in a browser"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-20",
      "ref": "plan.md",
      "note": "plan.md and consequences.md; three stages, S1 to S3, the last a check"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-20",
      "ref": "PR #69",
      "note": "merged as ed1f7b6"
    }
  ],
  "trail": [
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-20",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft gives a project one optional API documentation address, shows it as a second link on the card, sets it for WebTools and for a new MyGameTools card, and names the tests that hold each part."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — Every line, address and card text the plan cites holds; its statements on card heights and on what the address checks cover were corrected, and no test depends on the order of the cards."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — Nothing published changes; the site comes to depend on two addresses of other projects, the WebTools description is left to #65, and a KotlinBottools card follows at that library's first release."
    },
    {
      "date": "2026-12-20",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Branch `feat/issue-13-project-api-docs-links` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S1 done; S2 current: The link on the card"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "S2 done; S3 current: Checks"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Implementation done (3 stages); Quality Review next"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (1 minor, 1 other; 2 test)"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Correction: 1 stage done; The second review current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Quality Review 2: approved"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Dokka check current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-20",
      "column": "built",
      "label": "Landed in PR #69, merge ed1f7b6",
      "ref": "PR #69"
    }
  ],
  "rows": [
    {
      "id": "project-api-docs-address",
      "group": "Code",
      "system": "shared",
      "name": "An optional API documentation address on a project",
      "where": "`Project` in `shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt`",
      "gap": {
        "kind": "missing",
        "summary": "A project has nowhere to keep the address of its API documentation. `Project` holds a name, a description, tags, one `url` and a status, and the one address is the project's own page, which every entry sets to its GitHub repository.",
        "evidence": [
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt:29-36` — `Project` holds `name`, `description`, `tags`, `url` and `status`, nothing more",
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt:54`, `:63` — each project's `url` is its GitHub repository"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`Project` gains one optional address of its API reference, `apiDocsUrl`, after `url`.",
            "ref": "plan.md#61-the-model-projectapidocsurl",
            "excerpt": {
              "ref": "plan.md#61-the-model-projectapidocsurl",
              "heading": "6.1 The model: `Project.apiDocsUrl`",
              "paragraph": "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt`: add `val apiDocsUrl: String? = null,` directly after `url`, and give `Project` this KDoc:",
              "hash": "6e3d608c13e2"
            }
          },
          {
            "text": "A project without an address leaves the key out of its JSON, so existing entries are unchanged.",
            "ref": "plan.md#61-the-model-projectapidocsurl",
            "excerpt": {
              "ref": "plan.md#61-the-model-projectapidocsurl",
              "heading": "6.1 The model: `Project.apiDocsUrl`",
              "paragraph": "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt`: add `val apiDocsUrl: String? = null,` directly after `url`, and give `Project` this KDoc:",
              "hash": "6e3d608c13e2"
            }
          },
          {
            "text": "New component tests hold how the address is written to JSON and read back.",
            "ref": "plan.md#67-new-tests",
            "excerpt": {
              "ref": "plan.md#67-new-tests",
              "heading": "6.7 New tests",
              "paragraph": "New files group their imports as `//region 1. Organization Internal` with `// 1.1 Spartan Laboratories`, and `//region 4. Programming Infrastructure and Support` with `// 4.3 Testing`, each closed by `//endregion`, alphabetical inside. A JSON literal carries `//language=JSON`.",
              "hash": "49f6f26007f8"
            }
          }
        ],
        "defense": "One field on the project serves both cards, since a company can have several projects, each with its own reference. `ApiJson` already leaves a null out of the JSON and reads a missing key as its default, so the field needs no change to the serializer, and the existing entries and readers are unaffected.",
        "steps": [
          {
            "id": "6.1",
            "what": "Add `apiDocsUrl`, null by default, after `url` in `Project`, with the KDoc that documents its properties and its wire format.",
            "files": [
              "shared/src/commonMain/kotlin/com/spartanlaboratories/shared/model/Organization.kt"
            ],
            "check": "`./gradlew :shared:check :server:test`, whose Dokka run fails on a KDoc link that does not resolve",
            "link": "plan.md#61-the-model-projectapidocsurl"
          },
          {
            "id": "6.7",
            "what": "Add `ProjectTest`: the key left out without an address, a JSON without it read as no address, an address written and read back.",
            "files": [
              "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/component/shared/model/ProjectTest.kt"
            ],
            "check": "`./gradlew :shared:check`, on the JVM and on Node",
            "link": "plan.md#67-new-tests"
          }
        ],
        "tests": [
          "component — `ProjectTest`, new: the JSON of the optional address, left out, missing and written back",
          "in no set's package — `ApplicationTest.organizationMatchesSharedContent`, unchanged: the API serves the new field"
        ],
        "risks": [
          "Only `OrganizationContent.kt` builds a `Project`, with named arguments, so the new property between `url` and `status` breaks no caller",
          "A client from before the change ignores the new key, and JSON from before it reads as a project without an address"
        ],
        "source": "plan.md §5, §6.1, §6.7",
        "link": "plan.md#61-the-model-projectapidocsurl"
      },
      "options": [
        {
          "id": "one-address",
          "name": "One optional address on the project",
          "verdict": "accepted",
          "signature": "val apiDocsUrl: String? = null",
          "link": "plan.md#5-design",
          "summary": "`Project.apiDocsUrl`, an absolute HTTPS address or null, after `url`; the card supplies the link's text, `API docs →`.",
          "why": "The card owns the link's text and knows which link is the documentation, and one field serves the WebTools and MyGameTools cards alike.",
          "source": "plan.md §5"
        },
        {
          "id": "labelled-links",
          "name": "A list of labelled links on the project",
          "why": "The card owns the link's text and has to know which link is the documentation; a list leaves both to the content.",
          "verdict": "declined",
          "link": "plan.md#5-design",
          "summary": "A list of links on the project, each with a label of its own.",
          "source": "plan.md §5"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`Project` gained `apiDocsUrl`, null by default, directly after `url`, with the planned KDoc of its properties and its wire format.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "A project with no address leaves the key out of its JSON; the existing entries set none and were left unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "`ProjectTest`, a new component test, holds it in 3 tests: the key left out, a JSON without it read as no address, an address written and read back. The module's new `componentTest` task runs it alone.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          }
        ],
        "changes": [
          {
            "what": "`shared/build.gradle.kts` registers a `componentTest` task that runs the module's component tests, `ProjectTest`, alone on the JVM; `check` does not depend on it, as it already runs the same tests on the JVM and on Node.",
            "why": "`ProjectTest` is the module's first class in a test set's package, and the other modules bind each set to a task of its own (Quality Review 1, a test finding).",
            "when": "Correction · Quality Review 1",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "project-card-api-link",
      "group": "Code",
      "system": "web",
      "name": "An `API docs` link on a project card",
      "where": "`ProjectCard` in `web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt`",
      "gap": {
        "kind": "missing",
        "summary": "A project card draws one link at most. It shows the name, the status, the description and the tags, then \"View project →\" when the project has a `url`, and the only `API docs` link on the site is the header's, which opens this repository's own reference at `docs/api/`.",
        "evidence": [
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt:75-92` — `ProjectCard` draws one link, \"View project →\", from `project.url`",
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt:42` — the header's `API docs` link goes to `docs/api/`, this site's own reference"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The card of a project with an address shows `API docs →` beside `View project →`, opening in a new tab.",
            "ref": "plan.md#65-the-card-link",
            "excerpt": {
              "ref": "plan.md#65-the-card-link",
              "heading": "6.5 The card link",
              "paragraph": "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt`, `ProjectCard`: replace lines 88-90. A project with neither address still draws no element, so the card has no empty row.",
              "hash": "4e955ccb8751"
            }
          },
          {
            "text": "Both links share one row, the new class `cardLinks`, which wraps when the card is too narrow.",
            "ref": "plan.md#64-the-style-cardlinks",
            "excerpt": {
              "ref": "plan.md#64-the-style-cardlinks",
              "heading": "6.4 The style: `cardLinks`",
              "paragraph": "`web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt`, directly after `cardLink`. The two-value `gap(rowGap, columnGap)` is in the Compose HTML 1.12.1 the site uses.",
              "hash": "7b7ab2369142"
            }
          },
          {
            "text": "The OrganizationPage card gets no such link, because the site header already links its reference.",
            "ref": "plan.md#5-design",
            "excerpt": {
              "ref": "plan.md#5-design",
              "heading": "5. Design",
              "paragraph": "One field, on the project. A company can have several projects, each with its own reference, so the address belongs to a project. One field serves the WebTools and MyGameTools cards alike; a link on the Spartan Gaming card would need a second field, on `Subsidiary`, and could name only one project. The field is a single address rather than a list of labelled links, because the card owns the label and has to know which link is the documentation.",
              "hash": "8757df947f1f"
            }
          },
          {
            "text": "An integration test looks for `API docs →` in the served bundle.",
            "ref": "plan.md#67-new-tests",
            "excerpt": {
              "ref": "plan.md#67-new-tests",
              "heading": "6.7 New tests",
              "paragraph": "New files group their imports as `//region 1. Organization Internal` with `// 1.1 Spartan Laboratories`, and `//region 4. Programming Infrastructure and Support` with `// 4.3 Testing`, each closed by `//endregion`, alphabetical inside. A JSON literal carries `//language=JSON`.",
              "hash": "49f6f26007f8"
            }
          }
        ],
        "defense": "One wrapping row keeps the second link from costing the cards a line: measured in a browser, the two links share a line at 1280, 700, 390 and 320 px, and the cards keep their height and their alignment. The OrganizationPage card needs no link of its own, since the header already links its reference with an address that works on staging and in production alike.",
        "steps": [
          {
            "id": "6.4",
            "what": "Add the style `cardLinks` after `cardLink`: a wrapping flex row, 8 px between lines and 20 px between links.",
            "files": [
              "web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt"
            ],
            "check": "`./gradlew :server:test`, which builds the production bundle",
            "link": "plan.md#64-the-style-cardlinks"
          },
          {
            "id": "6.5",
            "what": "In `ProjectCard`, draw the project's links in one `cardLinks` row, `View project →` then `API docs →`, and no row for a project with neither.",
            "files": [
              "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt"
            ],
            "check": "`./gradlew :server:run`, the cards viewed at 1280, 700, 390 and 320 px",
            "link": "plan.md#65-the-card-link"
          },
          {
            "id": "6.7",
            "what": "Add `webBundleCarriesTheProjectCardsReferenceLink` to `ApiReferenceServingTest`, and the line its class KDoc gains.",
            "files": [
              "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt"
            ],
            "check": "`./gradlew :server:test`",
            "link": "plan.md#67-new-tests"
          }
        ],
        "tests": [
          "integration — `ApiReferenceServingTest`, one test added: the served bundle carries `API docs →`",
          "uat — the staged site, viewed by a person: three cards in a row, both links on one line at desktop and phone widths"
        ],
        "risks": [
          "`web` has no browser test setup: that a card draws both links side by side is viewed on the built page and on staging, not tested",
          "The bundle test relies on the arrow reaching the bundle as a literal character, as the one in `View project →` does",
          "On a project card the clickable area becomes the link's text instead of the card's whole width"
        ],
        "source": "plan.md §2.1, §5, §6.4, §6.5, §6.7",
        "link": "plan.md#65-the-card-link"
      },
      "options": [
        {
          "id": "links-in-a-row",
          "name": "Both links in one wrapping row",
          "verdict": "accepted",
          "link": "plan.md#21-how-two-links-lay-out-on-a-card",
          "summary": "A new class, `cardLinks`, holding the card's `cardLink` items as `tags` holds `tag` items: a wrapping flex row, 8 px between lines and 20 px between links.",
          "why": "The two links need about 210 px and a card's content is 230 px wide or more down to 320 px, so they share a line and the second link adds no height; on enlarged text the row wraps instead of overflowing.",
          "source": "plan.md §2.1, §5"
        },
        {
          "id": "links-stacked",
          "name": "The second link below the first, with the stylesheet as it is",
          "why": "The cards grow by a line, and the links and tags of neighbouring cards no longer line up.",
          "verdict": "declined",
          "link": "plan.md#21-how-two-links-lay-out-on-a-card",
          "summary": "The second link as one more item of the card's flex column, with no style added.",
          "source": "plan.md §2.1"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`ProjectCard` draws `API docs →` after `View project →` for a project with an address, through `ExternalLink`, which opens a new tab.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "The card's links were put in one `cardLinks` row, a wrapping flex row with 8 px between lines and 20 px between links; a project with neither address draws no row.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "The OrganizationPage entry was given no address, so its card draws `View project →` alone.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "`ApiReferenceServingTest` gained `webBundleCarriesTheProjectCardsLinks`, which finds both `\"API docs →\"` and `\"View project →\"` in the served `/web.js`; the class KDoc names both texts.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          }
        ],
        "changes": [
          {
            "what": "The bundle test is named `webBundleCarriesTheProjectCardsLinks`, not `webBundleCarriesTheProjectCardsReferenceLink`, and also looks for `View project →`.",
            "why": "The card draws the project link in a new way too, and no test held its text (Quality Review 1, a test finding).",
            "when": "Correction · Quality Review 1",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "webtools-api-docs",
      "group": "Code",
      "system": "shared",
      "name": "The WebTools card links to its published reference",
      "where": "the WebTools entry in `shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt`",
      "gap": {
        "kind": "missing",
        "summary": "The WebTools card links only to GitHub. Its entry sets `url` to the WebTools repository and nothing else, though WebTools publishes its documentation at https://spartanlaboratories.github.io/WebTools/.",
        "evidence": [
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt:57-65` — the WebTools entry, its one address `$GITHUB_URL/WebTools`"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The WebTools card links to https://spartanlaboratories.github.io/WebTools/api/.",
            "ref": "plan.md#62-the-webtools-address",
            "excerpt": {
              "ref": "plan.md#62-the-webtools-address",
              "heading": "6.2 The WebTools address",
              "paragraph": "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt`, WebTools entry: add `apiDocsUrl = \"https://spartanlaboratories.github.io/WebTools/api/\",` after `url`. Nothing else in the entry changes.",
              "hash": "84ddc9e2b8db"
            }
          },
          {
            "text": "Its description stays as it is; correcting it is #65.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The WebTools description, which names three artifacts while WebTools publishes five (#65). · A KotlinBottools card: its reference is online, but the library is not released (follow-up). · An address on `Subsidiary`. · The footer link to the boards (#14), the imports of existing files (#34), JUnit 5 (#37), and moving `OrganizationContentTest` into a test set's package. · A browser test setup for `web`, and an automated check that outside links still answer.",
              "hash": "9a8a564881e1"
            }
          }
        ],
        "defense": "The link's text promises the API reference, which WebTools serves at `/api/`; its project site's landing page is not the reference, and `/docs/api/`, this site's own path, answers 404 there.",
        "steps": [
          {
            "id": "6.2",
            "what": "Set `apiDocsUrl` after `url` in the WebTools entry; nothing else in the entry changes.",
            "files": [
              "shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt"
            ],
            "check": "`./gradlew :shared:check`",
            "link": "plan.md#62-the-webtools-address"
          }
        ],
        "tests": [
          "gating — `ProjectApiDocsTest.webToolsLinksItsReference`, new: the exact address"
        ],
        "risks": [
          "The address belongs to another repository: if WebTools moves its reference away from `/api/`, the link is dead and no automated check notices",
          "#65 corrects the same entry's description; the two can land in either order, the second with a small merge"
        ],
        "source": "plan.md §2, §5, §6.2",
        "link": "plan.md#62-the-webtools-address"
      },
      "options": [
        {
          "id": "reference-address",
          "name": "The address of the reference, at `/api/`",
          "verdict": "accepted",
          "link": "plan.md#5-design",
          "summary": "https://spartanlaboratories.github.io/WebTools/api/, where the reference is.",
          "why": "It is the page the link's text promises, and it answered 200 when checked.",
          "source": "plan.md §2, §5"
        },
        {
          "id": "project-site",
          "name": "The landing page of the project site",
          "why": "The link says API docs, and the landing page is not the reference.",
          "verdict": "declined",
          "link": "plan.md#5-design",
          "summary": "https://spartanlaboratories.github.io/WebTools/, the project site's landing page.",
          "source": "plan.md §5"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "The WebTools entry sets `apiDocsUrl` to https://spartanlaboratories.github.io/WebTools/api/.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "Its description is unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          }
        ]
      }
    },
    {
      "id": "mygametools-route",
      "group": "Code",
      "system": "shared",
      "name": "A route to the MyGameTools documentation",
      "where": "the projects and the Spartan Gaming entry in `shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt`",
      "gap": {
        "kind": "missing",
        "summary": "Nothing on the site leads to MyGameTools or its documentation. The projects list holds OrganizationPage and WebTools only, and the Spartan Gaming card, the one entry for the games organization, links only to its GitHub organization, though MyGameTools publishes its documentation at https://spartanlabsgaming.github.io/MyGameTools/.",
        "evidence": [
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt:48-66` — two projects, OrganizationPage and WebTools",
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt:67-74` — the Spartan Gaming entry, its one address the GitHub organization",
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Sections.kt:94-107` — a subsidiary's card draws one link, \"Visit on GitHub →\""
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "MyGameTools gets a card of its own, the third in the Projects section.",
            "ref": "plan.md#63-the-mygametools-card",
            "excerpt": {
              "ref": "plan.md#63-the-mygametools-card",
              "heading": "6.3 The MyGameTools card",
              "paragraph": "The same file, a third entry in `projects`, after WebTools:",
              "hash": "8b6ad776b520"
            }
          },
          {
            "text": "The card links to its repository and to https://spartanlabsgaming.github.io/MyGameTools/api/.",
            "ref": "plan.md#63-the-mygametools-card",
            "excerpt": {
              "ref": "plan.md#63-the-mygametools-card",
              "heading": "6.3 The MyGameTools card",
              "paragraph": "The same file, a third entry in `projects`, after WebTools:",
              "hash": "8b6ad776b520"
            }
          },
          {
            "text": "The Spartan Gaming card does not change.",
            "ref": "plan.md#5-design",
            "excerpt": {
              "ref": "plan.md#5-design",
              "heading": "5. Design",
              "paragraph": "One field, on the project. A company can have several projects, each with its own reference, so the address belongs to a project. One field serves the WebTools and MyGameTools cards alike; a link on the Spartan Gaming card would need a second field, on `Subsidiary`, and could name only one project. The field is a single address rather than a list of labelled links, because the card owns the label and has to know which link is the documentation.",
              "hash": "8757df947f1f"
            }
          }
        ],
        "defense": "A project card puts MyGameTools in the Projects section with both its links, through the field the WebTools card uses, so nothing is added for it alone. A link on the Spartan Gaming card would need a second field, on `Subsidiary`, and a company's card could name only one of its projects' references.",
        "steps": [
          {
            "id": "6.3",
            "what": "Add a third entry to `projects`, after WebTools: MyGameTools, its description, its tags, its repository and its reference.",
            "files": [
              "shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt"
            ],
            "check": "`./gradlew :shared:check`, then the built page: three cards in one row at 1280 px",
            "link": "plan.md#63-the-mygametools-card"
          }
        ],
        "tests": [
          "gating — `ProjectApiDocsTest.myGameToolsLinksItsRepositoryAndItsReference`, new: both exact addresses, and a missing card fails it"
        ],
        "risks": [
          "The reference belongs to another repository: moving it away from `/api/` breaks the link here, and nothing reports it",
          "The card's description gives no number of artifacts, since such a number goes stale (#65)"
        ],
        "source": "plan.md §5, §6.3",
        "link": "plan.md#63-the-mygametools-card"
      },
      "options": [
        {
          "id": "project-card",
          "name": "A project card for MyGameTools",
          "verdict": "accepted",
          "link": "plan.md#5-design",
          "summary": "A third project card: the Kotlin/JVM engine layer for 2D multiplayer games, linking its repository and its reference at https://spartanlabsgaming.github.io/MyGameTools/api/.",
          "why": "It uses the one field the WebTools card uses, and leaves each of a company's projects its own reference.",
          "source": "plan.md §5, §6.3"
        },
        {
          "id": "spartan-gaming-link",
          "name": "A link on the Spartan Gaming card",
          "why": "It needs a second field, on `Subsidiary`, and a company's card can name only one of its projects' references.",
          "verdict": "declined",
          "link": "plan.md#5-design",
          "summary": "An `API docs` link on the Spartan Gaming card, the games organization's one entry on the site.",
          "source": "plan.md §5"
        }
      ],
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "MyGameTools is the third entry in `projects`, after WebTools.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "Its card's addresses are its repository in the Spartan Gaming organization on GitHub and https://spartanlabsgaming.github.io/MyGameTools/api/.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "The Spartan Gaming entry is unchanged.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          }
        ]
      }
    },
    {
      "id": "content-link-test",
      "group": "Tests",
      "system": "shared",
      "name": "The content test's check of the site's links",
      "where": "`OrganizationContentTest` in `shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt`",
      "gap": {
        "kind": "risk",
        "summary": "The content test checks only the addresses the model has today. `allLinksAreHttps` reads each project's `url`, each subsidiary's and the contact links, so an address added to a project is checked by no test until the test reads it too.",
        "evidence": [
          "`shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt:35-41` — `allLinksAreHttps` lists the project, subsidiary and contact addresses by name"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`allLinksAreHttps` also checks the API documentation address of every project.",
            "ref": "plan.md#66-the-content-test-alllinksarehttps",
            "excerpt": {
              "ref": "plan.md#66-the-content-test-alllinksarehttps",
              "heading": "6.6 The content test: `allLinksAreHttps`",
              "paragraph": "`shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt`: the projects' part of the list becomes `organization.projects.flatMap { listOfNotNull(it.url, it.apiDocsUrl) }`. The tests in 6.7 hold today's two addresses exactly; this one also holds any address added later.",
              "hash": "bb07edbaf42c"
            }
          },
          {
            "text": "New gating tests hold the exact addresses of WebTools and MyGameTools.",
            "ref": "plan.md#67-new-tests",
            "excerpt": {
              "ref": "plan.md#67-new-tests",
              "heading": "6.7 New tests",
              "paragraph": "New files group their imports as `//region 1. Organization Internal` with `// 1.1 Spartan Laboratories`, and `//region 4. Programming Infrastructure and Support` with `// 4.3 Testing`, each closed by `//endregion`, alphabetical inside. A JSON literal carries `//language=JSON`.",
              "hash": "49f6f26007f8"
            }
          }
        ],
        "defense": "Extending the test's list holds every address added later to the HTTPS rule, which the tests of the exact addresses cannot do; together they pin today's two addresses and keep any later one checked.",
        "steps": [
          {
            "id": "6.6",
            "what": "In `allLinksAreHttps`, read each project's `url` and `apiDocsUrl` where it read the `url` alone.",
            "files": [
              "shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt"
            ],
            "check": "`./gradlew :shared:check`",
            "link": "plan.md#66-the-content-test-alllinksarehttps"
          },
          {
            "id": "6.7",
            "what": "Add `ProjectApiDocsTest`, each test finding its project by name: the WebTools address, both MyGameTools addresses, and none on OrganizationPage.",
            "files": [
              "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/gating/shared/content/ProjectApiDocsTest.kt"
            ],
            "check": "`./gradlew :shared:check`",
            "link": "plan.md#67-new-tests"
          }
        ],
        "tests": [
          "in no set's package — `OrganizationContentTest.allLinksAreHttps`, extended: every project's API documentation address is HTTPS",
          "gating — `ProjectApiDocsTest`, new: the WebTools and MyGameTools addresses, and none on OrganizationPage"
        ],
        "risks": [
          "`OrganizationContentTest` sits in no test set's package, so it cannot be run with a set; moving it is a follow-up",
          "No test checks that an outside address still answers"
        ],
        "source": "plan.md §6.6, §6.7, §8",
        "link": "plan.md#66-the-content-test-alllinksarehttps"
      },
      "options": [
        {
          "id": "extend-the-list",
          "name": "Add the new field to the links the test lists",
          "verdict": "accepted",
          "link": "plan.md#66-the-content-test-alllinksarehttps",
          "summary": "`organization.projects.flatMap { listOfNotNull(it.url, it.apiDocsUrl) }` in place of each project's `url` alone.",
          "why": "It holds any address added later, as well as today's two.",
          "source": "plan.md §6.6"
        },
        {
          "id": "exact-addresses-only",
          "name": "Rely on the tests of the two exact addresses",
          "why": "They hold only today's two addresses, so one added later would go unchecked.",
          "verdict": "declined",
          "link": "plan.md#66-the-content-test-alllinksarehttps",
          "summary": "The new gating tests alone, holding the WebTools and MyGameTools addresses.",
          "source": "plan.md §6.6"
        }
      ],
      "asBuilt": {
        "state": "amended",
        "statements": [
          {
            "text": "`allLinksAreHttps` was extended to read each project's `apiDocsUrl` beside its `url`.",
            "state": "as-planned",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          },
          {
            "text": "`ProjectApiDocsTest`, a new gating test, holds the WebTools address, both MyGameTools addresses and none on OrganizationPage, in 3 tests. The module's new `gatingTest` task runs it alone.",
            "state": "amended",
            "ref": "final-implementation.md#what-was-built",
            "excerpt": {
              "ref": "final-implementation.md#what-was-built",
              "heading": "What was built",
              "paragraph": "The model. `Project` has the optional `apiDocsUrl`, null by default, directly after `url`. The KDoc of `Project` documents each property; that the properties are read-only and an instance can be shared between threads while the list given as `tags` is not changed; and the JSON: a null property is left out and every other is written, `name` and `description` must be present when it is read, any other missing key takes the property's default, and an unknown key is ignored (deviation 3). · The copy. The WebTools entry carries the address of its API reference; its description is unchanged. …",
              "hash": "eba645b9b84b"
            }
          }
        ],
        "changes": [
          {
            "what": "`shared/build.gradle.kts` registers a `gatingTest` task that runs the module's gating tests, `ProjectApiDocsTest`, alone on the JVM; `check` does not depend on it, as it already runs the same tests on the JVM and on Node.",
            "why": "`ProjectApiDocsTest` is the module's first class in a test set's package, and the other modules bind each set to a task of its own (Quality Review 1, a test finding).",
            "when": "Correction · Quality Review 1",
            "link": "final-implementation.md#deviations"
          }
        ]
      }
    },
    {
      "id": "kotlinbottools-card",
      "group": "Left for later",
      "system": "shared",
      "name": "A KotlinBottools card",
      "where": "`projects` in `shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt`",
      "gap": {
        "kind": "missing",
        "summary": "KotlinBottools has no card, though its reference is online. The library is not released yet: its build is `1.0.0-SNAPSHOT` and nothing of it is published.",
        "evidence": [
          "`shared/src/commonMain/kotlin/com/spartanlaboratories/shared/content/OrganizationContent.kt:48-66` — two projects, OrganizationPage and WebTools",
          "`consequences.md` § Follow-ups — its reference at https://spartanlaboratories.github.io/KotlinBottools/api/, checked 2026-12-20"
        ],
        "source": "plan.md §4",
        "link": "plan.md#4-non-goals"
      },
      "options": [
        {
          "id": "card-at-first-release",
          "name": "A card at the library's first release",
          "verdict": "accepted",
          "summary": "One entry in `OrganizationContent.kt` with its `apiDocsUrl`, and its address in `ProjectApiDocsTest`, once the library is released.",
          "why": "The card would otherwise point visitors at a library they cannot use yet; with this change it takes one entry and one test line.",
          "source": "plan.md §4, consequences.md § Follow-ups",
          "link": "consequences.md#follow-ups"
        },
        {
          "id": "card-now",
          "name": "A KotlinBottools card in this change",
          "verdict": "declined",
          "why": "The library is not released: nothing of it is published yet.",
          "source": "plan.md §4",
          "link": "plan.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "leave",
        "statements": [
          {
            "text": "No KotlinBottools card in this change: the library is not released.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The WebTools description, which names three artifacts while WebTools publishes five (#65). · A KotlinBottools card: its reference is online, but the library is not released (follow-up). · An address on `Subsidiary`. · The footer link to the boards (#14), the imports of existing files (#34), JUnit 5 (#37), and moving `OrganizationContentTest` into a test set's package. · A browser test setup for `web`, and an automated check that outside links still answer.",
              "hash": "9a8a564881e1"
            }
          },
          {
            "text": "Its card, with its address, follows at the library's first release.",
            "ref": "plan.md#4-non-goals",
            "excerpt": {
              "ref": "plan.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "The WebTools description, which names three artifacts while WebTools publishes five (#65). · A KotlinBottools card: its reference is online, but the library is not released (follow-up). · An address on `Subsidiary`. · The footer link to the boards (#14), the imports of existing files (#34), JUnit 5 (#37), and moving `OrganizationContentTest` into a test set's package. · A browser test setup for `web`, and an automated check that outside links still answer.",
              "hash": "9a8a564881e1"
            }
          }
        ],
        "defense": "This change makes the card one entry and one test line, so it waits for the release at no cost; the follow-up names the release it waits for.",
        "source": "plan.md §4, consequences.md § Follow-ups",
        "link": "consequences.md#follow-ups"
      },
      "asBuilt": {
        "state": "as-planned",
        "statements": [
          {
            "text": "No KotlinBottools card was added: `projects` holds OrganizationPage, WebTools and MyGameTools.",
            "state": "as-planned",
            "ref": "consequences.md#follow-ups",
            "excerpt": {
              "ref": "consequences.md#follow-ups",
              "heading": "Follow-ups",
              "paragraph": "Both stay open after the build.",
              "hash": "46bd4fe31d06"
            }
          },
          {
            "text": "Its card stays a follow-up, due at the library's first release: one entry with its `apiDocsUrl` in `OrganizationContent.kt` and its address in `ProjectApiDocsTest`.",
            "state": "as-planned",
            "ref": "consequences.md#follow-ups",
            "excerpt": {
              "ref": "consequences.md#follow-ups",
              "heading": "Follow-ups",
              "paragraph": "Both stay open after the build.",
              "hash": "46bd4fe31d06"
            }
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A site change with nothing published: a project can carry the address of its API reference, and the project cards link it as `API docs →`. WebTools gains the link and MyGameTools a card of its own; `/api/organization` includes the address where one is set, and older readers ignore it. The live site shows it at its next deployment, through staging.",
    "none": null,
    "release": {
      "bump": "none",
      "nothingPublished": true,
      "note": "nothing is published from this repository; the build's version, 0.1.0, does not move"
    },
    "downstream": [
      {
        "who": "Site visitors",
        "kind": "consumer",
        "effect": "additive",
        "system": "web",
        "summary": "Three project cards instead of two: WebTools and MyGameTools link their API reference beside their repository. Every project card's links move into a row of their own, so the clickable area is the link's text, no longer the card's whole width.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Readers of `/api/organization`",
        "kind": "consumer",
        "effect": "additive",
        "system": "shared",
        "summary": "Two projects gain the key `apiDocsUrl`. The web client, the one reader in this repository, shares the model; a client from before the change ignores the key, and JSON from before it reads as a project without an address. The live site is static and serves no `/api/organization`.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site's own API reference",
        "kind": "system",
        "effect": "additive",
        "system": "web",
        "summary": "`Project` is documented, with the new property and its wire format.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "WebTools and MyGameTools",
        "kind": "repository",
        "effect": "none",
        "system": null,
        "summary": "They need no change, but this site now depends on their references' addresses: moving either away from `/api/` breaks a link here, and nothing reports it.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "Readers of `/api/organization`",
        "need": "none",
        "system": "shared",
        "summary": "Nothing to change: the key is optional, and an older reader ignores it.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "WebTools and MyGameTools",
        "need": "none",
        "system": null,
        "summary": "Nothing to change; their references stay at `/api/` for the links here to hold.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "api": [
      {
        "surface": "`Project.apiDocsUrl`",
        "change": "added",
        "tier": null,
        "extendTier": "closed",
        "system": "shared",
        "summary": "An optional address of the project's API reference, null by default, after `url`; `Project` gains its KDoc. `Project` is a final data class, so nothing can subclass it.",
        "link": "plan.md#61-the-model-projectapidocsurl"
      },
      {
        "surface": "`apiDocsUrl` in `/api/organization` (JSON)",
        "change": "added",
        "tier": null,
        "system": "shared",
        "summary": "Present on a project that has an address, left out on one that has none.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius",
    "dump": {
      "computed": {
        "base": "50bdfb5",
        "merge": "ed1f7b6",
        "from": "git"
      },
      "dumps": []
    },
    "changes": [
      {
        "what": "The integration test of the served bundle holds the text of both project-card links, `View project →` and `API docs →`, so renaming either means changing it.",
        "why": "The card draws its project link in a new way too, and no test held its text (deviation 1).",
        "when": "Correction · Quality Review 1",
        "ref": "final-implementation.md#deviations",
        "system": "web",
        "source": "consequences.md",
        "link": "consequences.md#blast-radius"
      },
      {
        "what": "`shared` gained a Gradle task per test set, `gatingTest` and `componentTest`; `check` does not depend on them and still runs the same tests on the JVM and on Node.",
        "why": "The module's first tests in the test sets' packages, which the other modules bind to a task each (deviation 2).",
        "when": "Correction · Quality Review 1",
        "ref": "final-implementation.md#deviations",
        "system": "shared",
        "source": "consequences.md",
        "link": "consequences.md#blast-radius"
      },
      {
        "what": "`Project`'s KDoc states more of its contract than planned: how its JSON is written and read, its read-only properties and its thread-safety; its line on `apiDocsUrl` ends \"or null when there is no address to link to\".",
        "why": "`name` and `description` have no default, so JSON without them cannot be read, and the organization's documentation rules ask a KDoc to state the contract, thread-safety included (deviation 3).",
        "when": "Document · Reconcile documentation",
        "ref": "final-implementation.md#deviations",
        "entry": "api.0",
        "system": "shared"
      }
    ]
  },
  "tests": {
    "base": "50bdfb562f735fdb1bda1dbc153d1f79443d3bb1",
    "updated": "2026-12-20T19:39:41Z",
    "added": [
      {
        "class": "com.spartanlaboratories.testing.component.shared.model.ProjectTest",
        "module": "shared",
        "testSet": "component",
        "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/component/shared/model/ProjectTest.kt",
        "tests": 6,
        "rows": [
          "project-api-docs-address"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T19:39:41Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.shared.content.ProjectApiDocsTest",
        "module": "shared",
        "testSet": "gating",
        "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/testing/gating/shared/content/ProjectApiDocsTest.kt",
        "tests": 6,
        "rows": [
          "webtools-api-docs",
          "mygametools-route"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T19:39:41Z"
        }
      }
    ],
    "amended": [
      {
        "class": "com.spartanlaboratories.shared.OrganizationContentTest",
        "module": "shared",
        "path": "shared/src/commonTest/kotlin/com/spartanlaboratories/shared/OrganizationContentTest.kt",
        "tests": 8,
        "rows": [
          "content-link-test"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T19:39:41Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.server.ApiReferenceServingTest",
        "module": "server",
        "testSet": "integration",
        "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
        "tests": 13,
        "rows": [
          "project-card-api-link"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 2,
          "at": "2026-12-20T19:39:41Z"
        }
      }
    ],
    "relevant": [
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
          "at": "2026-12-20T19:39:41Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "workflow-checks": {
          "gating": {
            "classes": 2
          },
          "integration": {
            "classes": 2
          }
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "A KotlinBottools card",
      "note": "Due at the library's first release, SpartanLaboratories/KotlinBottools#16: one entry in `OrganizationContent.kt` with its `apiDocsUrl`, and its address in `ProjectApiDocsTest`. No issue is open for it in this repository."
    },
    {
      "name": "Two test classes outside the test sets",
      "note": "`OrganizationContentTest` in `shared` and `ApplicationTest` in `server` sit in no set's package; moving them is a change of package alone. No issue is open for it."
    },
    {
      "issue": 65,
      "note": "The WebTools card describes three artifacts while WebTools publishes five. The same entry gains an address here and its text is left alone; either can land first, the second with a small merge."
    },
    {
      "issue": 14,
      "note": "A link to the boards in the site footer. It changes no card, so the two do not meet."
    },
    {
      "issue": 34,
      "note": "Grouped imports in every Kotlin file. The two new test files follow the convention from the start; the existing files edited here are left to it."
    },
    {
      "issue": 37,
      "note": "JVM tests on JUnit 5. The test added to `server` uses only `kotlin.test`, so it needs nothing more when the module moves."
    },
    {
      "issue": 58,
      "note": "The JavaScript lock file (with #12). Until it lands, a local build leaves `kotlin-js-store/yarn.lock` untracked, and it is kept out of this change."
    }
  ],
  "documents": [
    {
      "label": "Issue #13",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/13",
      "note": "the problem and the proposed change, with the two routes it left open for MyGameTools"
    },
    {
      "label": "plan.md",
      "path": "plan.md",
      "note": "requirements, current state with the card's layout measured, design, file-by-file changes, test plan, risks and stages S1 to S3"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "published artifacts, blast radius, adoption, neighbouring issues and follow-ups"
    }
  ],
  "notes": {},
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  },
  "issueBoards": {
    "12": "../12-untracked-yarn-lock/dashboard.html"
  }
}
);
