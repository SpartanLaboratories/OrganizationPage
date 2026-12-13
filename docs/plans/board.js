/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "generated": "2026-12-13T21:25:35Z",
  "asOf": "2026-12-13",
  "tree": {
    "ref": "docs/issue-12-locked-resilient-dependencies",
    "sha": "0760ce8"
  },
  "links": {
    "repoBoard": "../dashboards/index.html"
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
      "slug": "deployment",
      "name": "deployment",
      "slot": 4,
      "top": "deployment",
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
      "slug": "web",
      "name": "web",
      "slot": 3,
      "top": "web",
      "status": "built",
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
      "branch": "docs/issue-12-locked-resilient-dependencies",
      "system": null,
      "step": "document",
      "detail": "Document: 1 of 3 stages done; State boards current.",
      "since": "2026-12-13T21:05:13Z",
      "updated": "2026-12-13T21:19:15Z",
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
          "issue": null,
          "slug": "locked-npm-packages",
          "blockedBy": []
        },
        "units": [
          {
            "n": 1,
            "issue": null,
            "name": "Commit the yarn lock file and fail the build when it is missing or stale",
            "state": "todo"
          },
          {
            "n": 2,
            "issue": null,
            "name": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
            "state": "todo"
          },
          {
            "n": 3,
            "issue": null,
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
    }
  ],
  "roadmap": [
    {
      "issue": 12,
      "title": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
      "state": "OPEN",
      "board": "12-untracked-yarn-lock/dashboard.html",
      "items": []
    }
  ],
  "unscheduled": [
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
      "system": null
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
    },
    {
      "issue": 34,
      "title": "Group imports as the Commenting page sets out",
      "labels": [],
      "created": "2026-11-21",
      "system": null
    },
    {
      "issue": 33,
      "title": "Set a Java floor apart from the toolchain",
      "labels": [],
      "created": "2026-11-21",
      "system": null
    },
    {
      "issue": 32,
      "title": "Log the server's unhandled errors through kotlin-logging",
      "labels": [],
      "created": "2026-11-21",
      "system": "server"
    },
    {
      "issue": 14,
      "title": "Link the published boards from the site footer",
      "labels": [],
      "created": "2026-11-09",
      "system": "web"
    },
    {
      "issue": 13,
      "title": "Link other projects' API documentation from the project cards",
      "labels": [],
      "created": "2026-11-09",
      "system": null
    }
  ]
}
);
