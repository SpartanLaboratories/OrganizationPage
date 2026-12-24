/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 14,
  "slug": "14-link-boards-from-footer",
  "folder": "docs/plans/14-link-boards-from-footer",
  "kind": "issue",
  "title": "Link boards from footer",
  "issueTitle": "Link the published boards from the site footer",
  "function": "The published boards, the organization work board, the repository work board and the state boards, are reached only by knowing their address, https://spartanlaboratories.org/OrganizationPage/docs/: no page of the site links to them. This work adds a `Boards` link to the site footer that opens the documents landing page, which already indexes all three, and keeps the link working on staging, under `/staging/`, as well as in production. It reaches the live site through staging, as every site change does.",
  "status": "built",
  "sized": "2026-12-21T22:13:44Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-14-link-boards-from-footer",
  "baseline": {
    "ref": "main",
    "sha": "c4baa2e83422c5124998e01a0a60cc2ae457962f",
    "date": "2026-12-21"
  },
  "asBuilt": {
    "sha": "1954ec99e36e554cb3c3a0cc342bd8c830120e5d",
    "merge": "1954ec99e36e554cb3c3a0cc342bd8c830120e5d",
    "pr": 77,
    "date": "2026-12-22",
    "at": "2026-12-22T02:33:51Z",
    "footprint": {
      "computed": {
        "base": "c4baa2e",
        "merge": "1954ec9",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 25,
        "add": 15363,
        "del": 624,
        "byKind": {
          "code": {
            "files": 2,
            "add": 48,
            "del": 3
          },
          "tests": {
            "files": 1,
            "add": 63,
            "del": 2
          },
          "build": {
            "files": 1,
            "add": 9,
            "del": 0
          },
          "documents": {
            "files": 8,
            "add": 1497,
            "del": 0
          },
          "boards": {
            "files": 13,
            "add": 13746,
            "del": 619
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 20,
          "add": 15242,
          "del": 619,
          "kinds": {
            "documents": 1496,
            "boards": 14365
          },
          "system": null,
          "children": [
            {
              "path": "docs/plans/",
              "files": 16,
              "add": 15202,
              "del": 580,
              "kinds": {
                "documents": 1496,
                "boards": 14286
              },
              "system": null,
              "children": [
                {
                  "path": "docs/plans/14-link-boards-from-footer/",
                  "files": 10,
                  "add": 11715,
                  "del": 0,
                  "kinds": {
                    "documents": 1496,
                    "boards": 10219
                  },
                  "system": null,
                  "children": [
                    {
                      "path": "docs/plans/14-link-boards-from-footer/superseded/",
                      "files": 4,
                      "add": 958,
                      "del": 0,
                      "kinds": {
                        "documents": 958
                      },
                      "system": null
                    }
                  ]
                },
                {
                  "path": "docs/plans/13-project-api-docs-links/",
                  "files": 3,
                  "add": 2560,
                  "del": 505,
                  "kinds": {
                    "boards": 3065
                  },
                  "system": null
                }
              ]
            },
            {
              "path": "docs/dashboards/",
              "files": 4,
              "add": 40,
              "del": 39,
              "kinds": {
                "boards": 79
              },
              "system": null
            }
          ]
        },
        {
          "path": "server/",
          "files": 2,
          "add": 72,
          "del": 2,
          "kinds": {
            "tests": 65,
            "build": 9
          },
          "system": "server",
          "children": [
            {
              "path": "server/src/",
              "files": 1,
              "add": 63,
              "del": 2,
              "kinds": {
                "tests": 65
              },
              "system": "server",
              "children": [
                {
                  "path": "server/src/test/",
                  "files": 1,
                  "add": 63,
                  "del": 2,
                  "kinds": {
                    "tests": 65
                  },
                  "system": "server",
                  "children": [
                    {
                      "path": "server/src/test/kotlin/",
                      "files": 1,
                      "add": 63,
                      "del": 2,
                      "kinds": {
                        "tests": 65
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
          "path": "web/",
          "files": 2,
          "add": 48,
          "del": 3,
          "kinds": {
            "code": 51
          },
          "system": "web",
          "children": [
            {
              "path": "web/src/",
              "files": 2,
              "add": 48,
              "del": 3,
              "kinds": {
                "code": 51
              },
              "system": "web",
              "children": [
                {
                  "path": "web/src/jsMain/",
                  "files": 2,
                  "add": 48,
                  "del": 3,
                  "kinds": {
                    "code": 51
                  },
                  "system": "web",
                  "children": [
                    {
                      "path": "web/src/jsMain/kotlin/",
                      "files": 2,
                      "add": 48,
                      "del": 3,
                      "kinds": {
                        "code": 51
                      },
                      "system": "web"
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
          "path": "docs/plans/14-link-boards-from-footer/dashboard.html",
          "add": 7168,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/plan.js",
          "add": 1527,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/plan.json",
          "add": 1524,
          "del": 0,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/dashboard.html",
          "add": 854,
          "del": 169,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/plan.js",
          "add": 853,
          "del": 168,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/13-project-api-docs-links/plan.json",
          "add": 853,
          "del": 168,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.js",
          "add": 309,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/board.json",
          "add": 309,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/index.html",
          "add": 309,
          "del": 25,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/plan.md",
          "add": 313,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/superseded/plan-2026-12-21-3.md",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/superseded/plan-2026-12-21-4.md",
          "add": 248,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/superseded/plan-2026-12-21-2.md",
          "add": 241,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/superseded/plan-2026-12-21.md",
          "add": 221,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/final-implementation.md",
          "add": 155,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "docs/plans/14-link-boards-from-footer/consequences.md",
          "add": 70,
          "del": 0,
          "bin": false,
          "kind": "documents",
          "system": null
        },
        {
          "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
          "add": 63,
          "del": 2,
          "bin": false,
          "kind": "tests",
          "system": "server"
        },
        {
          "path": "docs/dashboards/index.html",
          "add": 24,
          "del": 23,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt",
          "add": 28,
          "del": 3,
          "bin": false,
          "kind": "code",
          "system": "web"
        },
        {
          "path": "web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt",
          "add": 20,
          "del": 0,
          "bin": false,
          "kind": "code",
          "system": "web"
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
          "path": "docs/dashboards/state.json",
          "add": 5,
          "del": 5,
          "bin": false,
          "kind": "boards",
          "system": null
        },
        {
          "path": "server/build.gradle.kts",
          "add": 9,
          "del": 0,
          "bin": false,
          "kind": "build",
          "system": "server"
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
      "slug": "web",
      "name": "web",
      "slot": 3,
      "top": "web",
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
    }
  ],
  "wip": {
    "step": "landed",
    "since": "2026-12-22T02:42:40Z",
    "updated": "2026-12-22T02:42:40Z",
    "detail": "Landed in PR #77.",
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
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 2,
      "since": "2026-12-21T23:33:40Z"
    },
    "stages": [
      {
        "id": "S1",
        "name": "The footer link",
        "state": "done",
        "rows": [
          "footer-boards-link",
          "boards-address"
        ],
        "brief": "The footer shows a Boards link to the published documents beside the copyright line, with tests that the served bundle carries the label and the address the documents publish uses.",
        "kind": "work",
        "steps": [
          {
            "id": "styles",
            "name": "The footer styles",
            "state": "done",
            "finished": "2026-12-21T22:42:02Z"
          },
          {
            "id": "footer",
            "name": "The footer link",
            "state": "done",
            "finished": "2026-12-21T22:42:19Z"
          },
          {
            "id": "bundle",
            "name": "The label test",
            "state": "done",
            "finished": "2026-12-21T22:42:49Z"
          },
          {
            "id": "address",
            "name": "The address check"
          }
        ],
        "started": "2026-12-21T22:41:09Z",
        "finished": "2026-12-21T22:42:57Z",
        "report": "The footer now draws the copyright line and a Boards link to https://spartanlaboratories.org/OrganizationPage/docs/ in one wrapping row, through ExternalLink so it opens in a new tab; AppStylesheet gains footerInner and footerLink, and the integration tests gain a check that the served bundle carries the label and the address."
      },
      {
        "id": "S2",
        "name": "Checks",
        "state": "done",
        "rows": [
          "footer-boards-link",
          "boards-address"
        ],
        "brief": "The tests and builds pass, the address check fails when either copy of the address changes alone, and the footer looks right at desktop and phone widths.",
        "kind": "check",
        "steps": [
          {
            "id": "builds",
            "name": "Tests and builds",
            "state": "done",
            "finished": "2026-12-21T22:44:29Z"
          },
          {
            "id": "alone",
            "name": "Each copy changed alone"
          },
          {
            "id": "view",
            "name": "The built page in a browser",
            "state": "done",
            "finished": "2026-12-21T22:46:39Z"
          },
          {
            "id": "status",
            "name": "Stray files",
            "state": "done",
            "finished": "2026-12-21T22:46:46Z"
          }
        ],
        "started": "2026-12-21T22:42:57Z",
        "finished": "2026-12-21T22:46:55Z",
        "report": "The server's tests pass (18, none failing) and the build passes. On the page the server serves, the Boards link sits after the copyright line in one row at 1280 and 700 px and wraps onto its own line at 390 and 320 px with nothing running off the screen; it is muted with no underline at 14 px, takes the text colour on hover, carries https://spartanlaboratories.org/OrganizationPage/docs/ with a new-tab target and noopener noreferrer, and that address answers with the documents landing page. The stray yarn lock folder the build left was removed.",
        "result": "passed"
      }
    ],
    "remediation": {
      "pass": 3,
      "route": "re-plan-then-remediation",
      "steps": [
        {
          "id": "re-pass",
          "name": "The plan adds the address check",
          "state": "done",
          "started": "2026-12-22T00:24:22Z",
          "finished": "2026-12-22T00:40:52Z",
          "report": "An integration test reads the documents publish's default address from its workflow and checks that the served bundle carries it, and the server's test tasks take that workflow file as an input; the label test keeps the label alone."
        },
        {
          "id": "fixes",
          "name": "Fixes",
          "state": "done",
          "started": "2026-12-22T00:40:52Z",
          "finished": "2026-12-22T00:44:20Z",
          "report": "The address check is built: it fails when the link's constant or the publish's default address changes alone, and passes with both as they are; the server tests pass, 19 of 19."
        }
      ]
    },
    "open": [],
    "event": {
      "name": "landed",
      "at": "2026-12-22T02:42:40Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-21T22:13:44Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-21T22:13:44Z",
          "ended": "2026-12-21T22:27:42Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "sized",
            "at": "2026-12-21T22:13:44Z"
          },
          "detail": "Sized; the interview starts."
        }
      ],
      "plan": [
        {
          "since": "2026-12-21T22:27:42Z",
          "ended": "2026-12-21T22:39:55Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-21T22:39:04Z"
          },
          "detail": "Nothing published changes; the site comes to name the published documents' address, which a move of the documents means changing by hand, no follow-up is left behind, and no automated test draws the footer.",
          "plan": {
            "state": "writing",
            "since": "2026-12-21T22:27:42Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-21T22:27:42Z",
                "finished": "2026-12-21T22:33:36Z",
                "report": "The draft gives the footer a muted `Boards` link to the full address of the published boards, held in one constant and opening in a new tab, in a footer row that wraps on a narrow screen, with a test that finds the label and the address in the served bundle."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-21T22:33:36Z",
                "finished": "2026-12-21T22:38:00Z",
                "report": "Every line and address the plan cites holds; its account of a relative address, of the landing page's link back to the site and of the link's height was corrected, and the CHANGELOG entry is written with the change's documentation rather than in the build stage.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-21T22:38:00Z",
                "finished": "2026-12-21T22:39:04Z",
                "report": "Nothing published changes; the site comes to name the published documents' address, which a move of the documents means changing by hand, no follow-up is left behind, and no automated test draws the footer."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-21T22:39:04Z",
                "finished": "2026-12-21T22:39:55Z",
                "report": "The plan is complete: a Boards link after the footer's copyright line that carries the boards' full address and opens them in a new tab, with an integration test of the served bundle."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-21T22:39:55Z",
          "ended": "2026-12-21T22:41:09Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-21T22:39:55Z"
          },
          "detail": "The plan is complete: a Boards link after the footer's copyright line that carries the boards' full address and opens them in a new tab, with an integration test of the served bundle.",
          "branch": "feat/issue-14-link-boards-from-footer"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-21T22:41:09Z",
          "ended": "2026-12-21T22:47:04Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T22:46:55Z",
            "note": "S2 reported done; Quality Review next"
          },
          "detail": "The server's tests pass (18, none failing) and the build passes. On the page the server serves, the Boards link sits after the copyright line in one row at 1280 and 700 px and wraps onto its own line at 390 and 320 px with nothing running off the screen; it is muted with no underline at 14 px, takes the text colour on hover, carries https://spartanlaboratories.org/OrganizationPage/docs/ with a new-tab target and noopener noreferrer, and that address answers with the documents landing page. The stray yarn lock folder the build left was removed.",
          "stages": [
            {
              "id": "S1",
              "name": "The footer link",
              "state": "done",
              "rows": [
                "footer-boards-link",
                "boards-address"
              ],
              "brief": "The footer shows a Boards link to the published documents beside the copyright line, with a test of the served bundle.",
              "kind": "work",
              "steps": [
                {
                  "id": "styles",
                  "name": "The footer styles",
                  "state": "done",
                  "finished": "2026-12-21T22:42:02Z"
                },
                {
                  "id": "footer",
                  "name": "The footer link",
                  "state": "done",
                  "finished": "2026-12-21T22:42:19Z"
                },
                {
                  "id": "bundle",
                  "name": "The bundle test",
                  "state": "done",
                  "finished": "2026-12-21T22:42:49Z"
                }
              ],
              "started": "2026-12-21T22:41:09Z",
              "finished": "2026-12-21T22:42:57Z",
              "report": "The footer now draws the copyright line and a Boards link to https://spartanlaboratories.org/OrganizationPage/docs/ in one wrapping row, through ExternalLink so it opens in a new tab; AppStylesheet gains footerInner and footerLink, and the integration tests gain a check that the served bundle carries the label and the address."
            },
            {
              "id": "S2",
              "name": "Checks",
              "state": "done",
              "rows": [
                "footer-boards-link",
                "boards-address"
              ],
              "brief": "The tests and builds pass and the footer looks right at desktop and phone widths.",
              "kind": "check",
              "steps": [
                {
                  "id": "builds",
                  "name": "Tests and builds",
                  "state": "done",
                  "finished": "2026-12-21T22:44:29Z"
                },
                {
                  "id": "view",
                  "name": "The built page in a browser",
                  "state": "done",
                  "finished": "2026-12-21T22:46:39Z"
                },
                {
                  "id": "status",
                  "name": "Stray files",
                  "state": "done",
                  "finished": "2026-12-21T22:46:46Z"
                }
              ],
              "started": "2026-12-21T22:42:57Z",
              "finished": "2026-12-21T22:46:55Z",
              "report": "The server's tests pass (18, none failing) and the build passes. On the page the server serves, the Boards link sits after the copyright line in one row at 1280 and 700 px and wraps onto its own line at 390 and 320 px with nothing running off the screen; it is muted with no underline at 14 px, takes the text colour on hover, carries https://spartanlaboratories.org/OrganizationPage/docs/ with a new-tab target and noopener noreferrer, and that address answers with the documents landing page. The stray yarn lock folder the build left was removed.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-21T22:47:04Z",
          "ended": "2026-12-21T22:56:47Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T22:47:04Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T22:56:47Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "note": "The code check found nothing. The test check asks the test plan to settle two test sets for the footer link: no fast gating check pins its `Boards` label and its address, and its new-tab target and its look have no nonfunctional check, while the plan records neither set as not applicable or as checked by hand. The integration tests pass, 14 of 14, and the server's 4 unclassified tests pass too. The plan is revised first, then the fixes, then the next Quality Review."
            }
          ]
        },
        {
          "since": "2026-12-21T23:23:12Z",
          "ended": "2026-12-21T23:33:40Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T23:23:12Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T23:33:40Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "14-link-boards-from-footer/949b5d33/tests/index.html",
              "note": "The code check found nothing again. The test check keeps both findings of the first Quality Review: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. The revised plan leaves both to a test source set for the web module, which this change does not add, so neither can be closed in it as planned. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. The plan is revised again first, then the fixes, then the next Quality Review."
            }
          ]
        },
        {
          "since": "2026-12-21T23:41:49Z",
          "ended": "2026-12-21T23:51:28Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-21T23:41:49Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T23:51:28Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "14-link-boards-from-footer/dda89436/tests/index.html",
              "note": "The code check found nothing again. The test check keeps the two findings the plan defers to #76, which brings a test source set for the web module: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. It adds a third, an integration finding: no test keeps the link's address in step with the documents publish's default address, which the address repeats by hand. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. This was the last of the three Quality Reviews, so the run is waiting on you for how the issue goes on."
            }
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-21T22:56:47Z",
          "ended": "2026-12-21T23:23:12Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T23:23:12Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The footer link takes the cards' link look and reads as a link at 1280, 700, 390 and 320 px, with the underline on hover and the focus ring on keyboard focus; the builds pass and the server tests pass, 18 of 18.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "The test plan settles the gating and nonfunctional sets",
                "state": "done",
                "started": "2026-12-21T22:56:47Z",
                "finished": "2026-12-21T23:19:49Z",
                "report": "The test plan records gating as not applicable to the web module, with the integration test as the guard, and the link's accessibility as checks by hand. Checked by eye, the muted link did not read as a link, so it takes the look of the cards' links: the accent colour and semibold, underlined on hover."
              },
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "started": "2026-12-21T23:19:49Z",
                "finished": "2026-12-21T23:23:12Z",
                "report": "The footer link takes the cards' link look and reads as a link at 1280, 700, 390 and 320 px, with the underline on hover and the focus ring on keyboard focus; the builds pass and the server tests pass, 18 of 18."
              },
              {
                "id": "review",
                "name": "Review",
                "state": "current",
                "started": "2026-12-21T23:23:12Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 1,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T22:56:47Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "note": "The code check found nothing. The test check asks the test plan to settle two test sets for the footer link: no fast gating check pins its `Boards` label and its address, and its new-tab target and its look have no nonfunctional check, while the plan records neither set as not applicable or as checked by hand. The integration tests pass, 14 of 14, and the server's 4 unclassified tests pass too. The plan is revised first, then the fixes, then the next Quality Review."
            }
          ]
        },
        {
          "since": "2026-12-21T23:33:40Z",
          "ended": "2026-12-21T23:41:49Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-21T23:41:49Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "The footer link's gating test and its automated nonfunctional test are deferred to the work that gives the web module a test source set (#76); the code needs no change.",
          "remediation": {
            "pass": 2,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "The plan settles the gating and nonfunctional gaps",
                "state": "done",
                "started": "2026-12-21T23:33:40Z",
                "finished": "2026-12-21T23:41:49Z",
                "report": "The footer link's gating test and its automated nonfunctional test are deferred to the work that gives the web module a test source set (#76); the code needs no change."
              },
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "finished": "2026-12-21T23:41:49Z",
                "report": "The footer link's gating test and its automated nonfunctional test are deferred to the work that gives the web module a test source set (#76); the code needs no change."
              },
              {
                "id": "review",
                "name": "Review",
                "state": "current",
                "started": "2026-12-21T23:41:49Z"
              }
            ]
          },
          "qa": [
            {
              "pass": 2,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T23:33:40Z",
              "findings": {
                "test": 2,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 2
              },
              "route": "re-plan-then-remediation",
              "report": "build/reports/tests/index.html",
              "reportCopy": "14-link-boards-from-footer/949b5d33/tests/index.html",
              "note": "The code check found nothing again. The test check keeps both findings of the first Quality Review: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. The revised plan leaves both to a test source set for the web module, which this change does not add, so neither can be closed in it as planned. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. The plan is revised again first, then the fixes, then the next Quality Review."
            }
          ]
        },
        {
          "since": "2026-12-22T00:24:22Z",
          "ended": "2026-12-22T00:44:20Z",
          "endedBy": "document",
          "to": "document",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-22T00:44:20Z",
            "note": "2 of 2 stages done"
          },
          "detail": "The address check is built: it fails when the link's constant or the publish's default address changes alone, and passes with both as they are; the server tests pass, 19 of 19.",
          "remediation": {
            "pass": 3,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "The plan adds the address check",
                "state": "done",
                "started": "2026-12-22T00:24:22Z",
                "finished": "2026-12-22T00:40:52Z",
                "report": "An integration test reads the documents publish's default address from its workflow and checks that the served bundle carries it, and the server's test tasks take that workflow file as an input; the label test keeps the label alone."
              },
              {
                "id": "fixes",
                "name": "Fixes",
                "state": "done",
                "started": "2026-12-22T00:40:52Z",
                "finished": "2026-12-22T00:44:20Z",
                "report": "The address check is built: it fails when the link's constant or the publish's default address changes alone, and passes with both as they are; the server tests pass, 19 of 19."
              }
            ]
          },
          "qa": [
            {
              "pass": 3,
              "verdict": "changes-requested",
              "date": "2026-12-21",
              "at": "2026-12-21T23:51:28Z",
              "findings": {
                "test": 3,
                "code": 0
              },
              "severity": {
                "minor": 0,
                "other": 3
              },
              "report": "build/reports/tests/index.html",
              "reportCopy": "14-link-boards-from-footer/dda89436/tests/index.html",
              "note": "The code check found nothing again. The test check keeps the two findings the plan defers to #76, which brings a test source set for the web module: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. It adds a third, an integration finding: no test keeps the link's address in step with the documents publish's default address, which the address repeats by hand. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. This was the last of the three Quality Reviews, so the run is waiting on you for how the issue goes on.",
              "route": "re-plan-then-remediation"
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-22T00:44:20Z",
          "ended": "2026-12-22T01:21:57Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-22T01:20:43Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T00:44:20Z",
                "finished": "2026-12-22T00:54:16Z",
                "report": "The review found five gaps in the inline documentation and none in the API reference: two comments overstate what the address check covers, the constant's comment does not name the address's source, the pattern that reads the workflow has no comment or language hint, and one import is out of order."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T00:54:16Z",
                "finished": "2026-12-22T01:02:44Z",
                "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T01:02:44Z",
                "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T01:02:44Z",
                "finished": "2026-12-22T01:13:19Z",
                "report": "The as-built record gives the footer as built, including the cards' link look, the address check in place of keeping the address in step by hand, and the label test, with the comment wording and the grouped imports as deviations; the known gaps and follow-ups are confirmed."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T01:13:19Z",
                "finished": "2026-12-22T01:14:04Z",
                "report": "The CHANGELOG gains the footer's Boards link under Unreleased, Added; the README describes nothing the change alters, so it stays as it is."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T01:14:56Z",
                "finished": "2026-12-22T01:17:53Z"
              },
              {
                "id": "document-landing",
                "name": "Document landing",
                "state": "done",
                "started": "2026-12-22T01:17:53Z",
                "finished": "2026-12-22T01:20:43Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Merging the branch into main starts the site's deploy to staging; go ahead with the merge now, or stage the branch by hand first?",
              "answer": null,
              "asked": "2026-12-22T01:21:57Z",
              "answered": "2026-12-22T01:30:30Z"
            }
          ]
        },
        {
          "since": "2026-12-22T01:30:30Z",
          "ended": "2026-12-22T02:30:56Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "resumed",
            "at": "2026-12-22T01:30:30Z"
          },
          "detail": "The owner chose to merge now: the merge starts the deploy to staging, where the owner checks the footer before approving production.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Documentation review",
                "state": "done",
                "started": "2026-12-22T00:44:20Z",
                "finished": "2026-12-22T00:54:16Z",
                "report": "The review found five gaps in the inline documentation and none in the API reference: two comments overstate what the address check covers, the constant's comment does not name the address's source, the pattern that reads the workflow has no comment or language hint, and one import is out of order."
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile documentation",
                "state": "done",
                "started": "2026-12-22T00:54:16Z",
                "finished": "2026-12-22T01:02:44Z",
                "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
              },
              {
                "id": "dokka-check",
                "name": "Dokka check",
                "state": "done",
                "finished": "2026-12-22T01:02:44Z",
                "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-22T01:02:44Z",
                "finished": "2026-12-22T01:13:19Z",
                "report": "The as-built record gives the footer as built, including the cards' link look, the address check in place of keeping the address in step by hand, and the label test, with the comment wording and the grouped imports as deviations; the known gaps and follow-ups are confirmed."
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-22T01:13:19Z",
                "finished": "2026-12-22T01:14:04Z",
                "report": "The CHANGELOG gains the footer's Boards link under Unreleased, Added; the README describes nothing the change alters, so it stays as it is."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-22T01:14:56Z",
                "finished": "2026-12-22T01:17:53Z"
              },
              {
                "id": "document-landing",
                "name": "Document landing",
                "state": "done",
                "started": "2026-12-22T01:17:53Z",
                "finished": "2026-12-22T01:20:43Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-22T02:30:56Z",
          "ended": "2026-12-22T02:31:26Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-22T02:30:56Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-22T02:31:26Z",
          "ended": "2026-12-22T02:42:40Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "merge",
            "at": "2026-12-22T02:31:26Z",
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
        "date": "2026-12-21",
        "at": "2026-12-21T22:56:47Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "re-plan-then-remediation",
        "note": "The code check found nothing. The test check asks the test plan to settle two test sets for the footer link: no fast gating check pins its `Boards` label and its address, and its new-tab target and its look have no nonfunctional check, while the plan records neither set as not applicable or as checked by hand. The integration tests pass, 14 of 14, and the server's 4 unclassified tests pass too. The plan is revised first, then the fixes, then the next Quality Review."
      },
      {
        "pass": 2,
        "verdict": "changes-requested",
        "date": "2026-12-21",
        "at": "2026-12-21T23:33:40Z",
        "findings": {
          "test": 2,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 2
        },
        "route": "re-plan-then-remediation",
        "report": "build/reports/tests/index.html",
        "reportCopy": "14-link-boards-from-footer/949b5d33/tests/index.html",
        "note": "The code check found nothing again. The test check keeps both findings of the first Quality Review: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. The revised plan leaves both to a test source set for the web module, which this change does not add, so neither can be closed in it as planned. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. The plan is revised again first, then the fixes, then the next Quality Review."
      },
      {
        "pass": 3,
        "verdict": "changes-requested",
        "date": "2026-12-21",
        "at": "2026-12-21T23:51:28Z",
        "findings": {
          "test": 3,
          "code": 0
        },
        "severity": {
          "minor": 0,
          "other": 3
        },
        "report": "build/reports/tests/index.html",
        "reportCopy": "14-link-boards-from-footer/dda89436/tests/index.html",
        "note": "The code check found nothing again. The test check keeps the two findings the plan defers to #76, which brings a test source set for the web module: no fast gating check pins the footer link's `Boards` label and its address, and its new-tab attributes, its weight, its focus and its contrast have no automated nonfunctional check. It adds a third, an integration finding: no test keeps the link's address in step with the documents publish's default address, which the address repeats by hand. The server's tests pass: the integration tests 14 of 14, and its 4 unclassified tests too. This was the last of the three Quality Reviews, so the run is waiting on you for how the issue goes on.",
        "route": "re-plan-then-remediation"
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
    "asked": [
      {
        "step": "remediation",
        "text": "The third test review still asks for three tests. How does this issue go on?",
        "options": [
          "Add a check that the link's address matches the documents publish's default address, accept the gating and nonfunctional tests as deferred to #76, and go on to the documentation and landing",
          "Accept all three findings as recorded gaps and go on to the documentation and landing",
          "Hold this issue until #76 lands, then add the tests"
        ],
        "answer": null,
        "asked": "2026-12-21T23:51:28Z",
        "answered": "2026-12-22T00:24:22Z"
      },
      {
        "step": "document",
        "text": "Merging the branch into main starts the site's deploy to staging; go ahead with the merge now, or stage the branch by hand first?",
        "answer": null,
        "asked": "2026-12-22T01:21:57Z",
        "answered": "2026-12-22T01:30:30Z"
      }
    ],
    "waits": [
      {
        "step": "remediation",
        "since": "2026-12-21T23:51:28Z",
        "ended": "2026-12-22T00:24:22Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-22T01:21:57Z",
        "ended": "2026-12-22T01:30:30Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Documentation review",
          "state": "done",
          "started": "2026-12-22T00:44:20Z",
          "finished": "2026-12-22T00:54:16Z",
          "report": "The review found five gaps in the inline documentation and none in the API reference: two comments overstate what the address check covers, the constant's comment does not name the address's source, the pattern that reads the workflow has no comment or language hint, and one import is out of order."
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile documentation",
          "state": "done",
          "started": "2026-12-22T00:54:16Z",
          "finished": "2026-12-22T01:02:44Z",
          "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
        },
        {
          "id": "dokka-check",
          "name": "Dokka check",
          "state": "done",
          "finished": "2026-12-22T01:02:44Z",
          "report": "The comments now say the address check reads the documents publish's default address, the constant names where its address comes from, the pattern that reads the workflow is explained, and both files' imports are grouped; the server tests pass, 19 of 19, and the API reference builds with no warning."
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-22T01:02:44Z",
          "finished": "2026-12-22T01:13:19Z",
          "report": "The as-built record gives the footer as built, including the cards' link look, the address check in place of keeping the address in step by hand, and the label test, with the comment wording and the grouped imports as deviations; the known gaps and follow-ups are confirmed."
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-22T01:13:19Z",
          "finished": "2026-12-22T01:14:04Z",
          "report": "The CHANGELOG gains the footer's Boards link under Unreleased, Added; the README describes nothing the change alters, so it stays as it is."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-22T01:14:56Z",
          "finished": "2026-12-22T01:17:53Z"
        },
        {
          "id": "document-landing",
          "name": "Document landing",
          "state": "done",
          "started": "2026-12-22T01:17:53Z",
          "finished": "2026-12-22T01:20:43Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Gaps written",
      "date": "2026-12-21",
      "ref": "#14",
      "note": "nothing to research: the gaps from the issue and the code at the baseline"
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-21",
      "ref": "plan.md",
      "note": "three ways to place the link and four addresses, weighed in plan.md §5.1 and §5.2"
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-21",
      "ref": "plan.md",
      "note": "plan.md and consequences.md; two stages, S1 and S2, the last a check"
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-22",
      "ref": "PR #77",
      "note": "merged as 1954ec9"
    }
  ],
  "trail": [
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-21",
      "column": "gap",
      "label": "Nothing to research; the plan next"
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The draft gives the footer a muted `Boards` link to the full address of the published boards, held in one constant and opening in a new tab, in a footer row that wraps on a narrow screen, with a test that finds the label and the address in the served bundle."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — Every line and address the plan cites holds; its account of a relative address, of the landing page's link back to the site and of the link's height was corrected, and the CHANGELOG entry is written with the change's documentation rather than in the build stage."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — Nothing published changes; the site comes to name the published documents' address, which a move of the documents means changing by hand, no follow-up is left behind, and no automated test draws the footer."
    },
    {
      "date": "2026-12-21",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Branch `feat/issue-14-link-boards-from-footer` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "S1 done; S2 current: Checks"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Implementation done (2 stages); Quality Review next"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 1: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Resolution: The test plan settles the gating and nonfunctional sets current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Resolution: 1 stage done; Fixes current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Resolution: 2 stages done; Review current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 2: changes requested, 2 findings (2 other; 2 test)"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Resolution of Quality Review 2: The plan settles the gating and nonfunctional gaps current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Resolution of Quality Review 2: 2 stages done; Review current"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Quality Review 3: changes requested, 3 findings (3 other; 3 test)"
    },
    {
      "date": "2026-12-21",
      "column": "built",
      "label": "Halted at Resolution: waiting on you (The owner's decision on the test review's three findings after its third pass.)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Resolution of Quality Review 3"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution of Quality Review 3: The plan adds the address check current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution of Quality Review 3: 1 stage done; Fixes current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resolution of Quality Review 3: 2 stages done; every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Documentation review current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile documentation current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: 5 of 6 stages done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: Document landing current"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (the owner's go-ahead to merge, which starts the deploy to staging)"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-22",
      "column": "built",
      "label": "Landed in PR #77, merge 1954ec9",
      "ref": "PR #77"
    }
  ],
  "rows": [
    {
      "id": "footer-boards-link",
      "group": "Code",
      "system": "web",
      "name": "A `Boards` link in the site footer",
      "where": "`SiteFooter` in `web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`",
      "gap": {
        "kind": "missing",
        "summary": "No page of the site leads to the boards. The footer draws one line, the copyright and what the site is built with, and the header's navigation holds the page's section anchors and `API docs` only; the bundle test checks the header's links and nothing in the footer.",
        "evidence": [
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt:76-83` — `SiteFooter` draws the copyright line and no link",
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt:37-43` — the header's navigation: the section anchors and `API docs`",
          "`server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt:98-105` — the bundle test holds the logo and the reference link, no footer link"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The footer draws a `Boards` link after the copyright line, in one row with it.",
            "ref": "plan.md#52-the-link-and-the-footer-row",
            "excerpt": {
              "ref": "plan.md#52-the-link-and-the-footer-row",
              "heading": "5.2 The link and the footer row",
              "paragraph": "Placement. The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68). · The new tab. The link is drawn with `ExternalLink`, so it opens in a new tab with `rel=\"noopener noreferrer\"` as every other link to a full address of the site does. A plain same-tab anchor would be …",
              "hash": "7ec5b59759bb"
            }
          },
          {
            "text": "On a screen too narrow for both, the link wraps onto a line of its own.",
            "ref": "plan.md#52-the-link-and-the-footer-row",
            "excerpt": {
              "ref": "plan.md#52-the-link-and-the-footer-row",
              "heading": "5.2 The link and the footer row",
              "paragraph": "Placement. The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68). · The new tab. The link is drawn with `ExternalLink`, so it opens in a new tab with `rel=\"noopener noreferrer\"` as every other link to a full address of the site does. A plain same-tab anchor would be …",
              "hash": "7ec5b59759bb"
            }
          },
          {
            "text": "The link takes the footer's muted look, with no underline and the text colour on hover, at the footer's 14 px.",
            "ref": "plan.md#52-the-link-and-the-footer-row",
            "excerpt": {
              "ref": "plan.md#52-the-link-and-the-footer-row",
              "heading": "5.2 The link and the footer row",
              "paragraph": "Placement. The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68). · The new tab. The link is drawn with `ExternalLink`, so it opens in a new tab with `rel=\"noopener noreferrer\"` as every other link to a full address of the site does. A plain same-tab anchor would be …",
              "hash": "7ec5b59759bb"
            }
          },
          {
            "text": "The link opens the landing page in a new tab through `ExternalLink`, as every other link of the site to a full address does.",
            "ref": "plan.md#52-the-link-and-the-footer-row",
            "excerpt": {
              "ref": "plan.md#52-the-link-and-the-footer-row",
              "heading": "5.2 The link and the footer row",
              "paragraph": "Placement. The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68). · The new tab. The link is drawn with `ExternalLink`, so it opens in a new tab with `rel=\"noopener noreferrer\"` as every other link to a full address of the site does. A plain same-tab anchor would be …",
              "hash": "7ec5b59759bb"
            }
          },
          {
            "text": "An integration test finds the `Boards` label and the address in the served bundle.",
            "ref": "plan.md#8-test-plan",
            "excerpt": {
              "ref": "plan.md#8-test-plan",
              "heading": "8. Test plan",
              "paragraph": "Each set of the organization's testing page, and what it holds for this change:",
              "hash": "5c7c3b418606"
            }
          },
          {
            "text": "How the footer draws the link, the new tab and the row's layout are viewed on the built page and on staging.",
            "ref": "plan.md#8-test-plan",
            "excerpt": {
              "ref": "plan.md#8-test-plan",
              "heading": "8. Test plan",
              "paragraph": "Each set of the organization's testing page, and what it holds for this change:",
              "hash": "5c7c3b418606"
            }
          }
        ],
        "defense": "One link in the footer, the place for a reference at the foot of the page like the copyright line, drawn through the site's existing `ExternalLink` so it behaves as every other link to a full address does. The change is one system's: a new body for `SiteFooter`, two footer styles and one bundle test, with no seam added and no signature changed.",
        "steps": [
          {
            "id": "6.1",
            "what": "Replace `SiteFooter`'s body: the copyright text in a `Span`, then the `Boards` link through `ExternalLink`, inside a footer row that takes `footerInner`; add the `Span` import and `SiteFooter`'s KDoc.",
            "files": [
              "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt"
            ],
            "check": "`./gradlew :server:test`, whose bundle build and Dokka run fail on a compile or KDoc fault",
            "link": "plan.md#61-the-constant-and-the-footer-layoutkt"
          },
          {
            "id": "6.2",
            "what": "Add `footerInner`, a wrapping flex row with the two-value gap, and `footerLink`, the muted look without an underline and the text colour on hover, after `footer`.",
            "files": [
              "web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt"
            ],
            "check": "the built page viewed at 1280, 700, 390 and 320 px (stage S2)",
            "link": "plan.md#62-the-footer-styles-appstylesheetkt"
          },
          {
            "id": "6.3",
            "what": "Add `webBundleCarriesTheFooterBoardsLink`, which finds the `Boards` label in the served `/web.js`, and extend the class KDoc to name it.",
            "files": [
              "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt"
            ],
            "check": "`./gradlew :server:integrationTest`",
            "link": "plan.md#63-the-label-test-apireferenceservingtestkt"
          }
        ],
        "tests": [
          "integration — `ApiReferenceServingTest.webBundleCarriesTheFooterBoardsLink`, new: the served bundle holds the `Boards` label as a whole string literal",
          "integration — the class's other tests, unchanged: the bundle and the API reference still build and serve",
          "uat — the staged site viewed by a person: the footer's row at desktop and phone widths, the look and the new tab"
        ],
        "risks": [
          "No automated test draws the footer: that the link is drawn, opens in a new tab and wraps on a narrow screen is checked by eye, as `web` has no browser test setup",
          "The test relies on the compiler keeping the label as a whole string literal in `web.js`; a compiler that splits it fails the test, whose comment says what it holds",
          "When the link wraps, the footer grows by one line, with nothing below it to push"
        ],
        "source": "plan.md §5.2, §6.1–6.3, §8, §9",
        "link": "plan.md#52-the-link-and-the-footer-row"
      },
      "options": [
        {
          "id": "footer-link-new-tab",
          "name": "A footer link that opens in a new tab",
          "verdict": "accepted",
          "signature": "ExternalLink(BOARDS_URL, AppStylesheet.footerLink) { Text(\"Boards\") }",
          "link": "plan.md#52-the-link-and-the-footer-row",
          "summary": "The `Boards` link after the copyright line in the footer's row, drawn with `ExternalLink` (`target=\"_blank\"`, `rel=\"noopener noreferrer\"`) and the new `footerLink` style.",
          "source": "plan.md §5.2"
        },
        {
          "id": "footer-link-same-tab",
          "name": "A footer link that opens in the same tab",
          "why": "It would be the one link of the site to a full address that replaces the page, and the landing page's link back leads to production's home page, not to the staged or server-served page the reader came from.",
          "verdict": "declined",
          "link": "plan.md#52-the-link-and-the-footer-row",
          "summary": "A plain anchor in the footer that replaces the page with the landing page.",
          "source": "plan.md §5.2"
        },
        {
          "id": "header-nav-link",
          "name": "A link in the header navigation",
          "why": "The header's links are the page's sections and its API reference, and its navigation already runs short of room on a phone.",
          "verdict": "declined",
          "link": "plan.md#52-the-link-and-the-footer-row",
          "summary": "A `Boards` entry beside the section anchors and `API docs` in the header's navigation.",
          "source": "plan.md §5.2"
        }
      ],
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "`SiteFooter` draws the copyright line in a `Span`, then the `Boards` link, in one row that takes the new `footerInner`; at 1280 and 700 px the two share a line."
          },
          {
            "state": "as-planned",
            "text": "`footerInner` is a wrapping flex row with an 8 px by 20 px gap: at 390 and 320 px the link took a line of its own, with nothing running off the screen."
          },
          {
            "state": "deviated",
            "text": "The new `footerLink` style draws the link in the look of the cards' links: semibold, in the accent colour every anchor takes, with no underline at rest and an underline on hover, at the footer's 14 px; at 1280, 700, 390 and 320 px it reads as a link without being hovered, and keyboard focus draws the focus ring around it.",
            "ref": "plan.md#52-the-link-and-the-footer-row",
            "excerpt": {
              "ref": "plan.md#52-the-link-and-the-footer-row",
              "heading": "5.2 The link and the footer row",
              "paragraph": "Placement. The link follows the copyright line in one row. It sits in the footer, not the header navigation: the header's links are the page's sections and its API reference, which are parts of the site, while the boards are the organization's working documents, a reference at the foot of the page like the copyright line. The header's navigation also runs short of room on a phone already (#68). · The new tab. The link is drawn with `ExternalLink`, so it opens in a new tab with `rel=\"noopener noreferrer\"` as every other link to a full address of the site does. A plain same-tab anchor would be …",
              "hash": "7ec5b59759bb"
            }
          },
          {
            "state": "as-planned",
            "text": "The link is drawn through `ExternalLink`: the built page carries a new-tab target with `noopener noreferrer`."
          },
          {
            "state": "amended",
            "text": "Two integration tests in `ApiReferenceServingTest` read the served `/web.js`: `webBundleCarriesTheFooterBoardsLink` finds `\"Boards\"` as a whole string literal, and `webBundleCarriesTheAddressTheDocumentsArePublishedTo` finds the address the documents publish uses, read from its workflow; the class KDoc names the footer link and that address, and the server's 19 tests pass."
          },
          {
            "state": "as-planned",
            "text": "The page the server serves was viewed at 1280, 700, 390 and 320 px, first in the muted look and again in the cards' link look; the test plan defers the footer's gating test and its automated nonfunctional test to #76, which gives `web` a test source set, keeps the integration tests as the guard until then, and checks the link's accessibility and new tab by hand. The view on staging comes with the site's next deployment.",
            "ref": "plan.md#8-test-plan",
            "excerpt": {
              "ref": "plan.md#8-test-plan",
              "heading": "8. Test plan",
              "paragraph": "Each set of the organization's testing page, and what it holds for this change:",
              "hash": "5c7c3b418606"
            }
          }
        ],
        "files": [
          "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt",
          "web/src/jsMain/kotlin/com/spartanlaboratories/web/styles/AppStylesheet.kt",
          "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt"
        ],
        "verified": "The builds pass and the server's tests pass, 19 of 19; the footer viewed on the page the server serves at four widths in the cards' link look, with the underline on hover and the focus ring on keyboard focus.",
        "changes": [
          {
            "what": "The link takes the look of the cards' links, semibold in the accent colour with an underline on hover only, in place of the footer's muted look with the text colour on hover.",
            "why": "Checked by eye, the muted link did not read as a link: in the copyright line's colour and with no underline it read as that line's last word, and a phone has no hover. The revised plan gives it the look of the page's other text links (§5.2).",
            "when": "Quality Review 1 · Resolution",
            "link": "plan.md#52-the-link-and-the-footer-row"
          },
          {
            "what": "The footer's gating test and its automated nonfunctional test are deferred to #76, which gives `web` a test source set, in place of a test plan that recorded the gating set as not applicable and the nonfunctional checks as by hand alone.",
            "why": "Quality Review 2 kept both test findings of the first: no fast gating check pins the link's label and address, and no automated check covers its new tab, weight, focus and contrast. Neither can be written without a test source set for `web`, which this change does not add, so the revised plan defers both to #76 and keeps the integration test and the checks by hand until then (§8); the code needs no change.",
            "when": "Quality Review 2 · Resolution",
            "link": "plan.md#8-test-plan"
          }
        ]
      }
    },
    {
      "id": "boards-address",
      "group": "Code",
      "system": "web",
      "name": "The boards' address on production and on staging",
      "where": "the footer link's address in `web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`",
      "gap": {
        "kind": "risk",
        "summary": "The boards are published apart from the site, so a link written the way the header's `API docs` link is would not reach them. That link is relative because the reference ships inside the site, at `docs/api/` under `/` and under `/staging/`; the documents landing page and the boards it indexes are published on their own, from `docs/` on `main`, to `/OrganizationPage/docs/`, which is neither in the site's distribution nor served by the server.",
        "evidence": [
          "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt:41-42` — the `API docs` link, relative so that it works at `/`, at `/staging/` and on the server",
          "`web/build.gradle.kts:55-65` — the distribution carries the reference under `docs/api` and no other part of `docs/`",
          "`.github/workflows/publish-docs.yml:24-25` — `docs/` is published to `/OrganizationPage/docs/`, at https://spartanlaboratories.org/OrganizationPage/docs/",
          "`docs/index.html:16-20` — the landing page indexes the organization work board, the repository work board and the state boards"
        ]
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`.",
            "ref": "plan.md#51-the-address",
            "excerpt": {
              "ref": "plan.md#51-the-address",
              "heading": "5.1 The address",
              "paragraph": "The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`, held in a private constant `BOARDS_URL` in `Layout.kt`. The documents are published once, outside the site, and the same copy is wanted from every place the site runs. Each shorter form is ruled out by what it does somewhere:",
              "hash": "b3ae1e701482"
            }
          },
          {
            "text": "The address is held in one private constant, `BOARDS_URL`, in `Layout.kt`.",
            "ref": "plan.md#61-the-constant-and-the-footer-layoutkt",
            "excerpt": {
              "ref": "plan.md#61-the-constant-and-the-footer-layoutkt",
              "heading": "6.1 The constant and the footer: `Layout.kt`",
              "paragraph": "`web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt`: add the constant directly above `SiteFooter`, and replace `SiteFooter`. Add the import `org.jetbrains.compose.web.dom.Span`, between `Section` and `Text`.",
              "hash": "8912dd4e1fd6"
            }
          },
          {
            "text": "From production, staging, the server-served site and the dev server alike, the link reaches the one published copy of the boards.",
            "ref": "plan.md#51-the-address",
            "excerpt": {
              "ref": "plan.md#51-the-address",
              "heading": "5.1 The address",
              "paragraph": "The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`, held in a private constant `BOARDS_URL` in `Layout.kt`. The documents are published once, outside the site, and the same copy is wanted from every place the site runs. Each shorter form is ruled out by what it does somewhere:",
              "hash": "b3ae1e701482"
            }
          },
          {
            "text": "The constant is kept in step by hand with the documents publish's default address.",
            "ref": "plan.md#51-the-address",
            "excerpt": {
              "ref": "plan.md#51-the-address",
              "heading": "5.1 The address",
              "paragraph": "The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`, held in a private constant `BOARDS_URL` in `Layout.kt`. The documents are published once, outside the site, and the same copy is wanted from every place the site runs. Each shorter form is ruled out by what it does somewhere:",
              "hash": "b3ae1e701482"
            }
          },
          {
            "text": "The bundle test pins the address, so a change to the constant alone fails the build.",
            "ref": "plan.md#51-the-address",
            "excerpt": {
              "ref": "plan.md#51-the-address",
              "heading": "5.1 The address",
              "paragraph": "The link carries the full address `https://spartanlaboratories.org/OrganizationPage/docs/`, held in a private constant `BOARDS_URL` in `Layout.kt`. The documents are published once, outside the site, and the same copy is wanted from every place the site runs. Each shorter form is ruled out by what it does somewhere:",
              "hash": "b3ae1e701482"
            }
          }
        ],
        "defense": "The boards are published once, outside the site, so only a full address reaches the same copy from every place the site runs; each shorter form fails somewhere. The address repeats the documents publish's default, kept in step by hand, and the bundle test pins it.",
        "steps": [
          {
            "id": "6.1",
            "what": "Add the private constant `BOARDS_URL` directly above `SiteFooter`, with a line comment saying why it is a full address, and pass it to the footer link.",
            "files": [
              "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt"
            ],
            "check": "`./gradlew :server:test`",
            "link": "plan.md#61-the-constant-and-the-footer-layoutkt"
          },
          {
            "id": "6.3",
            "what": "The new bundle test finds the address as a whole string literal in the served `/web.js`, held as its own literal since `BOARDS_URL` is private to `web`.",
            "files": [
              "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt"
            ],
            "check": "`./gradlew :server:integrationTest`",
            "link": "plan.md#63-the-label-test-apireferenceservingtestkt"
          }
        ],
        "tests": [
          "integration — `ApiReferenceServingTest.webBundleCarriesTheFooterBoardsLink`, new: the served bundle holds `https://spartanlaboratories.org/OrganizationPage/docs/` as a whole string literal",
          "uat — the link followed from staging and from the server-served page reaches the landing page"
        ],
        "risks": [
          "If the documents move, or the publish's address variables are set, the link is dead until the constant changes, and no automated check notices",
          "A page on staging, on the server or on the dev server links to production's documents by design: a staged site has no copy of the boards"
        ],
        "source": "plan.md §5.1, §6.1, §6.3, §9",
        "link": "plan.md#51-the-address"
      },
      "options": [
        {
          "id": "full-address",
          "name": "The full address",
          "verdict": "accepted",
          "signature": "private const val BOARDS_URL = \"https://spartanlaboratories.org/OrganizationPage/docs/\"",
          "link": "plan.md#51-the-address",
          "summary": "`https://spartanlaboratories.org/OrganizationPage/docs/`, held in the private constant `BOARDS_URL` in `Layout.kt`: the one published copy from production, staging, the server-served site and the dev server.",
          "source": "plan.md §5.1"
        },
        {
          "id": "relative-address",
          "name": "A relative address, as the header's `API docs` link is",
          "why": "From staging it asks for `/staging/OrganizationPage/docs/`, which answers 404, because the documents are not published under the staged site.",
          "verdict": "declined",
          "link": "plan.md#51-the-address",
          "summary": "`OrganizationPage/docs/`, resolved against the page it is on: it reaches the landing page from production only.",
          "wins": "If the documents were also published under the staged site, which they are not.",
          "source": "plan.md §5.1"
        },
        {
          "id": "host-relative-address",
          "name": "A host-relative address, `/OrganizationPage/docs/`",
          "why": "It reaches the boards on production and staging only: from the page the Ktor server serves and from the dev server it asks the local server for a path it does not serve.",
          "verdict": "declined",
          "link": "plan.md#51-the-address",
          "summary": "`/OrganizationPage/docs/`, which production and staging share as one host.",
          "wins": "If the site were only ever viewed on production and staging, not from the server or the dev server.",
          "source": "plan.md §5.1"
        },
        {
          "id": "deployment-aware-address",
          "name": "An address that follows where the bundle is deployed",
          "why": "The bundle does not know where it is deployed, and `/staging/OrganizationPage/docs/` answers 404 anyway.",
          "verdict": "declined",
          "link": "plan.md#51-the-address",
          "summary": "An address chosen by where the bundle is deployed, `/` or `/staging/`.",
          "source": "plan.md §5.1"
        }
      ],
      "asBuilt": {
        "state": "deviated",
        "summary": null,
        "statements": [
          {
            "state": "as-planned",
            "text": "The link carries `https://spartanlaboratories.org/OrganizationPage/docs/`, and that address answers with the documents landing page."
          },
          {
            "state": "as-planned",
            "text": "The address is the private constant `BOARDS_URL`, directly above `SiteFooter` in `Layout.kt`, with a line comment saying why it is a full address."
          },
          {
            "state": "as-planned",
            "text": "The bundle holds the one full address, so production, staging, the server-served site and the dev server all draw the same link to the one published copy."
          },
          {
            "state": "amended",
            "text": "The constant is still written by hand, and a test now holds it to the documents publish: the address is written in two places only, `BOARDS_URL` and the default of `DOCS_URL` in `.github/workflows/publish-docs.yml`, which the workflow file keeps unchanged."
          },
          {
            "state": "deviated",
            "text": "`webBundleCarriesTheAddressTheDocumentsArePublishedTo` reads the default of `DOCS_URL` from the publish workflow and checks that the served `/web.js` carries it as a string literal, holding no copy of the address of its own, and the server's test tasks take that workflow file as an input; changed alone in the working tree, either the constant or the workflow's default failed it, and with both as they are it passes. The label test, `webBundleCarriesTheFooterBoardsLink`, holds the label alone."
          }
        ],
        "files": [
          "web/src/jsMain/kotlin/com/spartanlaboratories/web/components/Layout.kt",
          "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
          "server/build.gradle.kts"
        ],
        "verified": "The address check failed with the constant changed alone and with the workflow's default changed alone, and passes with both as they are; the server's tests pass, 19 of 19; the address answers with the documents landing page.",
        "changes": [
          {
            "what": "A test of its own keeps the address in step with the documents publish: it reads the default of `DOCS_URL` from the publish workflow and checks that the served bundle carries it, and the server's test tasks take that workflow file as an input, in place of a copy of the address held in the label test.",
            "why": "Quality Review 3 found that no test keeps the link's address in step with the documents publish's default address, which the constant repeats by hand. The revised plan adds the address check, so a change to the constant or to the publish's default alone fails the build, and the label test keeps the label alone (§5.1, §6.4).",
            "when": "Quality Review 3 · Resolution",
            "link": "plan.md#64-the-address-check-apireferenceservingtestkt-and-serverbuildgradlekts"
          }
        ]
      }
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "A site change with nothing published: the footer gains a `Boards` link, in the look of the cards' links, to the published boards' landing page; it opens in a new tab and leads to the same address from production, staging and the site the server serves. The site comes to name the documents publish's address, and a server test holds the two together: changing the publish workflow's default address fails the server's tests until the constant follows, while setting the publish's address variables goes unchecked. The live site shows it at its next deployment, through staging.",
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
        "summary": "The footer shows a `Boards` link after the copyright line, semibold in the accent colour like the cards' links, opening the landing page in a new tab; on a narrow screen it takes a line of its own and the footer grows by one line.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site's own API reference",
        "kind": "system",
        "effect": "additive",
        "system": "web",
        "summary": "It documents `SiteFooter` and the two new footer styles, `footerInner` and `footerLink`.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "The documents publish",
        "kind": "system",
        "effect": "none",
        "system": null,
        "summary": "Nothing in it changes, but the site now names the address it publishes to: the constant in `Layout.kt` repeats the default of `DOCS_URL` in the publish workflow, and a change to that default fails the server's tests until the constant follows it. Setting `SPACESHIP_DOCS_URL` or `SPACESHIP_DOCS_REMOTE_DIR` moves the documents away from the link with no check noticing.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Search engines",
        "kind": "consumer",
        "effect": "additive",
        "system": "web",
        "summary": "Production's home page now links to the documents, so a crawler can reach the boards from the site; staged pages carry `noindex, nofollow`.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The server's tests",
        "kind": "system",
        "effect": "additive",
        "system": "server",
        "summary": "The integration tests gain two, one for the label and one for the address in the served bundle; every test task of the server takes the publish workflow as an input, so they run again when it changes, and renaming the link's text means changing the label test too.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "Code that draws the footer",
        "need": "none",
        "system": "web",
        "summary": "Nothing to change: only `App.kt` calls `SiteFooter`, and its signature does not change.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "api": [
      {
        "surface": "`AppStylesheet.footerInner`, `AppStylesheet.footerLink`",
        "change": "added",
        "tier": null,
        "system": "web",
        "summary": "Two public styles of the stylesheet, public like its others; `footerLink` repeats the rules of `cardLink`, the cards' links' style, so a new look for the page's text links is set in both. `web` is an application module that publishes no library API.",
        "link": "plan.md#62-the-footer-styles-appstylesheetkt"
      }
    ],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius",
    "changes": [
      {
        "what": "The `Boards` link has the look of the cards' links, semibold in the accent colour with an underline on hover, not the footer's muted look.",
        "why": "In the muted look the label reads as the last word of the copyright line until it is hovered, and a phone has no hover.",
        "when": "Resolution of Quality Review 1",
        "ref": "final-implementation.md#changes-from-the-plans-first-version",
        "entry": "downstream.0",
        "system": "web"
      },
      {
        "what": "`footerLink` repeats the rules of `cardLink`, so a new look for the page's text links is set in both.",
        "why": "The footer's link takes the cards' links' look.",
        "when": "Resolution of Quality Review 1",
        "ref": "final-implementation.md#changes-from-the-plans-first-version",
        "entry": "api.0",
        "system": "web"
      },
      {
        "what": "The address is no longer kept in step by hand: a server test reads the default of `DOCS_URL` from the publish workflow and fails when the constant or that default changes alone; the publish's address variables stay unchecked.",
        "why": "A copy of the address in the test would let a change to the workflow's default alone pass.",
        "when": "Resolution of Quality Review 3",
        "ref": "final-implementation.md#changes-from-the-plans-first-version",
        "entry": "downstream.2",
        "system": null
      },
      {
        "what": "The server's tests are now named among those the change reaches: its integration tests gain two, and every test task of the server takes the publish workflow as an input.",
        "why": "The planned impact named no effect on the server; the address check reads the workflow file, so a change to it alone has to run the tests again.",
        "when": "Resolution of Quality Review 3",
        "ref": "final-implementation.md#what-was-built",
        "entry": "downstream.4",
        "system": "server"
      }
    ],
    "dump": {
      "computed": {
        "base": "c4baa2e",
        "merge": "1954ec9",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "base": "c4baa2e83422c5124998e01a0a60cc2ae457962f",
    "updated": "2026-12-22T00:44:20Z",
    "added": [],
    "amended": [
      {
        "class": "com.spartanlaboratories.testing.integration.server.ApiReferenceServingTest",
        "module": "server",
        "testSet": "integration",
        "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
        "tests": 15,
        "rows": [
          "footer-boards-link",
          "boards-address"
        ],
        "stage": "S1",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-22T00:44:20Z"
        }
      }
    ],
    "relevant": [
      {
        "class": "ApplicationTest",
        "module": "server",
        "tests": 4,
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "at": "2026-12-22T00:44:20Z"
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
      "issue": 76,
      "title": "The web module has no test source set",
      "note": "The footer's gating test and its automated nonfunctional test are deferred to it; both draw the footer, so they also need the page to draw it in, a headless browser or a DOM library on Node, which it leaves to be chosen."
    }
  ],
  "documents": [
    {
      "label": "Issue #14",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/14",
      "note": "the problem and the proposed link"
    },
    {
      "label": "plan.md",
      "path": "plan.md",
      "note": "the requirements, the design of the address and the footer row, the file-by-file changes, the tests and the stages"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "the blast radius, adoption, the neighbouring issues and the known gaps"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The Tests Tab listed `ApiReferenceServingTest` under Added, as stage S1's report sent it; the class is in the baseline (c4baa2e) with 13 tests, and the branch adds one test to it. It is now under Amended, by its full name, with its 14 tests and the passing result of stage S2's run of the server's tests. Established from the branch's diff against its base.",
        "when": "2026-12-21T22:46:55Z"
      },
      {
        "what": "The plan's re-pass answering Quality Review 3 renamed section 6.3, \"The bundle test\", to \"The label test\", so the link of each Row's Verdict step 6.3 pointed at a heading the plan no longer holds. Both links now point at the renamed section, the same section of the plan; the steps' text is unchanged. Established from plan.md's headings and checked by check.js.",
        "when": "2026-12-22T00:40:52Z"
      },
      {
        "what": "A Document step report was recorded at 2026-12-22 00:47:39 UTC: The event's time was written without a clock reading and falls after its own arrival; the arrival time, 00:46:47, is the closest reading there is of when it was sent. It is recorded at 00:46:47 UTC.",
        "when": "2026-12-22",
        "retime": {
          "event": "document",
          "from": "2026-12-22T00:47:39Z",
          "to": "2026-12-22T00:46:47Z"
        }
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
