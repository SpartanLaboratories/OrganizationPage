/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "generated": "2026-12-29T22:25:27Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "main",
    "sha": "4f6f6b0"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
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
      "slug": "deployment",
      "name": "deployment",
      "slot": 4,
      "top": "deployment",
      "status": "built",
      "board": null
    },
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
      "slug": "boards-publish",
      "name": "boards publish",
      "slot": 5,
      "top": "boards publish",
      "status": "built",
      "board": "docs/dashboards/boards-publish/index.html"
    },
    {
      "slug": "live-service",
      "name": "live service",
      "slot": 6,
      "top": "live service",
      "status": "planned",
      "board": null
    },
    {
      "slug": "board-view",
      "name": "board view",
      "slot": 7,
      "top": "board view",
      "status": "planned",
      "board": null
    },
    {
      "slug": "drawings",
      "name": "drawings",
      "slot": 8,
      "top": "drawings",
      "status": "planned",
      "board": null
    }
  ],
  "groups": [
    {
      "key": "12",
      "issue": 12,
      "title": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
      "board": "12-untracked-yarn-lock/dashboard.html"
    },
    {
      "key": "131",
      "issue": 131,
      "title": "Roadmap for live boards on the website",
      "board": "131-roadmap-live-boards/dashboard.html"
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 12,
      "title": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
      "state": "OPEN",
      "created": "2026-11-09",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "12-untracked-yarn-lock/dashboard.html",
      "folder": "12-untracked-yarn-lock/",
      "branch": null,
      "system": null,
      "step": "sub-issues",
      "detail": "3 of 3 units filed as sub-issues; each unit's board appears when its run starts.",
      "since": "2026-12-13T22:36:34Z",
      "updated": "2026-12-13T22:36:59Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": 0,
        "total": 3
      },
      "active": false,
      "chain": {
        "total": 3,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": true,
        "done": false,
        "current": [],
        "next": {
          "issue": 58,
          "slug": "locked-npm-packages",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 58,
            "name": "Commit the yarn lock file and fail the build when it is missing or stale",
            "state": "todo"
          },
          {
            "n": 2,
            "issue": 59,
            "name": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": 60,
            "name": "Store what the Gradle jobs download, and check that they build with every host out of reach",
            "state": "todo"
          }
        ]
      },
      "systemName": "web, deployment",
      "run": null,
      "group": "12",
      "order": 0
    },
    {
      "issue": 58,
      "title": "Commit the yarn lock file and fail the build when it is missing or stale",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": 12,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 60,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 59,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "web",
      "step": null,
      "detail": "Filed as #58; its run has not started. It starts first.",
      "qa": [],
      "qaMax": null,
      "status": "next",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "next": true,
      "blockedBy": [],
      "systemName": "web",
      "run": null,
      "group": "12",
      "order": 1
    },
    {
      "issue": 59,
      "title": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": 12,
      "waitsOn": [
        {
          "issue": 58,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 60,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "deployment",
      "step": null,
      "detail": "Filed as #59; its run has not started. It starts once #58 has landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "deployment",
      "run": null,
      "group": "12",
      "order": 2
    },
    {
      "issue": 60,
      "title": "Store what the Gradle jobs download, and check that they build with every host out of reach",
      "state": "OPEN",
      "created": "2026-12-13",
      "parent": 12,
      "waitsOn": [
        {
          "issue": 59,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 58,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "deployment",
      "step": null,
      "detail": "Filed as #60; its run has not started. It starts once #58 and #59 have landed.",
      "qa": [],
      "qaMax": null,
      "status": "not-started",
      "landed": null,
      "reconciliation": null,
      "active": false,
      "systemName": "deployment",
      "run": null,
      "group": "12",
      "order": 3
    },
    {
      "issue": 131,
      "title": "Roadmap for live boards on the website",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "spans": "repositories",
      "waitsOn": [
        {
          "issue": 157,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 156,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 155,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 154,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 29,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 27,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 26,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 25,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 24,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 23,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 108,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 103,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 102,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 153,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 101,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 21,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 19,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 18,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 17,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 16,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 14,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 107,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 75,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 100,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 152,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 99,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 98,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 151,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 97,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 150,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 96,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 95,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 94,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 93,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 43,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 149,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 91,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 148,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 147,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 90,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 146,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 13,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [],
      "board": "131-roadmap-live-boards/dashboard.html",
      "folder": "131-roadmap-live-boards/",
      "branch": "docs/issue-131-roadmap-live-boards",
      "system": null,
      "step": "document",
      "detail": "Document: 3 of 3 stages done; every stage done.",
      "since": "2026-12-29T20:54:03Z",
      "updated": "2026-12-29T21:19:14Z",
      "qa": [],
      "qaMax": 3,
      "status": "planning",
      "fixOf": null,
      "landed": null,
      "reconciliation": {
        "state": "planned",
        "landed": 0,
        "total": 45
      },
      "active": false,
      "chain": {
        "total": 45,
        "landed": 0,
        "dropped": 0,
        "deferred": 0,
        "left": 0,
        "planned": false,
        "done": false,
        "current": [
          {
            "issue": 13,
            "repo": "SpartanLaboratories/.dashboards",
            "slug": "js-first-release",
            "step": null
          }
        ],
        "next": {
          "issue": null,
          "slug": "hosting-trials",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": 13,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The JavaScript library's first release",
            "state": "current"
          },
          {
            "n": 2,
            "issue": null,
            "name": "Trials on the hosting account",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": null,
            "name": "The contract of a store at a web address",
            "state": "todo"
          },
          {
            "n": 4,
            "issue": null,
            "name": "The live service",
            "state": "todo"
          },
          {
            "n": 5,
            "issue": null,
            "name": "Live boards at one address, in today's pages",
            "state": "todo"
          },
          {
            "n": 6,
            "issue": null,
            "name": "The library's file for a browser",
            "state": "todo"
          },
          {
            "n": 7,
            "issue": null,
            "name": "The page that tries the plain drawing",
            "state": "todo"
          },
          {
            "n": 8,
            "issue": 43,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The revision of the library's design",
            "state": "todo"
          },
          {
            "n": 9,
            "issue": null,
            "name": "The contract of a drawing",
            "state": "todo"
          },
          {
            "n": 10,
            "issue": null,
            "name": "The look of a board's upper part",
            "state": "todo"
          },
          {
            "n": 11,
            "issue": null,
            "name": "Boards that say what is held back",
            "state": "todo"
          },
          {
            "n": 12,
            "issue": null,
            "name": "The look as a drawing the website can take",
            "state": "todo"
          },
          {
            "n": 13,
            "issue": null,
            "name": "The setting, and the look on the live boards",
            "state": "todo"
          },
          {
            "n": 14,
            "issue": null,
            "name": "The rest of the look",
            "state": "todo"
          },
          {
            "n": 15,
            "issue": null,
            "name": "Today's pages thrown away",
            "state": "todo"
          },
          {
            "n": 16,
            "issue": null,
            "name": "The library's kind for state boards",
            "state": "todo"
          },
          {
            "n": 17,
            "issue": null,
            "name": "The state boards' look",
            "state": "todo"
          },
          {
            "n": 18,
            "issue": null,
            "name": "State boards drawn on the website",
            "state": "todo"
          },
          {
            "n": 19,
            "issue": null,
            "name": "The boards' data rules in the JavaScript library",
            "state": "todo"
          },
          {
            "n": 20,
            "issue": 75,
            "name": "Staging on a name of its own",
            "state": "todo"
          },
          {
            "n": 21,
            "issue": 15,
            "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
            "name": "The framework's plugin for a library of several targets",
            "state": "todo"
          },
          {
            "n": 22,
            "issue": null,
            "name": "A convention for a program in a browser",
            "state": "todo"
          },
          {
            "n": 23,
            "issue": 14,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The library's Gradle build",
            "state": "todo"
          },
          {
            "n": 24,
            "issue": 15,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The element model and the palette in Kotlin",
            "state": "todo"
          },
          {
            "n": 25,
            "issue": 16,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "View state and browsing",
            "state": "todo"
          },
          {
            "n": 26,
            "issue": 17,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "Where the Kotlin library gets its boards",
            "state": "todo"
          },
          {
            "n": 27,
            "issue": 18,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The repository work board in Kotlin",
            "state": "todo"
          },
          {
            "n": 28,
            "issue": 19,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The organization's work board in Kotlin",
            "state": "todo"
          },
          {
            "n": 29,
            "issue": 20,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The issue and tracking boards in Kotlin, the board itself",
            "state": "todo"
          },
          {
            "n": 30,
            "issue": 21,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The issue and tracking boards in Kotlin, the remaining Tabs",
            "state": "todo"
          },
          {
            "n": 31,
            "issue": null,
            "name": "The drawing that makes web pages in Kotlin",
            "state": "todo"
          },
          {
            "n": 32,
            "issue": null,
            "name": "The website draws its boards in Kotlin",
            "state": "todo"
          },
          {
            "n": 33,
            "issue": null,
            "name": "State boards in Kotlin",
            "state": "todo"
          },
          {
            "n": 34,
            "issue": null,
            "name": "The boards' data rules in Kotlin",
            "state": "todo"
          },
          {
            "n": 35,
            "issue": null,
            "name": "A convention for Compose Multiplatform",
            "state": "todo"
          },
          {
            "n": 36,
            "issue": 23,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The library's project site",
            "state": "todo"
          },
          {
            "n": 37,
            "issue": 24,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The Compose modules and the Theme",
            "state": "todo"
          },
          {
            "n": 38,
            "issue": 25,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The Compose renderer: containers, labels and controls",
            "state": "todo"
          },
          {
            "n": 39,
            "issue": 26,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The Compose renderer: bars and marks",
            "state": "todo"
          },
          {
            "n": 40,
            "issue": 27,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The Compose view of a workspace",
            "state": "todo"
          },
          {
            "n": 41,
            "issue": 29,
            "repo": "SpartanLaboratories/.dashboards",
            "name": "The Compose web application as a drawing",
            "state": "todo"
          },
          {
            "n": 42,
            "issue": null,
            "name": "The website can draw with Compose",
            "state": "todo"
          },
          {
            "n": 43,
            "issue": null,
            "name": "A server of its own",
            "state": "todo"
          },
          {
            "n": 44,
            "issue": null,
            "name": "Accounts",
            "state": "todo"
          },
          {
            "n": 45,
            "issue": null,
            "name": "The website can draw with SpartanUI",
            "state": "todo"
          }
        ]
      },
      "systemName": "OrganizationPage, server, deployment, Another repository",
      "run": null,
      "group": "131",
      "order": 0
    },
    {
      "issue": 7,
      "title": "Adopt the organization's Dokka and project site standard",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "7-dokka-and-project-site/dashboard.html",
      "folder": "7-dokka-and-project-site/",
      "branch": null,
      "system": "shared",
      "step": "landed",
      "detail": "Landed in PR #15.",
      "since": "2026-11-09T07:08:26Z",
      "updated": "2026-11-09T07:08:26Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T04:45:29Z",
          "findings": {
            "test": 7,
            "code": 1
          },
          "severity": {
            "minor": 7,
            "other": 1
          },
          "route": "re-plan-then-remediation"
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T05:20:48Z",
          "findings": {
            "test": 3,
            "code": 4
          },
          "severity": {
            "minor": 7,
            "other": 0
          },
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 15,
        "merge": "6e50e5ac9f9d137d0886d20b9927cd1abbf490b4",
        "version": null,
        "date": "2026-11-09"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "shared",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan · visit 1",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-09T02:35:42Z",
            "to": "2026-11-09T02:47:14Z",
            "ms": 692000
          },
          {
            "step": "plan",
            "label": "Plan · visit 2",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-09T03:14:03Z",
            "to": "2026-11-09T03:20:53Z",
            "ms": 410000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 50,
            "from": "2026-11-09T03:20:53Z",
            "to": "2026-11-09T03:53:35Z",
            "ms": 1962000
          },
          {
            "step": "plan",
            "label": "Plan · visit 3",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-09T03:53:35Z",
            "to": "2026-11-09T04:09:54Z",
            "ms": 979000
          },
          {
            "step": "plan",
            "label": "Plan · visit 4",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-09T04:11:04Z",
            "to": "2026-11-09T04:11:04Z",
            "ms": 0
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-09T04:11:04Z",
            "to": "2026-11-09T04:11:04Z",
            "ms": 0
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 1",
            "family": "build",
            "shade": 100,
            "from": "2026-11-09T04:11:04Z",
            "to": "2026-11-09T04:25:28Z",
            "ms": 864000
          },
          {
            "step": "implementation",
            "label": "Implementation · visit 2",
            "family": "build",
            "shade": 100,
            "from": "2026-11-09T04:36:14Z",
            "to": "2026-11-09T04:36:14Z",
            "ms": 0
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-09T04:36:14Z",
            "to": "2026-11-09T04:45:29Z",
            "ms": 555000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-09T04:45:29Z",
            "to": "2026-11-09T05:11:10Z",
            "ms": 1541000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-09T05:11:10Z",
            "to": "2026-11-09T05:20:48Z",
            "ms": 578000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-09T05:20:48Z",
            "to": "2026-11-09T05:24:10Z",
            "ms": 202000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-09T05:24:10Z",
            "to": "2026-11-09T05:26:11Z",
            "ms": 121000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-09T05:29:20Z",
            "to": "2026-11-09T06:04:46Z",
            "ms": 2126000
          },
          {
            "step": "document",
            "label": "Document · visit 3",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-09T07:02:51Z",
            "to": "2026-11-09T07:05:13Z",
            "ms": 142000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-09T07:05:13Z",
            "to": "2026-11-09T07:05:54Z",
            "ms": 41000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-09T07:05:54Z",
            "to": "2026-11-09T07:08:26Z",
            "ms": 152000
          }
        ],
        "activeMs": 10365000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "amended": 5,
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-09T04:45:29Z",
            "findings": {
              "test": 7,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-11-09T05:20:48Z",
            "findings": {
              "test": 3,
              "code": 4
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-09T02:35:42Z",
        "merged": "2026-11-09T07:08:26Z"
      },
      "group": "other",
      "order": 0
    },
    {
      "issue": 8,
      "title": "Do not start a deployment for documentation-only pushes",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "8-docs-only-deploy-skip/dashboard.html",
      "folder": "8-docs-only-deploy-skip/",
      "branch": null,
      "system": "deployment",
      "step": "landed",
      "detail": "Landed in PR #10.",
      "since": "2026-11-09T02:19:12Z",
      "updated": "2026-11-09T02:19:12Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T01:02:04Z",
          "findings": {
            "test": 12,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 12
          },
          "route": "re-plan-then-remediation",
          "startUnrecorded": true
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T01:25:16Z",
          "findings": {
            "test": 6,
            "code": 2
          },
          "severity": {
            "minor": 7,
            "other": 1
          },
          "route": "re-plan-then-remediation"
        },
        {
          "pass": 3,
          "verdict": "changes-requested",
          "date": "2026-11-09",
          "at": "2026-11-09T01:47:04Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 10,
        "merge": "028231e0cda54082201008a54746e34f51c09bc8",
        "version": null,
        "date": "2026-11-09"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "deployment",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-11-08T23:00:00Z",
            "to": "2026-11-08T23:30:00Z",
            "ms": 1800000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-11-08T23:45:00Z",
            "to": "2026-11-09T00:05:00Z",
            "ms": 1200000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-11-09T00:08:39Z",
            "to": "2026-11-09T00:40:04Z",
            "ms": 1885000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-09T00:40:04Z",
            "to": "2026-11-09T00:40:05Z",
            "ms": 1000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-09T00:40:05Z",
            "to": "2026-11-09T00:40:06Z",
            "ms": 1000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-11-09T00:40:06Z",
            "to": "2026-11-09T01:02:04Z",
            "ms": 1318000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-09T01:02:04Z",
            "to": "2026-11-09T01:02:04Z",
            "ms": 0
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-09T01:02:04Z",
            "to": "2026-11-09T01:13:52Z",
            "ms": 708000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-09T01:13:52Z",
            "to": "2026-11-09T01:25:16Z",
            "ms": 684000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-09T01:25:16Z",
            "to": "2026-11-09T01:38:24Z",
            "ms": 788000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-09T01:38:24Z",
            "to": "2026-11-09T01:47:04Z",
            "ms": 520000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-09T01:47:04Z",
            "to": "2026-11-09T01:47:05Z",
            "ms": 1000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-09T01:47:05Z",
            "to": "2026-11-09T02:15:49Z",
            "ms": 1724000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-09T02:15:49Z",
            "to": "2026-11-09T02:16:37Z",
            "ms": 48000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-09T02:16:37Z",
            "to": "2026-11-09T02:19:12Z",
            "ms": 155000
          }
        ],
        "activeMs": 10833000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "amended": 6,
          "as-planned": 6
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-09T01:02:04Z",
            "findings": {
              "test": 12,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-11-09T01:25:16Z",
            "findings": {
              "test": 6,
              "code": 2
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-11-09T01:47:04Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-08T23:00:00Z",
        "merged": "2026-11-09T02:19:12Z"
      },
      "group": "other",
      "order": 1
    },
    {
      "issue": 9,
      "title": "Staging target check compares folder strings, not resolved paths",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "9-staging-target-check/dashboard.html",
      "folder": "9-staging-target-check/",
      "branch": null,
      "system": "deployment",
      "step": "landed",
      "detail": "Landed in PR #39.",
      "since": "2026-11-22T23:47:53Z",
      "updated": "2026-11-22T23:47:53Z",
      "qa": [
        {
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-11-22",
          "at": "2026-11-22T03:11:42Z",
          "findings": {
            "test": 1,
            "code": 0
          },
          "severity": {
            "minor": 1,
            "other": 0
          },
          "route": "on-the-spot",
          "report": "build/reports/tests/index.html",
          "reportCopy": "9-staging-target-check/ca070e8d/tests/index.html",
          "note": "One minor test finding: the changed step had a test in the integration tests but none in the gating tests. It was fixed on the spot with a gating class of three tests for the step. The code check found nothing, and every test of `workflow-checks` passed.",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 39,
        "merge": "fd55842a31d1cf9419896bc62c700866a08b3f3c",
        "version": null,
        "date": "2026-11-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "deployment",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-11-22T02:23:10Z",
            "to": "2026-11-22T02:54:27Z",
            "ms": 1877000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-11-22T02:54:27Z",
            "to": "2026-11-22T02:57:24Z",
            "ms": 177000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-11-22T02:57:24Z",
            "to": "2026-11-22T03:00:15Z",
            "ms": 171000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-11-22T03:00:15Z",
            "to": "2026-11-22T03:11:42Z",
            "ms": 687000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-11-22T03:11:42Z",
            "to": "2026-11-22T03:16:41Z",
            "ms": 299000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-22T03:16:41Z",
            "to": "2026-11-22T03:57:49Z",
            "ms": 2468000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-11-22T03:58:37Z",
            "to": "2026-11-22T04:02:04Z",
            "ms": 207000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-11-22T04:02:04Z",
            "to": "2026-11-22T04:02:55Z",
            "ms": 51000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-11-22T04:02:55Z",
            "to": "2026-11-22T23:47:53Z",
            "ms": 71098000
          }
        ],
        "activeMs": 77035000,
        "untimed": 1,
        "rows": 1,
        "asBuilt": {
          "amended": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-11-22T03:11:42Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-11-22T02:23:10Z",
        "merged": "2026-11-22T23:47:53Z"
      },
      "group": "other",
      "order": 2
    },
    {
      "issue": 13,
      "title": "Link other projects' API documentation from the project cards",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "13-project-api-docs-links/dashboard.html",
      "folder": "13-project-api-docs-links/",
      "branch": null,
      "system": "shared",
      "step": "landed",
      "detail": "Landed in PR #69.",
      "since": "2026-12-20T20:41:04Z",
      "updated": "2026-12-20T20:41:04Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 69,
        "merge": "ed1f7b610fe5f170b304c709e63ecce9b8fe3bc9",
        "version": null,
        "date": "2026-12-20"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "shared",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-20T18:50:54Z",
            "to": "2026-12-20T19:02:04Z",
            "ms": 670000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-20T19:02:04Z",
            "to": "2026-12-20T19:02:04Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-20T19:02:04Z",
            "to": "2026-12-20T19:20:42Z",
            "ms": 1118000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-20T19:20:42Z",
            "to": "2026-12-20T19:23:07Z",
            "ms": 145000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-20T19:23:07Z",
            "to": "2026-12-20T19:27:42Z",
            "ms": 275000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T19:27:42Z",
            "to": "2026-12-20T19:33:30Z",
            "ms": 348000
          },
          {
            "step": "remediation",
            "label": "Correction",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-20T19:33:30Z",
            "to": "2026-12-20T19:34:40Z",
            "ms": 70000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-20T19:34:40Z",
            "to": "2026-12-20T19:39:41Z",
            "ms": 301000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-20T19:39:41Z",
            "to": "2026-12-20T20:25:02Z",
            "ms": 2721000
          },
          {
            "step": "landing",
            "label": "Landing · visit 1",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-20T20:25:02Z",
            "to": "2026-12-20T20:25:42Z",
            "ms": 40000
          },
          {
            "step": "merge",
            "label": "Merge · visit 1",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-20T20:25:42Z",
            "to": "2026-12-20T20:30:13Z",
            "ms": 271000
          },
          {
            "step": "landing",
            "label": "Landing · visit 2",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-20T20:30:13Z",
            "to": "2026-12-20T20:38:00Z",
            "ms": 467000
          },
          {
            "step": "merge",
            "label": "Merge · visit 2",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-20T20:38:00Z",
            "to": "2026-12-20T20:41:04Z",
            "ms": 184000
          }
        ],
        "activeMs": 6610000,
        "untimed": 1,
        "rows": 6,
        "asBuilt": {
          "amended": 3,
          "as-planned": 3
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-20T19:33:30Z",
            "findings": {
              "documentation": 0,
              "test": 2,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-20T19:39:41Z",
            "findings": {
              "documentation": 0,
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-20T18:50:54Z",
        "merged": "2026-12-20T20:35:10Z"
      },
      "group": "other",
      "order": 3
    },
    {
      "issue": 14,
      "title": "Link the published boards from the site footer",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "14-link-boards-from-footer/dashboard.html",
      "folder": "14-link-boards-from-footer/",
      "branch": null,
      "system": "web",
      "step": "landed",
      "detail": "Landed in PR #77.",
      "since": "2026-12-22T02:42:40Z",
      "updated": "2026-12-22T02:42:40Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 77,
        "merge": "1954ec99e36e554cb3c3a0cc342bd8c830120e5d",
        "version": null,
        "date": "2026-12-22"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "web",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-21T22:13:44Z",
            "to": "2026-12-21T22:27:42Z",
            "ms": 838000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-21T22:27:42Z",
            "to": "2026-12-21T22:27:42Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-21T22:27:42Z",
            "to": "2026-12-21T22:39:55Z",
            "ms": 733000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-21T22:39:55Z",
            "to": "2026-12-21T22:41:09Z",
            "ms": 74000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-21T22:41:09Z",
            "to": "2026-12-21T22:47:04Z",
            "ms": 355000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T22:47:04Z",
            "to": "2026-12-21T22:56:47Z",
            "ms": 583000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-21T22:56:47Z",
            "to": "2026-12-21T23:23:12Z",
            "ms": 1585000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T23:23:12Z",
            "to": "2026-12-21T23:33:40Z",
            "ms": 628000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-21T23:33:40Z",
            "to": "2026-12-21T23:41:49Z",
            "ms": 489000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-21T23:41:49Z",
            "to": "2026-12-21T23:51:28Z",
            "ms": 579000
          },
          {
            "step": "remediation",
            "label": "Resolution of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-22T00:24:22Z",
            "to": "2026-12-22T00:44:20Z",
            "ms": 1198000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T00:44:20Z",
            "to": "2026-12-22T01:21:57Z",
            "ms": 2257000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-22T01:30:30Z",
            "to": "2026-12-22T02:30:56Z",
            "ms": 3626000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-22T02:30:56Z",
            "to": "2026-12-22T02:31:26Z",
            "ms": 30000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-22T02:31:26Z",
            "to": "2026-12-22T02:33:51Z",
            "ms": 145000
          }
        ],
        "activeMs": 13120000,
        "untimed": 1,
        "rows": 2,
        "asBuilt": {
          "deviated": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-21T22:56:47Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-21T23:33:40Z",
            "findings": {
              "test": 2,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-21T23:51:28Z",
            "findings": {
              "test": 3,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          }
        ],
        "sized": "2026-12-21T22:13:44Z",
        "merged": "2026-12-22T02:33:51Z"
      },
      "group": "other",
      "order": 4
    },
    {
      "issue": 32,
      "title": "Log the server's unhandled errors through kotlin-logging",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "32-log-unhandled-errors/dashboard.html",
      "folder": "32-log-unhandled-errors/",
      "branch": null,
      "system": "server",
      "step": "landed",
      "detail": "Landed in PR #101.",
      "since": "2026-12-24T03:24:04Z",
      "updated": "2026-12-24T03:24:04Z",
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
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 101,
        "merge": "992b3a6eb2756a1df914b6b0da3dfee1b931095b",
        "version": null,
        "date": "2026-12-24"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "server",
      "run": {
        "visits": [
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-24T01:02:30Z",
            "to": "2026-12-24T01:16:04Z",
            "ms": 814000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-24T01:16:04Z",
            "to": "2026-12-24T01:17:35Z",
            "ms": 91000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-24T01:17:35Z",
            "to": "2026-12-24T01:20:38Z",
            "ms": 183000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T01:20:38Z",
            "to": "2026-12-24T01:25:49Z",
            "ms": 311000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-24T01:25:49Z",
            "to": "2026-12-24T01:37:26Z",
            "ms": 697000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-24T01:37:26Z",
            "to": "2026-12-24T01:44:07Z",
            "ms": 401000
          },
          {
            "step": "document",
            "label": "Document · visit 1",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-24T01:44:07Z",
            "to": "2026-12-24T02:33:05Z",
            "ms": 2938000
          },
          {
            "step": "document",
            "label": "Document · visit 2",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-24T03:14:11Z",
            "to": "2026-12-24T03:14:49Z",
            "ms": 38000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-24T03:14:49Z",
            "to": "2026-12-24T03:17:56Z",
            "ms": 187000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-24T03:17:56Z",
            "to": "2026-12-24T03:20:37Z",
            "ms": 161000
          }
        ],
        "activeMs": 5821000,
        "untimed": 1,
        "rows": 4,
        "asBuilt": {
          "amended": 2,
          "as-planned": 2
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-24T01:25:49Z",
            "findings": {
              "test": 1,
              "code": 0
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "approved",
            "at": "2026-12-24T01:44:07Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-24T01:02:30Z",
        "merged": "2026-12-24T03:20:37Z"
      },
      "group": "other",
      "order": 5
    },
    {
      "issue": 33,
      "title": "Set a Java floor apart from the toolchain",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "33-java-floor/dashboard.html",
      "folder": "33-java-floor/",
      "branch": null,
      "system": "shared",
      "step": "landed",
      "detail": "Landed in PR #123.",
      "since": "2026-12-25T20:30:59Z",
      "updated": "2026-12-25T20:30:59Z",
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
          "route": "on-the-spot",
          "inPlace": "fixed"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 123,
        "merge": "bc8cbb2e816771ce8cb8aa928a9ba2ce9afb6456",
        "version": null,
        "date": "2026-12-25"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "shared",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-25T02:51:48Z",
            "to": "2026-12-25T03:08:23Z",
            "ms": 995000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-25T08:17:13Z",
            "to": "2026-12-25T08:20:22Z",
            "ms": 189000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-25T08:20:22Z",
            "to": "2026-12-25T08:20:22Z",
            "ms": 0
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-25T08:20:22Z",
            "to": "2026-12-25T16:51:20Z",
            "ms": 30658000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-25T16:51:20Z",
            "to": "2026-12-25T16:56:30Z",
            "ms": 310000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-25T16:56:30Z",
            "to": "2026-12-25T17:08:24Z",
            "ms": 714000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T17:08:24Z",
            "to": "2026-12-25T17:28:34Z",
            "ms": 1210000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T17:28:34Z",
            "to": "2026-12-25T18:02:40Z",
            "ms": 2046000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T18:02:40Z",
            "to": "2026-12-25T18:25:15Z",
            "ms": 1355000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T18:25:15Z",
            "to": "2026-12-25T18:30:18Z",
            "ms": 303000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-25T18:30:18Z",
            "to": "2026-12-25T18:53:47Z",
            "ms": 1409000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 3",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-25T19:08:25Z",
            "to": "2026-12-25T19:12:21Z",
            "ms": 236000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-25T19:12:21Z",
            "to": "2026-12-25T20:23:57Z",
            "ms": 4296000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-25T20:23:57Z",
            "to": "2026-12-25T20:24:33Z",
            "ms": 36000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-25T20:24:33Z",
            "to": "2026-12-25T20:27:39Z",
            "ms": 186000
          }
        ],
        "activeMs": 43943000,
        "untimed": 1,
        "rows": 8,
        "asBuilt": {
          "as-planned": 7,
          "amended": 1
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-25T17:28:34Z",
            "findings": {
              "test": 7,
              "code": 1
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-25T18:25:15Z",
            "findings": {
              "test": 5,
              "code": 0
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "changes-requested",
            "at": "2026-12-25T18:53:47Z",
            "findings": {
              "test": 3,
              "code": 0
            },
            "route": "on-the-spot"
          }
        ],
        "sized": "2026-12-25T02:51:48Z",
        "merged": "2026-12-25T20:27:39Z"
      },
      "group": "other",
      "order": 6
    },
    {
      "issue": 34,
      "title": "Group imports as the Commenting page sets out",
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "landed",
      "tracker": {
        "branch": null,
        "pr": {
          "number": 126,
          "state": "MERGED"
        }
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 7
    },
    {
      "issue": 75,
      "title": "staging.spartanlaboratories.org does not lead to the staging site",
      "state": "OPEN",
      "created": "2026-12-21",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 156,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "deployment",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "deployment",
      "run": null,
      "group": "other",
      "order": 8
    },
    {
      "issue": 130,
      "title": "Publish every repository's committed dashboards on the website",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [],
      "board": "130-publish-repository-boards/dashboard.html",
      "folder": "130-publish-repository-boards/",
      "branch": null,
      "system": "boards-publish",
      "step": "landed",
      "detail": "Landed in PR #141. Nothing is live under `/boards/` yet: the owner sets `SPACESHIP_BOARDS_MAX_MB` and starts the first publish by hand. #130 stays open until that publish is seen working on the live site.",
      "since": "2026-12-29T15:09:13Z",
      "updated": "2026-12-29T17:23:16Z",
      "qa": [
        {
          "note": "Changes requested, with 15 findings on the change as it stands at `001ecec`: eight in the tests and seven in the code, three of them minor. They touch eight of the twelve Rows. Copying the boards: uploads could go on after the upload step ran out of time; a copy whose record is damaged could not be removed, and the message named the wrong cause; and, minor, the GitHub token reached every step of the second job. Refusing copied files: a check that failed by itself read as nothing refused. The upload's target: a file whose size the site does not name counted as whole; no test for a file the site refuses to serve. The index: no test that its upload leaves the copies alone. Plan documents, minor: `HostileDocumentsTest` stands in the wrong test set. Keeping current: an answer of the site that broke off was read as a full one; no test for the control repository failing in a later round. The tests of the publish path: none of the action that gives the site's folders; none that the workflow's folder check and its two reports stay wired; none that hands one part's real output to the next; and, minor, the login check missed a step that takes every secret at once. Hosting space: a first publish without a limit could still send the index. The 237 tests the run lists, of the page maker, the workflows and the served API reference, all pass. One more fault came up while these were fixed and is none of the 15: a failing tool could make a repository look empty, which would have removed its copy; `a7ec561` fixes it. The plan was revised first where a finding needed it, and all 15 are fixed at `17523a5`.",
          "pass": 1,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T10:38:29Z",
          "findings": {
            "test": 8,
            "code": 7
          },
          "severity": {
            "minor": 3,
            "other": 12
          },
          "route": "re-plan-then-remediation",
          "report": "build/reports/tests/index.html"
        },
        {
          "pass": 2,
          "verdict": "changes-requested",
          "date": "2026-12-29",
          "at": "2026-12-29T12:01:13Z",
          "findings": {
            "test": 2,
            "code": 2
          },
          "severity": {
            "minor": 3,
            "other": 1
          },
          "route": "remediation",
          "report": "build/reports/tests/index.html",
          "note": "Changes requested, with four findings on the change as it stands at `17523a5`: two in the tests and two in the code, three of them minor. They touch five of the twelve Rows. The tests of the publish path and copying the boards: the test of whole runs has no run in which a repository is in trouble. Keeping current, both minor: no test holds the line that hands the input `resend` to the comparison, and a `git` call that fails could write a broken version id into the records, which would stop the next run. The index and the list of repositories, minor: in a start with `first-publish`, a `jq` that fails could begin the index's record anew over a good one, so a copy whose repository is off the list would stay public unnoticed. All 15 findings of Quality Review 1 are closed. The 262 tests the run lists all pass, and so does the build on GitHub. All four are fixed at `383a08d`, and so is a fault of the same kind in how a copy's own record is checked. The description of the input `first-publish` now says that without a size limit no copy is sent. The plan needed no new review."
        },
        {
          "pass": 3,
          "verdict": "approved",
          "date": "2026-12-29",
          "at": "2026-12-29T12:31:59Z",
          "findings": {
            "test": 0,
            "code": 0
          },
          "severity": {
            "minor": 0,
            "other": 0
          },
          "report": "build/reports/tests/index.html"
        }
      ],
      "qaMax": 3,
      "status": "landed",
      "fixOf": null,
      "landed": {
        "pr": 144,
        "merge": "02b6a7ff0f62129f2ac7bcb5c529919260566e44",
        "version": null,
        "date": "2026-12-29"
      },
      "reconciliation": {
        "state": "as-built",
        "landed": null,
        "total": null
      },
      "active": false,
      "systemName": "boards publish",
      "run": {
        "visits": [
          {
            "step": "interview",
            "label": "Interview · visit 1",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T02:15:33Z",
            "to": "2026-12-29T02:33:17Z",
            "ms": 1064000
          },
          {
            "step": "interview",
            "label": "Interview · visit 2",
            "family": "planning",
            "shade": 33,
            "from": "2026-12-29T02:47:58Z",
            "to": "2026-12-29T03:09:13Z",
            "ms": 1275000
          },
          {
            "step": "research",
            "label": "Research",
            "family": "planning",
            "shade": 67,
            "from": "2026-12-29T03:09:13Z",
            "to": "2026-12-29T06:38:12Z",
            "ms": 12539000
          },
          {
            "step": "plan",
            "label": "Plan",
            "family": "planning",
            "shade": 100,
            "from": "2026-12-29T06:38:12Z",
            "to": "2026-12-29T09:07:15Z",
            "ms": 8943000
          },
          {
            "step": "branch",
            "label": "Branch",
            "family": "build",
            "shade": 0,
            "from": "2026-12-29T09:07:15Z",
            "to": "2026-12-29T09:10:13Z",
            "ms": 178000
          },
          {
            "step": "implementation",
            "label": "Implementation",
            "family": "build",
            "shade": 100,
            "from": "2026-12-29T09:10:13Z",
            "to": "2026-12-29T10:25:20Z",
            "ms": 4507000
          },
          {
            "step": "qa",
            "label": "Quality Review 1",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T10:25:20Z",
            "to": "2026-12-29T10:38:29Z",
            "ms": 789000
          },
          {
            "step": "remediation",
            "label": "Resolution",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T10:38:29Z",
            "to": "2026-12-29T11:47:55Z",
            "ms": 4166000
          },
          {
            "step": "qa",
            "label": "Quality Review 2",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T11:47:55Z",
            "to": "2026-12-29T12:01:13Z",
            "ms": 798000
          },
          {
            "step": "remediation",
            "label": "Correction of Quality Review 2",
            "family": "checking",
            "shade": 100,
            "from": "2026-12-29T12:01:13Z",
            "to": "2026-12-29T12:20:10Z",
            "ms": 1137000
          },
          {
            "step": "qa",
            "label": "Quality Review 3",
            "family": "checking",
            "shade": 0,
            "from": "2026-12-29T12:20:10Z",
            "to": "2026-12-29T12:31:59Z",
            "ms": 709000
          },
          {
            "step": "document",
            "label": "Document",
            "family": "landing",
            "shade": 0,
            "from": "2026-12-29T12:31:59Z",
            "to": "2026-12-29T13:55:34Z",
            "ms": 5015000
          },
          {
            "step": "landing",
            "label": "Landing",
            "family": "landing",
            "shade": 50,
            "from": "2026-12-29T14:47:59Z",
            "to": "2026-12-29T14:48:33Z",
            "ms": 34000
          },
          {
            "step": "merge",
            "label": "Merge",
            "family": "landing",
            "shade": 100,
            "from": "2026-12-29T14:48:33Z",
            "to": "2026-12-29T17:21:46Z",
            "ms": 9193000
          }
        ],
        "activeMs": 50347000,
        "untimed": 1,
        "rows": 12,
        "asBuilt": {
          "amended": 7,
          "as-planned": 5
        },
        "qa": [
          {
            "pass": 1,
            "verdict": "changes-requested",
            "at": "2026-12-29T10:38:29Z",
            "findings": {
              "test": 8,
              "code": 7
            },
            "route": "re-plan-then-remediation"
          },
          {
            "pass": 2,
            "verdict": "changes-requested",
            "at": "2026-12-29T12:01:13Z",
            "findings": {
              "test": 2,
              "code": 2
            },
            "route": "remediation"
          },
          {
            "pass": 3,
            "verdict": "approved",
            "at": "2026-12-29T12:31:59Z",
            "findings": {
              "test": 0,
              "code": 0
            },
            "route": null
          }
        ],
        "sized": "2026-12-29T02:15:33Z",
        "merged": "2026-12-29T17:21:46Z"
      },
      "group": "other",
      "order": 9
    },
    {
      "issue": 146,
      "title": "Try the hosting account for the live boards' service",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [],
      "blocks": [
        {
          "issue": 147,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "deployment",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "deployment",
      "run": null,
      "group": "other",
      "order": 10
    },
    {
      "issue": 147,
      "title": "The live service: board documents written by the sender, read as files",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 90,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 146,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 155,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 148,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "live-service",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "live service",
      "run": null,
      "group": "other",
      "order": 11
    },
    {
      "issue": 148,
      "title": "Live boards at one address, in today's board pages",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 147,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 149,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 12
    },
    {
      "issue": 149,
      "title": "A page that tries the library's plain drawing on live data",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 91,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 148,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 150,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 13
    },
    {
      "issue": 150,
      "title": "The setting and the choosing of a drawing, and the look takes over",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 96,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 149,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 154,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 153,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 152,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 151,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 14
    },
    {
      "issue": 151,
      "title": "The look draws every board; today's board pages are removed",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 73,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 71,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 62,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 55,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 53,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 52,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 97,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 150,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 15
    },
    {
      "issue": 152,
      "title": "State boards drawn from their data",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 99,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 150,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 16
    },
    {
      "issue": 153,
      "title": "The web pages in Kotlin as a drawing of the live boards",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 101,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 150,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "drawings",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "drawings",
      "run": null,
      "group": "other",
      "order": 17
    },
    {
      "issue": 154,
      "title": "Compose as a drawing: the frame, and the tests of what a browser can run",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 29,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 150,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 157,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "board-view",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "board view",
      "run": null,
      "group": "other",
      "order": 18
    },
    {
      "issue": 155,
      "title": "A server of its own, with the service in Kotlin",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 147,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 156,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "server",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "server",
      "run": null,
      "group": "other",
      "order": 19
    },
    {
      "issue": 156,
      "title": "Accounts: administrators and developers see the whole of a live board",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 155,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 75,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "server",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "server",
      "run": null,
      "group": "other",
      "order": 20
    },
    {
      "issue": 157,
      "title": "SpartanUI as a drawing of the live boards",
      "state": "OPEN",
      "created": "2026-12-29",
      "parent": null,
      "waitsOn": [
        {
          "issue": 35,
          "repo": "SpartanLaboratories/.dashboards",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 154,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 131,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": "drawings",
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "drawings",
      "run": null,
      "group": "other",
      "order": 21
    }
  ],
  "roadmap": [
    {
      "issue": 12,
      "title": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
      "state": "OPEN",
      "board": "12-untracked-yarn-lock/dashboard.html",
      "items": [
        {
          "issue": 58,
          "title": "Commit the yarn lock file and fail the build when it is missing or stale",
          "state": "OPEN"
        },
        {
          "issue": 59,
          "title": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
          "state": "OPEN"
        },
        {
          "issue": 60,
          "title": "Store what the Gradle jobs download, and check that they build with every host out of reach",
          "state": "OPEN"
        }
      ]
    },
    {
      "issue": 131,
      "title": "Roadmap for live boards on the website",
      "state": "OPEN",
      "spans": "repositories",
      "board": "131-roadmap-live-boards/dashboard.html",
      "items": [
        {
          "issue": 157,
          "title": "SpartanUI as a drawing of the live boards",
          "state": "OPEN"
        },
        {
          "issue": 156,
          "title": "Accounts: administrators and developers see the whole of a live board",
          "state": "OPEN"
        },
        {
          "issue": 155,
          "title": "A server of its own, with the service in Kotlin",
          "state": "OPEN"
        },
        {
          "issue": 154,
          "title": "Compose as a drawing: the frame, and the tests of what a browser can run",
          "state": "OPEN"
        },
        {
          "issue": 29,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Compose web application",
          "state": "OPEN"
        },
        {
          "issue": 27,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Workspace view",
          "state": "OPEN"
        },
        {
          "issue": 26,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Board renderer: bars and marks",
          "state": "OPEN"
        },
        {
          "issue": 25,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Board renderer: containers, labels and controls",
          "state": "OPEN"
        },
        {
          "issue": 24,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Compose modules and the Theme",
          "state": "OPEN"
        },
        {
          "issue": 23,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The project site",
          "state": "OPEN"
        },
        {
          "issue": 108,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "title": "Conventions for a Compose Multiplatform module",
          "state": "OPEN"
        },
        {
          "issue": 103,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The boards' data rules and writers in Kotlin",
          "state": "OPEN"
        },
        {
          "issue": 102,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The state boards' Kotlin definition, and their drawing in the web pages in Kotlin",
          "state": "OPEN"
        },
        {
          "issue": 153,
          "title": "The web pages in Kotlin as a drawing of the live boards",
          "state": "OPEN"
        },
        {
          "issue": 101,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The web pages in Kotlin: a module that draws the look's markup, and its shell",
          "state": "OPEN"
        },
        {
          "issue": 21,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The issue and tracking boards in Kotlin: the remaining Tabs",
          "state": "OPEN"
        },
        {
          "issue": 20,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The issue and tracking boards in Kotlin: the board itself",
          "state": "OPEN"
        },
        {
          "issue": 19,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The org work board's Kotlin definition",
          "state": "OPEN"
        },
        {
          "issue": 18,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The repository work board's Kotlin definition",
          "state": "OPEN"
        },
        {
          "issue": 17,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "Board kinds, the board source and the workspace source",
          "state": "OPEN"
        },
        {
          "issue": 16,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "View state and browsing",
          "state": "OPEN"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Kotlin element model and palette",
          "state": "OPEN"
        },
        {
          "issue": 14,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The Gradle build",
          "state": "OPEN"
        },
        {
          "issue": 107,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "title": "Conventions for a program that runs in a browser",
          "state": "OPEN"
        },
        {
          "issue": 15,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "title": "The multiplatform library plugin",
          "state": "OPEN"
        },
        {
          "issue": 75,
          "title": "staging.spartanlaboratories.org does not lead to the staging site",
          "state": "OPEN"
        },
        {
          "issue": 100,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The boards' data rules, writers and public-form builder in `dashboards-js`",
          "state": "OPEN"
        },
        {
          "issue": 152,
          "title": "State boards drawn from their data",
          "state": "OPEN"
        },
        {
          "issue": 99,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The boards' look: state boards",
          "state": "OPEN"
        },
        {
          "issue": 98,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The kind `state-board`: the contract's additions and its JavaScript definition",
          "state": "OPEN"
        },
        {
          "issue": 151,
          "title": "The look draws every board; today's board pages are removed",
          "state": "OPEN"
        },
        {
          "issue": 97,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The boards' look: whole boards",
          "state": "OPEN"
        },
        {
          "issue": 150,
          "title": "The setting and the choosing of a drawing, and the look takes over",
          "state": "OPEN"
        },
        {
          "issue": 96,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The look as a drawing behind the seam, and its first release",
          "state": "OPEN"
        },
        {
          "issue": 95,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The board definitions read what is held back, and the number of open questions",
          "state": "OPEN"
        },
        {
          "issue": 94,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The boards' look: the upper part of a board",
          "state": "OPEN"
        },
        {
          "issue": 93,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The contract of a drawing, and a harness page that tries one",
          "state": "OPEN"
        },
        {
          "issue": 43,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "Add to the design: repositories keep their boards' data, not the drawn boards",
          "state": "OPEN"
        },
        {
          "issue": 149,
          "title": "A page that tries the library's plain drawing on live data",
          "state": "OPEN"
        },
        {
          "issue": 91,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The library in a browser: one file, the plain drawing, and a drawn board changed in place",
          "state": "OPEN"
        },
        {
          "issue": 148,
          "title": "Live boards at one address, in today's board pages",
          "state": "OPEN"
        },
        {
          "issue": 147,
          "title": "The live service: board documents written by the sender, read as files",
          "state": "OPEN"
        },
        {
          "issue": 90,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "The contract for a store at a web address: the index, the public forms of a board, and the form of a link",
          "state": "OPEN"
        },
        {
          "issue": 146,
          "title": "Try the hosting account for the live boards' service",
          "state": "OPEN"
        },
        {
          "issue": 13,
          "repo": "SpartanLaboratories/.dashboards",
          "title": "Module 1's first release",
          "state": "OPEN"
        }
      ]
    }
  ],
  "unscheduled": [
    {
      "issue": 142,
      "title": "Nine relative links in the plan documents of #7 and #8 lead nowhere",
      "labels": [],
      "created": "2026-12-29",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 139,
      "title": "The server's log lines carry the wrong year in the last days of some Decembers",
      "labels": [],
      "created": "2026-12-29",
      "system": "server"
    },
    {
      "issue": 137,
      "title": "Uploads accept any certificate the FTP server shows",
      "labels": [],
      "created": "2026-12-29",
      "system": "deployment"
    },
    {
      "issue": 135,
      "title": "Nothing checks where a staging or production upload landed",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-29",
      "system": "deployment"
    },
    {
      "issue": 134,
      "title": "An upload fails or loses a file when a path changes between a file and a folder",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-29",
      "system": "deployment"
    },
    {
      "issue": 132,
      "title": "Uploads can leave deleted files on the site when a folder with a matching name is deleted too",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-29",
      "system": "deployment"
    },
    {
      "issue": 130,
      "title": "Publish every repository's committed dashboards on the website",
      "labels": [
        "enhancement",
        "type: feature"
      ],
      "created": "2026-12-29",
      "system": "boards-publish"
    },
    {
      "issue": 124,
      "title": "No workflow builds the Docker image",
      "labels": [],
      "created": "2026-12-25",
      "system": "deployment"
    },
    {
      "issue": 118,
      "title": "The build framework's card on the organization's page",
      "labels": [],
      "created": "2026-12-25",
      "system": "shared"
    },
    {
      "issue": 95,
      "title": "No test covers the server's CORS origins, default headers or compression",
      "labels": [],
      "created": "2026-12-24",
      "system": "server"
    },
    {
      "issue": 94,
      "title": "The server answers Ktor's client errors with 500 and logs them as unhandled",
      "labels": [
        "type: bug"
      ],
      "created": "2026-12-24",
      "system": "server"
    },
    {
      "issue": 93,
      "title": "A deploy left waiting for production approval blocks the approval of every later deploy",
      "labels": [],
      "created": "2026-12-24",
      "system": "deployment"
    },
    {
      "issue": 76,
      "title": "The web module has no test source set",
      "labels": [],
      "created": "2026-12-21",
      "system": "web"
    },
    {
      "issue": 68,
      "title": "The header nav shrinks to a narrow strip on a phone",
      "labels": [],
      "created": "2026-12-20",
      "system": "web"
    },
    {
      "issue": 67,
      "title": "The contact card's email address runs off a narrow screen at larger text sizes",
      "labels": [],
      "created": "2026-12-20",
      "system": "web"
    },
    {
      "issue": 66,
      "title": "Two test classes sit outside the packages of the test sets",
      "labels": [],
      "created": "2026-12-20",
      "system": "shared"
    },
    {
      "issue": 65,
      "title": "The WebTools card describes three artifacts, but WebTools publishes five",
      "labels": [],
      "created": "2026-12-20",
      "system": "shared"
    },
    {
      "issue": 56,
      "title": "The documents give 90 days for a site rollback, but GitHub allows a re-run for 30",
      "labels": [],
      "created": "2026-12-13",
      "system": "deployment"
    },
    {
      "issue": 55,
      "title": "The staging, production and documents publish jobs have no time limit",
      "labels": [],
      "created": "2026-12-13",
      "system": "deployment"
    },
    {
      "issue": 54,
      "title": "Record the system type and adoption state of each system",
      "labels": [],
      "created": "2026-12-13",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 40,
      "title": "Workflow step tests each carry their own copy of the step runner",
      "labels": [],
      "created": "2026-11-23",
      "system": "deployment"
    },
    {
      "issue": 38,
      "title": "Documents publish resolves folders with realpath, unlike the deploy workflow's checks",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-22",
      "system": "deployment"
    },
    {
      "issue": 37,
      "title": "JVM tests run on JUnit 4, not JUnit 5",
      "labels": [],
      "created": "2026-11-22",
      "system": "server"
    },
    {
      "issue": 36,
      "title": "Staging target check accepts a staging folder that contains production or the documents folder",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-22",
      "system": "deployment"
    },
    {
      "issue": 35,
      "title": "Production target check compares folder strings, not resolved paths",
      "labels": [
        "type: bug"
      ],
      "created": "2026-11-22",
      "system": "deployment"
    }
  ],
  "issues": [
    {
      "issue": 7,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-09"
    },
    {
      "issue": 8,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-08",
      "closedAt": "2026-11-09"
    },
    {
      "issue": 9,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "closedAt": "2026-11-22"
    },
    {
      "issue": 12,
      "state": "OPEN",
      "created": "2026-11-09"
    },
    {
      "issue": 13,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "closedAt": "2026-12-20"
    },
    {
      "issue": 14,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-09",
      "closedAt": "2026-12-22"
    },
    {
      "issue": 32,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-24"
    },
    {
      "issue": 33,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-25"
    },
    {
      "issue": 34,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-11-21",
      "closedAt": "2026-12-26"
    },
    {
      "issue": 35,
      "state": "OPEN",
      "created": "2026-11-22"
    },
    {
      "issue": 36,
      "state": "OPEN",
      "created": "2026-11-22"
    },
    {
      "issue": 37,
      "state": "OPEN",
      "created": "2026-11-22"
    },
    {
      "issue": 38,
      "state": "OPEN",
      "created": "2026-11-22"
    },
    {
      "issue": 40,
      "state": "OPEN",
      "created": "2026-11-23"
    },
    {
      "issue": 54,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 55,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 56,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 58,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 59,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 60,
      "state": "OPEN",
      "created": "2026-12-13"
    },
    {
      "issue": 65,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 66,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 67,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 68,
      "state": "OPEN",
      "created": "2026-12-20"
    },
    {
      "issue": 75,
      "state": "OPEN",
      "created": "2026-12-21"
    },
    {
      "issue": 76,
      "state": "OPEN",
      "created": "2026-12-21"
    },
    {
      "issue": 93,
      "state": "OPEN",
      "created": "2026-12-24"
    },
    {
      "issue": 94,
      "state": "OPEN",
      "created": "2026-12-24"
    },
    {
      "issue": 95,
      "state": "OPEN",
      "created": "2026-12-24"
    },
    {
      "issue": 118,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 124,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 130,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 131,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 132,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 134,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 135,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 137,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 139,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 142,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 146,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 147,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 148,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 149,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 150,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 151,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 152,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 153,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 154,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 155,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 156,
      "state": "OPEN",
      "created": "2026-12-29"
    },
    {
      "issue": 157,
      "state": "OPEN",
      "created": "2026-12-29"
    }
  ]
}
);
