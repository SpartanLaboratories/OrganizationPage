/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 12,
  "slug": "12-untracked-yarn-lock",
  "folder": "docs/plans/12-untracked-yarn-lock",
  "kind": "tracking",
  "title": "Untracked yarn lock",
  "issueTitle": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
  "function": "`./gradlew :web:jsBrowserDistribution` writes `kotlin-js-store/yarn.lock`, which is neither committed nor covered by `.gitignore`: every local Kotlin/JS build leaves the working tree dirty, the file can be swept into a commit by accident, and the npm dependencies the web build resolves are not locked from one build to the next. This work locks the web build's Kotlin/JS dependencies and keeps the CI and deploy builds working through an outage of the npm registry or Maven Central. Its architecture splits it into three units that land on main one after another: the committed lock file, with a build rule that fails on a missing or stale one; one definition through which the three jobs that run Gradle fetch first and try a failed download again; and a store of what those jobs download, saved only after their commands pass with every host out of reach. At the sign-off two things were added to the third: a job in front of the deploy build that fills main's stored packages first, and stored packages for pull requests.",
  "status": "planned",
  "sized": "2026-12-13T16:51:07Z",
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-12-locked-resilient-dependencies",
  "baseline": {
    "ref": "main",
    "sha": "e9ace6266f82565edbf5cb9094af332b1abd5f1c",
    "date": "2026-12-13"
  },
  "asBuilt": null,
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
    }
  ],
  "wip": {
    "step": "sub-issues",
    "since": "2026-12-13T22:36:34Z",
    "updated": "2026-12-13T22:36:59Z",
    "detail": "3 of 3 units filed as sub-issues; each unit's board appears when its run starts.",
    "steps": [
      "sizing",
      "interview",
      "research",
      "architecture",
      "document",
      "landing",
      "merge",
      "sub-issues",
      "implementation",
      "landed"
    ],
    "current": [],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "How much must \"survive an outage\" cover?",
        "options": [
          "What has been downloaded before: a build with unchanged dependencies passes however long the outage lasts",
          "That, plus brief refusals for anything new: a build that needs something new tries again for up to a few minutes",
          "Everything, always: any build passes during an outage of any length, through a second source for packages"
        ],
        "answer": "The second option: a build with unchanged dependencies passes however long the outage lasts, and a build that needs something new tries again for up to a few minutes. No second package source is added.",
        "asked": "2026-12-13T17:04:14Z",
        "answered": "2026-12-13T17:04:58Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [
      {
        "text": "Ending the attempts as soon as two failure reports are equal would give up on a plugin whose host refuses, because Gradle prints the same report for both.",
        "raised": "plan-stage",
        "ref": "architecture.md#62-the-gradle-job",
        "shownOpen": "2026-12-13T20:07:14Z",
        "resolved": "2026-12-13T20:00:04Z"
      }
    ],
    "event": {
      "name": "sub-issues-filed",
      "at": "2026-12-13T22:36:59Z",
      "note": "final: filing done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-13T16:51:07Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-13T16:51:07Z",
          "ended": "2026-12-13T17:04:14Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-13T16:51:07Z"
          },
          "detail": "The scope is the untracked Kotlin/JS lock file, and CI and deploy builds that survive npm registry and Maven Central outages.",
          "interview": [
            {
              "text": "How much must \"survive an outage\" cover?",
              "options": [
                "What has been downloaded before: a build with unchanged dependencies passes however long the outage lasts",
                "That, plus brief refusals for anything new: a build that needs something new tries again for up to a few minutes",
                "Everything, always: any build passes during an outage of any length, through a second source for packages"
              ],
              "answer": "The second option: a build with unchanged dependencies passes however long the outage lasts, and a build that needs something new tries again for up to a few minutes. No second package source is added.",
              "asked": "2026-12-13T17:04:14Z",
              "answered": "2026-12-13T17:04:58Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-13T17:04:58Z",
          "ended": "2026-12-13T17:07:54Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-13T17:04:58Z"
          },
          "detail": "Builds with unchanged dependencies must pass however long an outage lasts, and a build that needs something new tries again for up to a few minutes. No second package source is added.",
          "interview": [
            {
              "text": "How much must \"survive an outage\" cover?",
              "options": [
                "What has been downloaded before: a build with unchanged dependencies passes however long the outage lasts",
                "That, plus brief refusals for anything new: a build that needs something new tries again for up to a few minutes",
                "Everything, always: any build passes during an outage of any length, through a second source for packages"
              ],
              "answer": "The second option: a build with unchanged dependencies passes however long the outage lasts, and a build that needs something new tries again for up to a few minutes. No second package source is added.",
              "asked": "2026-12-13T17:04:14Z",
              "answered": "2026-12-13T17:04:58Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-13T17:07:54Z",
          "ended": "2026-12-13T18:54:55Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-13T17:55:46Z"
          },
          "detail": "All seven findings are committed; their claims are being checked against the sources, and the three build commands are being tried with every download host refused.",
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-13T17:07:54Z",
              "research": "2026-12-13T17:19:34Z",
              "verification": "2026-12-13T17:55:46Z",
              "complete": "2026-12-13T18:54:55Z"
            }
          },
          "questions": [
            {
              "question": "keeping-packages-between-runs",
              "rows": [],
              "findings": "research/keeping-packages-between-runs.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "which-entries-serve-which-job",
              "rows": [],
              "findings": "research/which-entries-serve-which-job.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "gradle-with-a-restored-home",
              "rows": [],
              "findings": "research/gradle-with-a-restored-home.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "npm-packages-without-the-registry",
              "rows": [],
              "findings": "research/npm-packages-without-the-registry.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "the-yarn-lock-file",
              "rows": [],
              "findings": "research/the-yarn-lock-file.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "trying-a-refused-download-again",
              "rows": [],
              "findings": "research/trying-a-refused-download-again.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            },
            {
              "question": "a-runner-without-the-registries",
              "rows": [],
              "findings": "research/a-runner-without-the-registries.md",
              "state": "complete",
              "started": "2026-12-13T17:19:34Z",
              "returned": "2026-12-13T17:38:33Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-12-13T18:54:55Z",
          "ended": "2026-12-13T20:08:46Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-13T20:07:14Z"
          },
          "detail": "The design holds against the code and the trial builds with three corrections: every failed download attempt is tried again whatever Gradle reports, each command of the check starts from a clean checkout, and a commit whose own build fails stores nothing.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-13T18:54:55Z",
                "finished": "2026-12-13T19:44:38Z",
                "report": "The draft splits the work into three units that land on main one after another: the committed lock file and its rule, one definition through which the three Gradle jobs fetch first and try again, and a store of what they download, checked with every host out of reach."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-13T19:44:38Z",
                "finished": "2026-12-13T20:07:14Z",
                "report": "The design holds against the code and the trial builds with three corrections: every failed download attempt is tried again whatever Gradle reports, each command of the check starts from a clean checkout, and a commit whose own build fails stores nothing.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-13T20:07:14Z"
              },
              {
                "id": "consequences",
                "state": "todo"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "The first run on main after a merge that brings a new dependency cannot read what the branch stored. What should happen there?",
              "options": [
                "Leave it: that build fetches online and tries again for a few minutes",
                "A job in front of the deploy build fills main's stored packages first",
                "Fill main's stored packages by hand before such a merge"
              ],
              "answer": "A job in front of the deploy build fills main's stored packages first.",
              "asked": "2026-12-13T20:08:46Z",
              "answered": "2026-12-13T20:27:12Z"
            },
            {
              "text": "A pull request's run for a branch that brings a new dependency cannot read what the branch stored. What should happen there?",
              "options": [
                "Leave it: the push run of the same commit is covered",
                "Run the dependencies workflow on pull requests as well",
                "Stop running the CI workflow twice for a branch with an open pull request"
              ],
              "answer": "Pull requests get stored packages as well.",
              "asked": "2026-12-13T20:08:46Z",
              "answered": "2026-12-13T20:27:12Z"
            },
            {
              "text": "Is the rest of the design right as it stands, with its three parts landing one by one on main?",
              "options": [
                "As it stands",
                "With changes",
                "The lock file and the retries only, without stored packages"
              ],
              "answer": "The design stands in three parts that land one by one on main.",
              "asked": "2026-12-13T20:08:46Z",
              "answered": "2026-12-13T20:27:12Z"
            }
          ]
        },
        {
          "since": "2026-12-13T20:27:12Z",
          "ended": "2026-12-13T21:05:13Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-13T20:27:12Z"
          },
          "detail": "The design stands in three parts that land one by one on main, with a job in front of the deploy build that fills main's stored packages and with stored packages for pull requests.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-13T18:54:55Z",
                "finished": "2026-12-13T19:44:38Z",
                "report": "The draft splits the work into three units that land on main one after another: the committed lock file and its rule, one definition through which the three Gradle jobs fetch first and try again, and a store of what they download, checked with every host out of reach."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-13T19:44:38Z",
                "finished": "2026-12-13T20:07:14Z",
                "report": "The design holds against the code and the trial builds with three corrections: every failed download attempt is tried again whatever Gradle reports, each command of the check starts from a clean checkout, and a commit whose own build fails stores nothing.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-13T20:07:14Z",
                "finished": "2026-12-13T20:27:12Z",
                "report": "The design stands in three parts that land one by one on main, with a job in front of the deploy build that fills main's stored packages and with stored packages for pull requests."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-13T20:27:12Z",
                "finished": "2026-12-13T21:05:13Z",
                "report": "The consequences are written: what each of the three parts changes for builds, deployments and pull requests, what it asks of later work here, and six follow-ups outside them."
              }
            ]
          }
        }
      ],
      "document": [
        {
          "since": "2026-12-13T21:05:13Z",
          "ended": "2026-12-13T22:09:25Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-13T22:02:07Z",
            "note": "3 of 3 stages done"
          },
          "detail": "Document: 3 of 3 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T21:08:35Z",
                "finished": "2026-12-13T21:18:42Z",
                "report": "Both documents are final: a few passages were corrected, the three parts are unchanged, and no open point is left."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T21:19:15Z",
                "finished": "2026-12-13T21:59:05Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T21:59:05Z",
                "finished": "2026-12-13T22:02:07Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "Run the API docs check of pull request 57 again, after Maven Central refused one of its downloads?",
              "answer": null,
              "asked": "2026-12-13T22:09:25Z",
              "answered": "2026-12-13T22:29:18Z"
            }
          ]
        },
        {
          "since": "2026-12-13T22:29:18Z",
          "ended": "2026-12-13T22:31:01Z",
          "endedBy": "landing",
          "to": "landing",
          "event": {
            "name": "resumed",
            "at": "2026-12-13T22:29:18Z"
          },
          "detail": "The API docs check of pull request 57 is run again once, and the plan lands when all four checks pass.",
          "document": {
            "tasks": [
              {
                "id": "reconcile-plan",
                "name": "Reconcile plan",
                "state": "done",
                "started": "2026-12-13T21:08:35Z",
                "finished": "2026-12-13T21:18:42Z",
                "report": "Both documents are final: a few passages were corrected, the three parts are unchanged, and no open point is left."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-13T21:19:15Z",
                "finished": "2026-12-13T21:59:05Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-13T21:59:05Z",
                "finished": "2026-12-13T22:02:07Z"
              }
            ]
          }
        }
      ],
      "landing": [
        {
          "since": "2026-12-13T22:31:01Z",
          "ended": "2026-12-13T22:31:14Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-13T22:31:01Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-13T22:31:14Z",
          "ended": "2026-12-13T22:36:34Z",
          "endedBy": "sub-issues-filed",
          "to": "sub-issues",
          "event": {
            "name": "landed",
            "at": "2026-12-13T22:34:15Z"
          },
          "detail": "The plan landed in PR #57; its units are filed next."
        }
      ]
    },
    "next": "locked-npm-packages",
    "qa": [],
    "qaMax": 3,
    "waitingOn": null,
    "resume": null,
    "blockers": {
      "waitsOn": [],
      "blocks": []
    },
    "landing": {
      "pr": 57,
      "merge": "31d62115156a868b780a6b466bff5c436d0bcdc9"
    },
    "waits": [
      {
        "step": "interview",
        "since": "2026-12-13T17:04:14Z",
        "ended": "2026-12-13T17:04:58Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-13T20:08:46Z",
        "ended": "2026-12-13T20:27:12Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-13T22:09:25Z",
        "ended": "2026-12-13T22:29:18Z",
        "by": "halted"
      }
    ],
    "architecture": null,
    "asked": [
      {
        "step": "architecture",
        "text": "The first run on main after a merge that brings a new dependency cannot read what the branch stored. What should happen there?",
        "options": [
          "Leave it: that build fetches online and tries again for a few minutes",
          "A job in front of the deploy build fills main's stored packages first",
          "Fill main's stored packages by hand before such a merge"
        ],
        "answer": "A job in front of the deploy build fills main's stored packages first.",
        "asked": "2026-12-13T20:08:46Z",
        "answered": "2026-12-13T20:27:12Z"
      },
      {
        "step": "architecture",
        "text": "A pull request's run for a branch that brings a new dependency cannot read what the branch stored. What should happen there?",
        "options": [
          "Leave it: the push run of the same commit is covered",
          "Run the dependencies workflow on pull requests as well",
          "Stop running the CI workflow twice for a branch with an open pull request"
        ],
        "answer": "Pull requests get stored packages as well.",
        "asked": "2026-12-13T20:08:46Z",
        "answered": "2026-12-13T20:27:12Z"
      },
      {
        "step": "architecture",
        "text": "Is the rest of the design right as it stands, with its three parts landing one by one on main?",
        "options": [
          "As it stands",
          "With changes",
          "The lock file and the retries only, without stored packages"
        ],
        "answer": "The design stands in three parts that land one by one on main.",
        "asked": "2026-12-13T20:08:46Z",
        "answered": "2026-12-13T20:27:12Z"
      },
      {
        "step": "document",
        "text": "Run the API docs check of pull request 57 again, after Maven Central refused one of its downloads?",
        "answer": null,
        "asked": "2026-12-13T22:09:25Z",
        "answered": "2026-12-13T22:29:18Z"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-13T21:08:35Z",
          "finished": "2026-12-13T21:18:42Z",
          "report": "Both documents are final: a few passages were corrected, the three parts are unchanged, and no open point is left."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-13T21:19:15Z",
          "finished": "2026-12-13T21:59:05Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-13T21:59:05Z",
          "finished": "2026-12-13T22:02:07Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-13",
      "ref": "research/README.md#verification-results",
      "note": "Seven questions and their findings files; 153 outside claims re-opened at their sources: 152 hold, none fails, one is unclear and nothing rests on it. Trial builds at e9ace62 behind a proxy that refused every host corrected six of the findings' conclusions: the two builds that failed right after a restore failed on a request to a registry, which Gradle makes once a stored set is more than a day old, and `--offline` with a committed lock file lets all three jobs pass on a set of any age. The units, with their gaps, come with the architecture."
    },
    {
      "column": "considered",
      "label": "Architecture signed off",
      "date": "2026-12-13",
      "ref": "architecture.md#11-decomposition",
      "note": "Three units in landing order, each with the options weighed in the architecture's alternatives and considerations. At the sign-off the third unit gained a job in front of the deploy build that fills main's stored packages first, and stored packages for pull requests; the rest stands as designed."
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-13",
      "ref": "architecture.md",
      "note": "Each unit's verdict rests on its section of the decomposition. The final architecture weighs every alternative in section 10, the front job's included, and states in section 12.1 the cases it leaves uncovered. The consequences are written: no published artifact moves, and six follow-ups lie outside the three units."
    }
  ],
  "trail": [
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (How much the builds must cover when npm or Maven Central is unreachable)"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research started: `keeping-packages-between-runs`, `which-entries-serve-which-job`, `gradle-with-a-restored-home`, `npm-packages-without-the-registry`, `the-yarn-lock-file`, `trying-a-refused-download-again`, `a-runner-without-the-registries`"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `keeping-packages-between-runs`",
      "ref": "research/keeping-packages-between-runs.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `which-entries-serve-which-job`",
      "ref": "research/which-entries-serve-which-job.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `gradle-with-a-restored-home`",
      "ref": "research/gradle-with-a-restored-home.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `npm-packages-without-the-registry`",
      "ref": "research/npm-packages-without-the-registry.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `the-yarn-lock-file`",
      "ref": "research/the-yarn-lock-file.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `trying-a-refused-download-again`",
      "ref": "research/trying-a-refused-download-again.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research returned: `a-runner-without-the-registries`",
      "ref": "research/a-runner-without-the-registries.md"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Verification started: 7 findings"
    },
    {
      "date": "2026-12-13",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The draft splits the work into three units that land on main one after another: the committed lock file and its rule, one definition through which the three Gradle jobs fetch first and try again, and a store of what they download, checked with every host out of reach."
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design holds against the code and the trial builds with three corrections: every failed download attempt is tried again whatever Gradle reports, each command of the check starts from a clean checkout, and a commit whose own build fails stores nothing."
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Open point resolved: Ending the attempts as soon as two failure reports are equal would give up on a plugin whose host refuses, because Gradle prints the same report for both.",
      "ref": "architecture.md#62-the-gradle-job"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (The design as a whole, and two cases in which a new dependency is not yet stored where a build can read it)"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-13",
      "column": "verdict",
      "label": "Planning branch `docs/issue-12-locked-resilient-dependencies` confirmed"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: 0 of 3 stages done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: 1 of 3 stages done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: State boards current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Document: every stage done"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (the go-ahead to run the API docs check of pull request 57 again)"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Resumed at the Document step"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-13",
      "column": "built",
      "label": "The plan landed in PR #57, merge 31d6211",
      "ref": "PR #57"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "1 of 3 units filed as sub-issues"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "2 of 3 units filed as sub-issues"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "3 of 3 units filed as sub-issues"
    },
    {
      "date": "2026-12-13",
      "column": "considered",
      "label": "3 of 3 units filed as sub-issues; filing done"
    }
  ],
  "rows": [
    {
      "id": "locked-npm-packages",
      "group": "Units",
      "name": "Commit the yarn lock file and fail the build when it is missing or stale",
      "system": "web",
      "where": "`kotlin-js-store/yarn.lock`, `.gitattributes`, the root `build.gradle.kts`, `workflow-checks`",
      "unit": {
        "n": 1,
        "slug": "locked-npm-packages",
        "title": "Commit the yarn lock file and fail the build when it is missing or stale",
        "blockedBy": [],
        "issue": 58
      },
      "gap": {
        "kind": "bug",
        "summary": "The Kotlin/JS build writes a lock file that nothing keeps. The repository holds no `kotlin-js-store`, no `.gitattributes` and no `.gitignore` rule for the file, and the root build file sets nothing for it, so the plugin's defaults apply: a stale lock file fails the build, but a missing one is written without a word. That written file is the untracked file of the issue, and the npm packages are not locked from one build to the next.",
        "evidence": [
          "`.gitignore:1-51` — no rule for `kotlin-js-store/yarn.lock`",
          "`build.gradle.kts:1-52` — no yarn lock setting, so a missing lock file is written silently",
          "`web/build.gradle.kts:30-38` — no npm package declared; the lock holds the Kotlin plugin's own build tools",
          "research README, question 5 — how the lock file should be kept so every build reads the same file"
        ],
        "source": "research/README.md",
        "link": "research/README.md#locking-the-npm-packages"
      },
      "options": [
        {
          "id": "commit-with-lock-rule",
          "name": "Commit `kotlin-js-store/yarn.lock` with an LF rule, and state in the root build file that a stale or missing lock file fails the build and nothing replaces it",
          "verdict": "accepted",
          "why": "It ends the untracked file and locks the npm packages on every machine; the one way to update the file is `kotlinUpgradeYarnLock`, which the failure names. The failing missing file is the one setting that is not a default, and it is what ends the untracked file.",
          "source": "architecture.md §6.1",
          "link": "architecture.md#61-the-lock-rule",
          "summary": "`kotlin-js-store/yarn.lock` is committed as `kotlinUpgradeYarnLock` writes it, a new `.gitattributes` holds `kotlin-js-store/**/yarn.lock text eol=lf`, and the root build file states three settings on the Kotlin plugin's yarn settings: a stale lock file fails the build, a missing one fails it too, and nothing replaces the file by itself."
        },
        {
          "id": "gitignore",
          "name": "Leave the lock file out with `.gitignore`",
          "verdict": "declined",
          "why": "The npm packages would stay unlocked, and the dependency store needs the file as the key of its npm part.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "npm-for-yarn",
          "name": "npm in yarn's place",
          "verdict": "declined",
          "why": "It is not the Kotlin plugin's default, and an open defect makes its lock depend on leftovers of earlier installs.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "lock-gradle-modules",
          "name": "Lock Gradle's modules too, with dependency locking or verification metadata",
          "verdict": "declined",
          "why": "Only npm packages are locked: the open range of `commons-lang3` stays open, a fill takes its newest release, and builds on a checked set keep the stored one until the next fill.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The repository holds `kotlin-js-store/yarn.lock`, as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          },
          {
            "text": "A new `.gitattributes` keeps the lock file on LF line endings in every checkout.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          },
          {
            "text": "A lock file that no longer matches fails the build with a message that names the task that updates it.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          },
          {
            "text": "A missing lock file fails the build in the same way.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          },
          {
            "text": "Nothing replaces the lock file by itself.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          },
          {
            "text": "Gating tests in `workflow-checks` hold the lock file, its line endings and the three settings.",
            "ref": "architecture.md#111-locked-npm-packages",
            "excerpt": {
              "ref": "architecture.md#111-locked-npm-packages",
              "heading": "11.1 `locked-npm-packages`",
              "paragraph": "Scope. Commit `kotlin-js-store/yarn.lock` as `./gradlew kotlinUpgradeYarnLock` writes it at the versions of today. Add `.gitattributes` with the LF rule for the file. State the lock rule in the root `build.gradle.kts`: a lock file that does not match fails the build, a missing one fails it too, and nothing replaces the file by itself. Say in the README how the file is updated: after a Kotlin update or a change to a declared npm package, run the task and commit the file. In `workflow-checks`, add gating tests that hold the rule: the lock file is there with LF endings only, `.gitattributes` …",
              "hash": "b30a2342d727"
            }
          }
        ],
        "defense": "One committed file and one build rule, with no workflow change. Committing the lock file ends the untracked file and locks the npm packages on every machine, where a `.gitignore` rule would leave them unlocked and take from the dependency store the key of its npm part. Of the three settings only the failing missing file is not a default; the other two are written out so that a change of defaults cannot undo them. The unit lands first because the other two install the npm packages under the committed file and key their stored copy by it.",
        "steps": [],
        "tests": [
          "Gating — the lock file is there with LF endings only, `.gitattributes` carries its rule, the root build file states the three settings, and neither `.gitignore` nor `.dockerignore` leaves the file out; the files these tests read become inputs of the module's test tasks",
          "Not automated — a clean checkout shows nothing in `git status` after `./gradlew :web:jsBrowserDistribution`; a build with a changed lock file fails at `kotlinStoreYarnLock`, names `kotlinUpgradeYarnLock` and leaves the committed file as it was, and a build without the file fails with the same message"
        ],
        "leaves": [
          "Every workflow: no job changes with this unit, and a refused download still fails a job as it does today (units 2 and 3)",
          "The stored copy of the npm packages, keyed by this file (unit 3)"
        ],
        "risks": [
          "The check comes after the install, so a lock file that no longer matches costs the requests to the registry before it fails the build",
          "A missing file is written by the build that fails for it: on that checkout the next build passes and `git status` shows the file; every job's checkout is fresh, so a job fails each time",
          "Once the file is committed, Dependabot alerts on the Kotlin plugin's build tools become possible; their remedy is a Kotlin update or a yarn resolution, and nothing opens a pull request for them"
        ],
        "source": "architecture.md §11.1, §6.1",
        "link": "architecture.md#111-locked-npm-packages"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #58; its run has not started. It starts first."
      }
    },
    {
      "id": "gradle-job",
      "group": "Units",
      "name": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
      "system": "deployment",
      "where": "`.github/actions/gradle-job/`, `ci.yml`, `deploy-spaceship.yml`, `workflow-checks`",
      "unit": {
        "n": 2,
        "slug": "gradle-job",
        "title": "Run the three Gradle jobs through one definition that fetches first and tries a failed download again",
        "blockedBy": [
          58
        ],
        "issue": 59
      },
      "gap": {
        "kind": "missing",
        "summary": "Each of the three jobs that run Gradle runs its command once, with nothing that tries a failed download again. Gradle gives up after three attempts within 3 seconds and yarn within 12, no step or job has a time limit, and of 80 CI runs nine failed, every one on a download: six on a `429` from Maven Central, two on a stored set older than a day, one on a `504` from the npm registry.",
        "evidence": [
          "`.github/workflows/ci.yml:33-34` — `./gradlew build :server:buildFatJar`, run once",
          "`.github/workflows/ci.yml:61-62` — `./gradlew dokkaGeneratePublicationHtml`, run once",
          "`.github/workflows/deploy-spaceship.yml:73-74` — `./gradlew check :web:jsBrowserDistribution`, run once",
          "research README, how the tools try again, and what the logs of 80 CI runs show"
        ],
        "source": "research/README.md",
        "link": "research/README.md#trying-again"
      },
      "options": [
        {
          "id": "composite-action",
          "name": "One composite action that restores, probes with `--offline`, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, and builds once",
          "verdict": "accepted",
          "why": "It rides out a refusal of a few minutes from any host, Node.js, yarn and the npm packages included, repeats no compile and no test, and is the form the repository already uses for steps several jobs share. Every failed attempt is tried again, whatever Gradle reports.",
          "source": "architecture.md §6.2",
          "link": "architecture.md#62-the-gradle-job",
          "summary": "`.github/actions/gradle-job` probes the job's command with `--offline`, asking no host, fetches what is missing with `--info` in up to four attempts, each with its own limit, and builds once with the switch the fetch settled; the job summary says how the job ran, and a warning marks a fetch that took more than one attempt."
        },
        {
          "id": "offline-in-commands",
          "name": "`--offline` written into the three commands",
          "verdict": "declined",
          "why": "Every build that needs something new would fail.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "offline-on-any-probe",
          "name": "Building offline whenever the probe passes, whatever was restored",
          "verdict": "declined",
          "why": "A set saved for other files has not passed this commit's commands: if it lacks something only the build asks for, the build fails although the hosts answer. An online run on such a set costs one dry run.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "tool-retries",
          "name": "Gradle's retry properties, the wrapper's own retries, repeating the build step, or running the job again",
          "verdict": "declined",
          "why": "Gradle's properties are internal and do nothing for yarn or the wrapper; the committed wrapper jar knows no retries, and a newer one makes `setup-gradle` ask `services.gradle.org` in every job; repeating the step or the job repeats compiling and tests.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "end-attempts-early",
          "name": "Ending the attempts early for a broken build",
          "verdict": "declined",
          "why": "Stopping when the probe and the attempt end with the same report gives up on a plugin whose host refuses, as Gradle prints the same text for both, and a list of download failures would have to follow Gradle's and yarn's wording. It saves about four minutes in a case none of the 80 runs shows.",
          "wins": "If runs that fail on a broken build became usual: a list of texts that are certainly no download can be added inside the definition.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "resolve-task",
          "name": "A Gradle task that resolves every configuration, in place of the dry run",
          "verdict": "declined",
          "why": "The dry run fetched the build's own files, file for file; such a task needs upkeep and misses what a plugin resolves on its own.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "commands-by-name",
          "name": "The three commands defined once, by name, inside the Gradle job",
          "verdict": "declined",
          "why": "Each workflow would show a name where it shows a command today, and the documents name the commands; a test holds the check's commands equal to the jobs' instead.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each of the three jobs that run Gradle runs its command of today through one composite action, `.github/actions/gradle-job`.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "The action finds out what is missing without asking a host.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "What is missing is fetched in up to four attempts, with pauses of 30, 60 and 90 seconds.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "The build runs once, after the fetch, so no compile and no test is repeated.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "Every attempt, each of the three Gradle steps and each of the three jobs has a time limit.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "The job summary says how the job ran.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          },
          {
            "text": "Integration tests run the action's script against a stand-in for `./gradlew`.",
            "ref": "architecture.md#112-gradle-job",
            "excerpt": {
              "ref": "architecture.md#112-gradle-job",
              "heading": "11.2 `gradle-job`",
              "paragraph": "Scope. Add the composite action `.github/actions/gradle-job`: it probes without asking a host, fetches what is missing in up to four attempts with pauses of 30, 60 and 90 seconds, bounds every attempt, builds once with the switch the fetch settled, and says in the job summary how it ran. Move the Gradle step of `build` and `docs` in `ci.yml` and of `build` in `deploy-spaceship.yml` onto it, each with its command as it is, and give each of those steps and jobs a time limit. Nothing is stored by this unit: `setup-gradle` keeps its own store, and no set is checked yet. In `workflow-checks`, add …",
              "hash": "4a0728510093"
            }
          }
        ],
        "defense": "One composite action beside `.github/actions/spaceship-deploy`, the form the repository already uses for steps several jobs share, with its logic in script files so that a test runs the script itself. It rides out a refusal of a few minutes from any download host and repeats no compile and no test, where the tools' own retries give up within seconds and do nothing for yarn or the wrapper. Each job keeps its command, and nothing is stored yet: the unit lands with `setup-gradle`'s own store in place and leaves `main` working.",
        "steps": [],
        "tests": [
          "Integration — the definition's script run against a stand-in for `./gradlew`: the order of probe, fetch and build, the four attempts and their pauses, the limit on an attempt, one build",
          "Gating — each of the three jobs runs its command of today through the definition; each such step and job has a time limit, the step's the smaller, and the attempts, pauses and limit fit inside it; `gradle.properties` keeps the configuration cache on",
          "Not automated — a run of `ci.yml` on the unit's branch shows the probe, the fetch and one build in both jobs' logs and how each ran in its summary, and a run of `OrganizationPage Deploy` with the change shows the same for its `build` and stages the site as before"
        ],
        "leaves": [
          "The restore, the checked set, the cut-off and the rows for a checked set (unit 3)",
          "The three older step tests keep their own copy of the step runner until #40 moves them onto the shared one this unit adds"
        ],
        "risks": [
          "A failure that is no download, such as a build script that does not compile, costs all four attempts, about five minutes instead of one; its message stands in the log after the first",
          "The probe adds one configuration of the build to every job",
          "The unit changes how the deploy workflow's `build` gets its dependencies, so the site staged at its landing is the evidence that what it builds is unchanged"
        ],
        "source": "architecture.md §11.2, §6.2",
        "link": "architecture.md#112-gradle-job"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #59; its run has not started. It starts once #58 has landed."
      }
    },
    {
      "id": "dependency-store",
      "group": "Units",
      "name": "Store what the Gradle jobs download, and check that they build with every host out of reach",
      "system": "deployment",
      "where": "`.github/actions/dependency-store/`, `.github/workflows/dependencies.yml`, the Gradle job, `workflow-checks`",
      "unit": {
        "n": 3,
        "slug": "dependency-store",
        "title": "Store what the Gradle jobs download, and check that they build with every host out of reach",
        "blockedBy": [
          58,
          59
        ],
        "issue": 60
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing the three jobs download is kept where they can rely on it. `setup-gradle` saves on the default branch only and `ci.yml` never runs there, so only the deploy build can save; it last did on 22 November and the repository holds no saved entry. yarn's packages are not stored at all, a stored set older than a day asks the hosts again, and nothing shows that a build passes with every host out of reach.",
        "evidence": [
          "`.github/workflows/ci.yml:3-7` — CI runs on pull requests and on pushes to every branch but `main`",
          "`.github/workflows/ci.yml:30-31`, `.github/workflows/deploy-spaceship.yml:70-71` — `setup-gradle` at its defaults",
          "research README, why two builds failed right after a restore, and which mechanism stores it"
        ],
        "source": "research/README.md",
        "link": "research/README.md#what-has-to-be-stored-and-what-fills-it"
      },
      "options": [
        {
          "id": "store-and-workflow",
          "name": "A store definition with a Gradle part and an npm part, and a dependencies workflow that alone saves, only after the three commands pass inside a cut-off from every host; with a job in front of the deploy build that fills main's stored packages first, and stored packages for pull requests",
          "verdict": "accepted",
          "why": "Every entry holds only what was downloaded and was checked with every host out of reach before it was saved; the daily run on main keeps the entries from expiring through an outage of any length. The job in front of the deploy build and the stored packages for pull requests were added at the sign-off, for the two cases the design had left to fetch online.",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-dependency-store",
          "summary": "`.github/actions/dependency-store` defines a Gradle part (the wrapper's distributions and the module store, keyed by every build file and the definition files, an older entry taken when no exact one exists) and an npm part (yarn's folder, keyed by the lock file alone); `.github/workflows/dependencies.yml` looks up, carries over or fetches from nothing, seals, checks inside the cut-off and saves, and the front job calls it before the deploy workflow's `build`."
        },
        {
          "id": "setup-gradle-store",
          "name": "`setup-gradle`'s own store",
          "verdict": "declined",
          "why": "It keeps an entry per job and commit, saves after a failed build and then not again for that commit, removes before a save what another job needs, and does not hold yarn's folder; in v6 the full store is proprietary.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "fill-every-key",
          "name": "A fill from nothing for every new key",
          "verdict": "declined",
          "why": "A comment in a build file would cost the whole download at the moment most exposed to a refusal (seven of the 62 jobs that started from nothing failed on one), and could not be done at all during an outage.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "one-or-three-entries",
          "name": "One entry for everything, or three",
          "verdict": "declined",
          "why": "One cannot serve: the npm part must not take an older entry and the Gradle part should. A third part for the distribution saves 144 MB of upload per change and costs every job a third restore.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "keys-by-format-number",
          "name": "Keys without the saving run's number, replaced by raising the format number",
          "verdict": "declined",
          "why": "That needs a commit and helps only commits that hold it, as a branch cut before keeps reading the old entry; with the run's number in the key a newer entry serves every branch that reads it.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "save-then-check",
          "name": "Saving first and checking in a second job",
          "verdict": "declined",
          "why": "An entry can be read from the moment it is saved and cannot be withdrawn, and a marker beside it that says it was checked doubles what every job restores.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "workflow-before-jobs",
          "name": "The dependencies workflow as a job in front of the three jobs",
          "verdict": "partial",
          "why": "Taken in part at the sign-off: a job in front of the deploy build fills main's stored packages first. As the architecture weighed it, in front of all three jobs, it was declined: in the deploy workflow a job that fails makes the jobs after it skip unless conditions are written around it, in the file the deployment rules guard most.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "block-hosts",
          "name": "A hosts file, a firewall rule, a proxy, or `--offline` alone as the proof that a build needs no host",
          "verdict": "declined",
          "why": "The first three block only what was listed, and the build asked eleven hosts, some only by redirect; the switch binds Gradle and yarn and nothing else.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "store-without-expiry",
          "name": "A store that does not expire: a release asset, a package, or packages committed to the repository",
          "verdict": "declined",
          "why": "A release asset or a package needs a write permission no job has and publishes other projects' packages to everyone; artifacts end after 90 days; committed packages stay in the history for good, and Gradle's store cannot be committed. After about 67 quiet days the first run needs the hosts once, and a person switches the timed run on again.",
          "wins": "If quiet spells of two months became usual, for instance when the work board moves out of this repository.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "keep-timed-run-on",
          "name": "Something that keeps the timed workflow switched on",
          "verdict": "declined",
          "why": "It needs `actions: write`, which also lets a job delete entries, or a commit, which would publish or deploy.",
          "wins": "If quiet spells of two months became usual.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "timed-run-every-branch",
          "name": "Let the timed run start the dependencies workflow on every branch that has entries",
          "verdict": "declined",
          "why": "It needs `actions: write` in the timed run's job, the permission that also deletes entries and cancels runs; a branch whose entries have expired fetches only what main's entry lacks.",
          "wins": "If branches lived for weeks with dependencies of their own, such as a release branch.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "main-after-merge-online",
          "name": "Leave the first run on main after a merge that brings something new to fetch online and try again",
          "verdict": "declined",
          "why": "Set aside at the sign-off for a job in front of the deploy build that fills main's stored packages first; left as designed, a longer outage would fail that build and stage nothing.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "main-filled-by-hand",
          "name": "Fill main's stored packages by hand before such a merge",
          "verdict": "declined",
          "why": "It runs a branch's build scripts with the right to write what production is built from.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "pull-request-left",
          "name": "Leave a pull request's run to the push run of the same commit",
          "verdict": "declined",
          "why": "Set aside at the sign-off for stored packages for pull requests; left as designed, a pull request's run would fail during an outage while the push run of the same commit passes.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "ci-once-per-branch",
          "name": "Stop running CI twice for a branch with an open pull request",
          "verdict": "declined",
          "why": "It changes when CI runs for every branch, which is no part of this work.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "push-run-in-place-of-front-job",
          "name": "A push run of the dependencies workflow on `main` in place of the front job",
          "verdict": "declined",
          "why": "`build` would run online on a set that is not checked, beside a fill that asks the hosts for the same at the same moment. Staging would start about ten minutes sooner and would not depend on the fill, but the requirements ask for the order the front job gives.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "push-run-beside-front-job",
          "name": "Such a push run beside the front job",
          "verdict": "declined",
          "why": "Two runs for one push, of which the second waits for the first and finds nothing left to do.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "front-job-for-ci",
          "name": "A front job for the two jobs of `ci.yml` as well",
          "verdict": "declined",
          "why": "They would wait about ten minutes for an exact entry in their first run after a change, where their own fetch asks only for what the older entry lacks and is done sooner, and a commit whose fill fails would have no CI result at all.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "build-after-failed-front-job",
          "name": "`build` going on after a front job that has failed",
          "verdict": "declined",
          "why": "GitHub skips `staging` and `production` all the same until they carry a condition too, and both stay as they are. A front job that reports success after a failed fill would let through a deployment its own `build` can do without the fill, at the price that a failed fill on `main` shows nowhere but in a warning.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "fill-steps-in-deploy-workflow",
          "name": "The filling steps written into the deploy workflow too",
          "verdict": "declined",
          "why": "Two places would save, and what holds for every entry would have to be held in both.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        },
        {
          "id": "deploy-on-workflow-run",
          "name": "The deploy workflow started by the end of the dependencies workflow (`workflow_run`)",
          "verdict": "declined",
          "why": "Such a run belongs to `main` whatever started it, and no list of paths can decide whether it starts.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-alternatives-considered"
        }
      ],
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One composite action, `.github/actions/dependency-store`, defines what is stored and under which key, as a Gradle part and an npm part.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "One workflow, \"OrganizationPage Dependencies\", is the only one that saves.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "A set is saved only after the commands of the three jobs have passed on it with every host out of reach.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "The three jobs build offline on a set that was checked for exactly the commit's build files.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "The three jobs only read the cache.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "`setup-gradle`'s own store is switched off in the three jobs.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "A job in front of the deploy workflow's `build` fills what is absent, so a deployment whose fill fails is not staged.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "A pull request's runs store and read entries of their own.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "A daily run on `main` reads the stored entries so that they do not expire.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          },
          {
            "text": "`docs/DEPLOYMENT.md` says what to do after sixty quiet days, when GitHub has switched the daily run off.",
            "ref": "architecture.md#113-dependency-store",
            "excerpt": {
              "ref": "architecture.md#113-dependency-store",
              "heading": "11.3 `dependency-store`",
              "paragraph": "Scope. Add the composite action `.github/actions/dependency-store`: the two parts with their folders, deciding files and keys, and the three operations. Add the workflow `.github/workflows/dependencies.yml`, \"OrganizationPage Dependencies\", with one job and a time limit on it: for a push to any branch but `main`, for a pull request, once a day on `main`, by hand and when it is called, it fills or carries over what is absent, seals, checks and saves; the timed run keeps `main`'s entries; a run by hand can refill; runs for one ref wait for one another. Put the front job in front of `build` in …",
              "hash": "bb600190d378"
            }
          }
        ],
        "defense": "One store definition and one workflow that alone saves, so every entry holds only what was downloaded and passed the three jobs' commands with every host out of reach before it was saved, and the daily run on `main` keeps the entries through an outage of any length. The front job stands in front of the deploy workflow's `build` with no condition, so `staging` and `production` stay as they are and still keep out of a deployment whose fill has failed. The unit lands last because it keys the npm part by unit 1's lock file and runs unit 2's definition for its check, and it is the one that shows the work done: the three commands passing on GitHub's runners with every host out of reach.",
        "steps": [],
        "tests": [
          "Gating — the store definition: one folder list per part for every operation, every Gradle build file and the definition files among the Gradle part's deciding files, the npm part keyed by the lock file alone with no older entry, `actions/cache` used nowhere else",
          "Gating — the three jobs: `setup-gradle`'s own store off, and cache access read-only on each job and on no workflow as a whole",
          "Gating — the dependencies workflow: its name and events, one job with a time limit and no condition, a group for each ref that cancels nothing, a token that only reads, nothing that deploys, a check that runs exactly the three jobs' commands inside the cut-off, a save only after the check",
          "Gating — the deploy workflow: the front job with no condition and no secret, the order of its jobs, no deciding file under `docs/`; and the committed wrapper jar is the one `setup-gradle` knows",
          "Integration — the cut-off, on Linux with `sudo` that asks no password and skipped elsewhere, and the Gradle job's rows for a checked set",
          "Not automated — on the unit's branch a run of the dependencies workflow fills both parts from nothing, passes the check and saves; the next runs of `ci.yml`, the pull request's included, build offline on an exact set; a run of `OrganizationPage Deploy` passes the front job before `build`, builds offline and stages the site as before"
        ],
        "leaves": [
          "No unit follows it; the cases the design leaves uncovered stand in the architecture's section 12.1, each with what follows and what to do"
        ],
        "risks": [
          "Nothing has run on a GitHub runner: the cut-off, the paths and the dry run's reach are shown there first by the unit's first run, before the rest of it is built on them",
          "Staging waits for the fill: a deployment that changes a deciding file waits about ten minutes, and a fill that fails, also for a command of `ci.yml` alone, stages nothing while production keeps the last approved site",
          "A red timed run tells one person, whoever last changed the schedule, so `main`'s entries can go missing unnoticed until a job fetches again",
          "After about 67 quiet days GitHub has switched the timed run off and the first run needs the hosts once; a person switches it on again, as `docs/DEPLOYMENT.md` will say",
          "A restored entry is used as it is: a poisoned one is replaced by a refill and read no more, and anything with write access on `main` can still put an entry there, as today",
          "The next wrapper update has to choose between `services.gradle.org` asked at every job's start and the check of the wrapper"
        ],
        "source": "architecture.md §11.3, §6.3, §12",
        "link": "architecture.md#113-dependency-store"
      },
      "asBuilt": {
        "state": "pending",
        "summary": "Filed as #60; its run has not started. It starts once #58 and #59 have landed."
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "No published artifact changes and no version moves. Every build installs the npm packages the committed lock file names and fails when that file is missing or stale, so a local JS build leaves the working tree clean. The three jobs that run Gradle keep their commands, try a failed download again and, once the store lands, build offline on a set checked with every host out of reach; a deployment gains a job in front of `build` that fills what is absent, and GitHub gains one workflow, \"OrganizationPage Dependencies\".",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "the repository publishes no library; the server jar, the `site` artifact and the Docker image stay what they are"
    },
    "downstream": [
      {
        "who": "Every build: on a developer's machine, in a job and in the Docker image",
        "kind": "system",
        "system": "web",
        "effect": "behaviour",
        "summary": "It installs the npm packages `kotlin-js-store/yarn.lock` names and fails when the file is missing or no longer matches, naming the task that updates it. A local JS build leaves the working tree clean, and no dependency is added.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The `site` artifact",
        "kind": "artifact",
        "system": "web",
        "effect": "behaviour",
        "summary": "Its script bundle is built with the npm packages the lock file names, so two builds of one commit use the same packages however far apart they are. Today each build takes the newest versions the declared ranges allow on that day.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "The three jobs that run Gradle",
        "kind": "system",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "They keep their commands. Each asks no download host when all it needs is stored and checked, tries a failed download again for a few minutes when something is missing, says in its summary how it ran, and has a time limit, where a job that hangs runs for six hours today.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Whoever runs the repository's deployments",
        "kind": "operator",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "A deployment gains a job in front of `build`. With no deciding file changed, `build` starts a runner's start and two look-ups later than today; with one changed, it waits for a fill of about ten minutes, and a fill that fails stages nothing while production keeps the last approved site. Staging, production, the approval between them, the `site` artifact and the way back to an earlier site stay as they are.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The repository's runs and cache on GitHub",
        "kind": "system",
        "system": "deployment",
        "effect": "additive",
        "summary": "One more workflow, \"OrganizationPage Dependencies\". A push to a branch with an open pull request starts four runs where it starts two, the added ones ending after a look-up when nothing new is to be stored; once a day a run on `main` builds and tests everything with every host out of reach. The cache, empty today, holds about 0.5 GB for `main`, and about 1 GB more for a while for a branch that brings something new and has an open pull request; `setup-gradle` stores nothing any more. Runners and cache stay within what a public repository has at no cost.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The tests of `workflow-checks`",
        "kind": "system",
        "system": "deployment",
        "effect": "additive",
        "summary": "They hold the settings of the lock rule, the two new actions, the workflows and the wrapper, and `./gradlew build` and `check` run them, so a change that breaks one fails CI and the deployment's `build`. They read the files as text, so a reformat of one can fail a test too.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The repository's documents",
        "kind": "artifact",
        "system": "deployment",
        "effect": "additive",
        "summary": "`README.md`, `docs/DEPLOYMENT.md` and `CHANGELOG.md` move with the units, and the state board of the `deployment` system gains the new systems.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Other repositories",
        "kind": "repository",
        "system": null,
        "effect": "none",
        "summary": "None: no other repository uses this one's modules, workflows, actions or stored entries.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever updates Kotlin or changes a declared npm package",
        "system": "web",
        "need": "required",
        "summary": "Run `./gradlew kotlinUpgradeYarnLock` and commit the lock file with the change; a stale one fails the build.",
        "link": "consequences.md#what-working-here-asks-for"
      },
      {
        "who": "Whoever changes the command of one of the three jobs, or adds a job that runs Gradle",
        "system": "deployment",
        "need": "required",
        "summary": "Change the command in the job and in the dependencies workflow's check, which a test holds equal; a new job uses the Gradle job, only reads the cache, and its command joins the check.",
        "link": "consequences.md#what-working-here-asks-for"
      },
      {
        "who": "Whoever adds a build file, for a new module or an included build",
        "system": "deployment",
        "need": "required",
        "summary": "The file joins the Gradle part's deciding files; a test fails until it does.",
        "link": "consequences.md#what-working-here-asks-for"
      },
      {
        "who": "Whoever updates the Gradle wrapper",
        "system": "deployment",
        "need": "required",
        "summary": "Its jar has to be one `setup-gradle` knows, or every job asks `services.gradle.org` at its start; a test fails until that is settled.",
        "link": "consequences.md#what-working-here-asks-for"
      },
      {
        "who": "Whoever runs the repository's deployments",
        "system": "deployment",
        "need": "required",
        "summary": "When a fill fails because a host is out of reach, \"Re-run failed jobs\" goes on from there; a red timed run names what failed, and a set that no longer passes takes a refill by hand; after two quiet months a person switches the timed workflow on again.",
        "link": "consequences.md#what-working-here-asks-for"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "name": "The time a site rollback is possible",
      "note": "`docs/DEPLOYMENT.md` says the `production` job of an earlier run can be run again for as long as its `site` artifact exists, 90 days, while GitHub allows it for 30 days after the first run. It holds with or without this work, and no issue tracks it yet."
    },
    {
      "name": "The next wrapper update",
      "note": "`setup-gradle` v5.0.2 knows the wrapper jars up to 9.5.0-milestone-3 and the build is at Gradle 9.8.0, so the next jar will be unknown to it: whoever updates the wrapper chooses between a host every job asks at its start and giving up the check of the wrapper."
    },
    {
      "name": "Alerts on the npm packages",
      "note": "Dependabot alerts can read the lock file once it is committed. The packages are the Kotlin plugin's build tools, so the remedy for an alert is a Kotlin update or a yarn resolution; nothing opens a pull request for one."
    },
    {
      "name": "Fewer attempts for a broken build script",
      "note": "Optional. A script that does not compile costs all four attempts, about five minutes instead of one; a list of messages that are certainly no failed download would end them early, and is worth adding if such runs become usual."
    },
    {
      "name": "A report to Gradle's project",
      "note": "Optional. For a plugin that is not stored, Gradle 9.8.0 prints the same text whether the host refused or was never asked; nothing in the design waits for a change there."
    },
    {
      "name": "Quiet spells of two months",
      "note": "If they become usual, something that keeps the timed run switched on is worth another look."
    }
  ],
  "documents": [
    {
      "label": "Issue #12",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/12",
      "note": "the report of the untracked lock file"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "seven questions and their findings, the logs of 80 CI runs, the trial builds behind a proxy that refused every host, and the verification results"
    },
    {
      "label": "Architecture",
      "path": "architecture.md",
      "note": "requirements, current state, the four systems, the alternatives considered, the three units and the risks, with the cases the design leaves uncovered"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "published artifacts, blast radius, what working here asks for, adoption, the sibling units, neighbouring issues and six follow-ups"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "Seven options of the dependency-store Row (store-without-expiry, keep-timed-run-on, timed-run-every-branch, main-after-merge-online, main-filled-by-hand, pull-request-left, ci-once-per-branch) linked headings of the architecture's section 13 that the final architecture no longer holds. Each now links section 10, Alternatives considered, where the final architecture weighs them, and names it as its source; the options' names, verdicts and reasons are unchanged.",
        "when": "2026-12-13T21:08:26Z"
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html"
  }
}
);
