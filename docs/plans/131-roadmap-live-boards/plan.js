/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 131,
  "slug": "131-roadmap-live-boards",
  "folder": "docs/plans/131-roadmap-live-boards",
  "kind": "tracking",
  "title": "Live boards on the website",
  "issueTitle": "Roadmap for live boards on the website",
  "function": "#130 puts copies of every repository's committed dashboards on the website. What comes after it has no agreed order, and its parts stand in more than one repository. This work makes one roadmap of them: live boards, which a small service feeds and the website's pages show within seconds; boards the website draws from their data; the move of the boards' scripts to the JavaScript library of SpartanLaboratories/.dashboards, and to Kotlin after it; one contract, so that the Compose or the SpartanUI application can draw the boards with no change to the data or the service; what these decisions change in the design of .dashboards, SpartanLaboratories/.dashboards#43 among it; the organization's work board, kept current as the other boards are; and, as the long-term goal, accounts. Its result is a design document: what each part needs from the others, what comes first, and the issues to file in each repository. It plans only and changes no code.",
  "status": "planned",
  "sized": "2026-12-29T03:30:11Z",
  "parent": null,
  "fixOf": null,
  "branch": "docs/issue-131-roadmap-live-boards",
  "baseline": {
    "ref": "main",
    "sha": "1a208f67adc8a33fe535d10adea899a0a33aab34",
    "date": "2026-12-29"
  },
  "asBuilt": null,
  "systems": [
    {
      "slug": "organizationpage",
      "name": "OrganizationPage",
      "slot": 0,
      "top": "OrganizationPage",
      "status": "built",
      "board": "docs/dashboards/index.html"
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
    },
    {
      "slug": "another-repository",
      "name": "Another repository",
      "slot": 0,
      "top": "Another repository",
      "status": "built",
      "board": null
    }
  ],
  "wip": {
    "step": "document",
    "since": "2026-12-29T20:54:03Z",
    "updated": "2026-12-29T21:19:14Z",
    "detail": "Document: 3 of 3 stages done; every stage done.",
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
    "current": [
      "built"
    ],
    "questions": [],
    "research": null,
    "interview": [
      {
        "text": "Before its work lands, does a public live board show the design too?",
        "options": [
          "No, only the steps, stages, review outcomes and the two counts",
          "Yes, the problem, the options weighed and the chosen design too"
        ],
        "answer": "No, only the steps, stages, review outcomes and the two counts. The design data must not be lost.",
        "asked": "2026-12-29T03:59:39Z",
        "answered": "2026-12-29T04:53:14Z"
      },
      {
        "text": "The JavaScript library does not have the boards' look yet. How should the first live boards appear?",
        "options": [
          "In the boards' look, drawn by the library",
          "Drawn plainly by the library at first",
          "The present board pages at first, the library later"
        ],
        "answer": "Each way as it becomes available: the present board pages first, then the library's plain drawing, then the boards' look drawn by the library. The plain drawing does not override the built boards.",
        "asked": "2026-12-29T03:59:39Z",
        "answered": "2026-12-29T04:53:14Z"
      },
      {
        "text": "The local board server (SpartanLaboratories/.dashboards#30): drop it, or keep it for the very end?",
        "options": [
          "Drop it",
          "Keep it for the very end"
        ],
        "answer": "Drop it.",
        "asked": "2026-12-29T03:59:39Z",
        "answered": "2026-12-29T04:53:14Z"
      }
    ],
    "plan": null,
    "stages": [],
    "remediation": null,
    "open": [],
    "event": {
      "name": "document",
      "at": "2026-12-29T21:19:14Z",
      "note": "3 of 3 stages done"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T03:30:11Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T03:30:11Z",
          "ended": "2026-12-29T03:59:39Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-29T03:30:11Z"
          },
          "detail": "A roadmap for live boards on the website, its parts standing in more than one repository. The planning starts with the questions the issue leaves open.",
          "interview": [
            {
              "text": "Before its work lands, does a public live board show the design too?",
              "options": [
                "No, only the steps, stages, review outcomes and the two counts",
                "Yes, the problem, the options weighed and the chosen design too"
              ],
              "answer": "No, only the steps, stages, review outcomes and the two counts. The design data must not be lost.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            },
            {
              "text": "The JavaScript library does not have the boards' look yet. How should the first live boards appear?",
              "options": [
                "In the boards' look, drawn by the library",
                "Drawn plainly by the library at first",
                "The present board pages at first, the library later"
              ],
              "answer": "Each way as it becomes available: the present board pages first, then the library's plain drawing, then the boards' look drawn by the library. The plain drawing does not override the built boards.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            },
            {
              "text": "The local board server (SpartanLaboratories/.dashboards#30): drop it, or keep it for the very end?",
              "options": [
                "Drop it",
                "Keep it for the very end"
              ],
              "answer": "Drop it.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-29T04:53:14Z",
          "ended": "2026-12-29T05:18:44Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-29T04:53:14Z"
          },
          "detail": "The three interview questions are answered, and the research questions are being written.",
          "interview": [
            {
              "text": "Before its work lands, does a public live board show the design too?",
              "options": [
                "No, only the steps, stages, review outcomes and the two counts",
                "Yes, the problem, the options weighed and the chosen design too"
              ],
              "answer": "No, only the steps, stages, review outcomes and the two counts. The design data must not be lost.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            },
            {
              "text": "The JavaScript library does not have the boards' look yet. How should the first live boards appear?",
              "options": [
                "In the boards' look, drawn by the library",
                "Drawn plainly by the library at first",
                "The present board pages at first, the library later"
              ],
              "answer": "Each way as it becomes available: the present board pages first, then the library's plain drawing, then the boards' look drawn by the library. The plain drawing does not override the built boards.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            },
            {
              "text": "The local board server (SpartanLaboratories/.dashboards#30): drop it, or keep it for the very end?",
              "options": [
                "Drop it",
                "Keep it for the very end"
              ],
              "answer": "Drop it.",
              "asked": "2026-12-29T03:59:39Z",
              "answered": "2026-12-29T04:53:14Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-29T05:18:44Z",
          "ended": "2026-12-29T06:06:46Z",
          "endedBy": "halted",
          "to": "research",
          "event": {
            "name": "verification-started",
            "at": "2026-12-29T06:06:46Z"
          },
          "detail": "Research: verifying 12 findings.",
          "research": {
            "phase": "verification",
            "drafted": 12,
            "since": {
              "planning": "2026-12-29T05:18:44Z",
              "research": "2026-12-29T05:18:30Z",
              "verification": "2026-12-29T06:06:46Z"
            }
          },
          "questions": [
            {
              "question": "node-hosting",
              "rows": [],
              "findings": "research/node-hosting.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:35:02Z"
            },
            {
              "question": "published-store",
              "rows": [],
              "findings": "research/published-store.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:30:32Z"
            },
            {
              "question": "write-interface",
              "rows": [],
              "findings": "research/write-interface.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:33:56Z"
            },
            {
              "question": "addresses",
              "rows": [],
              "findings": "research/addresses.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:27:42Z"
            },
            {
              "question": "library-releases",
              "rows": [],
              "findings": "research/library-releases.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:38:43Z"
            },
            {
              "question": "drawing-the-look",
              "rows": [],
              "findings": "research/drawing-the-look.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:33:48Z"
            },
            {
              "question": "saving-the-full-data",
              "rows": [],
              "findings": "research/saving-the-full-data.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:29:00Z"
            },
            {
              "question": "kotlin-in-the-browser",
              "rows": [],
              "findings": "research/kotlin-in-the-browser.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:38:20Z"
            },
            {
              "question": "public-version",
              "rows": [],
              "findings": "research/public-version.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:32:52Z"
            },
            {
              "question": "todays-pages-live",
              "rows": [],
              "findings": "research/todays-pages-live.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:35:02Z"
            },
            {
              "question": "state-boards-data",
              "rows": [],
              "findings": "research/state-boards-data.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:27:42Z"
            },
            {
              "question": "what-changes",
              "rows": [],
              "findings": "research/what-changes.md",
              "state": "verifying",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:26:02Z"
            }
          ],
          "held": true,
          "asked": [
            {
              "text": "Where should a running board's full data be kept until its work lands?",
              "options": [
                "In a new private repository that holds board data only",
                "On the work's own branch",
                "With a storage service"
              ],
              "answer": "In a new private repository that holds board data and nothing else, saved at each update.",
              "asked": "2026-12-29T06:06:46Z",
              "answered": "2026-12-29T16:17:10Z"
            },
            {
              "text": "The JavaScript library's first release holds nothing a web page can load. Add that before the release (SpartanLaboratories/.dashboards#13), or after it?",
              "options": [
                "Before the release, as a small issue of its own",
                "After the release"
              ],
              "answer": "After the release: the file for a browser comes in a release of its own.",
              "asked": "2026-12-29T06:06:46Z",
              "answered": "2026-12-29T16:17:10Z"
            },
            {
              "text": "When the Kotlin version takes over, in what form should the website show the boards?",
              "options": [
                "As normal web pages, written in Kotlin",
                "With the Compose web application",
                "Decide when the Kotlin work is near"
              ],
              "answer": "Web pages in Kotlin first, then Compose, then SpartanUI, each once it can run there. All three stand behind one seam, and one setting of the site says which is in use.",
              "asked": "2026-12-29T06:06:46Z",
              "answered": "2026-12-29T16:17:10Z"
            },
            {
              "text": "May a live board name the issues its own issue is tied to?",
              "options": [
                "Yes, their number, title and status, but not why something waits",
                "No, held back until the work lands"
              ],
              "answer": "Yes, their number, title and status, but not why one waits for another. An issue of a private repository is never named.",
              "asked": "2026-12-29T06:06:46Z",
              "answered": "2026-12-29T16:17:10Z"
            }
          ]
        },
        {
          "since": "2026-12-29T16:17:10Z",
          "ended": "2026-12-29T17:37:09Z",
          "endedBy": "researched",
          "to": "architecture",
          "event": {
            "name": "verification-started",
            "at": "2026-12-29T17:14:30Z"
          },
          "detail": "Research: verifying 13 findings.",
          "research": {
            "phase": "complete",
            "drafted": 12,
            "since": {
              "planning": "2026-12-29T05:18:44Z",
              "research": "2026-12-29T16:52:28Z",
              "verification": "2026-12-29T17:14:30Z",
              "complete": "2026-12-29T17:37:09Z"
            }
          },
          "questions": [
            {
              "question": "node-hosting",
              "rows": [],
              "findings": "research/node-hosting.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:35:02Z"
            },
            {
              "question": "published-store",
              "rows": [],
              "findings": "research/published-store.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:30:32Z"
            },
            {
              "question": "write-interface",
              "rows": [],
              "findings": "research/write-interface.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:33:56Z"
            },
            {
              "question": "addresses",
              "rows": [],
              "findings": "research/addresses.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:27:42Z"
            },
            {
              "question": "library-releases",
              "rows": [],
              "findings": "research/library-releases.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:38:43Z"
            },
            {
              "question": "drawing-the-look",
              "rows": [],
              "findings": "research/drawing-the-look.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:33:48Z"
            },
            {
              "question": "saving-the-full-data",
              "rows": [],
              "findings": "research/saving-the-full-data.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:29:00Z"
            },
            {
              "question": "kotlin-in-the-browser",
              "rows": [],
              "findings": "research/kotlin-in-the-browser.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:38:20Z"
            },
            {
              "question": "public-version",
              "rows": [],
              "findings": "research/public-version.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:32:52Z"
            },
            {
              "question": "todays-pages-live",
              "rows": [],
              "findings": "research/todays-pages-live.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:35:02Z"
            },
            {
              "question": "state-boards-data",
              "rows": [],
              "findings": "research/state-boards-data.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:27:42Z"
            },
            {
              "question": "what-changes",
              "rows": [],
              "findings": "research/what-changes.md",
              "state": "complete",
              "started": "2026-12-29T05:18:30Z",
              "returned": "2026-12-29T05:26:02Z"
            },
            {
              "question": "one-seam-for-the-drawings",
              "rows": [],
              "findings": "research/one-seam-for-the-drawings.md",
              "state": "complete",
              "started": "2026-12-29T16:52:28Z",
              "returned": "2026-12-29T17:14:26Z"
            }
          ]
        }
      ],
      "architecture": [
        {
          "since": "2026-12-29T17:37:09Z",
          "ended": "2026-12-29T19:53:55Z",
          "endedBy": "halted",
          "to": "architecture",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T19:53:50Z"
          },
          "detail": "The design holds, with 45 units in three repositories and no circle among their 72 links, after the check added three missing needs, split one unit in two and gave SpartanUI a unit of its own.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T17:37:09Z",
                "finished": "2026-12-29T18:24:14Z",
                "report": "The design is drafted: each board has one address for its whole life, the three Kotlin drawings and the look in JavaScript stand behind one seam, and the units stand in four repositories with their needs and their order."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T18:24:14Z",
                "finished": "2026-12-29T19:53:50Z",
                "report": "The design holds, with 45 units in three repositories and no circle among their 72 links, after the check added three missing needs, split one unit in two and gave SpartanUI a unit of its own.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "current",
                "started": "2026-12-29T19:53:50Z"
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
              "text": "Does the design stand, with its list of 45 units and the changes to eight more issues?",
              "answer": "Yes: approved as proposed, with all its 45 units.",
              "asked": "2026-12-29T19:53:55Z",
              "answered": "2026-12-29T20:14:37Z"
            },
            {
              "text": "When do releases of .dashboards become unchangeable?",
              "options": [
                "Before the first release",
                "After the first release, and before the file for a browser",
                "Not at all"
              ],
              "answer": "After the first release, and before the file for a browser.",
              "asked": "2026-12-29T19:53:55Z",
              "answered": "2026-12-29T20:14:37Z"
            },
            {
              "text": "May the website get its Kotlin drawings before the desktop application is finished?",
              "options": [
                "Each is released for the website as soon as it is built",
                "Both wait for issues 31 and 32 as filed",
                "The Kotlin library is released earlier, and the web pages in Kotlin take its version"
              ],
              "answer": "Yes: each is released for the website as soon as it is built.",
              "asked": "2026-12-29T19:53:55Z",
              "answered": "2026-12-29T20:14:37Z"
            }
          ]
        },
        {
          "since": "2026-12-29T20:14:37Z",
          "ended": "2026-12-29T20:54:03Z",
          "endedBy": "plan-accepted",
          "to": "document",
          "event": {
            "name": "architecture-signed-off",
            "at": "2026-12-29T20:14:38Z"
          },
          "detail": "The design is approved as proposed, with all its 45 units, and both open questions are answered as recommended.",
          "architecture": {
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T17:37:09Z",
                "finished": "2026-12-29T18:24:14Z",
                "report": "The design is drafted: each board has one address for its whole life, the three Kotlin drawings and the look in JavaScript stand behind one seam, and the units stand in four repositories with their needs and their order."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T18:24:14Z",
                "finished": "2026-12-29T19:53:50Z",
                "report": "The design holds, with 45 units in three repositories and no circle among their 72 links, after the check added three missing needs, split one unit in two and gave SpartanUI a unit of its own.",
                "result": "accepted"
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T19:53:50Z",
                "finished": "2026-12-29T20:14:38Z",
                "report": "The design is approved as proposed, with all its 45 units, and both open questions are answered as recommended."
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T20:14:38Z",
                "finished": "2026-12-29T20:54:03Z",
                "report": "The two answers are written into the design, no call is open, and what the 45 units change around them is recorded."
              }
            ]
          }
        }
      ]
    },
    "next": "hosting-trials",
    "qa": [],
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
        "since": "2026-12-29T03:59:39Z",
        "ended": "2026-12-29T04:53:14Z",
        "by": "halted"
      },
      {
        "step": "research",
        "since": "2026-12-29T06:06:46Z",
        "ended": "2026-12-29T16:17:10Z",
        "by": "halted"
      },
      {
        "step": "architecture",
        "since": "2026-12-29T19:53:55Z",
        "ended": "2026-12-29T20:14:37Z",
        "by": "halted"
      }
    ],
    "asked": [
      {
        "step": "research",
        "text": "Where should a running board's full data be kept until its work lands?",
        "options": [
          "In a new private repository that holds board data only",
          "On the work's own branch",
          "With a storage service"
        ],
        "answer": "In a new private repository that holds board data and nothing else, saved at each update.",
        "asked": "2026-12-29T06:06:46Z",
        "answered": "2026-12-29T16:17:10Z"
      },
      {
        "step": "research",
        "text": "The JavaScript library's first release holds nothing a web page can load. Add that before the release (SpartanLaboratories/.dashboards#13), or after it?",
        "options": [
          "Before the release, as a small issue of its own",
          "After the release"
        ],
        "answer": "After the release: the file for a browser comes in a release of its own.",
        "asked": "2026-12-29T06:06:46Z",
        "answered": "2026-12-29T16:17:10Z"
      },
      {
        "step": "research",
        "text": "When the Kotlin version takes over, in what form should the website show the boards?",
        "options": [
          "As normal web pages, written in Kotlin",
          "With the Compose web application",
          "Decide when the Kotlin work is near"
        ],
        "answer": "Web pages in Kotlin first, then Compose, then SpartanUI, each once it can run there. All three stand behind one seam, and one setting of the site says which is in use.",
        "asked": "2026-12-29T06:06:46Z",
        "answered": "2026-12-29T16:17:10Z"
      },
      {
        "step": "research",
        "text": "May a live board name the issues its own issue is tied to?",
        "options": [
          "Yes, their number, title and status, but not why something waits",
          "No, held back until the work lands"
        ],
        "answer": "Yes, their number, title and status, but not why one waits for another. An issue of a private repository is never named.",
        "asked": "2026-12-29T06:06:46Z",
        "answered": "2026-12-29T16:17:10Z"
      },
      {
        "step": "architecture",
        "text": "Does the design stand, with its list of 45 units and the changes to eight more issues?",
        "answer": "Yes: approved as proposed, with all its 45 units.",
        "asked": "2026-12-29T19:53:55Z",
        "answered": "2026-12-29T20:14:37Z"
      },
      {
        "step": "architecture",
        "text": "When do releases of .dashboards become unchangeable?",
        "options": [
          "Before the first release",
          "After the first release, and before the file for a browser",
          "Not at all"
        ],
        "answer": "After the first release, and before the file for a browser.",
        "asked": "2026-12-29T19:53:55Z",
        "answered": "2026-12-29T20:14:37Z"
      },
      {
        "step": "architecture",
        "text": "May the website get its Kotlin drawings before the desktop application is finished?",
        "options": [
          "Each is released for the website as soon as it is built",
          "Both wait for issues 31 and 32 as filed",
          "The Kotlin library is released earlier, and the web pages in Kotlin take its version"
        ],
        "answer": "Yes: each is released for the website as soon as it is built.",
        "asked": "2026-12-29T19:53:55Z",
        "answered": "2026-12-29T20:14:37Z"
      }
    ],
    "architecture": null,
    "document": {
      "tasks": [
        {
          "id": "reconcile-plan",
          "name": "Reconcile plan",
          "state": "done",
          "started": "2026-12-29T20:56:40Z",
          "finished": "2026-12-29T21:14:32Z"
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T21:00:25Z",
          "finished": "2026-12-29T21:11:43Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T21:11:43Z",
          "finished": "2026-12-29T21:19:14Z"
        }
      ]
    }
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-29",
      "ref": "research/README.md",
      "note": "Thirteen questions, each with its findings file. Of 202 claims about outside sources, 193 hold, four are corrected and five cannot be settled from here; no approach rests on a claim that did not hold. Every topic has its approach. Trials are still needed on the hosting account, on GitHub, in other browsers and on a phone, and of the Kotlin drawings. The units come with the architecture."
    },
    {
      "column": "considered",
      "label": "Design approved",
      "date": "2026-12-29",
      "ref": "architecture.md#9-alternatives-considered",
      "note": "The 45 units stand in three repositories: 27 have no issue yet, and 18 are issues that exist. Seventeen alternatives to the design were weighed, four of them on the two calls that were answered with the approval."
    },
    {
      "column": "verdict",
      "label": "Architecture final",
      "date": "2026-12-29",
      "ref": "architecture.md",
      "note": "Every unit has its verdict and its place in one order over the three repositories. No call is open. Releases of `.dashboards` become unchangeable after the first release and before the file for a browser, and each Kotlin drawing is released for the website as soon as it is built."
    }
  ],
  "trail": [
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Sized; the interview starts"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Halted at the interview: waiting on you (the answers to three interview questions)"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Resumed at the interview"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research planning: 0 questions drafted"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research planning: 12 questions drafted"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research started: `node-hosting`, `published-store`, `write-interface`, `addresses`, `library-releases`, `drawing-the-look`, `saving-the-full-data`, `kotlin-in-the-browser`, `public-version`, `todays-pages-live`, `state-boards-data`, `what-changes`"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `what-changes`",
      "ref": "research/what-changes.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `state-boards-data`",
      "ref": "research/state-boards-data.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `addresses`",
      "ref": "research/addresses.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `saving-the-full-data`",
      "ref": "research/saving-the-full-data.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `published-store`",
      "ref": "research/published-store.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `public-version`",
      "ref": "research/public-version.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `drawing-the-look`",
      "ref": "research/drawing-the-look.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `write-interface`",
      "ref": "research/write-interface.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `todays-pages-live`",
      "ref": "research/todays-pages-live.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `node-hosting`",
      "ref": "research/node-hosting.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `kotlin-in-the-browser`",
      "ref": "research/kotlin-in-the-browser.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `library-releases`",
      "ref": "research/library-releases.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Verification started: 12 findings"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Halted at research: waiting on you (the answers to four questions the research raised)"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Resumed at research"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research started: `one-seam-for-the-drawings`"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `one-seam-for-the-drawings`",
      "ref": "research/one-seam-for-the-drawings.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Verification started: 13 findings"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research verified; the architecture next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-29",
      "column": "considered",
      "label": "Architecture stage: check/accept · write: done — The design is drafted: each board has one address for its whole life, the three Kotlin drawings and the look in JavaScript stand behind one seam, and the units stand in four repositories with their needs and their order."
    },
    {
      "date": "2026-12-29",
      "column": "considered",
      "label": "Architecture stage: report · check/accept: accepted — The design holds, with 45 units in three repositories and no circle among their 72 links, after the check added three missing needs, split one unit in two and gave SpartanUI a unit of its own."
    },
    {
      "date": "2026-12-29",
      "column": "considered",
      "label": "Halted at the architecture: waiting on you (the sign-off of the design, with the answers to two questions)"
    },
    {
      "date": "2026-12-29",
      "column": "considered",
      "label": "Resumed at the architecture"
    },
    {
      "date": "2026-12-29",
      "column": "considered",
      "label": "Architecture signed off",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Architecture final, with its units",
      "ref": "architecture.md"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Planning branch `docs/issue-131-roadmap-live-boards` confirmed"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan, State boards in parallel"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile plan, Document commit in parallel"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Document commit current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: every stage done"
    }
  ],
  "rows": [
    {
      "id": "js-first-release",
      "group": "Under way",
      "name": "The JavaScript library's first release",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js`, README, CHANGELOG",
      "unit": {
        "n": 1,
        "slug": "js-first-release",
        "issue": "SpartanLaboratories/.dashboards#13",
        "title": "Module 1's first release",
        "blockedBy": [],
        "after": [],
        "prior": "in-progress",
        "reading": {
          "status": "complete",
          "step": "document",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-20"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The JavaScript library has no release. Its version is a snapshot, and nothing outside its repository can take it yet.",
        "evidence": [
          "`.dashboards` `dashboards-js/package.json:3` at `1d84956` — the version is `0.1.0-SNAPSHOT`",
          "`research/library-releases.md` — there was no release on 29 December 2026"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed: the file for Node.js alone, released as `0.1.0`",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The library's file for Node.js, released."
        },
        {
          "id": "browser-file-first",
          "name": "A file for a browser in the first release",
          "verdict": "declined",
          "why": "It would hold that release back, and nothing of the website needs it so early.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "in-progress",
        "summary": "SpartanLaboratories/.dashboards#13's run has started; it is not merged yet."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#13 is built as filed, with a file for Node.js alone.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          }
        ],
        "defense": "A release that is under way and stays as it is. The website does not take it, so nothing is added to it. `browser-file` needs it, and three more units come after it in order alone.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the file for a browser, to `browser-file`"
        ],
        "risks": [
          "Releases can still be changed when it is made. A release whose file went wrong can be deleted and made again as `0.1.0`."
        ],
        "source": "architecture.md §10, unit 1",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "hosting-trials",
      "group": "Live boards, in today's pages",
      "name": "Trials on the hosting account",
      "system": "deployment",
      "where": "OrganizationPage · a trial program, a workflow started by hand, its record",
      "unit": {
        "n": 2,
        "slug": "hosting-trials",
        "blockedBy": [],
        "after": []
      },
      "gap": {
        "kind": "risk",
        "summary": "Nobody has tried what the hosting account can run. The host may stop an application or run several copies of it, and its firewall may turn away a `PUT`, a compressed body or a large JSON body.",
        "evidence": [
          "`research/node-hosting.md` — the account has not been tried; the stock rules of common firewalls refuse `PUT` and a `Content-Encoding` header",
          "`research/published-store.md` — the host sends no `Cache-Control`, and sent a JSON file of 1 MB uncompressed"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "trials-first",
          "name": "The trials come first, on the staging name, and their record picks Node.js or PHP, the form of a write and what serves the data",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The trials cover files, renames, headers, compression and a restart by upload, and a write is also sent from where the sender runs."
        },
        {
          "id": "one-path-on-the-site",
          "name": "The service under a path of the main site",
          "verdict": "declined",
          "why": "A path of the main site cannot be handed on to another server, so the later move would take the whole site with it or change an address.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "What the hosting account can carry is tried before anything depends on it.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The record of the trials says whether the service runs as Node.js or as PHP.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The record also names the form of a write that gets through.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "A week of running begins here and goes on beside the next units.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "Nothing has been tried on the hosting account, and the service, its data and its deployment all rest on it. One trial program and its record settle what the account can carry before the service is written.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "If no form of write gets through, with PHP either, live boards wait for `own-server`, and the order of those two units comes back as a question.",
          "It cannot run before the two host names, their certificates and the Node.js application for staging are set up by hand."
        ],
        "source": "architecture.md §10, unit 2",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "store-contract",
      "group": "Live boards, in today's pages",
      "name": "The contract of a store at a web address",
      "system": "another-repository",
      "where": ".dashboards · `contract/`",
      "unit": {
        "n": 3,
        "slug": "store-contract",
        "blockedBy": [],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The library's contract describes boards on a machine's disk only. Its index wants a place on disk for every board and document, its revision has no order, and nothing in it says that a part of a board is held back.",
        "evidence": [
          "`.dashboards` `contract/schema/board-index/1.schema.json:117-121` at `1d84956` — a board has to name its `html` page, a `file://` address",
          "`.dashboards` `contract/schema/board-index/1.schema.json:141-144` at `1d84956` — a document has to name its `file`",
          "`.dashboards` `contract/schema/board-index/1.schema.json:45-49` at `1d84956` — a revision is a SHA-256",
          "`research/public-version.md` — today's pages and the library accept a trimmed board and then say untrue things, such as \"0 of 10 units landed\""
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "closed-schemas",
          "name": "The index changed for a web address, and a closed schema for each public form, in the same data form as the whole board",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The public forms of all four boards, the form of a link, and the rule that relates a key to a copy's address, each held by fixtures."
        },
        {
          "id": "own-smaller-form",
          "name": "A smaller public form of its own",
          "verdict": "declined",
          "why": "Every board would need a second definition, in two languages.",
          "wins": "the public board were to differ in more than what it leaves out",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "left-out-without-a-mark",
          "name": "The rest left out, with no mark that it is held back",
          "verdict": "declined",
          "why": "A reader would then state untrue things, such as \"No rows yet\", where data is held back.",
          "source": "research/public-version.md",
          "link": "research/public-version.md#recommendation-for-this-repository"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`board-index/1` also describes a store at a web address.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Each of the four boards gets a public form, as a closed schema.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The contract says what `heldBack` and `openQuestions` mean.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Links between boards get one form.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The service, the pages and whoever sends the updates have to hold to one form of the data, so the contract changes before any of them is built. It waits for nothing. It may change under its present major while it is Experimental.",
        "steps": [],
        "tests": [
          "Pairs of fixtures for each public form, and fixtures for the form of a link"
        ],
        "leaves": [
          "the write interface, to `live-service`"
        ],
        "risks": [
          "SpartanLaboratories/.dashboards#88 changes the same schema: a document's key may hold 160 characters, and four real boards have longer ones. Until that limit is raised, no index can list such a board and it cannot be live."
        ],
        "source": "architecture.md §10, unit 3",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "live-service",
      "group": "Live boards, in today's pages",
      "name": "The live service",
      "system": "organizationpage",
      "where": "OrganizationPage · `live-service`, `shared`, the deployment workflow and the upload action, `workflow-checks`, the deployment rules",
      "unit": {
        "n": 4,
        "slug": "live-service",
        "blockedBy": [
          {
            "unit": 2
          },
          {
            "unit": 3
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing can take a board's update while its work runs. The site is one static artifact, and only `docs/` and `/boards/` may reach it without staging and approval, by a push and by the boards workflow.",
        "evidence": [
          "`CLAUDE.md:30-37` — two publications skip staging, \"and nothing else\"",
          "`.github/workflows/deploy-spaceship.yml:66-86` — the deployment builds one artifact, the site's",
          "`.github/actions/spaceship-deploy/action.yml:66-69` — the upload refuses a folder with no `index.html`",
          "`shared/build.gradle.kts:8-16` — `shared` already compiles for the JVM and for Node.js"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "kotlin-writes-only",
          "name": "A service in Kotlin for Node.js that takes writes only; the web server answers the readers",
          "verdict": "accepted",
          "source": "architecture.md §6.1",
          "link": "architecture.md#61-the-systems",
          "summary": "It checks the sender's token and the counter, and renames each document into place beside an index."
        },
        {
          "id": "answers-readers-too",
          "name": "The service answers the readers too",
          "verdict": "declined",
          "why": "Every reader would wait for an application that the host may stop.",
          "wins": "the application could not write where the web server serves",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "an-upload-each-update",
          "name": "No service: an upload for each update",
          "verdict": "declined",
          "why": "It cannot refuse an older document, and its password can write the whole site.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "plain-javascript",
          "name": "A plain JavaScript service",
          "verdict": "declined",
          "why": "It is the smallest program now, but would be written again in Kotlin at the move, with a second toolchain to test it.",
          "wins": "the hosting does not run the compiled one",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "ended-boards-removed",
          "name": "Ended boards removed from the service",
          "verdict": "declined",
          "why": "The hand-over, given-up work and the desktop applications each need a board's last document.",
          "wins": "every reader were a page of the site",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A write is applied only if its counter is greater than the stored one.",
            "ref": "architecture.md#61-the-systems",
            "excerpt": {
              "ref": "architecture.md#61-the-systems",
              "heading": "6.1 The systems",
              "paragraph": "What stands where.",
              "hash": "271c634a0971"
            }
          },
          {
            "text": "The service never reads a board.",
            "ref": "architecture.md#61-the-systems",
            "excerpt": {
              "ref": "architecture.md#61-the-systems",
              "heading": "6.1 The systems",
              "paragraph": "What stands where.",
              "hash": "271c634a0971"
            }
          },
          {
            "text": "Its working part is written in Kotlin and compiled for Node.js.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          },
          {
            "text": "Its code goes through staging and approval, as an artifact of its own.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "It goes live only after the week of running has shown nothing against it.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "One small service with one task: it keeps the newer of two writes and stores files, which the web server hands out. A stopped application then holds back no reader. Its working part is in Kotlin, so the later server runs the same code.",
        "steps": [],
        "tests": [
          "The table of cases that every implementation of the write interface passes",
          "Two processes writing one document"
        ],
        "leaves": [
          "judging and trimming a board, which stays with the sender"
        ],
        "risks": [
          "Board data skips staging, so a fault of the sender shows on the live site at once. The closed list of what may show, and its check, stand before every write.",
          "If the hosting takes only PHP, or does not run the compiled program as it runs a plain one, a small plain program is written and thrown away at the move.",
          "The write interface changes only together with the sender, which is kept outside these repositories."
        ],
        "source": "architecture.md §10, unit 4",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "live-pages",
      "group": "Live boards, in today's pages",
      "name": "Live boards at one address, in today's pages",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view`, `web`, `links.js` in `board-pages`, the staging marking, `workflow-checks`",
      "unit": {
        "n": 5,
        "slug": "live-pages",
        "blockedBy": [
          {
            "unit": 4
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "No page of the website shows a board while its work runs. Today's board pages follow new data only from a disk or from the machine itself, and a copied board's link to work that has not landed leads to GitHub.",
        "evidence": [
          "`research/todays-pages-live.md` — a board page counts as live only when it is opened as a file or on the machine itself",
          "`board-pages/src/main/resources/site/links.js:13-37` — a link to what no copy holds leads to GitHub",
          "`.github/workflows/publish-boards.yml:11-19` — a landing in another repository reaches its copy with a timer, which GitHub runs late or leaves out"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-address-that-asks",
          "name": "One address for a board's whole life, `/view/`, whose page asks for the index every few seconds and shows today's three pages through one script",
          "verdict": "accepted",
          "source": "architecture.md §6.2",
          "link": "architecture.md#62-a-boards-life",
          "summary": "The board follows its work within seconds, and the address leads to the committed copy once that copy is there."
        },
        {
          "id": "updates-pushed",
          "name": "Updates pushed to the page",
          "verdict": "declined",
          "why": "A connection for every reader in a running application, and the asking page is still needed when one drops.",
          "wins": "a second mattered; it can be added on a later server",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "laid-over-the-copy",
          "name": "Live data laid over the committed copy",
          "verdict": "declined",
          "why": "A new issue has no copy, and a copied page carries the whole plan.",
          "wins": "every board had a copy from its first day",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "behind-the-seam",
          "name": "Today's pages behind the seam of the drawings",
          "verdict": "declined",
          "why": "They need a wrapping that serves nothing else.",
          "wins": "they were to stay",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A board keeps one address, `/view/`, for its whole life.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          },
          {
            "text": "Today's three board pages draw it first, driven by one script that is thrown away later.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "The parts of the page that stay are written apart, in a module of their own.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Once the committed copy is there, the address leads to it.",
            "ref": "architecture.md#62-a-boards-life",
            "excerpt": {
              "ref": "architecture.md#62-a-boards-life",
              "heading": "6.2 A board's life",
              "paragraph": "A work board does not land. `/view/?repo=…` is a repository's work board, and `/view/` the organization's. Each is live while anything under it runs, and is drawn from its copy otherwise. · The copy is current when its `record.json` lists the board's data file with the hash that the index gives for the landed document, and lists the board's page. The page learns this without loading the board. In a repository whose landings do not start the publish, that can take hours. The address shows the landed board from the service until then. · An old board is found by its number in three places, in …",
              "hash": "746b1d95c25e"
            }
          }
        ],
        "defense": "Today's pages have the boards' look already, so live boards arrive as soon as the service stands, with nothing of the seam waited for. What later drawings need of the page is written apart and stays.",
        "steps": [],
        "tests": [
          "A check that each inner name the script uses is still there"
        ],
        "leaves": [
          "sound and progress notes, which stay on a developer's own computer"
        ],
        "risks": [
          "Today's pages offer no interface. A newer page is taken only when a check finds every inner name the script uses.",
          "The organization's board holds 1 MB and takes up to 2.7 seconds to redraw on a slow phone, so it is redrawn at most once in some seconds, and not while hidden.",
          "That a page imports what a Kotlin/JS module gives, with no bundler, is not yet tried. If it fails, those parts start as a plain JavaScript module.",
          "Where a repository's landings do not start the publish, the hand-over to the copy can take hours."
        ],
        "source": "architecture.md §10, unit 5",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "browser-file",
      "group": "The plain drawing, tried on live data",
      "name": "The library's file for a browser",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js`",
      "unit": {
        "n": 6,
        "slug": "browser-file",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#13"
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "No web page can load the library. Its one file is made for Node.js, and its entry exports neither the plain drawing nor a version.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/index.js:16-57` at `1d84956` — the exports are the elements, the kinds and the checks; no drawing and no version",
          "`.dashboards` `dashboards-js/src/preview/script.js:4` at `1d84956` — the plain drawing's page imports `node:crypto`",
          "`research/library-releases.md` — GitHub's immutable releases are off in `.dashboards`, and cover only releases published after the switch"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "unchangeable-before-this-release",
          "name": "One ES module in a release of its own, with releases made unchangeable after the first release and before this one",
          "verdict": "accepted",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions",
          "summary": "The module holds the plain drawing as a public function, a drawn board changed in place, its version and the schemas it reads."
        },
        {
          "id": "unchangeable-before-the-first",
          "name": "Releases made unchangeable before the library's first release",
          "verdict": "declined",
          "why": "The first release, which the website does not take, could then not be made again as `0.1.0` if its file went wrong.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered",
          "wins": "the website took the file of the first release"
        },
        {
          "id": "never-unchangeable",
          "name": "Releases never made unchangeable",
          "verdict": "declined",
          "why": "What the website takes would stay open to a later change, and so would the releases other readers take.",
          "wins": "every drawing were committed, and nobody else took a release",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A release after the first adds one ES module that a browser loads.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          },
          {
            "text": "That release is made with GitHub's immutable releases switched on.",
            "ref": "architecture.md#75-what-a-person-does-by-hand",
            "excerpt": {
              "ref": "architecture.md#75-what-a-person-does-by-hand",
              "heading": "7.5 What a person does by hand",
              "paragraph": "",
              "hash": "aa9e960b14d0"
            }
          },
          {
            "text": "A change in the data changes the drawn board in place.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "A release of its own, so that the first release is not held back by a file nothing needs yet. Releases can no longer be changed by then, so everything the website takes is protected.",
        "steps": [],
        "tests": [
          "A test in a browser"
        ],
        "leaves": [
          "the look, to `look-drawing`"
        ],
        "risks": [
          "Immutable releases are switched on by hand, with administrator rights to the repository, once `js-first-release` is out and before this release.",
          "From this release on, a mistake in a release is mended by the next version."
        ],
        "source": "architecture.md §10, unit 6",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "trial-page",
      "group": "The plain drawing, tried on live data",
      "name": "The page that tries the plain drawing",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view` (`try/`), `drawings/`, `web`, `workflow-checks`",
      "unit": {
        "n": 7,
        "slug": "trial-page",
        "blockedBy": [
          {
            "unit": 5
          },
          {
            "unit": 6
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The library has never drawn live data in front of a reader. The website holds no file of it, and has no way to take a release and check it.",
        "evidence": [
          "`research/what-changes.md` — no test set and no workflow of `.dashboards` loads the library in a browser",
          "`web/build.gradle.kts:55-65` — the site's artifact takes one other build's output today, the API reference"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "own-public-page",
          "name": "A page of its own at `/try/dashboards-js/`, open to everyone, linked from nowhere and kept out of search engines",
          "verdict": "accepted",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing",
          "summary": "It reads the same public data as a board's page and stands on the same lasting parts."
        },
        {
          "id": "plain-behind-the-seam",
          "name": "The plain drawing behind the seam of the drawings",
          "verdict": "declined",
          "why": "It needs a wrapping that serves nothing else.",
          "wins": "it were to stay",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "staging-alone",
          "name": "A page on staging alone",
          "verdict": "declined",
          "why": "What is staged is exactly what goes live, and a page that stood on staging alone would break that rule.",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The plain drawing stands on live data at a page of its own.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "It replaces no board.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          },
          {
            "text": "The page is open to everyone and linked from nowhere.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          }
        ],
        "defense": "The plain drawing meets live data where no board depends on it. What it shows decides whether the look may take a board over, and whether the element tree still has to change.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the setting and the choice of a drawing, to `look-takeover`"
        ],
        "risks": [
          "Four open flaws of the plain drawing's page show here: SpartanLaboratories/.dashboards#77, SpartanLaboratories/.dashboards#78, SpartanLaboratories/.dashboards#79 and SpartanLaboratories/.dashboards#89. The look does not share them.",
          "Firefox, Safari, a real phone and a screen reader have not been tried. If one behaves otherwise than Chrome did, the unit that takes over waits."
        ],
        "source": "architecture.md §10, unit 7",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "design-revision",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The revision of the library's design",
      "system": "another-repository",
      "where": ".dashboards · its design documents",
      "unit": {
        "n": 8,
        "slug": "design-revision",
        "issue": "SpartanLaboratories/.dashboards#43",
        "title": "Add to the design: repositories keep their boards' data, not the drawn boards",
        "blockedBy": [],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-23"
        }
      },
      "gap": {
        "kind": "debt",
        "summary": "The library's design no longer says what is to be built. It has a local server, no JavaScript target for its Kotlin code, no website as a reader, and no step that takes the drawn boards out of the repositories.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:583` at `1d84956` — the local server is one of its systems",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:401-402` at `1d84956` — no Kotlin/JS target, so a reader such as the website's front end is not served",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:389-390` at `1d84956` — no retirement of the HTML boards",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:413` at `1d84956` — no public site over the organization's own boards"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-revision",
          "name": "One revision of the whole design under this issue, which also answers when and how the drawn boards leave the repositories",
          "verdict": "accepted",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-the-revision-of-the-librarys-design",
          "summary": "The replaced version of the design is kept, and the library's first release does not wait for the new one."
        },
        {
          "id": "drawn-boards-now",
          "name": "The drawn boards taken out within this roadmap",
          "verdict": "declined",
          "why": "Closed boards would be left with no look of their own.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#43; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One revision brings the library's design in line with this one.",
            "ref": "architecture.md#73-the-revision-of-the-librarys-design",
            "excerpt": {
              "ref": "architecture.md#73-the-revision-of-the-librarys-design",
              "heading": "7.3 The revision of the library's design",
              "paragraph": "One revision, under `.dashboards` issue 43, with the replaced version kept under `superseded/`. The library's first release does not wait for it. Until it lands, a unit that the two documents describe differently follows this one. The unit numbers in this table, 1 to 32, are that design's own, not those of section 10.",
              "hash": "4ce60ad5bd57"
            }
          },
          {
            "text": "It says when and how the drawn boards leave the repositories.",
            "ref": "architecture.md#74-what-repositories-keep",
            "excerpt": {
              "ref": "architecture.md#74-what-repositories-keep",
              "heading": "7.4 What repositories keep",
              "paragraph": "Issue 43 asks when and how the drawn boards leave the repositories. They leave after this roadmap: one change in each repository, once every kind of board is drawn from its data. Until then every committed page stays, and a closed board needs it until its repository accepts a drawing.",
              "hash": "c9a8aa9c2855"
            }
          },
          {
            "text": "It changes documents only.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "Documents only, and it waits for nothing. The library's first release does not wait for it, but the Kotlin units do: they are built from this design.",
        "steps": [],
        "tests": [],
        "leaves": [
          "taking the drawn boards out: one change in each repository, after this roadmap"
        ],
        "risks": [
          "`gradle-build`, and with it every unit in Kotlin there, waits for it."
        ],
        "source": "architecture.md §10, unit 8",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "drawing-contract",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The contract of a drawing",
      "system": "another-repository",
      "where": ".dashboards · `contract/`",
      "unit": {
        "n": 9,
        "slug": "drawing-contract",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/.dashboards#43",
          {
            "unit": 3
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing says what a drawing is given, what it gives back and what it must meet. Each way of drawing a board would have to be fitted to the website by itself.",
        "evidence": [
          "`.dashboards` `contract/README.md` at `1d84956` — the contract holds the elements, the tokens and the index, and nothing on a drawing in a page",
          "`research/one-seam-for-the-drawings.md` — a Kotlin/JS and a Kotlin/Wasm program met one contract, in an element and in a frame"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-function-from-a-folder",
          "name": "One contract in the library: a folder with a manifest and one function, mounted in an element of the page or in the body of a frame",
          "verdict": "accepted",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing",
          "summary": "Only texts, numbers, truth values and functions cross between the page and a drawing, and the contract holds no type of any language."
        },
        {
          "id": "each-a-page",
          "name": "Each drawing a page of its own, and the setting chooses which one an address shows",
          "verdict": "declined",
          "why": "Each would repeat how the data is followed, the live mark and the hand-over, and a change of the setting would change the address or need a rule of the web server.",
          "wins": "drawings shared nothing",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "all-in-a-frame",
          "name": "Every drawing in a frame",
          "verdict": "declined",
          "why": "A board of 91 printed pages then printed as one.",
          "wins": "no drawing made HTML",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "contract-in-the-website",
          "name": "The contract in the website's repository",
          "verdict": "declined",
          "why": "Drawings are built and tested in the library, which must not depend on the website.",
          "wins": "the website built the drawings",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The contract of a drawing stands in `contract/`, in the library's repository.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "Only texts, numbers, truth values and functions cross between the page and a drawing.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "One harness page tries every drawing the same way.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          }
        ],
        "defense": "It stands in the library because drawings are built and tested there, and the library must not depend on the website. One harness page tries every drawing the same way. It is on no path to the first live pages.",
        "steps": [],
        "tests": [
          "The harness page over the fixture store, with a small drawing that proves it"
        ],
        "leaves": [
          "the setting, and what stands in for a drawing, to `look-takeover`"
        ],
        "risks": [
          "A drawing may need something from the page that the contract does not give. A member is then added, which the tier Experimental allows."
        ],
        "source": "architecture.md §10, unit 9",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "look-first-part",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The look of a board's upper part",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js/src/look/`",
      "unit": {
        "n": 10,
        "slug": "look-first-part",
        "blockedBy": [],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The library draws boards plainly. The look its boards are known by stands only in the pages' own templates, and the design brings it into the library after those templates have moved there.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:1359` at `1d84956` — F4, the renderer of the templates' look, waits for F3, the move of the templates",
          "`research/drawing-the-look.md` — a board's upper part takes 14 of the 31 kinds of element, 213 of 1,358 rules of style and 98 of 465 functions"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "text-and-one-stylesheet",
          "name": "Pure drawing to text with one stylesheet from the contract's tokens, begun now",
          "verdict": "accepted",
          "source": "research/drawing-the-look.md",
          "link": "research/drawing-the-look.md#recommendation-for-this-repository",
          "summary": "14 of the 31 kinds of element, with the plain drawing left plain beside it."
        },
        {
          "id": "a-ui-library",
          "name": "A UI library in the one file",
          "verdict": "declined",
          "why": "The drawers would be rewritten in its templates, and code of others would ride in the file.",
          "source": "research/drawing-the-look.md",
          "link": "research/drawing-the-look.md#recommendation-for-this-repository"
        },
        {
          "id": "after-the-templates",
          "name": "The look after the boards' templates have moved into the library, as the design has it",
          "verdict": "declined",
          "why": "The drawing needs neither that move nor the one before it, and the website's drawing would wait for both.",
          "source": "research/drawing-the-look.md",
          "link": "research/drawing-the-look.md#recommendation-for-this-repository"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The boards' look begins with a board's upper part.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Its one stylesheet is made from the contract's tokens.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "The library's plain drawing stays plain beside it.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          }
        ],
        "defense": "It waits for nothing, so the look begins beside the trials and the contracts. A board's upper part is 14 of the 31 kinds of element and 213 of the 1,358 rules of style.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the look as a drawing, to `look-drawing`",
          "the rest of the look, to `look-whole-boards`"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 10",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "held-back-definitions",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "Boards that say what is held back",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js/src/boards/`",
      "unit": {
        "n": 11,
        "slug": "held-back-definitions",
        "blockedBy": [
          {
            "unit": 3
          }
        ],
        "after": [
          "SpartanLaboratories/.dashboards#13"
        ]
      },
      "gap": {
        "kind": "bug",
        "summary": "The library's definitions say that something does not exist where it is only held back. A board cut to its public form reads \"no Rows yet\" and \"none yet\".",
        "evidence": [
          "`.dashboards` `dashboards-js/src/boards/plan-board/design.js:367` at `1d84956` — \"No Rows yet: they are named from the gaps before the research starts.\"",
          "`.dashboards` `dashboards-js/src/boards/plan-board/tiles.js:56` at `1d84956` — a figure of 0 and \"no units yet\" or \"no Rows yet\"",
          "`.dashboards` `dashboards-js/src/boards/plan-board/tiles.js:129` at `1d84956` — \"none yet\""
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "definitions-read-the-mark",
          "name": "The definitions read the mark of what is held back and the number of open questions",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "No sentence and no figure then says \"none\" where something is held back."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The definitions read `heldBack` and `openQuestions`.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "No sentence and no figure says \"none\" where something is held back.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "Once a board is cut to its public form, a definition has to tell what is held back from what does not exist. It lands before the Kotlin definitions, so that those are written once.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 11",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "look-drawing",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The look as a drawing the website can take",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js/src/look/`, its folder, its first release",
      "unit": {
        "n": 12,
        "slug": "look-drawing",
        "blockedBy": [
          {
            "unit": 10
          },
          {
            "unit": 6
          },
          {
            "unit": 11
          },
          {
            "unit": 9
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The look would have no form the website can hold. Nothing changes a drawn board in place, says whether a board can be drawn whole, or packs a drawing as a folder.",
        "evidence": [
          "`research/drawing-the-look.md` — replacing the markup whole lost what was open, the focus, the selection and the chosen Tab; a small patcher by key kept them",
          "`research/drawing-the-look.md` — the plain drawing's ids are not stable: 415 of 465 shared keys got another id between two moments of one board"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "draws-only-whole-boards",
          "name": "A drawing that answers for each board whether it can draw it whole, and is changed in place",
          "verdict": "accepted",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing",
          "summary": "It answers `null` for a board that it cannot draw whole, and the page takes the next drawing."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The look becomes a drawing that keeps the contract.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "It declines a board that it cannot draw whole.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "It is released as a folder.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The first drawing that keeps the contract. The website takes nothing of it but a released folder, and a board it cannot draw whole goes to the next drawing.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the setting and the takeover, to `look-takeover`",
          "the rest of the look, to `look-whole-boards`"
        ],
        "risks": [
          "Until SpartanLaboratories/.dashboards#80 is settled, the look draws a planned part of a bar as solid as a finished one. The words tell the parts apart."
        ],
        "source": "architecture.md §10, unit 12",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "look-takeover",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The setting, and the look on the live boards",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view` (the Chooser), `drawings/`, `web`, `workflow-checks`, the deployment document",
      "unit": {
        "n": 13,
        "slug": "look-takeover",
        "blockedBy": [
          {
            "unit": 7
          },
          {
            "unit": 12
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The website has no way to choose what draws a board. Nothing names the drawings and their versions, says what stands in when one fails, or keeps a closed board in the look it closed with.",
        "evidence": [
          "`research/library-releases.md` — the 83 closed boards of 29 December 2026 carry 37 different versions of their page",
          "`research/library-releases.md` — the upload deletes what a later build lacks, so every version a board names has to be in every build"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "ordered-list-committed-files",
          "name": "One file of the site lists the drawings in order, each release committed with its hash, and the look takes a board over once seven points hold for it",
          "verdict": "accepted",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing",
          "summary": "The file changes through staging and approval, takes effect at the next load, and is put back by a revert."
        },
        {
          "id": "fetched-at-build",
          "name": "Each release fetched while the site is built",
          "verdict": "declined",
          "why": "The build fails whenever the cache is empty and GitHub does not answer. It stays the way for a drawing of more than 5 MB a version.",
          "source": "research/library-releases.md",
          "link": "research/library-releases.md#recommendation-for-this-repository"
        },
        {
          "id": "from-a-registry",
          "name": "Each release from a package registry",
          "verdict": "declined",
          "why": "There is none for the library, and one adds a second release path.",
          "source": "research/library-releases.md",
          "link": "research/library-releases.md#recommendation-for-this-repository"
        },
        {
          "id": "visitors-choose",
          "name": "A control for visitors",
          "verdict": "declined",
          "why": "Every visitor sees the same drawing. The contract leaves room to add one later.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "One setting of the website names the drawings that are tried, first to last.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "The look takes a board over only when all seven points hold for it.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "A closed board keeps its look until its repository accepts another one.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          },
          {
            "text": "Another drawing stands in where the chosen one cannot draw a board whole.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          }
        ],
        "defense": "The seam arrives here, with the first drawing that uses it. Each of the four boards moves to the look by itself and only on evidence, so the boards of running issues can come first.",
        "steps": [],
        "tests": [
          "The checks of the setting",
          "The comparison of pictures"
        ],
        "leaves": [
          "frames, and the tests of what a browser can run, to `compose-drawing`"
        ],
        "risks": [
          "SpartanLaboratories/.dashboards#81 and SpartanLaboratories/.dashboards#82 stand against the third of the seven points. While they do, the look takes over neither the issue board nor the tracking board.",
          "Every version that a closed board names stays in every build, and a build that lacks one deletes it from the server. The check of the setting refuses such a build.",
          "A deployment left waiting for approval, #93, also holds up a change of the setting."
        ],
        "source": "architecture.md §10, unit 13",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "look-whole-boards",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "The rest of the look",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js/src/look/`, a release for each piece",
      "unit": {
        "n": 14,
        "slug": "look-whole-boards",
        "blockedBy": [
          {
            "unit": 12
          }
        ],
        "after": [
          {
            "unit": 7
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The first part of the look covers a board's upper part alone. A landed board, a tracking board's Tabs and the two work boards could not be drawn whole.",
        "evidence": [
          "`research/drawing-the-look.md` — the whole look is 31 kinds of element and 1,358 rules of style on the issue page alone; the parts after the first are the Design Tab, the Timeline Tab, Decisions, As built and Tests, the tracking board's Tabs and the work boards"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "piece-by-piece",
          "name": "Piece by piece, each one released",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "Each piece is a release, which the website takes by one pull request."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The rest of the look lands piece by piece, each piece released.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "It comes after `trial-page`, because what that shows can still change the element tree.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The rest of the look lands in pieces: the Design Tab with the inspector, the Timeline Tab, Decisions with As built and Tests, the tracking board's Tabs, the Source Tab, and the two work boards. Each piece is released.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the state boards' look, to `look-state-boards`"
        ],
        "risks": [
          "What `trial-page` shows can still change the element tree, so this comes after it, in order alone."
        ],
        "source": "architecture.md §10, unit 14",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "todays-pages-retired",
      "group": "The boards' look, drawn by the JavaScript library",
      "name": "Today's pages thrown away",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view` (`today/` goes), `workflow-checks`",
      "unit": {
        "n": 15,
        "slug": "todays-pages-retired",
        "blockedBy": [
          {
            "unit": 13
          },
          {
            "unit": 14
          },
          "SpartanLaboratories/.dashboards#52",
          "SpartanLaboratories/.dashboards#53",
          "SpartanLaboratories/.dashboards#55",
          "SpartanLaboratories/.dashboards#62",
          "SpartanLaboratories/.dashboards#71",
          "SpartanLaboratories/.dashboards#73"
        ],
        "after": []
      },
      "gap": {
        "kind": "debt",
        "summary": "Today's pages reach live data through a script that calls their inner names. They offer no interface, so each newer page can break the script, and six open flaws of the library stand against replacing them.",
        "evidence": [
          "`research/todays-pages-live.md` — a second script changes the page's behaviour through names such as `dashboardRedraw()` and `ALL_REPOS`",
          "SpartanLaboratories/.dashboards#55, SpartanLaboratories/.dashboards#62 and SpartanLaboratories/.dashboards#73 bear on a tracking board, SpartanLaboratories/.dashboards#52 and SpartanLaboratories/.dashboards#53 on a repository's work board, SpartanLaboratories/.dashboards#52 and SpartanLaboratories/.dashboards#71 on the organization's"
        ],
        "source": "architecture.md §10",
        "link": "architecture.md#10-decomposition"
      },
      "options": [
        {
          "id": "after-every-board-passed",
          "name": "They go once the look draws every running board, landed board and work board",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The three pages, their script and its check go together."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Today's three pages and their script go once the look draws every board.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Six open issues of the library are settled before that.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "Today's pages stand in for the look, so they go only when every board has passed. The script that reaches into their inner names goes with them, and so does its check.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "SpartanLaboratories/.dashboards#81 and SpartanLaboratories/.dashboards#82 stand against the takeover too, and no unit is linked to them."
        ],
        "source": "architecture.md §10, unit 15",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "state-board-kind",
      "group": "State boards from their data",
      "name": "The library's kind for state boards",
      "system": "another-repository",
      "where": ".dashboards · `contract/`, `dashboards-js/src/boards/state-board/`",
      "unit": {
        "n": 16,
        "slug": "state-board-kind",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/.dashboards#13"
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The library cannot read a state board. Its contract knows three kinds of board, and the data of a state board has no model as JSON and no schema's name in two of its files.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/kinds/ids.js:9` at `1d84956` — three kinds: `plan-board`, `work-board` and `org-work-board`",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:391-393` at `1d84956` — no state board drawn by an application until the data has a form for it",
          "`research/state-boards-data.md` — the content of all 18 public state boards is already data; the C4 model stands only as text, and `state.json` and `systems.json` name no schema"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-kind",
          "name": "One kind, `state-board`, for every state board",
          "verdict": "accepted",
          "source": "research/state-boards-data.md",
          "link": "research/state-boards-data.md#recommendation-for-this-repository",
          "summary": "The contract's additions, the definition in JavaScript part by part, fixtures and golden trees, and a release."
        },
        {
          "id": "two-kinds",
          "name": "Two kinds, for a repository's board and for a system's",
          "verdict": "declined",
          "why": "The content's schema would have to be split, although the two templates share nearly all their parts.",
          "source": "research/state-boards-data.md",
          "link": "research/state-boards-data.md#recommendation-for-this-repository"
        },
        {
          "id": "structurizr-export",
          "name": "The model from Structurizr's own export",
          "verdict": "declined",
          "why": "It needs a Java tool, carries far more than the boards read, and places nothing.",
          "source": "research/state-boards-data.md",
          "link": "research/state-boards-data.md#recommendation-for-this-repository"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The library gains the kind `state-board`.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "Its definition is built in JavaScript first, part by part.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "State boards get their data and their definition first, while their pages stay as copies. One kind serves both templates, because the two share nearly all their parts.",
        "steps": [],
        "tests": [
          "Fixtures and golden trees for the kind"
        ],
        "leaves": [
          "the state boards' data rules, to `scripts-in-js`"
        ],
        "risks": [
          "The organization's vocabulary for boards needs the kind and three words before this starts. No unit changes that file.",
          "The boards' own scripts have to write a model document, and a schema's name in each data file of a state board."
        ],
        "source": "architecture.md §10, unit 16",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "look-state-boards",
      "group": "State boards from their data",
      "name": "The state boards' look",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js/src/look/`, released",
      "unit": {
        "n": 17,
        "slug": "look-state-boards",
        "blockedBy": [
          {
            "unit": 16
          },
          {
            "unit": 12
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The look has no part for state boards. A state board's component map, C4 views, decision paths and sequences are drawn by its own page alone.",
        "evidence": [
          "`research/state-boards-data.md` — the page measures text to place decision paths and sequences, which a pure definition cannot",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:867` at `1d84956` — the state boards' renderers and styles wait for follow-ups F1, F3 and F4"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "in-the-look",
          "name": "The state boards' parts in the same look, released with it",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "One drawing then holds the work boards and the state boards."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The boards' look also draws the state boards.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The state boards' parts join the look that the website holds by then, so no second drawing is needed for them.",
        "steps": [],
        "tests": [],
        "leaves": [
          "showing them on the website, to `state-boards-drawn`"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 17",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "state-boards-drawn",
      "group": "State boards from their data",
      "name": "State boards drawn on the website",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view`",
      "unit": {
        "n": 18,
        "slug": "state-boards-drawn",
        "blockedBy": [
          {
            "unit": 13
          },
          {
            "unit": 17
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "A state board on the website is only ever a committed page. A new look reaches it with a commit in every repository.",
        "evidence": [
          "`research/state-boards-data.md` — each copy shows the look of the template that last made it",
          "`CLAUDE.md:30-37` — `/boards/` holds copies of the committed boards"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "drawn-from-the-copy",
          "name": "Drawn from the copied data at the board's own address; a board without its model document stays a link to its committed page",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The address is `/view/?repo=…&state=…`, and the publish of the copies does not change."
        },
        {
          "id": "copies-for-good",
          "name": "The committed copies kept for good",
          "verdict": "declined",
          "why": "It costs nothing now, but a new look then needs a commit in every repository.",
          "source": "research/state-boards-data.md",
          "link": "research/state-boards-data.md#recommendation-for-this-repository"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A state board is drawn from the data that its copy holds.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "One without its model document stays a link to its committed page.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The data is in the copies already, so a new look reaches a state board with no commit in its repository. State boards change only when work lands, so they need no updates within seconds.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "A board whose copy holds no model document stays a link to its committed page."
        ],
        "source": "architecture.md §10, unit 18",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "scripts-in-js",
      "group": "Beside the others",
      "name": "The boards' data rules in the JavaScript library",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-js`",
      "unit": {
        "n": 19,
        "slug": "scripts-in-js",
        "blockedBy": [
          {
            "unit": 3
          }
        ],
        "after": [
          "SpartanLaboratories/.dashboards#13"
        ]
      },
      "gap": {
        "kind": "debt",
        "summary": "The rules of a board's data are held more than once. The boards' own scripts and the library's definitions each carry them, and nothing ties a change of one to the other.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:1357` at `1d84956` — F2: what a script, a template and a definition each hold today gets one source",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:1360` at `1d84956` — F5: an event's effect on a board's data moves into the library"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "rules-and-writers",
          "name": "The rules, their writers, the builder of the public forms and its checks move into the library; the state boards' rules come last, after `state-board-kind`",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The rules and the writers become calls into the library, with the fixtures they are held to."
        },
        {
          "id": "after-the-templates-move",
          "name": "The writers after the boards' templates have moved, as the library's design has it",
          "verdict": "declined",
          "why": "What an event does to a board's data has no part in the page.",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-the-revision-of-the-librarys-design"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The boards' data rules and their writers move into `dashboards-js`.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The builder of the public forms moves there too.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Handling a request stays with the boards' own scripts.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          }
        ],
        "defense": "The rules of a board's data come to stand once, in the library, and the boards' own scripts call them. What an event does to a board's data has no part in the page, so this waits for no template.",
        "steps": [],
        "tests": [],
        "leaves": [
          "handling a request, which stays with the boards' own scripts",
          "the same rules in Kotlin, to `scripts-in-kotlin`"
        ],
        "risks": [
          "Its last piece, the state boards' rules, waits for `state-board-kind`."
        ],
        "source": "architecture.md §10, unit 19",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "staging-host",
      "group": "Beside the others",
      "name": "Staging on a name of its own",
      "system": "deployment",
      "where": "OrganizationPage · the workflows' staging folder and address, `board-view`, the deployment document, README",
      "unit": {
        "n": 20,
        "slug": "staging-host",
        "issue": 75,
        "title": "staging.spartanlaboratories.org does not lead to the staging site",
        "blockedBy": [],
        "after": [
          {
            "unit": 2
          }
        ],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-21"
        },
        "dates": {
          "created": "2026-12-21",
          "landed": null
        }
      },
      "gap": {
        "kind": "bug",
        "summary": "The staging name does not lead to staging. It answers with the host's default page and a certificate that does not cover it, while the documents say that it redirects.",
        "evidence": [
          "`docs/DEPLOYMENT.md:213` — the Hosting table says that `staging.spartanlaboratories.org` redirects to staging",
          "`README.md:156` — the one-time setup says the same",
          "#75 — what the name answered on 21 December 2026",
          "`research/addresses.md` — staging shares its origin with the live site, which has to end before the first sign-in"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "own-host-name",
          "name": "A host name of its own, with a certificate that covers it",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The name serves staging from a folder of its own and redirects nowhere."
        },
        {
          "id": "a-redirect",
          "name": "The redirect the issue proposed",
          "verdict": "declined",
          "why": "Staging would go on sharing its origin with the live site.",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as #75; its run has not started. It starts once unit 2 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Staging gets a host name of its own.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "That name serves staging itself and redirects nowhere.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "An issue that exists, amended: a host name of its own in place of a redirect. It comes after the trials in order alone, and `accounts` needs it.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "The name, its folder and a certificate that covers it are set up by hand before this can land."
        ],
        "source": "architecture.md §10, unit 20",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "multiplatform-library-plugin",
      "group": "Web pages in Kotlin",
      "name": "The framework's plugin for a library of several targets",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a new plugin module, the publishing plugin",
      "unit": {
        "n": 21,
        "slug": "multiplatform-library-plugin",
        "issue": "SpartanLaboratories/SpartanLabsBuildFramework#15",
        "title": "The multiplatform library plugin",
        "blockedBy": [],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29",
          "created": "2026-12-07"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The build framework covers Kotlin/JVM modules only. The Kotlin library of `.dashboards` needs several targets, and no plugin of the framework configures such a module.",
        "evidence": [
          "SpartanLaboratories/SpartanLabsBuildFramework#15 — at `1.0.0` no plugin configures a Kotlin Multiplatform module, and the publishing plugin rejects one",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:380` at `1d84956` — the library's Kotlin units wait for this plugin"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays as it is."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/SpartanLabsBuildFramework#15; its run has not started. No other unit blocks it."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/SpartanLabsBuildFramework#15 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "An issue that exists and stays as it is, since it already names the JavaScript target.",
        "steps": [],
        "tests": [],
        "leaves": [
          "a program in a browser, to `framework-browser-programs`",
          "Compose, to `framework-compose`"
        ],
        "risks": [
          "All Kotlin work of `.dashboards` waits until Maven Central serves a version of the framework with this plugin."
        ],
        "source": "architecture.md §10, unit 21",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "framework-browser-programs",
      "group": "Web pages in Kotlin",
      "name": "A convention for a program in a browser",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a new convention",
      "unit": {
        "n": 22,
        "slug": "framework-browser-programs",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/SpartanLabsBuildFramework#15"
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "No convention covers a module that is a program in a browser. The plugin of SpartanLaboratories/SpartanLabsBuildFramework#15 is for libraries, and ES modules are not what a Kotlin/JS program gives unless it is told to.",
        "evidence": [
          "`research/one-seam-for-the-drawings.md` — Kotlin/JS makes ES modules only when told to",
          "`architecture.md` §2 — no issue of the build framework covers a program in a browser, read on 29 December 2026"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "both-compilations",
          "name": "One convention for Kotlin/JS with ES modules and for Kotlin/Wasm",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "It serves a module that is a program in a browser and no library."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/SpartanLabsBuildFramework once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The build framework gets a convention for a program that runs in a browser.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The convention serves Kotlin/JS and Kotlin/Wasm.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The web pages in Kotlin are Kotlin/JS and the Compose application is Kotlin/Wasm, so one convention serves both. What uses the framework today changes nothing.",
        "steps": [],
        "tests": [],
        "leaves": [
          "libraries of several targets, which SpartanLaboratories/SpartanLabsBuildFramework#15 covers"
        ],
        "risks": [
          "The framework has not taken this in yet. Until it does, the Kotlin drawings wait and the look in JavaScript goes on drawing."
        ],
        "source": "architecture.md §10, unit 22",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "gradle-build",
      "group": "Web pages in Kotlin",
      "name": "The library's Gradle build",
      "system": "another-repository",
      "where": ".dashboards · the build, `dashboards-core`, `dashboards-desktop`",
      "unit": {
        "n": 23,
        "slug": "gradle-build",
        "issue": "SpartanLaboratories/.dashboards#14",
        "title": "The Gradle build",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#43",
          "SpartanLaboratories/SpartanLabsBuildFramework#15"
        ],
        "after": [],
        "needs": [
          {
            "from": "SpartanLaboratories/SpartanLabsBuildFramework#15",
            "artifact": "io.github.spartanlaboratories:build-catalog"
          }
        ],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The library's repository has no Kotlin build. As filed, its first one gives the Kotlin library a target for the JVM and one for WebAssembly, and none that a web page in Kotlin/JS can use.",
        "evidence": [
          "`.dashboards` at `1d84956` — the tree holds `contract/`, `dashboards-js/` and the documents, and no Gradle file",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:401-402` at `1d84956` — no Kotlin/JS target"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "with-a-js-target",
          "name": "As filed, with a `js` target on `dashboards-core`",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "Three targets, `jvm`, `wasmJs` and `js`, with the rest of the issue as filed."
        },
        {
          "id": "two-targets-as-filed",
          "name": "The two targets as filed",
          "verdict": "declined",
          "why": "The website is the reader that needs the third one: the web pages in Kotlin are Kotlin/JS.",
          "source": "architecture.md §7.3",
          "link": "architecture.md#73-the-revision-of-the-librarys-design"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#14; its run has not started. It is held for a published version."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "`dashboards-core` gets a `js` target beside `jvm` and `wasmJs`.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "The rest of SpartanLaboratories/.dashboards#14 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed but for one more target, which the web pages in Kotlin need. Every other Kotlin unit of the library comes after it.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "It waits for two things: the revised design, and SpartanLaboratories/SpartanLabsBuildFramework#15 on Maven Central."
        ],
        "source": "architecture.md §10, unit 23",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-elements",
      "group": "Web pages in Kotlin",
      "name": "The element model and the palette in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 24,
        "slug": "kotlin-elements",
        "issue": "SpartanLaboratories/.dashboards#15",
        "title": "The Kotlin element model and palette",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#14"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "No Kotlin code reads or writes a board's element tree. The contract's documents have a reader in JavaScript alone.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/elements/` at `1d84956` — the model stands in JavaScript; the repository holds no Kotlin code yet"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed, on every target of the revised design",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#15; its run has not started. It starts once SpartanLaboratories/.dashboards#14 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#15 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. The view state, the source of boards and the Compose Theme all need the element model, so it comes first after the build.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 24",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-view-state",
      "group": "Web pages in Kotlin",
      "name": "View state and browsing",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 25,
        "slug": "kotlin-view-state",
        "issue": "SpartanLaboratories/.dashboards#16",
        "title": "View state and browsing",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#15"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing in Kotlin holds what a reader has open, chosen or can go back to when a board's data is replaced.",
        "evidence": [
          "SpartanLaboratories/.dashboards#16 — the transitions, the rebinding to a replaced tree, and what following a link means",
          "`.dashboards` at `1d84956` — the tree holds `contract/`, `dashboards-js/` and the documents, and no Kotlin code"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#16; its run has not started. It starts once SpartanLaboratories/.dashboards#15 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#16 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. Every drawing has to keep what the reader has open when the data changes, so the web pages in Kotlin and the Compose application both need it.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 25",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-board-source",
      "group": "Web pages in Kotlin",
      "name": "Where the Kotlin library gets its boards",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 26,
        "slug": "kotlin-board-source",
        "issue": "SpartanLaboratories/.dashboards#17",
        "title": "Board kinds, the board source and the workspace source",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#15",
          {
            "unit": 3
          }
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The Kotlin library has no source of boards, and its design reads a machine's folders and a local server's address, not the website's store.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:470` at `1d84956` — a store is what the local server answers from the machine's checkouts",
          "`.dashboards` `contract/schema/board-index/1.schema.json:117-121` at `1d84956` — the index cannot name a board that has no place on a disk"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "also-a-web-address",
          "name": "As filed, and the Workspace source also reads a store at a web address through the same interface",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The interface of the Workspace source stays as designed."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#17; its run has not started. It starts once SpartanLaboratories/.dashboards#15 and unit 3 have landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The Workspace source also reads a store at a web address.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "It does so through the interface that it has.",
            "ref": "architecture.md#73-the-revision-of-the-librarys-design",
            "excerpt": {
              "ref": "architecture.md#73-the-revision-of-the-librarys-design",
              "heading": "7.3 The revision of the library's design",
              "paragraph": "One revision, under `.dashboards` issue 43, with the replaced version kept under `superseded/`. The library's first release does not wait for it. Until it lands, a unit that the two documents describe differently follows this one. The unit numbers in this table, 1 to 32, are that design's own, not those of section 10.",
              "hash": "4ce60ad5bd57"
            }
          },
          {
            "text": "The rest of SpartanLaboratories/.dashboards#17 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "One interface serves a workspace on a machine and a store at a web address, so every application reads the same data. Behind the seam, the page's `read` is what it reads through.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "It also waits for `store-contract`, which says what a store at a web address is."
        ],
        "source": "architecture.md §10, unit 26",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-work-board",
      "group": "Web pages in Kotlin",
      "name": "The repository work board in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 27,
        "slug": "kotlin-work-board",
        "issue": "SpartanLaboratories/.dashboards#18",
        "title": "The repository work board's Kotlin definition",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#17"
        ],
        "after": [
          {
            "unit": 11
          }
        ],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "A repository's work board has a definition in JavaScript alone.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/boards/` at `1d84956` — the definitions of the three kinds stand here; the repository holds no Kotlin code yet"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed, after the JavaScript definitions read what is held back, so that the Kotlin definitions are written once",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#18; its run has not started. It starts once SpartanLaboratories/.dashboards#17 and unit 11 have landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#18 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "It comes after `held-back-definitions`, so that the Kotlin definitions are written once.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed, and the first of the boards' definitions in Kotlin. It comes after `held-back-definitions` in order alone.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 27",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-org-work-board",
      "group": "Web pages in Kotlin",
      "name": "The organization's work board in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 28,
        "slug": "kotlin-org-work-board",
        "issue": "SpartanLaboratories/.dashboards#19",
        "title": "The org work board's Kotlin definition",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#18"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The organization's work board has a definition in JavaScript alone.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/boards/org-work-board/kind.js` at `1d84956` — the one definition; the repository holds no Kotlin code yet"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#19; its run has not started. It starts once SpartanLaboratories/.dashboards#18 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#19 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. It follows the repository work board, and both the web pages in Kotlin and the Compose application need it.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 28",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-plan-board-core",
      "group": "Web pages in Kotlin",
      "name": "The issue and tracking boards in Kotlin, the board itself",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 29,
        "slug": "kotlin-plan-board-core",
        "issue": "SpartanLaboratories/.dashboards#20",
        "title": "The issue and tracking boards in Kotlin: the board itself",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#18"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The issue and tracking boards have a definition in JavaScript alone, the header and the Design Tab among it.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/boards/plan-board/kind.js` at `1d84956` — the one definition; the repository holds no Kotlin code yet"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#20; its run has not started. It starts once SpartanLaboratories/.dashboards#18 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#20 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. The issue and tracking boards land in two units, the board itself first.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the remaining Tabs, to `kotlin-plan-board-tabs`"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 29",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-plan-board-tabs",
      "group": "Web pages in Kotlin",
      "name": "The issue and tracking boards in Kotlin, the remaining Tabs",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 30,
        "slug": "kotlin-plan-board-tabs",
        "issue": "SpartanLaboratories/.dashboards#21",
        "title": "The issue and tracking boards in Kotlin: the remaining Tabs",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#20"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The remaining Tabs of the issue and tracking boards have a definition in JavaScript alone.",
        "evidence": [
          "`.dashboards` `dashboards-js/src/boards/plan-board/` at `1d84956` — the Timeline, Decisions, As built and Tests Tabs stand here; the repository holds no Kotlin code yet"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays. Where it says \"both targets\", every target of the revised design is meant, the `js` target among them."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#21; its run has not started. It starts once SpartanLaboratories/.dashboards#20 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#21 is built as filed, for every target of the revised design.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. It completes the issue and tracking boards, which the web pages in Kotlin, the Compose application and the scripts in Kotlin wait for.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 30",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "html-drawing",
      "group": "Web pages in Kotlin",
      "name": "The drawing that makes web pages in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-html` with its shell, a version line of its own",
      "unit": {
        "n": 31,
        "slug": "html-drawing",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#16",
          "SpartanLaboratories/.dashboards#19",
          "SpartanLaboratories/.dashboards#21",
          {
            "unit": 14
          },
          {
            "unit": 22
          }
        ],
        "after": [],
        "needs": [
          {
            "from": {
              "unit": 22
            },
            "artifact": "io.github.spartanlaboratories:build-catalog"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "No planned Kotlin code draws a board as a web page. The library's design draws in Kotlin with Compose and SpartanUI alone, and first releases its Kotlin code after the desktop application.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:401-402` at `1d84956` — a Kotlin/JS reader is not served",
          "`research/kotlin-in-the-browser.md` — a canvas loses finding text, copying, real links, translation, printing and the browser's text size, or offers a substitute"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "released-when-built",
          "name": "A module and a version line of its own, released for the website as soon as it is built",
          "verdict": "accepted",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions",
          "summary": "It is released as a folder, which carries what it needs of the Kotlin library."
        },
        {
          "id": "after-the-desktop",
          "name": "The Kotlin drawings released after the desktop application, as filed",
          "verdict": "declined",
          "why": "It puts the desktop before the website, and closes a circle: SpartanLaboratories/.dashboards#32 would wait for a check on the website, and the website for that issue.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered",
          "wins": "the desktop came first"
        },
        {
          "id": "library-released-earlier",
          "name": "The Kotlin library released ahead of the applications, and the web pages take its version",
          "verdict": "declined",
          "why": "The library is not to be on Maven Central before an application has run it.",
          "wins": "a Kotlin program outside the repository needed the library early",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        },
        {
          "id": "compiled-by-the-website",
          "name": "The website compiles the Kotlin drawings",
          "verdict": "declined",
          "why": "Each release of the library would then move the site's compiler.",
          "wins": "the site needed the library for more than drawing",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A module of its own, `dashboards-html`, draws the look's markup from the Kotlin tree.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "It uses the stylesheet of the look in JavaScript.",
            "ref": "architecture.md#5-system-inventory",
            "excerpt": {
              "ref": "architecture.md#5-system-inventory",
              "heading": "5. System inventory",
              "paragraph": "This repository. New unless marked.",
              "hash": "10891d516c14"
            }
          },
          {
            "text": "It has a version line of its own.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          }
        ],
        "defense": "It draws the look's own markup with the look's stylesheet, so pictures can show whether the two are the same. A version line of its own lets it come out as soon as it is built.",
        "steps": [],
        "tests": [],
        "leaves": [
          "the Kotlin library's own first release, which stays with SpartanLaboratories/.dashboards#31"
        ],
        "risks": [
          "It waits for the whole of the look, for the Kotlin definitions of all four boards, and for `framework-browser-programs` on Maven Central."
        ],
        "source": "architecture.md §10, unit 31",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "web-pages-in-kotlin",
      "group": "Web pages in Kotlin",
      "name": "The website draws its boards in Kotlin",
      "system": "organizationpage",
      "where": "OrganizationPage · `drawings/`",
      "unit": {
        "n": 32,
        "slug": "web-pages-in-kotlin",
        "blockedBy": [
          {
            "unit": 13
          },
          {
            "unit": 31
          }
        ],
        "after": [
          {
            "unit": 15
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The website would go on drawing its boards in JavaScript. The roadmap ends in Kotlin, and nothing says when a Kotlin drawing may take over from the look.",
        "evidence": [
          "`architecture.md` §1, requirement 10 — Kotlin in the end, the boards' scripts among it",
          "`architecture.md` §10 — the six points the web pages in Kotlin have to meet before the setting names them first"
        ],
        "source": "architecture.md §10",
        "link": "architecture.md#10-decomposition"
      },
      "options": [
        {
          "id": "named-first-when-equal",
          "name": "The setting names it first once it meets six points, and it draws closed boards where pictures show no difference",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The folder stands at its trial address on live data first, on staging and then live."
        },
        {
          "id": "on-a-date",
          "name": "A change on a date",
          "verdict": "declined",
          "why": "The takeover waits for checks: the same trees, no difference in pictures, and no loss for a reader.",
          "source": "research/kotlin-in-the-browser.md",
          "link": "research/kotlin-in-the-browser.md#recommendation-for-this-repository"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The setting names the web pages in Kotlin first once they meet the six conditions.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Closed boards move to them where pictures show no difference.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          }
        ],
        "defense": "The website takes a folder and changes one file. The takeover waits for evidence: the same trees, no difference in pictures, and no loss for a reader.",
        "steps": [],
        "tests": [
          "Pictures of every golden tree against the look in JavaScript, light and dark, wide and at a phone's width"
        ],
        "leaves": [
          "the tier of the contract of a drawing, which is placed again once this has landed"
        ],
        "risks": [
          "For a kind of board the folder does not name yet, the look in JavaScript stays next in the order.",
          "The look's versions stay on the site for the closed boards they drew, until the web pages in Kotlin draw those the same."
        ],
        "source": "architecture.md §10, unit 32",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "kotlin-state-boards",
      "group": "Web pages in Kotlin",
      "name": "State boards in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`, `dashboards-html`, released",
      "unit": {
        "n": 33,
        "slug": "kotlin-state-boards",
        "blockedBy": [
          {
            "unit": 17
          },
          {
            "unit": 31
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The state boards would stay on the JavaScript library. The Kotlin definitions that are planned cover the work boards alone.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:1356` at `1d84956` — F1 names state-board definitions in both languages as a follow-up, with no unit"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-web-pages",
          "name": "Their Kotlin definition, drawn in the web pages in Kotlin",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The Kotlin definition, and its drawing in the web pages in Kotlin, released."
        },
        {
          "id": "in-compose",
          "name": "State boards in Compose",
          "verdict": "deferred",
          "why": "State boards are planned as web pages alone. In Compose they are one more unit of `.dashboards`, which gets no issue yet.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "State boards get a definition in Kotlin.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The web pages in Kotlin draw them.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "State boards follow the look into Kotlin as web pages, so that the setting can name the web pages in Kotlin for them too.",
        "steps": [],
        "tests": [],
        "leaves": [
          "state boards in Compose, which have no issue yet"
        ],
        "risks": [
          "State boards are planned as web pages alone, so they stay web pages when the setting names Compose."
        ],
        "source": "architecture.md §10, unit 33",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "scripts-in-kotlin",
      "group": "Web pages in Kotlin",
      "name": "The boards' data rules in Kotlin",
      "system": "another-repository",
      "where": ".dashboards · `dashboards-core`",
      "unit": {
        "n": 34,
        "slug": "scripts-in-kotlin",
        "blockedBy": [
          {
            "unit": 19
          },
          "SpartanLaboratories/.dashboards#21"
        ],
        "after": [
          {
            "unit": 33
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing in Kotlin writes a board's data. The library's design leaves it to a follow-up that waits for a program that needs it.",
        "evidence": [
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:394-395` at `1d84956` — no board is written from Kotlin",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:1363` at `1d84956` — F9 waits for \"a consumer that needs one\""
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "after-javascript",
          "name": "The same rules and writers, once they stand in the JavaScript library",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "It comes after `kotlin-state-boards` in order alone."
        },
        {
          "id": "straight-to-kotlin",
          "name": "The scripts straight to Kotlin",
          "verdict": "declined",
          "why": "They go through the JavaScript library first.",
          "source": "architecture.md §1",
          "link": "architecture.md#1-requirements"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/.dashboards once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The data rules and the writers follow in Kotlin, after the JavaScript library has them.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The rules move once they stand in the JavaScript library, held to the same fixtures. The unit has its place and its issue now, and gets a detailed plan when its turn comes.",
        "steps": [],
        "tests": [],
        "leaves": [
          "retiring the JavaScript library, which is a later call"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 34",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "framework-compose",
      "group": "Compose",
      "name": "A convention for Compose Multiplatform",
      "system": "another-repository",
      "where": "SpartanLabsBuildFramework · a new convention, the published catalog",
      "unit": {
        "n": 35,
        "slug": "framework-compose",
        "blockedBy": [],
        "after": [
          "SpartanLaboratories/SpartanLabsBuildFramework#15"
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "No convention of the build framework covers Compose. The Compose modules of `.dashboards` wait for one, and it has no issue there.",
        "evidence": [
          "SpartanLaboratories/.dashboards#24 — it waits for the framework's conventions for a Compose module and for an application, and neither had an issue",
          "`architecture.md` §2 — no issue of the build framework covers Compose, read on 29 December 2026"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "one-convention",
          "name": "One convention, with Compose's version in the published catalog",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "It holds the Gradle plugin of Compose and the compiler plugin at the framework's Kotlin."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/SpartanLabsBuildFramework once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The build framework gets a convention for Compose Multiplatform.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The Compose modules of the library take the plugin, the compiler plugin and Compose's version from one place. It comes after SpartanLaboratories/SpartanLabsBuildFramework#15 in order alone.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "The framework has not taken this in yet, and Compose in the library waits until it does."
        ],
        "source": "architecture.md §10, unit 35",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "project-site",
      "group": "Compose",
      "name": "The library's project site",
      "system": "another-repository",
      "where": ".dashboards · `website/`, the Pages workflow",
      "unit": {
        "n": 36,
        "slug": "project-site",
        "issue": "SpartanLaboratories/.dashboards#23",
        "title": "The project site",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#14"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The library has no site of its own. Nothing serves its API reference, or an application over the contract's sample boards.",
        "evidence": [
          "`.dashboards` at `1d84956` — the tree holds `contract/`, `dashboards-js/` and the documents, and no `website/`"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays as it is."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#23; its run has not started. It starts once SpartanLaboratories/.dashboards#14 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#23 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. The Compose web application needs it.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 36",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-theme",
      "group": "Compose",
      "name": "The Compose modules and the Theme",
      "system": "another-repository",
      "where": ".dashboards · `app-compose`, `app-compose-web`",
      "unit": {
        "n": 37,
        "slug": "compose-theme",
        "issue": "SpartanLaboratories/.dashboards#24",
        "title": "The Compose modules and the Theme",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#15",
          {
            "unit": 9
          },
          {
            "unit": 22
          },
          {
            "unit": 35
          }
        ],
        "after": [],
        "needs": [
          {
            "from": {
              "unit": 22
            },
            "artifact": "io.github.spartanlaboratories:build-catalog"
          },
          {
            "from": {
              "unit": 35
            },
            "artifact": "io.github.spartanlaboratories:build-catalog"
          }
        ],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "risk",
        "summary": "Whether Compose fits behind the seam is not known for the library's own application. In a trial, another project's Compose application kept the keyboard's focus inside, and leaving a drawing by keyboard is a condition for every one.",
        "evidence": [
          "`research/one-seam-for-the-drawings.md` — the keyboard's focus did not leave the Compose application, in an element or in a frame",
          "`architecture.md` §6.3 — two ways out for the keyboard are known, and neither is tried"
        ],
        "source": "architecture.md §6.3",
        "link": "architecture.md#63-the-seam-the-contract-of-a-drawing"
      },
      "options": [
        {
          "id": "sample-behind-the-harness",
          "name": "As filed without the desktop's window, with the Theme's sample behind the harness in a frame and both ways out tried",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The sample shows the frame, the faces, the files' addresses, the end, and whether the keyboard gets out."
        },
        {
          "id": "window-too",
          "name": "The desktop's window with it, as filed",
          "verdict": "declined",
          "why": "The website comes first; the window moves to the desktop application, SpartanLaboratories/.dashboards#28.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#24; its run has not started. It is held for a published version."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The desktop's window moves to SpartanLaboratories/.dashboards#28.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The Theme's sample is also tried in a frame, behind the harness page.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "Both ways out for the keyboard are tried on it.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The rest of SpartanLaboratories/.dashboards#24 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "The library's own Compose meets the frame here, long before its web application exists, so a failure shows early. The desktop's window leaves, because the website comes first.",
        "steps": [],
        "tests": [
          "The Theme's sample in a frame, behind the harness page"
        ],
        "leaves": [
          "the desktop's window, to SpartanLaboratories/.dashboards#28"
        ],
        "risks": [
          "Two ways out for the keyboard are known and neither is tried. If neither works, that comes back as a question before Compose can be chosen.",
          "If the library's own application does not fit behind the seam, the seam is changed."
        ],
        "source": "architecture.md §10, unit 37",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-elements",
      "group": "Compose",
      "name": "The Compose renderer: containers, labels and controls",
      "system": "another-repository",
      "where": ".dashboards · `app-compose`",
      "unit": {
        "n": 38,
        "slug": "compose-elements",
        "issue": "SpartanLaboratories/.dashboards#25",
        "title": "The Board renderer: containers, labels and controls",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#16",
          "SpartanLaboratories/.dashboards#24"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing draws a board's element tree with Compose: no container, no label and no control.",
        "evidence": [
          "SpartanLaboratories/.dashboards#25 — the renderer's registry and its first renderers",
          "`.dashboards` at `1d84956` — the tree holds `contract/`, `dashboards-js/` and the documents, and no Kotlin code"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays as it is."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#25; its run has not started. It starts once SpartanLaboratories/.dashboards#16 and SpartanLaboratories/.dashboards#24 have landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#25 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. The bars and marks and the view of a workspace both need these elements.",
        "steps": [],
        "tests": [],
        "leaves": [
          "bars and marks, to `compose-marks`"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 38",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-marks",
      "group": "Compose",
      "name": "The Compose renderer: bars and marks",
      "system": "another-repository",
      "where": ".dashboards · `app-compose`",
      "unit": {
        "n": 39,
        "slug": "compose-marks",
        "issue": "SpartanLaboratories/.dashboards#26",
        "title": "The Board renderer: bars and marks",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#25"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing draws the vocabulary's bars and marks, the Orbit or a canvas placement with Compose.",
        "evidence": [
          "SpartanLaboratories/.dashboards#26 — only after it does the renderer draw every fixture with no element left to the fallback"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays as it is."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#26; its run has not started. It starts once SpartanLaboratories/.dashboards#25 has landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#26 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. The Compose web application needs it, because its release has to draw all four boards.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 39",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-workspace-view",
      "group": "Compose",
      "name": "The Compose view of a workspace",
      "system": "another-repository",
      "where": ".dashboards · `app-compose`",
      "unit": {
        "n": 40,
        "slug": "compose-workspace-view",
        "issue": "SpartanLaboratories/.dashboards#27",
        "title": "The Workspace view",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#16",
          "SpartanLaboratories/.dashboards#17",
          "SpartanLaboratories/.dashboards#25"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The Compose applications have no view around a board: no list of repositories and boards, and nothing to say in place of a board that is missing.",
        "evidence": [
          "SpartanLaboratories/.dashboards#27 — the list, the bar over a board and what is said in place of what is missing"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "as-filed",
          "name": "As filed; on the website, the page's own bar stands in its place",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The issue's text stays as it is."
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#27; its run has not started. It starts once SpartanLaboratories/.dashboards#16, SpartanLaboratories/.dashboards#17 and SpartanLaboratories/.dashboards#25 have landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanLaboratories/.dashboards#27 is built as filed.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As filed. On the website the page's own bar stands in its place, and its list of repositories is not drawn.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [],
        "source": "architecture.md §10, unit 40",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-web-app",
      "group": "Compose",
      "name": "The Compose web application as a drawing",
      "system": "another-repository",
      "where": ".dashboards · `app-compose-web`, released as a folder",
      "unit": {
        "n": 41,
        "slug": "compose-web-app",
        "issue": "SpartanLaboratories/.dashboards#29",
        "title": "The Compose web application",
        "blockedBy": [
          "SpartanLaboratories/.dashboards#18",
          "SpartanLaboratories/.dashboards#19",
          "SpartanLaboratories/.dashboards#21",
          "SpartanLaboratories/.dashboards#23",
          "SpartanLaboratories/.dashboards#26",
          "SpartanLaboratories/.dashboards#27"
        ],
        "after": [],
        "prior": "open",
        "reading": {
          "status": "not-started",
          "board": null,
          "asOf": "2026-12-29"
        }
      },
      "gap": {
        "kind": "missing",
        "summary": "The planned Compose web application cannot stand behind the seam. As filed it follows a store by itself and keeps the reader's choices, and its design has it served by the local server.",
        "evidence": [
          "SpartanLaboratories/.dashboards#29 — a store read over HTTP on a timer, and the viewer's choices in the browser's storage",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:583` at `1d84956` — the local server serves the web application"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "a-drawing-released-when-built",
          "name": "The web application as a drawing, released for the website as soon as it is built",
          "verdict": "accepted",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions",
          "summary": "It gives `start`, a frame page and a manifest, and also runs alone over the fixtures."
        },
        {
          "id": "after-the-desktop",
          "name": "Released after the desktop application, as filed",
          "verdict": "declined",
          "why": "It puts the desktop before the website, and closes a circle between the release and its check on the website.",
          "source": "architecture.md §9",
          "link": "architecture.md#9-alternatives-considered",
          "wins": "the desktop came first"
        },
        {
          "id": "local-server",
          "name": "Checked over the local server",
          "verdict": "declined",
          "why": "The local server is dropped: the application is checked over the sample boards and on the website.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Open as SpartanLaboratories/.dashboards#29; its run has not started. It starts once SpartanLaboratories/.dashboards#18, SpartanLaboratories/.dashboards#19, SpartanLaboratories/.dashboards#21, SpartanLaboratories/.dashboards#23, SpartanLaboratories/.dashboards#26 and SpartanLaboratories/.dashboards#27 have landed."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The Web shell becomes a drawing behind the seam.",
            "ref": "architecture.md#73-the-revision-of-the-librarys-design",
            "excerpt": {
              "ref": "architecture.md#73-the-revision-of-the-librarys-design",
              "heading": "7.3 The revision of the library's design",
              "paragraph": "One revision, under `.dashboards` issue 43, with the replaced version kept under `superseded/`. The library's first release does not wait for it. Until it lands, a unit that the two documents describe differently follows this one. The unit numbers in this table, 1 to 32, are that design's own, not those of section 10.",
              "hash": "4ce60ad5bd57"
            }
          },
          {
            "text": "It needs no local server.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Its release draws all four boards.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "That release opens the version line of the Compose applications.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          }
        ],
        "defense": "As a drawing it leaves following the data and writing the address to the page. Its release opens the version line of the Compose applications, so the website does not wait for the desktop application.",
        "steps": [],
        "tests": [
          "The application alone over the fixtures, where it is checked first"
        ],
        "leaves": [
          "the desktop application, which SpartanLaboratories/.dashboards#32 adds to a later release"
        ],
        "risks": [
          "Its release has to draw all four boards, so it waits for the Kotlin definitions of each.",
          "Compose for the web is Beta and changes its defaults between versions, so the drawing goes through every check again at each move."
        ],
        "source": "architecture.md §10, unit 41",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "compose-drawing",
      "group": "Compose",
      "name": "The website can draw with Compose",
      "system": "organizationpage",
      "where": "OrganizationPage · `board-view` (the frame), `drawings/` and the build, `web`, `workflow-checks`, the deployment document",
      "unit": {
        "n": 42,
        "slug": "compose-drawing",
        "blockedBy": [
          {
            "unit": 13
          },
          "SpartanLaboratories/.dashboards#29"
        ],
        "after": [
          {
            "unit": 32
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The website cannot hold a drawing on a canvas. It has no frame for one, no test of what a browser can run, no server rules for WebAssembly, and no way to take a folder of about 15 MB a version.",
        "evidence": [
          "`research/kotlin-in-the-browser.md` — a published Compose application sent about 5.4 MB on a first visit",
          "`architecture.md` §2 — Compose for the web is Beta, and fetches fonts from another host unless told not to",
          "`architecture.md` §3, T6 — that the web server obeys the rules for `.wasm` has not been tried"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "in-a-frame-checked-download",
          "name": "In a frame, downloaded while the site is built and checked against a committed hash, with what visitors lose named where it is chosen",
          "verdict": "accepted",
          "source": "architecture.md §6.3",
          "link": "architecture.md#63-the-seam-the-contract-of-a-drawing",
          "summary": "The page makes the frame from the drawing's folder and calls it as it calls any other drawing."
        },
        {
          "id": "in-an-element",
          "name": "In an element of the page",
          "verdict": "declined",
          "why": "In a bare element the trial looked for its files beside the page, wrote the page's address and kept its graphics context after the end.",
          "source": "research/one-seam-for-the-drawings.md",
          "link": "research/one-seam-for-the-drawings.md#recommendation-for-this-repository"
        },
        {
          "id": "committed",
          "name": "Its folder committed, as the other drawings' are",
          "verdict": "declined",
          "why": "Each version would add about 15 MB to the repository for good.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Compose runs in a frame that the board's page makes.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "The setting names what visitors lose with it.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "The build downloads its folder and checks it against a committed hash.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          }
        ],
        "defense": "A canvas needs a frame, tests of what a browser can run, and rules for `.wasm` files. No earlier drawing does, so all three come with this one.",
        "steps": [],
        "tests": [],
        "leaves": [],
        "risks": [
          "A first visit loads about 5.4 MB, and Compose cannot offer finding text, links in a new tab, printing, translation and the browser's text size as web pages do. The setting names what is lost.",
          "A build fails when GitHub's releases are out of reach or a hash differs.",
          "That the web server obeys the rules for `.wasm` files is not yet tried. Until it does, no drawing with WebAssembly is served."
        ],
        "source": "architecture.md §10, unit 42",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "own-server",
      "group": "Later",
      "name": "A server of its own",
      "system": "server",
      "where": "OrganizationPage · `server`, `shared`, `live-service`, the server's deployment, the documents",
      "unit": {
        "n": 43,
        "slug": "own-server",
        "blockedBy": [
          {
            "unit": 4
          }
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "The live boards would stay on hosting that may stop the service at any time. The site's own server program is deployed nowhere.",
        "evidence": [
          "`research/node-hosting.md` — the host can stop the application at any time and may run more than one copy",
          "`server/src/main/kotlin/com/spartanlaboratories/server/Application.kt` — the Ktor server, which is deployed nowhere"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "same-cases-same-names",
          "name": "The service on the `server` module, held by the same cases, and the two host names moved to it",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The addresses, the pages and the sender stay as they are."
        },
        {
          "id": "own-server-first",
          "name": "A server of its own first",
          "verdict": "declined",
          "why": "The service starts on the present hosting. The trials show whether that can carry it.",
          "wins": "no form of write gets through on the hosting",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The service moves to the `server` module, on a server of its own.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "The addresses, the pages and the sender stay as they are.",
            "ref": "architecture.md#11-risks-at-the-systems-level",
            "excerpt": {
              "ref": "architecture.md#11-risks-at-the-systems-level",
              "heading": "11. Risks at the systems level",
              "paragraph": "",
              "hash": "dd7006d54974"
            }
          }
        ],
        "defense": "The move changes where two names lead, and nothing in a page, in the sender or in an application. It has its place and its issue now, and gets a detailed plan when its turn comes.",
        "steps": [],
        "tests": [
          "The table of cases that the service on the present hosting passes"
        ],
        "leaves": [],
        "risks": [
          "If the present hosting cannot carry the service, live boards wait for this unit.",
          "#94, #95 and #124, on the server and its image, count for it."
        ],
        "source": "architecture.md §10, unit 43",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "accounts",
      "group": "Later",
      "name": "Accounts",
      "system": "server",
      "where": "OrganizationPage · `server`, `shared`, `board-view`",
      "unit": {
        "n": 44,
        "slug": "accounts",
        "blockedBy": [
          {
            "unit": 43
          },
          75
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "Nobody can sign in to the website, so a live board shows everyone the same public form. Administrators and developers cannot see the whole of a running board there.",
        "evidence": [
          "`architecture.md` §3, line 1 — until there are accounts, the website is sent only what a public board shows",
          "`research/addresses.md` — staging needs a host name of its own before the first sign-in"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "place-kept",
          "name": "Its place and order now, and its design when its turn comes",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "It waits for the server and for staging on a host name of its own."
        },
        {
          "id": "designed-now",
          "name": "Accounts designed within this roadmap",
          "verdict": "declined",
          "why": "Accounts are the long-term goal. Nothing built now stands in their way, and the names `full/` and `auth/` stay free for them.",
          "source": "architecture.md §4",
          "link": "architecture.md#4-non-goals"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A login shows administrators and developers the whole of a live board.",
            "ref": "architecture.md#10-decomposition",
            "excerpt": {
              "ref": "architecture.md#10-decomposition",
              "heading": "10. Decomposition",
              "paragraph": "Each unit is an issue of its own in the repository its work lands in, and lands there as any issue does. An issue marked *tracking* lands piece by piece. An issue that exists keeps its number and the tracking issue it belongs to.",
              "hash": "3c426b043e5b"
            }
          },
          {
            "text": "Its design is made when its turn comes.",
            "ref": "architecture.md#3-assumptions",
            "excerpt": {
              "ref": "architecture.md#3-assumptions",
              "heading": "3. Assumptions",
              "paragraph": "What the design takes as given. One list. The right column says what would change if a line were otherwise.",
              "hash": "b5bf8b2e0ecd"
            }
          }
        ],
        "defense": "Its issue holds what is kept free for it today: the names `full/` and `auth/`, and the open header of the public data. Accounts change what `read` gives a drawing, not the contract.",
        "steps": [],
        "tests": [],
        "leaves": [
          "answering the questions of a running piece of work from a board, which is not part of this roadmap"
        ],
        "risks": [],
        "source": "architecture.md §10, unit 44",
        "link": "architecture.md#10-decomposition"
      }
    },
    {
      "id": "spartanui-drawing",
      "group": "Later",
      "name": "The website can draw with SpartanUI",
      "system": "organizationpage",
      "where": "OrganizationPage · `drawings/`",
      "unit": {
        "n": 45,
        "slug": "spartanui-drawing",
        "blockedBy": [
          {
            "unit": 42
          },
          "SpartanLaboratories/.dashboards#35"
        ],
        "after": []
      },
      "gap": {
        "kind": "missing",
        "summary": "SpartanUI cannot run in a browser. It has no web code yet, and the browser shell its application in `.dashboards` would need has no issue either.",
        "evidence": [
          "`research/one-seam-for-the-drawings.md` — a Kotlin/JS WebGL2 program stood in for SpartanUI, which has no web code",
          "`.dashboards` `docs/plans/1-contract-and-dashboards-js/architecture.md:244-246` at `1d84956` — SpartanGraphics' web backend is its fourth phase, on Kotlin/JS"
        ],
        "source": "architecture.md §2",
        "link": "architecture.md#2-current-state"
      },
      "options": [
        {
          "id": "a-place-in-the-seam",
          "name": "A place in the seam, taken as a folder and a line once SpartanUI runs in a browser",
          "verdict": "accepted",
          "source": "architecture.md §10",
          "link": "architecture.md#10-decomposition",
          "summary": "The setting can name it once it meets what every drawing must."
        },
        {
          "id": "no-place",
          "name": "No unit until SpartanUI runs in a browser",
          "verdict": "declined",
          "why": "The seam would hold two Kotlin drawings, and SpartanUI would come back as a question of its own.",
          "source": "architecture.md §3",
          "link": "architecture.md#3-assumptions"
        }
      ],
      "asBuilt": {
        "state": "pending",
        "summary": "Not filed yet. It becomes an issue of SpartanLaboratories/OrganizationPage once this roadmap has merged."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "SpartanUI joins as a drawing once it can run in a browser.",
            "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
            "excerpt": {
              "ref": "architecture.md#63-the-seam-the-contract-of-a-drawing",
              "heading": "6.3 The seam: the contract of a drawing",
              "paragraph": "One page, Board view, owns the address, the data and its pace, the bar over a board, the history, the links, the choice and the hand-over. A drawing is a folder of built files at `drawings/<name>/<version>/`, with a manifest and one ES module. The page imports the module and calls `start(element, given)`. HTML goes into an element of the page. A canvas goes into the body of a frame that the page makes from the folder's `frame.html`, by the same call.",
              "hash": "3772a90a287d"
            }
          },
          {
            "text": "Making it run there is work of other repositories.",
            "ref": "architecture.md#4-non-goals",
            "excerpt": {
              "ref": "architecture.md#4-non-goals",
              "heading": "4. Non-goals",
              "paragraph": "Accounts are not designed. The names `full/` and `auth/` on the two new host names stay free for them, and public data keeps its open header for good. Accounts change what `read` gives a drawing, not the contract of a drawing. · No unit for a desktop application, and no list of the copies in the library's form (line 43). · Making SpartanUI run in a browser is no unit here. That work lies in SpartanGraphics and SpartanUI. `spartanui-drawing` waits for it. · The drawn boards stay in the repositories. Their removal comes after this roadmap (7.4). · The copies of issue 130 are not redone. Only …",
              "hash": "c81611e6ac50"
            }
          }
        ],
        "defense": "It joins as a folder and a line of the setting. It is the furthest of the units, and the roadmap stays open until it has landed.",
        "steps": [],
        "tests": [],
        "leaves": [
          "making SpartanUI run in a browser, which is work of other repositories"
        ],
        "risks": [
          "What it waits for lies in phases of SpartanGraphics and SpartanUI that have no issue.",
          "Nothing says yet whether SpartanUI's web code takes an element or a canvas.",
          "SpartanUI is planned without use by keyboard alone. It can still be chosen, and the setting then names that loss."
        ],
        "source": "architecture.md §10, unit 45",
        "link": "architecture.md#10-decomposition"
      }
    }
  ],
  "impact": {
    "basis": "plan",
    "summary": "The design itself publishes nothing and moves no version. Its 45 units do the rest, in three repositories. Readers keep every address they have today, and each board gains one for its whole life, where anyone can read it while its work runs. The other listed repositories have to change nothing.",
    "none": null,
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "documents alone; each unit's release is its own"
    },
    "downstream": [
      {
        "who": "Readers of the website",
        "kind": "consumer",
        "system": "organizationpage",
        "effect": "additive",
        "summary": "Every address of today stays, `/boards/` among them, and each board gains one for its whole life. The page of a running board asks `live.spartanlaboratories.org` every few seconds while it is seen, and no other site.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Whoever works in a listed repository",
        "kind": "operator",
        "system": null,
        "effect": "behaviour",
        "summary": "Anyone can read a board within seconds while its work runs, and nobody looks at it first. An issue's title, a branch's name and the stages' names are not held back, so a name that gives a design away does so at once.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The listed repositories",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "Nothing is asked of them. The boards' own scripts write a little more into them: a stamp in the data of each board that lands after `look-takeover`, and for a state board its model and a schema's name. One that becomes private loses its boards on the website as soon as the sender notices.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "This repository's deployments",
        "kind": "system",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "The service becomes an artifact of its own beside the site's, both through staging and approval, and the board documents become a third publication that skips staging. From `compose-drawing` on, a build also downloads about 15 MB for each Compose version, and fails when GitHub is out of reach or a hash differs.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The hosting account",
        "kind": "operator",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "It runs a program for the first time: one application for staging and one for the live service, on two new host names with certificates. The memory, the processes and the running time that the host allows begin to matter.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "SpartanLaboratories/.dashboards",
        "kind": "repository",
        "system": "another-repository",
        "effect": "behaviour",
        "summary": "Its design is revised as a whole, and its contract changes under its present major. Thirteen new issues join it, twelve that exist get a new text, and SpartanLaboratories/.dashboards#30, the local server, is closed. Its Kotlin work waits for the revision.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Releases of SpartanLaboratories/.dashboards",
        "kind": "artifact",
        "system": "another-repository",
        "effect": "additive",
        "summary": "The library's file for Node.js, its file for a browser and each drawing as a folder come out as releases on GitHub, made by hand. From `browser-file` on a release cannot be changed, so a mistake is mended by the next version.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "The Kotlin library of SpartanLaboratories/.dashboards",
        "kind": "artifact",
        "system": "another-repository",
        "effect": "none",
        "summary": "No unit publishes it. It first reaches Maven Central with SpartanLaboratories/.dashboards#31, and a drawing carries in its folder what it needs of it.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "SpartanLaboratories/SpartanLabsBuildFramework",
        "kind": "repository",
        "system": "another-repository",
        "effect": "additive",
        "summary": "Two conventions join it, for programs in a browser and for Compose, beside the plugin of SpartanLaboratories/SpartanLabsBuildFramework#15, and all three go to Maven Central. What uses the framework today changes nothing.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The private repository that holds the whole data",
        "kind": "repository",
        "system": null,
        "effect": "additive",
        "summary": "It is new, and grows by 50 to 80 MB a month at the present pace. It passes the 1 GB that GitHub advises after one to two years; a new one is then begun and the old one kept.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Other repositories that use this one",
        "kind": "consumer",
        "system": null,
        "effect": "none",
        "summary": "None today: no other repository uses this one's modules or workflows. The desktop applications of SpartanLaboratories/.dashboards are to read the same store later.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "The sender of board updates",
        "system": null,
        "need": "required",
        "summary": "It builds each public document from the closed schemas, sends it with a counter to the service, saves the whole data in the private repository, and says when a board ends. The write interface changes only together with it.",
        "link": "architecture.md#72-the-work-kept-outside-these-repositories"
      },
      {
        "who": "The boards' own scripts",
        "system": null,
        "need": "required",
        "summary": "They keep the inner names that today's pages are driven by, write a state board's model and schema names, and stamp each landed board with its drawing. Later they call the library where they hold rules of their own.",
        "link": "architecture.md#72-the-work-kept-outside-these-repositories"
      },
      {
        "who": "The organization's vocabulary for boards",
        "system": "another-repository",
        "need": "required",
        "summary": "It gains the kind `state-board` and the words board copy, live board and public form before `state-board-kind` starts. It belongs to the organization's rules, and no unit changes it.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Whoever runs the hosting and the releases",
        "system": "deployment",
        "need": "required",
        "summary": "The host names, the two applications, the private repository, immutable releases and about a dozen releases of the library are set up or made by hand, each before the unit that needs it.",
        "link": "architecture.md#75-what-a-person-does-by-hand"
      },
      {
        "who": "This repository",
        "system": "organizationpage",
        "need": "required",
        "summary": "Each part that is replaced goes with a unit: a copied board's link to GitHub with `live-pages`, staging under the live address with `staging-host`, today's pages with `todays-pages-retired`, and the application on the present hosting with `own-server`.",
        "link": "consequences.md#adoption"
      },
      {
        "who": "Whoever changes how the boards are drawn",
        "system": "organizationpage",
        "need": "optional",
        "summary": "Another drawing is one change of the setting, through staging and approval, and a revert is the way back. A newer version of a drawing is one pull request and needs no issue of its own.",
        "link": "consequences.md#what-working-here-asks-for"
      },
      {
        "who": "A repository that wants its closed boards in a new look",
        "system": null,
        "need": "optional",
        "summary": "It commits one file, which moves all its closed boards together. Each board can be seen at the trial address first.",
        "link": "consequences.md#what-working-here-asks-for"
      }
    ],
    "api": [
      {
        "surface": "The contract of a drawing: what a drawing is given and provides, and the manifest `board-drawing/1`",
        "change": "added",
        "tier": "experimental",
        "extendTier": "experimental",
        "system": "another-repository",
        "summary": "Any folder that keeps it is a drawing. Its tier is placed again once two drawings have used it on the website.",
        "link": "architecture.md#8-extension-and-stability"
      },
      {
        "surface": "`board-index/1`, the index of a store",
        "change": "changed",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "another-repository",
        "summary": "It also describes a store at a web address. It changes under the present major, with its fixtures, while no released reader exists.",
        "link": "architecture.md#8-extension-and-stability"
      },
      {
        "surface": "The public forms of the four boards, and the form of a link",
        "change": "added",
        "tier": "experimental",
        "extendTier": "closed",
        "system": "another-repository",
        "summary": "One closed schema for each public form, and one form for the links between boards.",
        "link": "architecture.md#8-extension-and-stability"
      }
    ],
    "conversion": [],
    "units": [],
    "changes": [],
    "source": "consequences.md",
    "link": "consequences.md#blast-radius"
  },
  "tests": null,
  "roadmap": null,
  "followUps": [
    {
      "name": "The drawn boards leave the repositories",
      "note": "one change in each repository, once every kind of board is drawn from its data and this roadmap is done; `design-revision` says when and how"
    },
    {
      "name": "SpartanUI in a browser",
      "note": "work in SpartanGraphics and in SpartanUI, and a browser shell of the SpartanUI application in `.dashboards`; `spartanui-drawing` cannot land without it"
    },
    {
      "name": "State boards in Compose",
      "note": "one more unit in `.dashboards`, if state boards are to follow when the setting names Compose"
    },
    {
      "name": "A list of the copies in the library's form",
      "note": "comes with the desktop applications, if they are to list boards that were closed before the service existed"
    },
    {
      "name": "Retiring the JavaScript library",
      "note": "nothing new uses it once the Kotlin version does all that it does, the scripts' work included"
    },
    {
      "name": "The tier of the contract of a drawing",
      "note": "placed again once two drawings have used the contract on the website, which is when `web-pages-in-kotlin` lands"
    },
    {
      "name": "The site's own page on ES modules, and the board's page on the library's own types",
      "note": "nothing waits for either"
    },
    {
      "name": "A workflow for the library's releases",
      "note": "if about a dozen by hand turn out to be too many"
    },
    {
      "name": "What a place is kept for",
      "note": "a control that lets a visitor choose the drawing, and a notice that tells a page to look again"
    },
    {
      "issue": 130,
      "title": "Publish every repository's committed dashboards on the website",
      "note": "no unit; the units build on its addresses, and `live-pages` ends its gap that a link can lead to a missing page"
    },
    {
      "issue": 93,
      "title": "A deploy left waiting for production approval blocks the approval of every later deploy",
      "note": "no unit; thirteen units land here and each landing asks for an approval, so it weighs more"
    },
    {
      "issue": 36,
      "title": "Staging target check accepts a staging folder that contains production or the documents folder",
      "note": "no unit; its check gets one place more to refuse, the folders of the service"
    },
    {
      "issue": 132,
      "title": "Uploads can leave deleted files on the site when a folder with a matching name is deleted too",
      "note": "no unit; the same upload action carries the service's code and the drawings, as for #134, #135 and #137"
    },
    {
      "issue": 12,
      "title": "Local JS builds leave an untracked kotlin-js-store/yarn.lock",
      "note": "no unit; with #58, #59 and #60, the new modules bring build files and npm packages, so whichever lands second takes the other in"
    },
    {
      "issue": 88,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "Four real boards have paths longer than the contract's 160 characters of a document key",
      "note": "no unit; until the limit is raised, no index can list such a board"
    },
    {
      "issue": 81,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "The Timeline's Legend leaves out the kinds of work whose steps have no time, though their tones are drawn",
      "note": "no unit; it stands against the takeover of the issue board and the tracking board"
    },
    {
      "issue": 82,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "Small things the issue boards' documents leave out or say loosely, against their HTML boards",
      "note": "no unit; it stands against the same takeover"
    },
    {
      "issue": 80,
      "repo": "SpartanLaboratories/.dashboards",
      "title": "A bar's part cannot say that it is planned, so what is still to come is drawn as solid as what is done",
      "note": "no unit; the look draws such a part solid until the contract can say it"
    },
    {
      "issue": 67,
      "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
      "title": "Conventions for a JVM application",
      "note": "no unit; it holds up the two desktop applications, and through SpartanUI's also `spartanui-drawing`"
    }
  ],
  "documents": [
    {
      "label": "Issue #131",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/131",
      "note": "the request: the seven parts the roadmap covers, and what it has to deliver"
    },
    {
      "label": "Issue #130",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/130",
      "note": "the copies of the committed boards on the website, which the roadmap follows"
    },
    {
      "label": "SpartanLaboratories/.dashboards#43",
      "path": "https://github.com/SpartanLaboratories/.dashboards/issues/43",
      "note": "a change to that repository's design the roadmap takes in: repositories keep their boards' data, not the drawn boards"
    },
    {
      "label": "The design",
      "path": "architecture.md",
      "note": "the systems and the seam between them (§6), a board's life (§6.2), the revision of the library's design (§7.3), what a person does by hand (§7.5), the alternatives (§9), and the 45 units with their needs and order (§10); no call is open (§12)"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what the 45 units change around them: what is published, who and what is touched, what is replaced, the neighbouring issues, the follow-ups, and what only the units can show"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "the thirteen questions, what earlier findings already answer, what the measurements of 29 December 2026 show, the approach on each topic, where the findings differ, what waits for what, and what only a trial can settle"
    },
    {
      "label": "Findings: a Node.js application on the present hosting",
      "path": "research/node-hosting.md",
      "note": "how the hosting runs, stops and limits it, the stand-ins, and the trials to make on the account, in order"
    },
    {
      "label": "Findings: the data at its web addresses",
      "path": "research/published-store.md",
      "note": "the index and the documents, how an open page learns of a change, and what `board-index/1` would need"
    },
    {
      "label": "Findings: the updates to the service",
      "path": "research/write-interface.md",
      "note": "the form of a write, its counter, a change that touches several documents, and how a live board ends"
    },
    {
      "label": "Findings: addresses",
      "path": "research/addresses.md",
      "note": "where the service, the live data and the pages could stand, the form of a link, and the hand-over when the work lands"
    },
    {
      "label": "Findings: taking the library's releases",
      "path": "research/library-releases.md",
      "note": "how a released file reaches the website, which version draws which board, and the version questions of SpartanLaboratories/.dashboards#43"
    },
    {
      "label": "Findings: drawing the boards' look",
      "path": "research/drawing-the-look.md",
      "note": "how the look is made from an element tree in a browser, and the size of its first part"
    },
    {
      "label": "Findings: saving the full data",
      "path": "research/saving-the-full-data.md",
      "note": "where a running board's whole data could be saved at each update, how fast it grows, and what becomes of work given up"
    },
    {
      "label": "Findings: Kotlin in the browser",
      "path": "research/kotlin-in-the-browser.md",
      "note": "what a reader gains and loses with a canvas or with HTML, what the first visit loads, and the versions each side needs"
    },
    {
      "label": "Findings: what a public board may show",
      "path": "research/public-version.md",
      "note": "the data of each kind of board, field by field, and how a board says that something is held back"
    },
    {
      "label": "Findings: today's pages on live data",
      "path": "research/todays-pages-live.md",
      "note": "three ways to have the present board pages follow live data, tried, and what each part says when its data is held back"
    },
    {
      "label": "Findings: state boards from their data",
      "path": "research/state-boards-data.md",
      "note": "what each part of a state board draws from, and what the contract and the data still lack"
    },
    {
      "label": "Findings: what live boards change",
      "path": "research/what-changes.md",
      "note": "the places in this repository and in `.dashboards` that live boards make untrue, incomplete or unneeded"
    },
    {
      "label": "Findings: one seam for the drawings",
      "path": "research/one-seam-for-the-drawings.md",
      "note": "how one page of the website can hold the drawings in Kotlin, what a drawing is given and gives back, how one is chosen, and what each has to meet first"
    },
    {
      "label": "The design of .dashboards",
      "path": "https://github.com/SpartanLaboratories/.dashboards/blob/main/docs/plans/1-contract-and-dashboards-js/architecture.md",
      "note": "the contract, the JavaScript and Kotlin libraries and the Compose and SpartanUI applications (§6), their units and the follow-ups after them (§11), a public site for the boards among those"
    },
    {
      "label": "Deployment",
      "path": "../../DEPLOYMENT.md",
      "note": "how the website and its documents reach the present hosting, and the rules both paths keep"
    }
  ],
  "notes": {
    "corrections": [
      {
        "what": "The halt of 2026-12-29 03:59:39 UTC is reworded in a question it put: the number named another repository's issue and linked to this one's. The passage now reads \"(SpartanLaboratories/.dashboards#30)\".",
        "when": "2026-12-29",
        "reword": {
          "event": "halted",
          "at": "2026-12-29T03:59:39Z",
          "from": "sha256:28f01dfd0cd9",
          "to": "sha256:34545cf886c0"
        }
      },
      {
        "what": "The baseline is `1a208f6`, not `c0cc5dc`: the design and every Gap read this repository after the copies of #130 had landed, and the older commit holds none of them.",
        "when": "2026-12-29"
      },
      {
        "what": "Eight options of `browser-file`, `html-drawing` and `compose-web-app` now name §3 or §9 of the design as their source, and the design's entry among the documents says that no call is open: the settled design holds the two answered calls there, and §12 no longer lists them. Their win conditions read as §9 states them.",
        "when": "2026-12-29"
      }
    ],
    "paths": "A path with no repository named is in this repository, read at `1a208f6`, the commit the design was written on. A path after `.dashboards` is in that repository, read at `1d84956`. A document is named from this board's folder."
  },
  "spans": "repositories",
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "organizationpage": "../../dashboards/index.html"
    }
  },
  "issueBoards": {
    "12": "../12-untracked-yarn-lock/dashboard.html",
    "130": "../130-publish-repository-boards/dashboard.html"
  }
}
);
