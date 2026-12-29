/* plan.js: plan.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit plan.json and re-embed. */
window.dashboardLive&&window.dashboardLive("plan",
{
  "schema": "plan-board/1",
  "repo": "SpartanLaboratories/OrganizationPage",
  "issue": 130,
  "slug": "130-publish-repository-boards",
  "folder": "docs/plans/130-publish-repository-boards",
  "kind": "issue",
  "title": "Publish repository boards",
  "issueTitle": "Publish every repository's committed dashboards on the website",
  "function": "The boards each repository commits under `docs/plans/` and `docs/dashboards/` can be opened only from a checkout: the live site serves this repository's own, and the organization work board there links to the others on GitHub, which shows an HTML page as source. This work serves the committed boards of every repository the organization work board shows on the website under `/boards/`, this repository's included, each at a fixed address, as copies of what its default branch holds, with an index page that leads to them. A plan or research document a board links to opens as a web page made from it. Whoever lands a change to a listed repository's boards starts the publish, and the change shows once that run ends; this repository's own landings start it by themselves. A check asked for twice an hour, which can come late or not at all, catches anything missed. Everything under `/boards/` goes straight to production, so the exemption from staging and approval widens to exactly that; a private repository, and any file the server would execute, is refused at every run, and a repository holding such a file keeps its last good copy until the file is gone.",
  "status": "built",
  "sized": "2026-12-29T02:15:33Z",
  "parent": null,
  "fixOf": null,
  "branch": "feat/issue-130-publish-repository-boards",
  "baseline": {
    "ref": "main",
    "sha": "c0cc5dc1b9c6ffa0b80e642e4beccc5c62a87f3b",
    "date": "2026-12-26"
  },
  "asBuilt": {
    "sha": "02b6a7ff0f62129f2ac7bcb5c529919260566e44",
    "merge": "02b6a7ff0f62129f2ac7bcb5c529919260566e44",
    "pr": 144,
    "date": "2026-12-29",
    "at": "2026-12-29T17:21:46Z",
    "commits": [
      {
        "sha": "afa515b",
        "at": "2026-12-29T03:09:01Z",
        "step": "research"
      },
      {
        "sha": "2f1a720",
        "at": "2026-12-29T03:27:56Z",
        "step": "research"
      },
      {
        "sha": "e7402bd",
        "at": "2026-12-29T04:09:01Z",
        "step": "research"
      },
      {
        "sha": "5289d2d",
        "at": "2026-12-29T06:38:10Z",
        "step": "research"
      },
      {
        "sha": "799e78f",
        "at": "2026-12-29T13:32:02Z",
        "step": "plan"
      },
      {
        "sha": "c9e357b",
        "at": "2026-12-29T13:44:47Z",
        "step": "plan"
      }
    ],
    "footprint": {
      "computed": {
        "base": "8f93671",
        "merge": "02b6a7f",
        "from": "git diff --numstat --no-renames"
      },
      "totals": {
        "files": 1,
        "add": 1,
        "del": 0,
        "byKind": {
          "documents": {
            "files": 1,
            "add": 1,
            "del": 0
          }
        }
      },
      "tree": [
        {
          "path": "docs/",
          "files": 1,
          "add": 1,
          "del": 0,
          "kinds": {
            "documents": 1
          },
          "system": null
        }
      ],
      "largest": [
        {
          "path": "docs/index.html",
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
      "slug": "boards-publish",
      "name": "boards publish",
      "slot": 5,
      "top": "boards-publish",
      "status": "built",
      "board": "docs/dashboards/boards-publish/index.html"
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
    "since": "2026-12-29T15:09:13Z",
    "updated": "2026-12-29T17:23:16Z",
    "detail": "Landed in PR #141. Nothing is live under `/boards/` yet: the owner sets `SPACESHIP_BOARDS_MAX_MB` and starts the first publish by hand. #130 stays open until that publish is seen working on the live site.",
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
        "text": "What opens when a reader clicks a plan or research document on a board?",
        "options": [
          "A web page on the site, made from the document",
          "The document on GitHub",
          "The plain text in the browser"
        ],
        "answer": "A web page on the site, made from the document.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      },
      {
        "text": "May the pages the copying job makes itself go live without staging and approval, like the copies?",
        "options": [
          "Yes, everything under the boards' address",
          "No, changes to how those pages look are staged and approved first"
        ],
        "answer": "Yes, everything under the boards' address.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      },
      {
        "text": "At which address does each repository's set live?",
        "options": [
          "All under /boards/, this repository's set included",
          "Each repository at the top of the site, with the index at /boards/",
          "All under /boards/, without this repository"
        ],
        "answer": "All under `/boards/`, this repository's set included.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      },
      {
        "text": "How soon does a landed change show on the site when nobody starts the job?",
        "options": [
          "Within about an hour",
          "Within about a day",
          "Within minutes, started by whoever lands the change"
        ],
        "answer": "Within about an hour.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      },
      {
        "text": "If one repository holds a file the site must never hold, what happens to its boards?",
        "options": [
          "The last good copy stays until the file is gone",
          "Everything except that file is updated",
          "Its boards come down until the file is gone",
          "Nothing is updated for any repository"
        ],
        "answer": "The last good copy stays until the file is gone.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      },
      {
        "text": "Where does the Boards link in the site's footer lead?",
        "options": [
          "Unchanged, with a link to the new index on the documents page",
          "To the new index directly"
        ],
        "answer": "Unchanged, with a link to the new index on the documents page.",
        "asked": "2026-12-29T02:33:17Z",
        "answered": "2026-12-29T02:47:58Z"
      }
    ],
    "plan": {
      "state": "re-pass",
      "from": "qa",
      "pass": 1,
      "since": "2026-12-29T10:38:29Z"
    },
    "stages": [
      {
        "id": "S1",
        "name": "Site folders",
        "state": "done",
        "rows": [
          "upload-target",
          "workflow-checks"
        ],
        "brief": "The production and staging folder defaults are written once, and both existing workflows read them there.",
        "kind": "work",
        "steps": [
          {
            "id": "action",
            "name": "The action",
            "state": "done",
            "finished": "2026-12-29T09:11:10Z"
          },
          {
            "id": "deploy",
            "name": "The site deployment",
            "state": "done",
            "finished": "2026-12-29T09:11:24Z"
          },
          {
            "id": "docs",
            "name": "The documents publish",
            "state": "done",
            "finished": "2026-12-29T09:11:24Z"
          },
          {
            "id": "guard",
            "name": "The test inputs and the guard",
            "state": "done",
            "finished": "2026-12-29T09:12:16Z"
          }
        ],
        "started": "2026-12-29T09:10:13Z",
        "finished": "2026-12-29T09:12:16Z",
        "report": "The production and staging folder defaults now stand in one action, .github/actions/site-folders, which the site deployment and the documents publish read. The names and commands of the existing steps are unchanged; only their inputs, the place of one checkout step and four comments moved. A new test holds that each default is written once under .github/. All 22 workflow-checks tests pass."
      },
      {
        "id": "S2",
        "name": "Page maker",
        "state": "done",
        "rows": [
          "publish-copies",
          "boards-index",
          "cross-repository-links",
          "readable-plan-documents"
        ],
        "brief": "A new module turns a repository's two folders into its web pages, and works out what is live after a run.",
        "kind": "work",
        "steps": [
          {
            "id": "module",
            "name": "The module",
            "state": "done",
            "finished": "2026-12-29T09:14:41Z"
          },
          {
            "id": "documents",
            "name": "Documents to pages",
            "state": "done",
            "finished": "2026-12-29T09:22:03Z"
          },
          {
            "id": "links",
            "name": "Addresses and board copies",
            "state": "done",
            "finished": "2026-12-29T09:22:03Z"
          },
          {
            "id": "pages",
            "name": "A repository's folder",
            "state": "done",
            "finished": "2026-12-29T09:22:03Z"
          },
          {
            "id": "records",
            "name": "The plan and what is live",
            "state": "done",
            "finished": "2026-12-29T09:22:03Z"
          }
        ],
        "started": "2026-12-29T09:12:16Z",
        "finished": "2026-12-29T09:22:03Z",
        "report": "The new module board-pages turns the fetched files of a repository into the folder of its copy: documents become pages with GitHub's anchors and a short list of safe raw HTML, boards get one line that loads the links script, and folders without an index get a listing. It also works out which copies stand on the site after a run. 52 tests pass, hostile input and a 700 kB document among them."
      },
      {
        "id": "S3",
        "name": "Shared files",
        "state": "done",
        "rows": [
          "boards-index",
          "cross-repository-links",
          "readable-plan-documents",
          "workflow-checks"
        ],
        "brief": "The index and the files every page shares, with links and diagrams tried in a browser.",
        "kind": "work",
        "steps": [
          {
            "id": "files",
            "name": "Links, theme, styles and diagrams",
            "state": "done",
            "finished": "2026-12-29T09:22:42Z"
          },
          {
            "id": "index",
            "name": "The index and the site command",
            "state": "done",
            "finished": "2026-12-29T09:26:31Z"
          },
          {
            "id": "browser",
            "name": "The tests in Chrome",
            "state": "done",
            "finished": "2026-12-29T09:26:31Z"
          }
        ],
        "started": "2026-12-29T09:22:03Z",
        "finished": "2026-12-29T09:26:31Z",
        "report": "The index at /boards/, the script that settles links between copies, the shared styles and theme, and the diagram drawing with the committed Mermaid 11.17.2 are in place, with the command that writes them. Chrome opens published pages in the tests: five of six sample diagrams draw, the broken one shows its source, and links added after loading are settled too. All 71 tests of the module pass, none skipped."
      },
      {
        "id": "S4",
        "name": "Reading and deciding",
        "state": "done",
        "rows": [
          "publish-copies",
          "repository-list",
          "copied-file-refusal",
          "upload-target",
          "keeping-current",
          "workflow-checks",
          "hosting-space",
          "copies-only"
        ],
        "brief": "A run compares the listed repositories with what is live, fetches what changed and holds it to the size limit.",
        "kind": "work",
        "steps": [
          {
            "id": "common",
            "name": "Shared functions",
            "state": "done",
            "finished": "2026-12-29T09:29:07Z"
          },
          {
            "id": "target",
            "name": "The folder check",
            "state": "done",
            "finished": "2026-12-29T09:29:16Z"
          },
          {
            "id": "compare",
            "name": "The comparison",
            "state": "done",
            "finished": "2026-12-29T09:35:50Z"
          },
          {
            "id": "fetch",
            "name": "Fetch and refusal",
            "state": "done",
            "finished": "2026-12-29T09:39:38Z"
          },
          {
            "id": "limit",
            "name": "The size limit",
            "state": "done",
            "finished": "2026-12-29T09:39:38Z"
          }
        ],
        "started": "2026-12-29T09:26:31Z",
        "finished": "2026-12-29T09:39:38Z",
        "report": "The scripts that decide what a run does are in place. check-target.sh works out the boards folder and refuses one that touches staging, the documents or the root. compare.sh reads the list, the records on the site and GitHub, and writes the plan; a copy whose repository is refused goes only after three rounds five minutes apart in which another repository answers. fetch.sh writes the two folders byte for byte and holds back a repository with a file that must not be published. limit.sh counts the prepared copies and sends none past the limit. Tests start the committed scripts against a local web server, local git repositories and a table of GitHub answers."
      },
      {
        "id": "S5",
        "name": "Uploading and confirming",
        "state": "done",
        "rows": [
          "publish-copies",
          "repository-list",
          "copied-file-refusal",
          "upload-target",
          "boards-index",
          "workflow-checks"
        ],
        "brief": "Copies and the index are uploaded, confirmed and removed by absolute paths alone, and a run's results are reported.",
        "kind": "work",
        "steps": [
          {
            "id": "client",
            "name": "The FTP client",
            "state": "done",
            "finished": "2026-12-29T09:40:57Z"
          },
          {
            "id": "uploader",
            "name": "The uploader and its tests",
            "state": "done",
            "finished": "2026-12-29T09:47:27Z"
          },
          {
            "id": "copies",
            "name": "The order of a run's uploads",
            "state": "done",
            "finished": "2026-12-29T09:47:27Z"
          },
          {
            "id": "report",
            "name": "The summary",
            "state": "done",
            "finished": "2026-12-29T09:47:27Z"
          }
        ],
        "started": "2026-12-29T09:39:38Z",
        "finished": "2026-12-29T09:50:29Z",
        "report": "Copies and the index are uploaded, confirmed and removed by the committed uploader. It names every target by an absolute path that is checked to lie in the folder it was started for, and never sends a command that changes the folder on the server. publish-copies.sh takes the removals first, asks GitHub once more before each copy it sends, and tries no other copy when the server gives no login. report.sh writes the summary table and fails the run on any trouble. The FTP client is committed as published, with a test of every file's checksum. The uploader was also tried against Pure-FTPd, ProFTPD and a server that refuses on demand; nothing outside the uploaded folder changed. Repository list, copied-file refusal and boards index: no later stage builds more of their scripts or pages. The workflow, the next stage, is what starts them, so none of the three runs before it. No committed file is known that fetch.sh accepts and limit.sh would refuse once prepared: a prepared copy repeats the committed names, adds only index.html files, and changes no file's beginning."
      },
      {
        "id": "S6",
        "name": "The workflow",
        "state": "done",
        "rows": [
          "publish-copies",
          "upload-target",
          "keeping-current",
          "workflow-checks",
          "hosting-space",
          "copies-only"
        ],
        "brief": "The boards workflow ties the parts together, with guards on what only its file says.",
        "kind": "work",
        "steps": [
          {
            "id": "workflow",
            "name": "The workflow",
            "state": "done",
            "finished": "2026-12-29T09:50:56Z"
          },
          {
            "id": "guards",
            "name": "The guards",
            "state": "done",
            "finished": "2026-12-29T09:54:05Z"
          }
        ],
        "started": "2026-12-29T09:50:29Z",
        "finished": "2026-12-29T09:54:05Z",
        "report": "publish-boards.yml ties the scripts, the page maker and the uploader together. It starts twice an hour, on a push to main that changes the boards or the page maker, through the API and by hand, and its runs queue. One job compares and prepares and does not see the FTP login; the other uploads and reports. Tests hold the triggers, main as its only source, the queue, the time limits, read-only permissions, no environment, no value inside a command, and the login in the two upload steps alone."
      },
      {
        "id": "S7",
        "name": "The rule",
        "state": "done",
        "rows": [
          "keeping-current",
          "deployment-rules"
        ],
        "brief": "Both deployment documents say what now goes live directly.",
        "kind": "work",
        "started": "2026-12-29T09:54:05Z",
        "finished": "2026-12-29T09:54:05Z",
        "report": "CLAUDE.md and docs/DEPLOYMENT.md say that docs/ and everything under /boards/ go live directly, and that nothing else does. The deployment document describes the boards workflow, its uploader, its folder and its variable, how to start the first publish, and what to do about each trouble a run can name."
      },
      {
        "id": "S8",
        "name": "Checks",
        "state": "done",
        "rows": [
          "publish-copies",
          "upload-target",
          "readable-plan-documents",
          "workflow-checks"
        ],
        "brief": "Builds, tests, deliberate breakage, every document converted and an upload rehearsed against a local server.",
        "kind": "check",
        "steps": [
          {
            "id": "build",
            "name": "Builds and tests",
            "state": "done",
            "finished": "2026-12-29T09:56:13Z"
          },
          {
            "id": "breaks",
            "name": "Each breakage fails its test",
            "state": "done",
            "finished": "2026-12-29T10:21:44Z"
          },
          {
            "id": "corpus",
            "name": "Every document and diagram",
            "state": "done",
            "finished": "2026-12-29T09:58:07Z"
          },
          {
            "id": "rehearsal",
            "name": "Upload against a local server",
            "state": "done",
            "finished": "2026-12-29T10:00:37Z"
          },
          {
            "id": "lint",
            "name": "Workflow linter",
            "state": "done",
            "finished": "2026-12-29T10:24:19Z"
          },
          {
            "id": "status",
            "name": "Stray files and diffs",
            "state": "done",
            "finished": "2026-12-29T10:24:19Z"
          }
        ],
        "started": "2026-12-29T09:54:05Z",
        "finished": "2026-12-29T10:24:19Z",
        "report": "All builds and tests pass: 222 tests of the page maker and the workflows, and the 15 on the served API reference, none skipped. Each of the 33 changes that a named test has to catch was made, caught and undone; one was missed at first, and its test now uses a change that keeps a file's size. All 1,152 source files of the listed repositories (219.9 MB) become 1,393 files in 929 folders (228.9 MB), every document converts, and 296 of 297 diagrams draw, as expected; the one that does not is in MyGameTools. The upload steps ran over these copies against Pure-FTPd and ProFTPD: a first publish, the same again, a changed source, a read-only folder and the run after it, and a removal. Nothing outside the boards changed. The workflow linter has its one known complaint, the key queue.",
        "result": "passed"
      }
    ],
    "remediation": null,
    "open": [
      {
        "text": "Whether a push in another repository can start this repository's workflow is not yet checked against GitHub's documentation",
        "raised": "research-planning",
        "shownOpen": "2026-12-29T03:09:13Z",
        "resolved": "2026-12-29T06:37:17Z"
      },
      {
        "text": "What happens to a copy when its repository is renamed, moved or blocked by GitHub, and to a file kept in Git LFS, is open.",
        "raised": "verification-started",
        "ref": "research/reading-other-repositories.md#gaps",
        "shownOpen": "2026-12-29T04:09:03Z",
        "resolved": "2026-12-29T04:34:44Z"
      },
      {
        "text": "GitHub's documentation gives no bound on how late a timed run starts, so how often to ask for the check is open.",
        "raised": "verification-started",
        "ref": "research/starting-the-workflow.md#gaps",
        "shownOpen": "2026-12-29T04:09:03Z",
        "resolved": "2026-12-29T04:36:10Z"
      },
      {
        "text": "A refusal by the server that passes could put an upload into the site's root.",
        "raised": "plan-stage",
        "ref": "plan.md#why-an-upload-cannot-leave-its-folder",
        "shownOpen": "2026-12-29T08:34:33Z",
        "resolved": "2026-12-29T08:34:33Z"
      }
    ],
    "event": {
      "name": "landed",
      "at": "2026-12-29T17:23:16Z"
    },
    "history": {
      "sizing": [
        {
          "since": null,
          "ended": "2026-12-29T02:15:33Z",
          "endedBy": "sized",
          "to": "interview"
        }
      ],
      "interview": [
        {
          "since": "2026-12-29T02:15:33Z",
          "ended": "2026-12-29T02:33:17Z",
          "endedBy": "halted",
          "to": "interview",
          "event": {
            "name": "sized",
            "at": "2026-12-29T02:15:33Z"
          },
          "detail": "The requirements are being checked for gaps before the design starts.",
          "interview": [
            {
              "text": "What opens when a reader clicks a plan or research document on a board?",
              "options": [
                "A web page on the site, made from the document",
                "The document on GitHub",
                "The plain text in the browser"
              ],
              "answer": "A web page on the site, made from the document.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "May the pages the copying job makes itself go live without staging and approval, like the copies?",
              "options": [
                "Yes, everything under the boards' address",
                "No, changes to how those pages look are staged and approved first"
              ],
              "answer": "Yes, everything under the boards' address.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "At which address does each repository's set live?",
              "options": [
                "All under /boards/, this repository's set included",
                "Each repository at the top of the site, with the index at /boards/",
                "All under /boards/, without this repository"
              ],
              "answer": "All under `/boards/`, this repository's set included.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "How soon does a landed change show on the site when nobody starts the job?",
              "options": [
                "Within about an hour",
                "Within about a day",
                "Within minutes, started by whoever lands the change"
              ],
              "answer": "Within about an hour.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "If one repository holds a file the site must never hold, what happens to its boards?",
              "options": [
                "The last good copy stays until the file is gone",
                "Everything except that file is updated",
                "Its boards come down until the file is gone",
                "Nothing is updated for any repository"
              ],
              "answer": "The last good copy stays until the file is gone.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "Where does the Boards link in the site's footer lead?",
              "options": [
                "Unchanged, with a link to the new index on the documents page",
                "To the new index directly"
              ],
              "answer": "Unchanged, with a link to the new index on the documents page.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            }
          ],
          "held": true
        },
        {
          "since": "2026-12-29T02:47:58Z",
          "ended": "2026-12-29T03:09:13Z",
          "endedBy": "research-planning",
          "to": "research",
          "event": {
            "name": "resumed",
            "at": "2026-12-29T02:47:58Z"
          },
          "detail": "All six questions are answered as recommended: the boards and pages made from their documents open under /boards/, go live without staging, are checked every hour, and a repository holding a refused file keeps its last good copy.",
          "interview": [
            {
              "text": "What opens when a reader clicks a plan or research document on a board?",
              "options": [
                "A web page on the site, made from the document",
                "The document on GitHub",
                "The plain text in the browser"
              ],
              "answer": "A web page on the site, made from the document.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "May the pages the copying job makes itself go live without staging and approval, like the copies?",
              "options": [
                "Yes, everything under the boards' address",
                "No, changes to how those pages look are staged and approved first"
              ],
              "answer": "Yes, everything under the boards' address.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "At which address does each repository's set live?",
              "options": [
                "All under /boards/, this repository's set included",
                "Each repository at the top of the site, with the index at /boards/",
                "All under /boards/, without this repository"
              ],
              "answer": "All under `/boards/`, this repository's set included.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "How soon does a landed change show on the site when nobody starts the job?",
              "options": [
                "Within about an hour",
                "Within about a day",
                "Within minutes, started by whoever lands the change"
              ],
              "answer": "Within about an hour.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "If one repository holds a file the site must never hold, what happens to its boards?",
              "options": [
                "The last good copy stays until the file is gone",
                "Everything except that file is updated",
                "Its boards come down until the file is gone",
                "Nothing is updated for any repository"
              ],
              "answer": "The last good copy stays until the file is gone.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            },
            {
              "text": "Where does the Boards link in the site's footer lead?",
              "options": [
                "Unchanged, with a link to the new index on the documents page",
                "To the new index directly"
              ],
              "answer": "Unchanged, with a link to the new index on the documents page.",
              "asked": "2026-12-29T02:33:17Z",
              "answered": "2026-12-29T02:47:58Z"
            }
          ]
        }
      ],
      "research": [
        {
          "since": "2026-12-29T03:09:13Z",
          "ended": "2026-12-29T06:38:12Z",
          "endedBy": "researched",
          "to": "plan",
          "event": {
            "name": "verification-started",
            "at": "2026-12-29T04:09:03Z"
          },
          "detail": "Research: verifying 6 findings.",
          "open": [
            {
              "text": "Whether a push in another repository can start this repository's workflow is not yet checked against GitHub's documentation",
              "raised": "research-planning",
              "shownOpen": "2026-12-29T03:09:13Z"
            },
            {
              "text": "What happens to a copy when its repository is renamed, moved or blocked by GitHub, and to a file kept in Git LFS, is open.",
              "raised": "verification-started",
              "ref": "research/reading-other-repositories.md#gaps",
              "shownOpen": "2026-12-29T04:09:03Z"
            },
            {
              "text": "GitHub's documentation gives no bound on how late a timed run starts, so how often to ask for the check is open.",
              "raised": "verification-started",
              "ref": "research/starting-the-workflow.md#gaps",
              "shownOpen": "2026-12-29T04:09:03Z"
            }
          ],
          "research": {
            "phase": "complete",
            "drafted": 0,
            "since": {
              "planning": "2026-12-29T03:09:13Z",
              "research": "2026-12-29T03:09:03Z",
              "verification": "2026-12-29T04:09:03Z",
              "complete": "2026-12-29T06:38:12Z"
            }
          },
          "questions": [
            {
              "question": "starting-the-workflow",
              "rows": [
                "keeping-current"
              ],
              "findings": "research/starting-the-workflow.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:16:13Z"
            },
            {
              "question": "reading-other-repositories",
              "rows": [
                "repository-list",
                "publish-copies"
              ],
              "findings": "research/reading-other-repositories.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:16:48Z"
            },
            {
              "question": "document-addresses-and-links",
              "rows": [
                "readable-plan-documents",
                "cross-repository-links"
              ],
              "findings": "research/document-addresses-and-links.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:21:05Z"
            },
            {
              "question": "markdown-to-html",
              "rows": [
                "readable-plan-documents"
              ],
              "findings": "research/markdown-to-html.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:27:34Z"
            },
            {
              "question": "diagrams-in-documents",
              "rows": [
                "readable-plan-documents"
              ],
              "findings": "research/diagrams-in-documents.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:23:56Z"
            },
            {
              "question": "uploading-many-sets",
              "rows": [
                "upload-target",
                "hosting-space"
              ],
              "findings": "research/uploading-many-sets.md",
              "state": "complete",
              "started": "2026-12-29T03:09:03Z",
              "returned": "2026-12-29T03:21:31Z"
            }
          ]
        }
      ],
      "plan": [
        {
          "since": "2026-12-29T06:38:12Z",
          "ended": "2026-12-29T09:07:15Z",
          "endedBy": "plan-accepted",
          "to": "branch",
          "event": {
            "name": "plan-stage",
            "at": "2026-12-29T09:05:54Z"
          },
          "detail": "consequences.md records what landings in other repositories now publish, what stays on the present upload, eight follow-ups with the call at each landing first, and what the design accepts.",
          "plan": {
            "state": "writing",
            "since": "2026-12-29T06:38:12Z",
            "stages": [
              {
                "id": "write",
                "state": "done",
                "started": "2026-12-29T06:38:12Z",
                "finished": "2026-12-29T06:54:00Z",
                "report": "The plan is drafted in full, with nothing in it left for a decision. The check starts with how an upload is kept off the site's own front page when the host refuses a folder."
              },
              {
                "id": "check",
                "state": "done",
                "started": "2026-12-29T06:54:00Z",
                "finished": "2026-12-29T08:34:33Z",
                "report": "The check gave the boards an uploader of their own that names every target by an absolute path, so that a refused step cannot put a file outside /boards/, and accepted the plan.",
                "result": "accepted"
              },
              {
                "id": "consequences",
                "state": "done",
                "started": "2026-12-29T08:34:33Z",
                "finished": "2026-12-29T09:05:54Z",
                "report": "consequences.md records what landings in other repositories now publish, what stays on the present upload, eight follow-ups with the call at each landing first, and what the design accepts."
              },
              {
                "id": "report",
                "state": "done",
                "started": "2026-12-29T09:05:54Z",
                "finished": "2026-12-29T09:07:15Z",
                "report": "The plan is accepted: one workflow with two jobs, a module that makes the pages, an uploader that writes only under /boards/, and eight stages."
              }
            ]
          }
        }
      ],
      "branch": [
        {
          "since": "2026-12-29T09:07:15Z",
          "ended": "2026-12-29T09:10:13Z",
          "endedBy": "branch-cut",
          "to": "implementation",
          "event": {
            "name": "plan-accepted",
            "at": "2026-12-29T09:07:15Z"
          },
          "detail": "The plan is accepted: one workflow with two jobs, a module that makes the pages, an uploader that writes only under /boards/, and eight stages.",
          "branch": "feat/issue-130-publish-repository-boards"
        }
      ],
      "implementation": [
        {
          "since": "2026-12-29T09:10:13Z",
          "ended": "2026-12-29T10:25:20Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T10:24:19Z",
            "note": "S8 reported done; Quality Review next"
          },
          "detail": "All builds and tests pass: 222 tests of the page maker and the workflows, and the 15 on the served API reference, none skipped. Each of the 33 changes that a named test has to catch was made, caught and undone; one was missed at first, and its test now uses a change that keeps a file's size. All 1,152 source files of the listed repositories (219.9 MB) become 1,393 files in 929 folders (228.9 MB), every document converts, and 296 of 297 diagrams draw, as expected; the one that does not is in MyGameTools. The upload steps ran over these copies against Pure-FTPd and ProFTPD: a first publish, the same again, a changed source, a read-only folder and the run after it, and a removal. Nothing outside the boards changed. The workflow linter has its one known complaint, the key queue.",
          "stages": [
            {
              "id": "S1",
              "name": "Site folders",
              "state": "done",
              "rows": [
                "upload-target",
                "workflow-checks"
              ],
              "brief": "The production and staging folder defaults are written once, and both existing workflows read them there.",
              "kind": "work",
              "steps": [
                {
                  "id": "action",
                  "name": "The action",
                  "state": "done",
                  "finished": "2026-12-29T09:11:10Z"
                },
                {
                  "id": "deploy",
                  "name": "The site deployment",
                  "state": "done",
                  "finished": "2026-12-29T09:11:24Z"
                },
                {
                  "id": "docs",
                  "name": "The documents publish",
                  "state": "done",
                  "finished": "2026-12-29T09:11:24Z"
                },
                {
                  "id": "guard",
                  "name": "The test inputs and the guard",
                  "state": "done",
                  "finished": "2026-12-29T09:12:16Z"
                }
              ],
              "started": "2026-12-29T09:10:13Z",
              "finished": "2026-12-29T09:12:16Z",
              "report": "The production and staging folder defaults now stand in one action, .github/actions/site-folders, which the site deployment and the documents publish read. The names and commands of the existing steps are unchanged; only their inputs, the place of one checkout step and four comments moved. A new test holds that each default is written once under .github/. All 22 workflow-checks tests pass."
            },
            {
              "id": "S2",
              "name": "Page maker",
              "state": "done",
              "rows": [
                "publish-copies",
                "boards-index",
                "cross-repository-links",
                "readable-plan-documents"
              ],
              "brief": "A new module turns a repository's two folders into its web pages, and works out what is live after a run.",
              "kind": "work",
              "steps": [
                {
                  "id": "module",
                  "name": "The module",
                  "state": "done",
                  "finished": "2026-12-29T09:14:41Z"
                },
                {
                  "id": "documents",
                  "name": "Documents to pages",
                  "state": "done",
                  "finished": "2026-12-29T09:22:03Z"
                },
                {
                  "id": "links",
                  "name": "Addresses and board copies",
                  "state": "done",
                  "finished": "2026-12-29T09:22:03Z"
                },
                {
                  "id": "pages",
                  "name": "A repository's folder",
                  "state": "done",
                  "finished": "2026-12-29T09:22:03Z"
                },
                {
                  "id": "records",
                  "name": "The plan and what is live",
                  "state": "done",
                  "finished": "2026-12-29T09:22:03Z"
                }
              ],
              "started": "2026-12-29T09:12:16Z",
              "finished": "2026-12-29T09:22:03Z",
              "report": "The new module board-pages turns the fetched files of a repository into the folder of its copy: documents become pages with GitHub's anchors and a short list of safe raw HTML, boards get one line that loads the links script, and folders without an index get a listing. It also works out which copies stand on the site after a run. 52 tests pass, hostile input and a 700 kB document among them."
            },
            {
              "id": "S3",
              "name": "Shared files",
              "state": "done",
              "rows": [
                "boards-index",
                "cross-repository-links",
                "readable-plan-documents",
                "workflow-checks"
              ],
              "brief": "The index and the files every page shares, with links and diagrams tried in a browser.",
              "kind": "work",
              "steps": [
                {
                  "id": "files",
                  "name": "Links, theme, styles and diagrams",
                  "state": "done",
                  "finished": "2026-12-29T09:22:42Z"
                },
                {
                  "id": "index",
                  "name": "The index and the site command",
                  "state": "done",
                  "finished": "2026-12-29T09:26:31Z"
                },
                {
                  "id": "browser",
                  "name": "The tests in Chrome",
                  "state": "done",
                  "finished": "2026-12-29T09:26:31Z"
                }
              ],
              "started": "2026-12-29T09:22:03Z",
              "finished": "2026-12-29T09:26:31Z",
              "report": "The index at /boards/, the script that settles links between copies, the shared styles and theme, and the diagram drawing with the committed Mermaid 11.17.2 are in place, with the command that writes them. Chrome opens published pages in the tests: five of six sample diagrams draw, the broken one shows its source, and links added after loading are settled too. All 71 tests of the module pass, none skipped."
            },
            {
              "id": "S4",
              "name": "Reading and deciding",
              "state": "done",
              "rows": [
                "publish-copies",
                "repository-list",
                "copied-file-refusal",
                "upload-target",
                "keeping-current",
                "workflow-checks",
                "hosting-space",
                "copies-only"
              ],
              "brief": "A run compares the listed repositories with what is live, fetches what changed and holds it to the size limit.",
              "kind": "work",
              "steps": [
                {
                  "id": "common",
                  "name": "Shared functions",
                  "state": "done",
                  "finished": "2026-12-29T09:29:07Z"
                },
                {
                  "id": "target",
                  "name": "The folder check",
                  "state": "done",
                  "finished": "2026-12-29T09:29:16Z"
                },
                {
                  "id": "compare",
                  "name": "The comparison",
                  "state": "done",
                  "finished": "2026-12-29T09:35:50Z"
                },
                {
                  "id": "fetch",
                  "name": "Fetch and refusal",
                  "state": "done",
                  "finished": "2026-12-29T09:39:38Z"
                },
                {
                  "id": "limit",
                  "name": "The size limit",
                  "state": "done",
                  "finished": "2026-12-29T09:39:38Z"
                }
              ],
              "started": "2026-12-29T09:26:31Z",
              "finished": "2026-12-29T09:39:38Z",
              "report": "The scripts that decide what a run does are in place. check-target.sh works out the boards folder and refuses one that touches staging, the documents or the root. compare.sh reads the list, the records on the site and GitHub, and writes the plan; a copy whose repository is refused goes only after three rounds five minutes apart in which another repository answers. fetch.sh writes the two folders byte for byte and holds back a repository with a file that must not be published. limit.sh counts the prepared copies and sends none past the limit. Tests start the committed scripts against a local web server, local git repositories and a table of GitHub answers."
            },
            {
              "id": "S5",
              "name": "Uploading and confirming",
              "state": "done",
              "rows": [
                "publish-copies",
                "repository-list",
                "copied-file-refusal",
                "upload-target",
                "boards-index",
                "workflow-checks"
              ],
              "brief": "Copies and the index are uploaded, confirmed and removed by absolute paths alone, and a run's results are reported.",
              "kind": "work",
              "steps": [
                {
                  "id": "client",
                  "name": "The FTP client",
                  "state": "done",
                  "finished": "2026-12-29T09:40:57Z"
                },
                {
                  "id": "uploader",
                  "name": "The uploader and its tests",
                  "state": "done",
                  "finished": "2026-12-29T09:47:27Z"
                },
                {
                  "id": "copies",
                  "name": "The order of a run's uploads",
                  "state": "done",
                  "finished": "2026-12-29T09:47:27Z"
                },
                {
                  "id": "report",
                  "name": "The summary",
                  "state": "done",
                  "finished": "2026-12-29T09:47:27Z"
                }
              ],
              "started": "2026-12-29T09:39:38Z",
              "finished": "2026-12-29T09:50:29Z",
              "report": "Copies and the index are uploaded, confirmed and removed by the committed uploader. It names every target by an absolute path that is checked to lie in the folder it was started for, and never sends a command that changes the folder on the server. publish-copies.sh takes the removals first, asks GitHub once more before each copy it sends, and tries no other copy when the server gives no login. report.sh writes the summary table and fails the run on any trouble. The FTP client is committed as published, with a test of every file's checksum. The uploader was also tried against Pure-FTPd, ProFTPD and a server that refuses on demand; nothing outside the uploaded folder changed. Repository list, copied-file refusal and boards index: no later stage builds more of their scripts or pages. The workflow, the next stage, is what starts them, so none of the three runs before it. No committed file is known that fetch.sh accepts and limit.sh would refuse once prepared: a prepared copy repeats the committed names, adds only index.html files, and changes no file's beginning."
            },
            {
              "id": "S6",
              "name": "The workflow",
              "state": "done",
              "rows": [
                "publish-copies",
                "upload-target",
                "keeping-current",
                "workflow-checks",
                "hosting-space",
                "copies-only"
              ],
              "brief": "The boards workflow ties the parts together, with guards on what only its file says.",
              "kind": "work",
              "steps": [
                {
                  "id": "workflow",
                  "name": "The workflow",
                  "state": "done",
                  "finished": "2026-12-29T09:50:56Z"
                },
                {
                  "id": "guards",
                  "name": "The guards",
                  "state": "done",
                  "finished": "2026-12-29T09:54:05Z"
                }
              ],
              "started": "2026-12-29T09:50:29Z",
              "finished": "2026-12-29T09:54:05Z",
              "report": "publish-boards.yml ties the scripts, the page maker and the uploader together. It starts twice an hour, on a push to main that changes the boards or the page maker, through the API and by hand, and its runs queue. One job compares and prepares and does not see the FTP login; the other uploads and reports. Tests hold the triggers, main as its only source, the queue, the time limits, read-only permissions, no environment, no value inside a command, and the login in the two upload steps alone."
            },
            {
              "id": "S7",
              "name": "The rule",
              "state": "done",
              "rows": [
                "keeping-current",
                "deployment-rules"
              ],
              "brief": "Both deployment documents say what now goes live directly.",
              "kind": "work",
              "started": "2026-12-29T09:54:05Z",
              "finished": "2026-12-29T09:54:05Z",
              "report": "CLAUDE.md and docs/DEPLOYMENT.md say that docs/ and everything under /boards/ go live directly, and that nothing else does. The deployment document describes the boards workflow, its uploader, its folder and its variable, how to start the first publish, and what to do about each trouble a run can name."
            },
            {
              "id": "S8",
              "name": "Checks",
              "state": "done",
              "rows": [
                "publish-copies",
                "upload-target",
                "readable-plan-documents",
                "workflow-checks"
              ],
              "brief": "Builds, tests, deliberate breakage, every document converted and an upload rehearsed against a local server.",
              "kind": "check",
              "steps": [
                {
                  "id": "build",
                  "name": "Builds and tests",
                  "state": "done",
                  "finished": "2026-12-29T09:56:13Z"
                },
                {
                  "id": "breaks",
                  "name": "Each breakage fails its test",
                  "state": "done",
                  "finished": "2026-12-29T10:21:44Z"
                },
                {
                  "id": "corpus",
                  "name": "Every document and diagram",
                  "state": "done",
                  "finished": "2026-12-29T09:58:07Z"
                },
                {
                  "id": "rehearsal",
                  "name": "Upload against a local server",
                  "state": "done",
                  "finished": "2026-12-29T10:00:37Z"
                },
                {
                  "id": "lint",
                  "name": "Workflow linter",
                  "state": "done",
                  "finished": "2026-12-29T10:24:19Z"
                },
                {
                  "id": "status",
                  "name": "Stray files and diffs",
                  "state": "done",
                  "finished": "2026-12-29T10:24:19Z"
                }
              ],
              "started": "2026-12-29T09:54:05Z",
              "finished": "2026-12-29T10:24:19Z",
              "report": "All builds and tests pass: 222 tests of the page maker and the workflows, and the 15 on the served API reference, none skipped. Each of the 33 changes that a named test has to catch was made, caught and undone; one was missed at first, and its test now uses a change that keeps a file's size. All 1,152 source files of the listed repositories (219.9 MB) become 1,393 files in 929 folders (228.9 MB), every document converts, and 296 of 297 diagrams draw, as expected; the one that does not is in MyGameTools. The upload steps ran over these copies against Pure-FTPd and ProFTPD: a first publish, the same again, a changed source, a read-only folder and the run after it, and a removal. Nothing outside the boards changed. The workflow linter has its one known complaint, the key queue.",
              "result": "passed"
            }
          ]
        }
      ],
      "qa": [
        {
          "since": "2026-12-29T10:25:20Z",
          "ended": "2026-12-29T10:38:29Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T10:25:20Z",
            "note": "Quality Review 1: running"
          },
          "detail": "Quality Review 1 running.",
          "qa": [
            {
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
              "report": "build/reports/tests/index.html",
              "note": "Changes requested, with 15 findings on the change as it stands at `001ecec`: eight in the tests and seven in the code, three of them minor. They touch eight of the twelve Rows. Copying the boards: uploads could go on after the upload step ran out of time; a copy whose record is damaged could not be removed, and the message named the wrong cause; and, minor, the GitHub token reached every step of the second job. Refusing copied files: a check that failed by itself read as nothing refused. The upload's target: a file whose size the site does not name counted as whole; no test for a file the site refuses to serve. The index: no test that its upload leaves the copies alone. Plan documents, minor: `HostileDocumentsTest` stands in the wrong test set. Keeping current: an answer of the site that broke off was read as a full one; no test for the control repository failing in a later round. The tests of the publish path: none of the action that gives the site's folders; none that the workflow's folder check and its two reports stay wired; none that hands one part's real output to the next; and, minor, the login check missed a step that takes every secret at once. Hosting space: a first publish without a limit could still send the index. The 237 tests the run lists, of the page maker, the workflows and the served API reference, all pass. One more fault came up while these were fixed and is none of the 15: a failing tool could make a repository look empty, which would have removed its copy; `a7ec561` fixes it. The plan was revised first where a finding needed it, and all 15 are fixed at `17523a5`."
            }
          ]
        },
        {
          "since": "2026-12-29T11:47:55Z",
          "ended": "2026-12-29T12:01:13Z",
          "endedBy": "qa-pass",
          "to": "remediation",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T11:47:55Z",
            "note": "Quality Review 2: running"
          },
          "detail": "Quality Review 2 running.",
          "qa": [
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
            }
          ]
        },
        {
          "since": "2026-12-29T12:20:10Z",
          "ended": "2026-12-29T12:31:59Z",
          "endedBy": "qa-pass",
          "to": "document",
          "event": {
            "name": "qa-pass",
            "at": "2026-12-29T12:20:10Z",
            "note": "Quality Review 3: running"
          },
          "detail": "Quality Review 3 running.",
          "qa": [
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
          ]
        }
      ],
      "remediation": [
        {
          "since": "2026-12-29T10:38:29Z",
          "ended": "2026-12-29T11:47:55Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T11:47:33Z",
            "note": "2 of 3 stages done; the next current"
          },
          "detail": "All 15 findings are fixed, and so is a fault found while fixing: a failing tool could make a repository look empty and remove its copy. 247 tests pass, none skipped. The uploads were rehearsed again against two local FTP servers, now also with a copy whose record is damaged: nothing outside the boards folder changed, and both servers behaved alike. Spaceship's own server is still untried.",
          "remediation": {
            "pass": 1,
            "route": "re-plan-then-remediation",
            "steps": [
              {
                "id": "re-pass",
                "name": "Update the plan",
                "state": "done",
                "finished": "2026-12-29T11:27:19Z",
                "report": "The plan now settles the six findings that needed it: no copy's upload starts after 55 minutes, a copy whose list of files is lost is left alone and named, the limit holds back copies and nothing else, the GitHub token reaches only the two upload steps, one test runs the whole chain, and the test with hostile documents moves to the nonfunctional set. The other findings are fixed and tested, with 242 tests passing."
              },
              {
                "id": "fixes",
                "name": "Fix the findings",
                "state": "done",
                "started": "2026-12-29T11:27:19Z",
                "finished": "2026-12-29T11:47:33Z",
                "report": "All 15 findings are fixed, and so is a fault found while fixing: a failing tool could make a repository look empty and remove its copy. 247 tests pass, none skipped. The uploads were rehearsed again against two local FTP servers, now also with a copy whose record is damaged: nothing outside the boards folder changed, and both servers behaved alike. Spaceship's own server is still untried."
              },
              {
                "id": "review",
                "name": "Review again",
                "state": "current",
                "started": "2026-12-29T11:47:33Z"
              }
            ]
          },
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
            }
          ]
        },
        {
          "since": "2026-12-29T12:01:13Z",
          "ended": "2026-12-29T12:20:10Z",
          "endedBy": "qa-pass",
          "to": "qa",
          "event": {
            "name": "implementation-stage",
            "at": "2026-12-29T12:20:10Z",
            "note": "1 of 2 stages done; the next current"
          },
          "detail": "All four findings are fixed, and two more places of the same kind in the comparison script. 252 tests pass, none skipped. The uploader did not change, so the rehearsal on the local FTP servers was not repeated.",
          "remediation": {
            "pass": 2,
            "route": "remediation",
            "steps": [
              {
                "id": "fixes",
                "name": "Fix the findings",
                "state": "done",
                "finished": "2026-12-29T12:20:10Z",
                "report": "All four findings are fixed, and two more places of the same kind in the comparison script. 252 tests pass, none skipped. The uploader did not change, so the rehearsal on the local FTP servers was not repeated."
              },
              {
                "id": "review",
                "name": "Review again",
                "state": "current",
                "started": "2026-12-29T12:20:10Z"
              }
            ]
          },
          "qa": [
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
            }
          ]
        }
      ],
      "document": [
        {
          "since": "2026-12-29T12:31:59Z",
          "ended": "2026-12-29T13:55:34Z",
          "endedBy": "halted",
          "to": "document",
          "event": {
            "name": "document",
            "at": "2026-12-29T13:49:01Z",
            "note": "7 of 7 stages done"
          },
          "detail": "Document: 7 of 7 stages done; every stage done.",
          "document": {
            "tasks": [
              {
                "id": "documentation-review",
                "name": "Review the documentation",
                "state": "done",
                "started": "2026-12-29T12:31:59Z",
                "finished": "2026-12-29T12:38:56Z"
              },
              {
                "id": "reconcile-documentation",
                "name": "Reconcile the documentation",
                "state": "done",
                "started": "2026-12-29T12:38:56Z",
                "finished": "2026-12-29T13:01:30Z"
              },
              {
                "id": "dokka-check",
                "name": "Check the API reference",
                "state": "done",
                "finished": "2026-12-29T13:01:30Z"
              },
              {
                "id": "reconcile-plan",
                "name": "Reconcile the plan",
                "state": "done",
                "started": "2026-12-29T13:01:30Z",
                "finished": "2026-12-29T13:23:17Z"
              },
              {
                "id": "readme-changelog",
                "name": "README and CHANGELOG",
                "state": "done",
                "started": "2026-12-29T13:23:17Z",
                "finished": "2026-12-29T13:27:59Z",
                "report": "The README names both exemptions from staging, the boards workflow with its ways of starting, the new module and the size limit among the variables. The CHANGELOG has the boards publish, its page module and the shared folder defaults. The deployment guide's troubles table has the two endings of a record that could not be checked, and its text on what starts the workflow no longer says that other repositories call it already."
              },
              {
                "id": "state-boards",
                "name": "State boards",
                "state": "done",
                "started": "2026-12-29T13:27:59Z",
                "finished": "2026-12-29T13:43:10Z"
              },
              {
                "id": "document-landing",
                "name": "Document commit",
                "state": "done",
                "started": "2026-12-29T13:43:10Z",
                "finished": "2026-12-29T13:49:01Z"
              }
            ]
          },
          "held": true,
          "asked": [
            {
              "text": "May this land? The merge publishes docs/ to the live site and deploys the site to staging; no copy of the boards goes out.",
              "answer": null,
              "asked": "2026-12-29T13:55:34Z",
              "answered": "2026-12-29T14:47:59Z"
            },
            {
              "text": "When does the issue close?",
              "options": [
                "After the first publish is seen working on the live site",
                "At the landing"
              ],
              "answer": null,
              "asked": "2026-12-29T13:55:34Z",
              "answered": "2026-12-29T14:47:59Z"
            }
          ]
        }
      ],
      "landing": [
        {
          "since": "2026-12-29T14:47:59Z",
          "ended": "2026-12-29T14:48:33Z",
          "endedBy": "merge",
          "to": "merge",
          "event": {
            "name": "landing",
            "at": "2026-12-29T14:47:59Z",
            "note": "land accepted"
          },
          "detail": "Landing: the land accepted; the branch carries the code, the version bump, the reconciled documents and the state boards."
        }
      ],
      "merge": [
        {
          "since": "2026-12-29T14:48:33Z",
          "ended": "2026-12-29T15:09:13Z",
          "endedBy": "landed",
          "to": "landed",
          "event": {
            "name": "landed",
            "at": "2026-12-29T15:05:29Z"
          },
          "detail": "Landed in PR #141. Nothing is live under `/boards/` yet: the owner sets `SPACESHIP_BOARDS_MAX_MB` and starts the first publish by hand. #130 stays open until that publish is seen working on the live site."
        }
      ]
    },
    "next": null,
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
        "since": "2026-12-29T02:33:17Z",
        "ended": "2026-12-29T02:47:58Z",
        "by": "halted"
      },
      {
        "step": "document",
        "since": "2026-12-29T13:55:34Z",
        "ended": "2026-12-29T14:47:59Z",
        "by": "halted"
      }
    ],
    "document": {
      "tasks": [
        {
          "id": "documentation-review",
          "name": "Review the documentation",
          "state": "done",
          "started": "2026-12-29T12:31:59Z",
          "finished": "2026-12-29T12:38:56Z"
        },
        {
          "id": "reconcile-documentation",
          "name": "Reconcile the documentation",
          "state": "done",
          "started": "2026-12-29T12:38:56Z",
          "finished": "2026-12-29T13:01:30Z"
        },
        {
          "id": "dokka-check",
          "name": "Check the API reference",
          "state": "done",
          "finished": "2026-12-29T13:01:30Z"
        },
        {
          "id": "reconcile-plan",
          "name": "Reconcile the plan",
          "state": "done",
          "started": "2026-12-29T13:01:30Z",
          "finished": "2026-12-29T13:23:17Z"
        },
        {
          "id": "readme-changelog",
          "name": "README and CHANGELOG",
          "state": "done",
          "started": "2026-12-29T13:23:17Z",
          "finished": "2026-12-29T13:27:59Z",
          "report": "The README names both exemptions from staging, the boards workflow with its ways of starting, the new module and the size limit among the variables. The CHANGELOG has the boards publish, its page module and the shared folder defaults. The deployment guide's troubles table has the two endings of a record that could not be checked, and its text on what starts the workflow no longer says that other repositories call it already."
        },
        {
          "id": "state-boards",
          "name": "State boards",
          "state": "done",
          "started": "2026-12-29T13:27:59Z",
          "finished": "2026-12-29T13:43:10Z"
        },
        {
          "id": "document-landing",
          "name": "Document commit",
          "state": "done",
          "started": "2026-12-29T13:43:10Z",
          "finished": "2026-12-29T13:49:01Z"
        }
      ]
    },
    "asked": [
      {
        "step": "document",
        "text": "May this land? The merge publishes docs/ to the live site and deploys the site to staging; no copy of the boards goes out.",
        "answer": null,
        "asked": "2026-12-29T13:55:34Z",
        "answered": "2026-12-29T14:47:59Z"
      },
      {
        "step": "document",
        "text": "When does the issue close?",
        "options": [
          "After the first publish is seen working on the live site",
          "At the landing"
        ],
        "answer": null,
        "asked": "2026-12-29T13:55:34Z",
        "answered": "2026-12-29T14:47:59Z"
      }
    ]
  },
  "milestones": [
    {
      "column": "gap",
      "label": "Research verified",
      "date": "2026-12-29",
      "ref": "research/README.md#verification-results",
      "note": "Six questions and their findings files. 69 claims were opened again at their sources: 61 hold, six fell in a part and two stay unclear in a part; the findings carry the corrected statements."
    },
    {
      "column": "considered",
      "label": "Options weighed",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "The answers to the six questions of the interview, the research's comparisons and the plan's design."
    },
    {
      "column": "verdict",
      "label": "Plan accepted",
      "date": "2026-12-29",
      "ref": "plan.md",
      "note": "One workflow with two jobs, a module that makes the web pages, an uploader that writes only under `/boards/`, and the widened rule, in eight stages."
    },
    {
      "column": "built",
      "label": "Merged",
      "date": "2026-12-29",
      "ref": "PR #141",
      "note": "merged as 1a208f6"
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
      "label": "Halted at the interview: waiting on you (Answers to six questions about what is published, where and when.)"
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
      "label": "Research started: `starting-the-workflow`, `reading-other-repositories`, `document-addresses-and-links`, `markdown-to-html`, `diagrams-in-documents`, `uploading-many-sets`"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `starting-the-workflow`",
      "ref": "research/starting-the-workflow.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `reading-other-repositories`",
      "ref": "research/reading-other-repositories.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `document-addresses-and-links`",
      "ref": "research/document-addresses-and-links.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `uploading-many-sets`",
      "ref": "research/uploading-many-sets.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `diagrams-in-documents`",
      "ref": "research/diagrams-in-documents.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research returned: `markdown-to-html`",
      "ref": "research/markdown-to-html.md"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Verification started: 6 findings"
    },
    {
      "date": "2026-12-29",
      "column": "gap",
      "label": "Research verified; the plan next",
      "ref": "research/README.md"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Open point resolved: What happens to a copy when its repository is renamed, moved or blocked by GitHub, and to a file kept in Git LFS, is open.",
      "ref": "research/reading-other-repositories.md#gaps"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Open point resolved: GitHub's documentation gives no bound on how late a timed run starts, so how often to ask for the check is open.",
      "ref": "research/starting-the-workflow.md#gaps"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Open point resolved: Whether a push in another repository can start this repository's workflow is not yet checked against GitHub's documentation"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: check/accept · write: done — The plan is drafted in full, with nothing in it left for a decision. The check starts with how an upload is kept off the site's own front page when the host refuses a folder."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: write consequences · check/accept: accepted — The check gave the boards an uploader of their own that names every target by an absolute path, so that a refused step cannot put a file outside /boards/, and accepted the plan."
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Open point resolved: A refusal by the server that passes could put an upload into the site's root.",
      "ref": "plan.md#why-an-upload-cannot-leave-its-folder"
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan stage: report · write consequences: done — consequences.md records what landings in other repositories now publish, what stays on the present upload, eight follow-ups with the call at each landing first, and what the design accepts."
    },
    {
      "date": "2026-12-29",
      "column": "verdict",
      "label": "Plan accepted",
      "ref": "plan.md"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Branch `feat/issue-130-publish-repository-boards` cut; implementation starts at S1"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S1 done; S2 current: Page maker"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S2 done; S3 current: Shared files"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S3 done; S4 current: Reading and deciding"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S4 done; S5 current: Uploading and confirming"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S5 done; S6 current: The workflow"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S6 done; S7 current: The rule"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "S7 done; S8 current: Checks"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Implementation done (8 stages); Quality Review next"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 1: changes requested, 15 findings (3 minor, 12 other; 8 test, 7 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 1 stage done; Fix the findings current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Resolution: 2 stages done; Review again current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 2: changes requested, 4 findings (3 minor, 1 other; 2 test, 2 code)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Correction of Quality Review 2: 1 stage done; Review again current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: running"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Quality Review 3: approved"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Review the documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile the documentation current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: Reconcile the plan current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: README and CHANGELOG current"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Document: State boards current"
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
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Halted at the Document step: waiting on you (The owner's go-ahead for the landing, and the answer on when the issue closes.)"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landing: the land accepted"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Merge: merging it"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landed in PR #141, merge 1a208f6",
      "ref": "PR #141"
    },
    {
      "date": "2026-12-29",
      "column": "built",
      "label": "Landed in PR #144, merge 02b6a7f",
      "ref": "PR #144"
    }
  ],
  "rows": [
    {
      "id": "publish-copies",
      "group": "Code",
      "name": "Copying every repository's boards to the site",
      "where": "`.github/workflows/`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          ".github/workflows/publish-boards.yml",
          ".github/scripts/boards/fetch.sh",
          ".github/scripts/boards/publish-copies.sh",
          ".github/scripts/boards/upload-folder.mjs",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RepositoryPages.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/BoardCopy.kt",
          ".github/scripts/boards/compare.sh"
        ],
        "commits": [
          "a6012e7",
          "8b2755f",
          "84aedeb",
          "a0d33e5",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "`fetch.sh` was built to write the two folders of each changed repository from the commit the run compared, byte for byte, and `board-pages` to make the repository's folder for `/boards/` from them, with its own paths. A board gets one line added, and a document becomes a page. Nothing is at `/boards/` yet: the landing started the workflow for the first time, and that run passed and sent nothing. The first publish is still to come and is started by hand.",
            "state": "as-planned"
          },
          {
            "text": "`publish-copies.sh` starts the uploader for one copy after another, removals first, each for 30 minutes at most, and goes on when one fails. No copy is started once 55 minutes have passed or after the server gave no login. A repository that is no longer plainly public is held back just before its upload. Each copy that is not started or is stopped is named with the reason, and the run fails. In one whole run of `BoardsRunTest` three repositories are in trouble, each in its own way: the run names all three and fails, the copy of the one that became private is gone, and the other two copies stay as they were.",
            "state": "amended"
          },
          {
            "text": "`upload-folder.mjs` compares each file's hash with the copy's record on the site and sends the files that differ, and the record. A copy is sent again whole at a start with `resend`, and when its record cannot be used; the run then names its folder. When a copy's record could not be checked at all, the run ends before anything is changed. The run reports a rehearsal over the copies of all listed repositories, against FTP servers on its own machine: a first publish, which sent 1,401 files in 12 uploads, the same again, a changed source and a removal. After the fixes of Quality Review 1 it reports another, now also with a copy whose record is damaged. The uploader has not changed since.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "No upload of a copy starts once the uploads have run for 55 minutes, and a copy that was not started or was stopped is named with the reason.",
            "why": "At a step's time limit GitHub ends the step's own shell alone, so the uploads could go on beside the steps that follow. With the 55 minutes the script ends by itself, and every copy it starts has its whole 30 minutes.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#the-order-and-one-more-question"
          },
          {
            "what": "The GitHub token reaches the two upload steps alone, not every step of the second job.",
            "why": "Only the question to GitHub before each copy needs it. The two steps share one block of settings with the login, so the index's upload is given it as well and does not read it.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#73-githubworkflowspublish-boardsyml-new"
          },
          {
            "what": "A copy that stays, but whose record cannot be used, is sent again whole; the run fails once and names its folder.",
            "why": "Without the record it is not known which files stand there, so one that has left the copy cannot be deleted and may still be public. Deleting the folder on the host makes sure, and the next run sends the copy anew.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#what-becomes-of-each-copy"
          },
          {
            "what": "A copy's record that could not be checked ends the run before anything is changed; only one whose content is wrong counts as a record that cannot be used.",
            "why": "The plan does not name a check that fails by itself. Taken for a record that cannot be used, a good one would have the run advise to delete the folder of a good copy.",
            "when": "Quality Review 2 · Correction",
            "ref": "383a08d",
            "link": "plan.md#the-records"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Only this repository's boards are on the site. The documents publish checks out this repository alone and uploads its `docs/` folder; no workflow reads another repository, so the other repositories' boards open only from a checkout.",
        "evidence": [
          "`.github/workflows/publish-docs.yml:42-43` — the only checkout is this repository's own",
          "`.github/workflows/publish-docs.yml:102-106` — the upload's local folder is `docs/`",
          "#130 — the boards of the other repositories can only be opened from a checkout",
          "`research/README.md`, What measurements settle — 1,152 files in 283 folders to copy, 155 of them boards and 624 Markdown documents, counted 2026-12-29"
        ],
        "source": "#130",
        "link": "research/README.md#what-measurements-settle"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The two folders of each listed repository's default branch stand whole under /boards/, in a folder named after the repository and with the repository's own paths.",
            "ref": "plan.md#publishing-the-copies",
            "excerpt": {
              "ref": "plan.md#publishing-the-copies",
              "heading": "Publishing the copies",
              "paragraph": "One copy is one repository's folder `/boards/<repository>/`, sent on its own by the uploader and described by a record of its own. A copy that is not uploaded is not touched. One that fails leaves the others alone. A finished one is not sent again while nothing about it differs, and of a changed one only the changed files are sent. In a run the removals go first, then the copies one after another, then the index.",
              "hash": "dd3963bff293"
            }
          },
          {
            "text": "Each copy is sent on its own, so one that fails leaves the others alone.",
            "ref": "plan.md#publishing-the-copies",
            "excerpt": {
              "ref": "plan.md#publishing-the-copies",
              "heading": "Publishing the copies",
              "paragraph": "One copy is one repository's folder `/boards/<repository>/`, sent on its own by the uploader and described by a record of its own. A copy that is not uploaded is not touched. One that fails leaves the others alone. A finished one is not sent again while nothing about it differs, and of a changed one only the changed files are sent. In a run the removals go first, then the copies one after another, then the index.",
              "hash": "dd3963bff293"
            }
          },
          {
            "text": "Only the files that changed since the last upload are sent.",
            "ref": "plan.md#publishing-the-copies",
            "excerpt": {
              "ref": "plan.md#publishing-the-copies",
              "heading": "Publishing the copies",
              "paragraph": "One copy is one repository's folder `/boards/<repository>/`, sent on its own by the uploader and described by a record of its own. A copy that is not uploaded is not touched. One that fails leaves the others alone. A finished one is not sent again while nothing about it differs, and of a changed one only the changed files are sent. In a run the removals go first, then the copies one after another, then the index.",
              "hash": "dd3963bff293"
            }
          }
        ],
        "defense": "One copy is one repository's folder, sent on its own and described by a record of its own. A copy that is not uploaded is not touched, and a finished one is not sent again while nothing about it differs. The files are written straight from the commit, so no rule of the source repository changes a byte.",
        "steps": [
          {
            "id": "fetch",
            "what": "Write the two folders of each changed repository from its commit, byte for byte.",
            "files": [
              ".github/scripts/boards/fetch.sh"
            ],
            "check": "`FetchScriptTest` holds the files byte for byte, with attributes that would change them on a checkout",
            "link": "plan.md#75-the-shell-scripts-githubscriptsboards"
          },
          {
            "id": "folder",
            "what": "Turn a repository's two folders into its folder on the site, with its own page and a plain page for each folder without an index.",
            "files": [
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RepositoryPages.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/BoardCopy.kt"
            ],
            "check": "`RepositoryPagesTest` holds the whole folder, and the same bytes twice",
            "link": "plan.md#76-board-pages-new"
          },
          {
            "id": "order",
            "what": "Take the removals first, then one copy after another, and go on when one fails.",
            "files": [
              ".github/scripts/boards/publish-copies.sh"
            ],
            "check": "`PublishCopiesScriptTest` holds the order and that one failure does not stop the rest",
            "link": "plan.md#the-order-and-one-more-question"
          },
          {
            "id": "workflow",
            "what": "Tie the parts together in one workflow with two jobs, one that prepares and one that publishes.",
            "files": [
              ".github/workflows/publish-boards.yml"
            ],
            "check": "`BoardsWorkflowTest` passes",
            "link": "plan.md#73-githubworkflowspublish-boardsyml-new"
          }
        ],
        "tests": [
          "deterministic — `BoardCopyTest`, `LiveCopiesTest`: the line added to a board and the list of live copies after a run",
          "integration — `RepositoryPagesTest`: a small repository to its whole folder",
          "integration — `FetchScriptTest`, `PublishCopiesScriptTest`: what is fetched, and the order of the uploads"
        ],
        "risks": [
          "The time limits are estimates. A copy that passes its limit fails the run; what is finished stands.",
          "A file changed by hand on the host is not seen by an ordinary run. A start with `resend` sends the copy again whole.",
          "A link to a board in a copy that is held back leads to a missing page until the next good run."
        ],
        "source": "plan.md, Publishing the copies",
        "link": "plan.md#publishing-the-copies"
      },
      "options": [
        {
          "id": "folder-and-record-each",
          "name": "A folder and a record for each repository",
          "verdict": "accepted",
          "summary": "Each copy stands under `/boards/<repository>/` with a `record.json` that names its commit and lists every file with its size and hash. A run compares against it.",
          "source": "research/uploading-many-sets.md",
          "link": "research/uploading-many-sets.md#leaving-one-copy-untouched"
        },
        {
          "id": "one-upload-of-everything",
          "name": "One upload of the whole boards folder",
          "why": "Every copy that stays as it is would have to be rebuilt exactly, and one failure would repeat the whole first upload.",
          "verdict": "declined",
          "summary": "All copies would be one folder to the uploader, with one record for all of them.",
          "source": "research/README.md",
          "link": "research/README.md#uploading-confirming-and-removing"
        }
      ]
    },
    {
      "id": "repository-list",
      "group": "Code",
      "name": "Which repositories are copied",
      "where": "`docs/plans/org-work-board/board.json`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          ".github/scripts/boards/compare.sh",
          ".github/scripts/boards/common.sh",
          ".github/scripts/boards/publish-copies.sh",
          ".github/scripts/boards/upload-folder.mjs",
          ".github/scripts/boards/report.sh"
        ],
        "commits": [
          "8b2755f",
          "84aedeb",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "`compare.sh` was built to read the list from the organization work board's data each time it starts, and the workflow starts it in every run. The run the landing started read the list and ended there, as no boards are live yet, so no run has compared the listed repositories with GitHub. The tests start the script over lists of their own.",
            "state": "as-planned"
          },
          {
            "text": "An empty list, an unreadable one or one in another format ends the script with an error before anything is changed.",
            "state": "as-planned"
          },
          {
            "text": "A copy is planned for removal in each of these cases, and `upload-folder.mjs` carries the removal out: it deletes what the copy's record lists, then the folder, and confirms that the address no longer answers. Where the record cannot be used, nothing is deleted: the copy stays public, and every run fails and names the folder that has to be deleted on the host. Anything in the folder that the record does not name keeps it from going, and the run fails and says so. A copy whose repository has left the list is known only from the index's record. When that record could not be checked, the run therefore ends before anything is changed, and the copy is not forgotten.",
            "state": "amended"
          },
          {
            "text": "Where GitHub refuses a repository, the copy is planned for removal only after three rounds, five minutes apart, in which the API and git both refuse it and another public repository answers as usual. A repository the API itself calls private needs no rounds, as the plan has it.",
            "state": "as-planned"
          },
          {
            "text": "The copy of a renamed or moved repository stays, and the run names the new place and fails until the list is corrected.",
            "state": "as-planned"
          },
          {
            "text": "Without a clear answer the last copy stays and `report.sh` fails the run. A tool that fails while the two folders are looked up counts as no answer as well; before, it could make a repository look empty, and its copy would have been removed. GitHub is asked once more before each upload; a repository that is then not plainly public is not sent.",
            "state": "as-planned"
          }
        ],
        "changes": [
          {
            "what": "A copy to be removed whose record cannot be used is left as it is, and every run fails and names its folder until that is deleted on the host.",
            "why": "The record is the only list of the copy's files. A list asked of the server has another form on each kind of server and can name a link that leads out of the folder, so nothing is deleted by guess.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#a-removal"
          },
          {
            "what": "An index's record that could not be checked ends the run before anything is changed, also in a start with `first-publish`; only one whose content is wrong is begun anew there.",
            "why": "The plan does not name a check that fails by itself. A good record begun anew would forget a copy whose repository has left the list, and that copy would stay public unnoticed.",
            "when": "Quality Review 2 · Correction",
            "ref": "383a08d",
            "link": "plan.md#the-records"
          },
          {
            "what": "A file put by hand into a folder further inside a copy is named by another message than the plan gives: the run fails with the folders the site still serves.",
            "why": "The plan has one message for whatever keeps a removed copy's folder standing. A file inside an inner folder is found earlier, when the uploader looks at the site before it deletes the record. The record then stays, so the next runs still know the copy, and what has to be done on the host is the same.",
            "when": "S5",
            "ref": "84aedeb",
            "link": "plan.md#a-removal"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing decides, at a run, which repositories may be published. The organization work board lists the repositories it shows, but no workflow reads that list, and nothing checks whether a repository is private at that moment or removes the copy of one made private later.",
        "detail": "The issue names the repositories the board shows, and no others: ten in SpartanLaboratories and four in SpartanLabsGaming. Some have no boards yet, and one with none, or an empty one, is to be passed over without failing the rest. GitHub's API answers a private repository and a missing one alike, and git still reads a renamed or moved repository at its old address, so git alone never shows a move. GitHub has also answered \"not found\" by mistake at least three times, so one refused read is no proof that a repository is private or gone. Two points stay unclear: no source says what git answers for a private repository, and GitHub describes the API's `visibility` field as optional, so its absence says nothing; the `private` field is always there.",
        "evidence": [
          "`docs/plans/org-work-board/board.json:6`, `:28573` — the repositories the board shows, by organization",
          "`.github/workflows/publish-docs.yml:41-142` — no step reads a repository list or a repository's visibility",
          "#130 — private repositories are refused each time it runs, by their visibility at that moment",
          "`research/reading-other-repositories.md`, What each door answers — the API answers `404` for a private repository and for a missing one; git still reads a moved one at its old address",
          "`research/reading-other-repositories.md`, False \"not found\" — three wrong \"not found\" answers, in May 2020, November 2023 and October 2026, the last at the API and git together",
          "`research/README.md`, Verification results — unclear in a part: what git answers for a private repository without a credential, and whether the API gives `visibility` without a token"
        ],
        "source": "#130",
        "link": "research/reading-other-repositories.md#what-each-door-answers"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each run reads the list from the org work board's data.",
            "ref": "plan.md#the-list-of-repositories",
            "excerpt": {
              "ref": "plan.md#the-list-of-repositories",
              "heading": "The list of repositories",
              "paragraph": "`compare.sh` reads `docs/plans/org-work-board/board.json` of `main` before anything else. Only `owner` and `name` are read from an entry: the default branch and the head there can be old, and GitHub is asked.",
              "hash": "0872be81fa3a"
            }
          },
          {
            "text": "An empty or unreadable list changes nothing and fails the run.",
            "ref": "plan.md#the-list-of-repositories",
            "excerpt": {
              "ref": "plan.md#the-list-of-repositories",
              "heading": "The list of repositories",
              "paragraph": "`compare.sh` reads `docs/plans/org-work-board/board.json` of `main` before anything else. Only `owner` and `name` are read from an entry: the default branch and the head there can be old, and GitHub is asked.",
              "hash": "0872be81fa3a"
            }
          },
          {
            "text": "A copy is removed when its repository is private, gone, blocked by GitHub, off the list or left with neither folder.",
            "ref": "plan.md#what-becomes-of-each-copy",
            "excerpt": {
              "ref": "plan.md#what-becomes-of-each-copy",
              "heading": "What becomes of each copy",
              "paragraph": "`compare.sh` asks two doors, both with the run's own token. The API is asked for `GET /repos/{owner}/{name}` with `curl`, without following redirects. Git is asked with `git ls-remote https://github.com/{owner}/{name}.git HEAD`, or for a removal with `curl` against `…/info/refs?service=git-upload-pack`. The default branch is the API's `default_branch`.",
              "hash": "c427c7d3c81c"
            }
          },
          {
            "text": "When GitHub refuses a repository, its copy is removed only after the API and git have both refused it in three rounds, five minutes apart.",
            "ref": "plan.md#what-becomes-of-each-copy",
            "excerpt": {
              "ref": "plan.md#what-becomes-of-each-copy",
              "heading": "What becomes of each copy",
              "paragraph": "`compare.sh` asks two doors, both with the run's own token. The API is asked for `GET /repos/{owner}/{name}` with `curl`, without following redirects. Git is asked with `git ls-remote https://github.com/{owner}/{name}.git HEAD`, or for a removal with `curl` against `…/info/refs?service=git-upload-pack`. The default branch is the API's `default_branch`.",
              "hash": "c427c7d3c81c"
            }
          },
          {
            "text": "The copy of a renamed or moved repository stays as it is until the list is corrected.",
            "ref": "plan.md#what-becomes-of-each-copy",
            "excerpt": {
              "ref": "plan.md#what-becomes-of-each-copy",
              "heading": "What becomes of each copy",
              "paragraph": "`compare.sh` asks two doors, both with the run's own token. The API is asked for `GET /repos/{owner}/{name}` with `curl`, without following redirects. Git is asked with `git ls-remote https://github.com/{owner}/{name}.git HEAD`, or for a removal with `curl` against `…/info/refs?service=git-upload-pack`. The default branch is the API's `default_branch`.",
              "hash": "c427c7d3c81c"
            }
          },
          {
            "text": "When GitHub gives no clear answer, the last copy stays and the run fails.",
            "ref": "plan.md#what-becomes-of-each-copy",
            "excerpt": {
              "ref": "plan.md#what-becomes-of-each-copy",
              "heading": "What becomes of each copy",
              "paragraph": "`compare.sh` asks two doors, both with the run's own token. The API is asked for `GET /repos/{owner}/{name}` with `curl`, without following redirects. Git is asked with `git ls-remote https://github.com/{owner}/{name}.git HEAD`, or for a removal with `curl` against `…/info/refs?service=git-upload-pack`. The default branch is the API's `default_branch`.",
              "hash": "c427c7d3c81c"
            }
          }
        ],
        "defense": "A repository added to the organization work board is published by the next run with no further step. GitHub has answered \"not found\" wrongly before, so a refusal counts only when both ways of asking give it, in three rounds, while another public repository answers normally. A removal that was wrong all the same loses nothing: a failed run names it, and the next good run puts the copy back.",
        "steps": [
          {
            "id": "list",
            "what": "Read owner and name of each entry, and end the run before any change when the list is empty, unreadable or in another format.",
            "files": [
              ".github/scripts/boards/compare.sh"
            ],
            "check": "`CompareScriptTest` holds each way of being unreadable",
            "link": "plan.md#the-list-of-repositories"
          },
          {
            "id": "compare",
            "what": "Ask GitHub's API and git about each repository, confirm a refusal in three rounds, and settle what becomes of each copy.",
            "files": [
              ".github/scripts/boards/compare.sh",
              ".github/scripts/boards/common.sh"
            ],
            "check": "`CompareScriptTest` holds one case per row of the state table",
            "link": "plan.md#what-becomes-of-each-copy"
          },
          {
            "id": "ask-again",
            "what": "Ask GitHub once more just before each upload, and withhold a copy whose repository is not plainly public.",
            "files": [
              ".github/scripts/boards/publish-copies.sh"
            ],
            "check": "`PublishCopiesScriptTest` holds a repository made private since the comparison",
            "link": "plan.md#the-order-and-one-more-question"
          }
        ],
        "tests": [
          "integration — `CompareScriptTest`: the list, the state table, the three rounds and the control repository",
          "integration — `PublishCopiesScriptTest`: the last question to GitHub before each copy"
        ],
        "risks": [
          "A new format of the organization work board's data stops every run, with nothing changed on the site, until the script can read it.",
          "A trouble that lasts, such as a moved repository, fails every run until the list is corrected.",
          "It is assumed that the run's token can fetch other public repositories over git. If it cannot, every copy stays and the run fails."
        ],
        "source": "plan.md, The list of repositories",
        "link": "plan.md#the-list-of-repositories"
      },
      "options": [
        {
          "id": "api-and-git",
          "name": "GitHub's API and git, both asked with the run's own token",
          "verdict": "accepted",
          "summary": "The API says whether the listed name is still a public repository of that owner; git says at which commit its default branch stands.",
          "source": "research/reading-other-repositories.md",
          "link": "research/reading-other-repositories.md#what-each-door-answers"
        },
        {
          "id": "git-alone",
          "name": "Git alone",
          "why": "It follows a moved repository without a word, and without a credential GitHub can refuse it a public one.",
          "verdict": "declined",
          "summary": "One `git ls-remote` for each repository.",
          "source": "research/reading-other-repositories.md",
          "link": "research/reading-other-repositories.md#what-each-door-answers"
        },
        {
          "id": "api-alone",
          "name": "The API alone, for the files as well",
          "why": "It needs a request for each file: 1,152 against a limit of 1,000 an hour.",
          "verdict": "declined",
          "summary": "The API would give the files' contents too.",
          "source": "research/reading-other-repositories.md",
          "link": "research/reading-other-repositories.md#recommendation-for-this-repo"
        },
        {
          "id": "actions-checkout",
          "name": "actions/checkout of each repository",
          "why": "It applies each repository's own attributes, which can change a file, and it cannot be repeated over a list.",
          "verdict": "declined",
          "summary": "The checkout action that this repository's workflows use for their own files.",
          "source": "research/README.md",
          "link": "research/README.md#reading-the-repositories-and-when-a-copy-goes"
        },
        {
          "id": "archive-download",
          "name": "The archive of one commit",
          "why": "It holds the whole repository and obeys the same attributes.",
          "verdict": "declined",
          "summary": "GitHub's archive file of a commit, unpacked in the run.",
          "source": "research/README.md",
          "link": "research/README.md#reading-the-repositories-and-when-a-copy-goes"
        }
      ]
    },
    {
      "id": "copied-file-refusal",
      "group": "Code",
      "name": "Refusing copied files the server would execute",
      "where": "`.github/workflows/publish-docs.yml`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          ".github/scripts/boards/fetch.sh",
          ".github/scripts/boards/refuse.sh",
          ".github/scripts/boards/limit.sh",
          ".github/scripts/boards/report.sh"
        ],
        "commits": [
          "8b2755f",
          "84aedeb",
          "a7ec561",
          "17523a5"
        ],
        "statements": [
          {
            "text": "`refuse.sh` holds the fetched files to the list of the documents publish, kept as a copy that a test compares with the original.",
            "state": "as-planned"
          },
          {
            "text": "`fetch.sh` refuses submodules, symbolic links and names the upload could misread from the tree listing, before a file is written. `refuse.sh` refuses Git LFS stand-ins among the written files.",
            "state": "as-planned"
          },
          {
            "text": "One refused file holds back its whole repository: its last good copy stays, and the other repositories go on. A check that fails by itself holds the repository back in the same way and never reads as nothing refused. The second check, over the prepared copies, was made stricter: what it finds, or cannot read, ends the run, and nothing is sent.",
            "state": "amended"
          },
          {
            "text": "The run's error line and its summary name up to five refused files of a repository and say how many there are, and `report.sh` ends the run as failed. The tests hold this; no run on GitHub has fetched a repository's files yet.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "`limit.sh` also ends the run over a prepared copy it cannot vouch for: one that holds a refused file, cannot be read, or is missing from the page maker's report.",
            "why": "`fetch.sh` finds a repository's own refused files before, and holds back that repository alone. What the second check finds was therefore made by the preparation itself, and then no copy of that run is to be trusted.",
            "when": "S4",
            "ref": "8b2755f",
            "link": "plan.md#75-the-shell-scripts-githubscriptsboards"
          },
          {
            "what": "A repository's message names up to five refused files and says how many there are.",
            "why": "The plan has the run name the file. One run now shows most or all of what has to be mended, and a folder full of such files does not fill the summary.",
            "when": "S4",
            "ref": "8b2755f",
            "link": "plan.md#refused-files"
          }
        ]
      },
      "gap": {
        "kind": "risk",
        "summary": "The check for files the server would execute covers this repository's `docs/` only. Copies come from other repositories and skip approval, so a server-side script, a server configuration file or a symbolic link among them would reach production with nothing to stop it.",
        "evidence": [
          "`.github/workflows/publish-docs.yml:81-86` — the check searches `docs` for the refused names and for symbolic links",
          "`.github/workflows/publish-docs.yml:75-77` — the path has no approval step, so nothing that runs on the host may reach it",
          "#130 — the check applies to the copied files too, since they come from other repositories",
          "`research/README.md`, What measurements settle — no refused name, no symbolic link, no Git LFS stand-in and only plain ASCII names among the files to be copied, measured 2026-12-29",
          "`research/uploading-many-sets.md`, Bottom line — a line break in a file name runs as an FTP command, reproduced in a local trial"
        ],
        "source": "#130",
        "link": "research/uploading-many-sets.md#bottom-line",
        "detail": "The upload library sends file names to the host unchecked, so a name holding a line break would run as a command under the site's login. The present check looks for file types and symbolic links, not for such names, nor for a stand-in that Git LFS leaves in place of a file it keeps elsewhere. No file to be copied has a refused name, is a symbolic link or is such a stand-in today, and every name is plain ASCII."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "What the documents publish refuses is refused here too, by the same list.",
            "ref": "plan.md#refused-files",
            "excerpt": {
              "ref": "plan.md#refused-files",
              "heading": "Refused files",
              "paragraph": "A repository with one refused file is held back whole: its last good copy stays, the run names the file and fails, and the others are updated. Nothing remembers a refusal; a standing one is found again in each run, at the cost of one fetch.",
              "hash": "855ca603fc45"
            }
          },
          {
            "text": "Submodules, Git LFS stand-ins and names that the upload could misread are refused as well.",
            "ref": "plan.md#refused-files",
            "excerpt": {
              "ref": "plan.md#refused-files",
              "heading": "Refused files",
              "paragraph": "A repository with one refused file is held back whole: its last good copy stays, the run names the file and fails, and the others are updated. Nothing remembers a refusal; a standing one is found again in each run, at the cost of one fetch.",
              "hash": "855ca603fc45"
            }
          },
          {
            "text": "One refused file holds back its whole repository, whose last good copy stays up.",
            "ref": "plan.md#refused-files",
            "excerpt": {
              "ref": "plan.md#refused-files",
              "heading": "Refused files",
              "paragraph": "A repository with one refused file is held back whole: its last good copy stays, the run names the file and fails, and the others are updated. Nothing remembers a refusal; a standing one is found again in each run, at the cost of one fetch.",
              "hash": "855ca603fc45"
            }
          },
          {
            "text": "The run names the refused file and ends as failed.",
            "ref": "plan.md#refused-files",
            "excerpt": {
              "ref": "plan.md#refused-files",
              "heading": "Refused files",
              "paragraph": "A repository with one refused file is held back whole: its last good copy stays, the run names the file and fails, and the others are updated. Nothing remembers a refusal; a standing one is found again in each run, at the cost of one fetch.",
              "hash": "855ca603fc45"
            }
          }
        ],
        "defense": "These files come from other repositories and go live with nobody looking at them. Holding back the whole repository keeps its last good copy up and leaves the others alone. None of the 1,152 files counted on 2026-12-29 is refused.",
        "steps": [
          {
            "id": "listing",
            "what": "Check the tree listing for links, submodules and unsafe names before a file is written.",
            "files": [
              ".github/scripts/boards/fetch.sh"
            ],
            "check": "`FetchScriptTest` holds each kind of refused name, a symbolic link and a submodule",
            "link": "plan.md#refused-files"
          },
          {
            "id": "list",
            "what": "Hold the refusal list of the documents publish as a copy, with the check for Git LFS stand-ins.",
            "files": [
              ".github/scripts/boards/refuse.sh"
            ],
            "check": "`BoardsCopiedRulesTest` holds the two lists equal",
            "link": "plan.md#refused-files"
          },
          {
            "id": "again",
            "what": "Run the same check over the prepared folders, so that what is sent is what was checked.",
            "files": [
              ".github/scripts/boards/limit.sh"
            ],
            "check": "`FetchScriptTest` holds the refusals; `limit.sh` starts the same script",
            "link": "plan.md#refused-files"
          },
          {
            "id": "name",
            "what": "Name the refused file in the summary and end the run as failed.",
            "files": [
              ".github/scripts/boards/report.sh"
            ],
            "check": "`ReportScriptTest` holds which troubles fail the run",
            "link": "plan.md#75-the-shell-scripts-githubscriptsboards"
          }
        ],
        "tests": [
          "gating — `BoardsCopiedRulesTest`: the same refusal list as `publish-docs.yml`",
          "integration — `FetchScriptTest`: a symbolic link, a submodule, a Git LFS stand-in, a refused name, a file of the list",
          "integration — `ReportScriptTest`: text from outside is escaped"
        ],
        "risks": [
          "A refused file stops the refresh of its whole repository, and every run fails until it is mended there."
        ],
        "source": "plan.md, Refused files",
        "link": "plan.md#refused-files"
      },
      "options": [
        {
          "id": "refused-names",
          "name": "A list of refused names, as the documents publish has",
          "verdict": "accepted",
          "summary": "The list `publish-docs.yml` holds, with a test that keeps the two equal.",
          "source": "research/README.md",
          "link": "research/README.md#what-is-refused"
        },
        {
          "id": "allowed-types",
          "name": "A list of allowed file types",
          "why": "It would stop a copy at the first harmless new file type, and is worth that only once somebody outside the organization writes to these folders.",
          "verdict": "declined",
          "summary": "Only file types named in a list would be copied.",
          "source": "plan.md",
          "link": "plan.md#refused-files"
        }
      ]
    },
    {
      "id": "upload-target",
      "group": "Code",
      "name": "The upload's target folder and time limit",
      "where": "`.github/workflows/publish-docs.yml`, `.github/actions/spaceship-deploy/action.yml`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "files": [
          ".github/actions/site-folders/action.yml",
          ".github/workflows/deploy-spaceship.yml",
          ".github/workflows/publish-docs.yml",
          ".github/workflows/publish-boards.yml",
          ".github/scripts/boards/check-target.sh",
          ".github/scripts/boards/common.sh",
          ".github/scripts/boards/publish-copies.sh",
          ".github/scripts/boards/upload-folder.mjs",
          ".github/scripts/boards/basic-ftp-6.2.8/"
        ],
        "commits": [
          "9c087a7",
          "8b2755f",
          "84aedeb",
          "a0d33e5",
          "a7ec561",
          "17523a5"
        ],
        "statements": [
          {
            "text": "`upload-folder.mjs` was built to name every target by an absolute path, checked to lie in the folder it was started for. In the tests every file outside that folder stayed as it was, with single steps refused or cut. The run reports the same of its rehearsals against Pure-FTPd and ProFTPD on its own machine, and of another round against two servers there after the fixes. The host's own server has not been tried.",
            "state": "as-planned"
          },
          {
            "text": "The uploader sends no command that changes the server's current folder, and the tests hold the commands it sends to a fixed list that has none.",
            "state": "as-planned"
          },
          {
            "text": "`check-target.sh` works out the boards folder as a resolved path and refuses one that is, contains or lies inside the staging or the documents folder, and a production folder that is the server's root. The folder defaults of production and staging stand once, in `.github/actions/site-folders`, which all three workflows read and which `SiteFoldersTest` now holds.",
            "state": "as-planned"
          },
          {
            "text": "After it has made the folder, the uploader sends the new record alone, and goes on only when the site serves exactly that record at the folder's address.",
            "state": "as-planned"
          },
          {
            "text": "The record calls a copy complete only once the site answers for every file with its size, and with `404` for every file and folder that left. Where the answer leaves the size out, the file is fetched whole and its bytes are counted. An upload that breaks off after the first record leaves one that is not complete, so the next run finishes the copy.",
            "state": "amended"
          }
        ],
        "changes": [
          {
            "what": "A file whose length the site does not name is fetched whole and its bytes are counted.",
            "why": "The plan has each file answer `HEAD` with its size, but such an answer may leave the length out. A file that was cut short would then have passed for whole.",
            "when": "Quality Review 1 · Resolution",
            "ref": "a7ec561",
            "link": "plan.md#one-upload"
          }
        ]
      },
      "gap": {
        "kind": "risk",
        "summary": "The copies have no folder of their own on the host, and an upload into the production folder can reach what is already there. The site, staging and this repository's published `docs/` all sit inside that folder, and the existing publish has two open weaknesses a new one would share: how it resolves folder paths (#38), and no time limit on its job (#55).",
        "evidence": [
          "`docs/DEPLOYMENT.md:136-140` — production, staging and the documents are folders inside `/spartanlaboratories.org`",
          "`docs/DEPLOYMENT.md:163-164` — each folder keeps its own sync record, so no sync removes what another uploaded",
          "`.github/workflows/publish-docs.yml:53` — the target check resolves folders with `realpath -m` on the runner (#38)",
          "`.github/workflows/publish-docs.yml:28-39` — the job sets no `timeout-minutes` (#55)",
          "`research/uploading-many-sets.md`, The prefix bug — deleting the folder `research` left `research.md` on the server in a local trial",
          "`research/uploading-many-sets.md`, Removing a whole copy — a refused removal does not fail the run",
          "`research/uploading-many-sets.md`, When the server refuses a step — copies in the wrong folder after green runs, in local trials of the action's released file"
        ],
        "source": "#130",
        "link": "research/uploading-many-sets.md#when-the-server-refuses-a-step",
        "detail": "A successful run does not prove where an upload went. When the server refuses to make, enter or empty a folder, the upload library carries on from wherever it stands: in local trials a copy landed in the folder above, and in the site's root over its front page, and the run still ended green. The library can also leave a public file behind. When it deletes a folder it skips every other deletion whose path starts with the same letters, and its new record forgets them; a removal the host refuses leaves the run green too. Whether this host ever refuses such a step is not known."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Every command that changes something on the FTP server names its target by an absolute path inside the folder being sent.",
            "ref": "plan.md#why-an-upload-cannot-leave-its-folder",
            "excerpt": {
              "ref": "plan.md#why-an-upload-cannot-leave-its-folder",
              "heading": "Why an upload cannot leave its folder",
              "paragraph": "`upload-folder.mjs` works on one folder: `/boards/<repository>/` or, for the index, `/boards/` itself. One class in it speaks to the FTP server, and that class keeps two rules:",
              "hash": "556e6c11dbec"
            }
          },
          {
            "text": "No command that changes the server's current folder is ever sent.",
            "ref": "plan.md#why-an-upload-cannot-leave-its-folder",
            "excerpt": {
              "ref": "plan.md#why-an-upload-cannot-leave-its-folder",
              "heading": "Why an upload cannot leave its folder",
              "paragraph": "`upload-folder.mjs` works on one folder: `/boards/<repository>/` or, for the index, `/boards/` itself. One class in it speaks to the FTP server, and that class keeps two rules:",
              "hash": "556e6c11dbec"
            }
          },
          {
            "text": "The boards folder is checked, as a resolved path, against the production, staging and documents folders.",
            "ref": "plan.md#the-boards-folder",
            "excerpt": {
              "ref": "plan.md#the-boards-folder",
              "heading": "The boards folder",
              "paragraph": "The boards folder is `<resolved production folder>/boards/`. It has no variable of its own, because every page uses the fixed address `/boards/`. `check-target.sh` resolves the folders as text and refuses:",
              "hash": "0c319386a241"
            }
          },
          {
            "text": "No file is sent until the site serves the new record at the folder's own address.",
            "ref": "plan.md#one-upload",
            "excerpt": {
              "ref": "plan.md#one-upload",
              "heading": "One upload",
              "paragraph": "The script asks the site for the folder's record before it logs in. It stops, with \"Something was published after this run compared. Start the workflow again.\", unless the record's SHA-256 is the one in the plan, or it answers `404` where the plan has null. This keeps \"Re-run failed jobs\" on an old run from publishing that run's old plan. The record and the prepared folder then give what to send (a file that is new, that has another hash, or whose content the record calls uncertain; with `resend`, every file), what to delete, and which folders to make.",
              "hash": "43e5e062db34"
            }
          },
          {
            "text": "A copy counts as finished only once the site serves every file as sent and none that left.",
            "ref": "plan.md#one-upload",
            "excerpt": {
              "ref": "plan.md#one-upload",
              "heading": "One upload",
              "paragraph": "The script asks the site for the folder's record before it logs in. It stops, with \"Something was published after this run compared. Start the workflow again.\", unless the record's SHA-256 is the one in the plan, or it answers `404` where the plan has null. This keeps \"Re-run failed jobs\" on an old run from publishing that run's old plan. The record and the prepared folder then give what to send (a file that is new, that has another hash, or whose content the record calls uncertain; with `resend`, every file), what to delete, and which folders to make.",
              "hash": "43e5e062db34"
            }
          }
        ],
        "defense": "The upload runs unattended, so it must not depend on somebody noticing. When the server refuses a step or the connection breaks, something is left undone in the right place, and nothing that follows can land anywhere else. In trials on two real servers and one made to refuse single requests, nothing outside the given folder changed.",
        "steps": [
          {
            "id": "defaults",
            "what": "Write the production and staging folder defaults once, in an action that the three workflows read.",
            "files": [
              ".github/actions/site-folders/action.yml",
              ".github/workflows/deploy-spaceship.yml",
              ".github/workflows/publish-docs.yml"
            ],
            "check": "`BoardsCopiedRulesTest` finds each default once under `.github/`",
            "link": "plan.md#71-githubactionssite-foldersactionyml-new"
          },
          {
            "id": "target",
            "what": "Resolve the folders and refuse a boards folder that is, contains or lies inside staging or the documents folder.",
            "files": [
              ".github/scripts/boards/check-target.sh",
              ".github/scripts/boards/common.sh"
            ],
            "check": "`CheckTargetScriptTest` holds the table of folders",
            "link": "plan.md#the-boards-folder"
          },
          {
            "id": "uploader",
            "what": "Send, confirm or remove one folder by absolute paths alone, with the FTP client committed beside the script.",
            "files": [
              ".github/scripts/boards/upload-folder.mjs",
              ".github/scripts/boards/basic-ftp-6.2.8/"
            ],
            "check": "`UploadFolderTest` compares everything outside the folder before and after each case",
            "link": "plan.md#74-githubscriptsboardsupload-foldermjs-new"
          },
          {
            "id": "limits",
            "what": "Give both jobs, both upload steps and each copy a time limit.",
            "files": [
              ".github/workflows/publish-boards.yml",
              ".github/scripts/boards/publish-copies.sh"
            ],
            "check": "`BoardsWorkflowTest` holds the limits of the jobs and the upload steps",
            "link": "plan.md#job-publish"
          }
        ],
        "tests": [
          "gating — `UploadClientTest`: the checksum of every file of the committed FTP client",
          "gating — `BoardsCopiedRulesTest`: each folder default stands once",
          "integration — `CheckTargetScriptTest`: the folders that are accepted and refused",
          "integration — `UploadFolderTest`: steps refused, connections cut, wrong records and wrong names"
        ],
        "risks": [
          "The uploader has not met the host's own FTP server. The first publish is its first run there.",
          "The server's certificate is not checked, as in the uploads that exist, so somebody who can redirect the connection could read the login.",
          "The FTP client is third-party code held in this repository. A `package.json` names its version, so that advisories can be raised.",
          "It is assumed that the host lets a file be renamed over one that stands there. If not, every copy fails by name."
        ],
        "source": "plan.md, Where uploads go and how they are confirmed",
        "link": "plan.md#where-uploads-go-and-how-they-are-confirmed"
      },
      "options": [
        {
          "id": "own-uploader",
          "name": "An uploader of our own that works by absolute paths",
          "verdict": "accepted",
          "summary": "A script on the Node.js the runner carries, with the FTP client `basic-ftp` 6.2.8. It signs in once for each attempt and never changes the server's current folder.",
          "source": "research/uploading-many-sets.md",
          "link": "research/uploading-many-sets.md#an-uploader-of-our-own"
        },
        {
          "id": "present-action",
          "name": "The present upload action",
          "why": "After a refused step it sends what follows into whatever folder it stands in, which can be the site's root.",
          "verdict": "declined",
          "summary": "`SamKirkland/FTP-Deploy-Action`, which the site, staging and the documents use and keep.",
          "source": "research/uploading-many-sets.md",
          "link": "research/uploading-many-sets.md#when-the-server-refuses-a-step"
        },
        {
          "id": "check-before",
          "name": "A check before the present action runs",
          "why": "The server can refuse a step after the check has passed.",
          "verdict": "declined",
          "summary": "A trial of the folder before the action starts.",
          "source": "research/README.md",
          "link": "research/README.md#uploading-confirming-and-removing"
        },
        {
          "id": "curl",
          "name": "curl",
          "why": "It signs in again for every file.",
          "verdict": "declined",
          "summary": "The runner's own `curl`, one call for each file.",
          "source": "research/uploading-many-sets.md",
          "link": "research/uploading-many-sets.md#an-uploader-of-our-own"
        },
        {
          "id": "lftp",
          "name": "lftp",
          "why": "It is not on GitHub's runner, so every run would have to install it.",
          "verdict": "declined",
          "summary": "A command-line FTP client that mirrors folders.",
          "source": "research/uploading-many-sets.md",
          "link": "research/uploading-many-sets.md#an-uploader-of-our-own"
        },
        {
          "id": "confined-account",
          "name": "An FTP account that the host confines to the boards folder",
          "why": "It would close the same gap, but it has to be made on the host and brings new secrets.",
          "verdict": "deferred",
          "summary": "A second login whose root is the boards folder. It would hold even against a mistake in the uploader.",
          "source": "consequences.md, follow-up 7",
          "link": "consequences.md#follow-ups"
        }
      ]
    },
    {
      "id": "boards-index",
      "group": "Code",
      "name": "An index page for every repository's boards",
      "where": "`docs/index.html`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/SiteFiles.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RepositoryPages.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/LiveCopies.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/Main.kt",
          "board-pages/src/main/resources/site/pages.css",
          "board-pages/src/main/resources/site/theme.js",
          ".github/scripts/boards/upload-folder.mjs",
          ".github/workflows/publish-boards.yml",
          ".github/scripts/boards/compare.sh"
        ],
        "commits": [
          "a6012e7",
          "cf90954",
          "84aedeb",
          "a0d33e5",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "The index was built to list every copy that stands, in alphabetical order, with links to its plans and its state boards, the commit it came from and the time. It leaves out a copy of which only a part may stand, and one that was to be removed and is not confirmed gone. A start with `first-publish` begins the index's record anew only when its content is wrong. When the record could not be checked, the run ends before anything is changed. Nothing is at `/boards/` yet: the first publish is still to come.",
            "state": "as-planned"
          },
          {
            "text": "Each repository's own page leads to its boards, to the repository on GitHub and to the commit its copy was made from.",
            "state": "as-planned"
          },
          {
            "text": "The workflow writes and sends the index after the copies, also when their step failed. That step ends by itself before its time limit, so no copy is uploaded beside the index. The index is made from the results of the uploads, so a copy that was not sent is not listed as new. The uploader sends it apart from the copies and takes no path of theirs, which two cases of `UploadFolderTest` hold. The run reports that it rehearsed the index's upload against two FTP servers on its own machine, six rounds each, without an error.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "No page on the site leads to every repository's boards. The documents landing page lists this repository's own boards and the organization work board, nothing of the other repositories.",
        "evidence": [
          "`docs/index.html:16-21` — the page's four links, all into this repository's `docs/`",
          "`.github/actions/spaceship-deploy/action.yml:66-69` — the shared upload refuses a folder with no `index.html`",
          "#130 — an index page leads to every repository's boards"
        ],
        "source": "#130"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "An index at /boards/ lists every repository that has a copy, with the commit it came from.",
            "ref": "plan.md#the-index",
            "excerpt": {
              "ref": "plan.md#the-index",
              "heading": "The index",
              "paragraph": "The index lists the copies in alphabetical order, letter case ignored: name (to its own page), plans, state boards, commit (short, linked to GitHub), time (UTC). It says in a sentence what the pages are and links to the organization work board's copy (when this repository has a copy), the documents page and the site. It names every entry of the new list that has a commit; so does the list inside `links.js`.",
              "hash": "40809dd4c453"
            }
          },
          {
            "text": "Each repository has a page of its own that leads to its boards and to the repository on GitHub.",
            "ref": "plan.md#the-index",
            "excerpt": {
              "ref": "plan.md#the-index",
              "heading": "The index",
              "paragraph": "The index lists the copies in alphabetical order, letter case ignored: name (to its own page), plans, state boards, commit (short, linked to GitHub), time (UTC). It says in a sentence what the pages are and links to the organization work board's copy (when this repository has a copy), the documents page and the site. It names every entry of the new list that has a commit; so does the list inside `links.js`.",
              "hash": "40809dd4c453"
            }
          },
          {
            "text": "The index is sent last, so it names only copies that were sent.",
            "ref": "plan.md#the-order-and-one-more-question",
            "excerpt": {
              "ref": "plan.md#the-order-and-one-more-question",
              "heading": "The order, and one more question",
              "paragraph": "`publish-copies.sh` takes what the plan has to remove, then what it has to publish, and starts the uploader for one copy after another, each for 30 minutes at most. A copy that it does not start is `withheld`: nothing of it is sent or deleted, the run fails and says why, and the next run decides afresh. Before each copy it looks for these reasons, in this order:",
              "hash": "ee11fbf0108e"
            }
          }
        ],
        "defense": "The index names what is really there, each copy with the commit it came from, so a reader can tell how current it is. It goes up last, after the copies it names.",
        "steps": [
          {
            "id": "own",
            "what": "Write each repository's own page, with links to its boards, to GitHub and to the commit.",
            "files": [
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RepositoryPages.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/PageLayout.kt"
            ],
            "check": "`RepositoryPagesTest` holds the written folder",
            "link": "plan.md#the-index"
          },
          {
            "id": "index",
            "what": "Write the index and the shared files from the new list of copies.",
            "files": [
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/SiteFiles.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/LiveCopies.kt",
              "board-pages/src/main/resources/site/pages.css",
              "board-pages/src/main/resources/site/theme.js"
            ],
            "check": "`SiteFilesTest` holds the index and names no copy without a commit",
            "link": "plan.md#the-index"
          },
          {
            "id": "link",
            "what": "Add one line to the documents landing page after the first publish, in a change of its own.",
            "files": [
              "docs/index.html"
            ],
            "check": "the link opens the index on the live site",
            "link": "plan.md#79-docsindexhtml"
          }
        ],
        "tests": [
          "deterministic — `LiveCopiesTest`: which copies are live after a run",
          "integration — `SiteFilesTest`: the index, the shared files and the new list of copies"
        ],
        "risks": [
          "The pages of the first publish stand for some minutes without their shared files, which come last.",
          "A returning reader's browser may keep an older shared file for a while, because the host sends no `Cache-Control`."
        ],
        "source": "plan.md, The index",
        "link": "plan.md#the-index"
      },
      "options": [
        {
          "id": "only-with-a-copy",
          "name": "Only the repositories that have a copy",
          "verdict": "accepted",
          "summary": "The index lists what the site holds, so every entry opens.",
          "source": "plan.md",
          "link": "plan.md#the-index"
        },
        {
          "id": "every-listed-repository",
          "name": "Every repository on the org work board",
          "why": "Three of the 14 have no boards today, so their entries would lead to a missing page.",
          "verdict": "declined",
          "summary": "The index would show the whole list of the organization work board.",
          "source": "plan.md",
          "link": "plan.md#the-index"
        }
      ]
    },
    {
      "id": "cross-repository-links",
      "group": "Code",
      "name": "Links between boards of different repositories",
      "where": "`docs/plans/org-work-board/index.html`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/BoardCopy.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/PageLayout.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/SiteFiles.kt",
          "board-pages/src/main/resources/site/links.js"
        ],
        "commits": [
          "a6012e7",
          "cf90954"
        ],
        "statements": [
          {
            "text": "A GitHub address of something in the two copied folders, on the default branch of a repository that has a copy, was made to lead to that copy. One with a query or a line anchor stays as written.",
            "state": "as-planned"
          },
          {
            "text": "An address that points into a copy but outside the two folders was made to lead to the file or folder on GitHub. A GitHub link to anything else that is not copied stays as it is.",
            "state": "as-planned"
          },
          {
            "text": "`links.js` carries both rules, with the list of copies put in when the index is written. Each published board got one line that loads it, and without that line is the committed file, byte for byte. Tests in Chrome hold both rules, the exceptions, and links added or changed after loading.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "A link to another repository's board leads to GitHub, which shows the HTML page as source. The published organization work board builds each such link as a GitHub file address, so a reader on the site cannot open the board it names.",
        "evidence": [
          "`docs/plans/org-work-board/index.html:29785` — a board's link is its repository's GitHub address, `/blob/`, the branch and the path",
          "#130 — links between boards of different repositories lead to the copies on the site",
          "`research/README.md`, What measurements settle — the links of the 155 boards, counted 2026-12-29"
        ],
        "source": "#130",
        "link": "research/README.md#what-measurements-settle",
        "detail": "Measured on 2026-12-29, 641 links lead to a board or document on GitHub that will be copied too: 600 on the organization work board, all built in one line of its script, and 41 on 18 other pages. Another 54 links lead to files outside the copied folders, such as a repository's `README.md`, and would lead nowhere from a copy."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "A link to a board or document of another listed repository leads to its copy on the site.",
            "ref": "plan.md#links-between-repositories",
            "excerpt": {
              "ref": "plan.md#links-between-repositories",
              "heading": "Links between repositories",
              "paragraph": "On the boards every link is built by script, so the links cannot be changed in the files. Each committed `.html` file gets one line, before its last `</body>` or, without one, at its end:",
              "hash": "a92004811b09"
            }
          },
          {
            "text": "A link to anything that is not copied leads to GitHub.",
            "ref": "plan.md#links-between-repositories",
            "excerpt": {
              "ref": "plan.md#links-between-repositories",
              "heading": "Links between repositories",
              "paragraph": "On the boards every link is built by script, so the links cannot be changed in the files. Each committed `.html` file gets one line, before its last `</body>` or, without one, at its end:",
              "hash": "a92004811b09"
            }
          },
          {
            "text": "One script, loaded by one line added to each published board, changes where these links lead.",
            "ref": "plan.md#links-between-repositories",
            "excerpt": {
              "ref": "plan.md#links-between-repositories",
              "heading": "Links between repositories",
              "paragraph": "On the boards every link is built by script, so the links cannot be changed in the files. Each committed `.html` file gets one line, before its last `</body>` or, without one, at its end:",
              "hash": "a92004811b09"
            }
          }
        ],
        "defense": "The boards build their links by script, so nothing in their text can be changed reliably. One added line keeps the published board comparable: taken out, it leaves the committed file byte for byte. The script changes `href` alone and also handles links that appear later.",
        "steps": [
          {
            "id": "line",
            "what": "Add the script's line to each published board, before its last `</body>` or at its end.",
            "files": [
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/BoardCopy.kt"
            ],
            "check": "`BoardCopyTest` takes the line out and gets the same bytes",
            "link": "plan.md#links-between-repositories"
          },
          {
            "id": "script",
            "what": "Write the script with its two rules, and put the list of copies into it.",
            "files": [
              "board-pages/src/main/resources/site/links.js",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/SiteFiles.kt"
            ],
            "check": "`LinksScriptTest` holds both rules and the exceptions in Chrome",
            "link": "plan.md#links-between-repositories"
          }
        ],
        "tests": [
          "deterministic — `BoardCopyTest`: the added line",
          "integration — `LinksScriptTest`: in Chrome, both rules, the exceptions, and links added or changed after load"
        ],
        "risks": [
          "The script knows which repositories have a copy, not which files. A link to a board that landed after the last run leads to a missing page until the next good run."
        ],
        "source": "plan.md, Links between repositories",
        "link": "plan.md#links-between-repositories"
      },
      "options": [
        {
          "id": "one-script",
          "name": "One script added to each published board",
          "verdict": "accepted",
          "summary": "`links.js` turns a GitHub address of something copied into the copy's address, and an address of something not copied into GitHub's.",
          "source": "research/document-addresses-and-links.md",
          "link": "research/document-addresses-and-links.md#f6-rewriting-href-as-links-appear-covers-every-way-of-following-them"
        },
        {
          "id": "changed-text",
          "name": "Changing the addresses in each board's text",
          "why": "The boards build their links by script, and the changed text could no longer be compared with the committed file.",
          "verdict": "declined",
          "summary": "The publishing run would rewrite each board's file.",
          "source": "plan.md",
          "link": "plan.md#links-between-repositories"
        },
        {
          "id": "pages-that-lead-on",
          "name": "A small page at the address of each file that is not copied",
          "why": "The run would have to know which files are linked, which only opening every board tells.",
          "verdict": "declined",
          "summary": "Each linked file that is not copied would get a page that sends the reader to GitHub.",
          "source": "research/document-addresses-and-links.md",
          "link": "research/document-addresses-and-links.md#links"
        }
      ]
    },
    {
      "id": "readable-plan-documents",
      "group": "Code",
      "name": "Plan documents a reader can open",
      "where": "the Markdown under each repository's `docs/plans/`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "The logging settings of `board-pages` leave out the line for `io.netty` that `server` has.",
            "why": "The module has no Netty, so the line would set the level of a logger that does not exist.",
            "when": "S2",
            "ref": "a6012e7",
            "link": "plan.md#76-board-pages-new"
          },
          {
            "what": "The time pattern of `board-pages`' log writes the calendar year, where that of `server` writes the week-based year.",
            "why": "The plan has the settings as in `server`. The week-based year is a year ahead in the last days of some Decembers, so a log line would carry the wrong year. The same fault in `server` is #139, which this work leaves alone.",
            "when": "S8",
            "ref": "001ecec",
            "link": "plan.md#76-board-pages-new"
          },
          {
            "what": "`HostileDocumentsTest` stands in the nonfunctional set, where the plan as accepted had it in the integration set.",
            "why": "It holds the page maker to a time limit on deeply nested and on large documents, which is a test of robustness.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#board-pages"
          }
        ],
        "files": [
          "board-pages/build.gradle.kts",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/DocumentConverter.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RawHtml.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/GithubAnchors.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/DocumentLinks.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RepositoryPages.kt",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/PageLayout.kt",
          "board-pages/src/main/resources/logback.xml",
          "board-pages/src/main/resources/site/diagrams.js",
          "board-pages/src/main/resources/site/mermaid-11.17.2/",
          "build.gradle.kts",
          "settings.gradle.kts",
          "gradle/libs.versions.toml"
        ],
        "commits": [
          "a6012e7",
          "cf90954",
          "001ecec",
          "17523a5"
        ],
        "statements": [
          {
            "text": "Each document was made to become a page in a folder named after it, with GitHub's heading anchors and with links that lead to the copy or to GitHub. One that cannot be converted would show its source; the run reports that every document of the listed repositories converts.",
            "state": "as-planned"
          },
          {
            "text": "The module `board-pages` makes the pages, with commonmark-java and jsoup. Its log settings differ from those of `server` in two lines. `HostileDocumentsTest` holds it to a time limit on deeply nested and on large documents.",
            "state": "amended"
          },
          {
            "text": "Mermaid 11.17.2 was committed as released, to be served from this site, and draws the diagrams in the reader's browser under a policy that allows no other host. The run reports that 296 of the 297 diagrams in the listed repositories' documents draw, as the research had found.",
            "state": "as-planned"
          },
          {
            "text": "A diagram that cannot be drawn shows its source and a line that says so. The one left is in a plan of `SpartanLabsGaming/MyGameTools` and lacks its opening line; the change belongs there.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "A board links to Markdown documents, which the site offers as downloads. The publish uploads them as they stand, with no readable form beside them.",
        "evidence": [
          "`https://spartanlaboratories.org/OrganizationPage/docs/DEPLOYMENT.md` — the live site answers with the content type `application/octet-stream`, which a browser downloads (checked 2026-12-29)",
          "#130 — the site currently offers Markdown documents as downloads",
          "`.github/workflows/publish-docs.yml:102-106` — `docs/` is uploaded as it stands",
          "`docs/index.html:20` — the landing page itself links a Markdown file, `DEPLOYMENT.md`",
          "`research/README.md`, What measurements settle — the documents, their tables and diagrams, and the links to them, counted 2026-12-29",
          "`research/diagrams-in-documents.md`, What draws — 34 of the 297 diagrams draw in no version tried"
        ],
        "source": "#130",
        "link": "research/diagrams-in-documents.md#what-draws",
        "detail": "Measured on 2026-12-29, the copied folders hold 624 Markdown documents, and the boards link to them 9,182 times. 566 of the documents have tables, and 176 hold 297 diagrams between them. 34 of the 297 diagrams are not valid as committed and draw in none of the four versions of the drawing library tried: 33 because of a semicolon in their text, and one because its opening line is missing."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Each document becomes a web page in a folder named after it, so the boards' links reach it unchanged.",
            "ref": "plan.md#documents-as-pages-diagrams-included",
            "excerpt": {
              "ref": "plan.md#documents-as-pages-diagrams-included",
              "heading": "Documents as pages, diagrams included",
              "paragraph": "Every `.md` file, whatever its letter case, becomes `<name>.md/index.html`. The raw file is not on the site, because a file and a folder cannot share a name. No `.htaccess`, no `<base>`, no `rel=\"canonical\"`.",
              "hash": "9007d846ab96"
            }
          },
          {
            "text": "A Kotlin module of this build makes the pages, with commonmark-java and jsoup.",
            "ref": "plan.md#documents-as-pages-diagrams-included",
            "excerpt": {
              "ref": "plan.md#documents-as-pages-diagrams-included",
              "heading": "Documents as pages, diagrams included",
              "paragraph": "Every `.md` file, whatever its letter case, becomes `<name>.md/index.html`. The raw file is not on the site, because a file and a folder cannot share a name. No `.htaccess`, no `<base>`, no `rel=\"canonical\"`.",
              "hash": "9007d846ab96"
            }
          },
          {
            "text": "Diagrams are drawn in the reader's browser by Mermaid 11.17.2, served from this site.",
            "ref": "plan.md#documents-as-pages-diagrams-included",
            "excerpt": {
              "ref": "plan.md#documents-as-pages-diagrams-included",
              "heading": "Documents as pages, diagrams included",
              "paragraph": "Every `.md` file, whatever its letter case, becomes `<name>.md/index.html`. The raw file is not on the site, because a file and a folder cannot share a name. No `.htaccess`, no `<base>`, no `rel=\"canonical\"`.",
              "hash": "9007d846ab96"
            }
          },
          {
            "text": "A diagram that cannot be drawn shows its source.",
            "ref": "plan.md#documents-as-pages-diagrams-included",
            "excerpt": {
              "ref": "plan.md#documents-as-pages-diagrams-included",
              "heading": "Documents as pages, diagrams included",
              "paragraph": "Every `.md` file, whatever its letter case, becomes `<name>.md/index.html`. The raw file is not on the site, because a file and a folder cannot share a name. No `.htaccess`, no `<base>`, no `rel=\"canonical\"`.",
              "hash": "9007d846ab96"
            }
          }
        ],
        "defense": "The server sends `plan.md` on to `plan.md/` and browsers keep the heading, so the boards' links to documents work unchanged. The converters were tried over all 624 documents: no table was lost and the bytes were the same twice. Mermaid 11.17.2 draws 296 of the 297 diagrams.",
        "steps": [
          {
            "id": "module",
            "what": "Add the module, its build file and its libraries.",
            "files": [
              "board-pages/build.gradle.kts",
              "settings.gradle.kts",
              "build.gradle.kts",
              "gradle/libs.versions.toml"
            ],
            "check": "`./gradlew :board-pages:check` passes",
            "link": "plan.md#77-build-files"
          },
          {
            "id": "convert",
            "what": "Convert each document, with GitHub's heading anchors, the raw HTML that may pass and the rewritten addresses.",
            "files": [
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/DocumentConverter.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/RawHtml.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/GithubAnchors.kt",
              "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/DocumentLinks.kt"
            ],
            "check": "`DocumentConverterTest`, `RawHtmlTest`, `GithubAnchorsTest` and `DocumentLinksTest` pass",
            "link": "plan.md#documents-as-pages-diagrams-included"
          },
          {
            "id": "diagrams",
            "what": "Draw diagrams in the reader's browser from one committed file, under a policy that allows no other host.",
            "files": [
              "board-pages/src/main/resources/site/diagrams.js",
              "board-pages/src/main/resources/site/mermaid-11.17.2/"
            ],
            "check": "`DiagramPageTest` draws a committed set in Chrome",
            "link": "plan.md#documents-as-pages-diagrams-included"
          },
          {
            "id": "corpus",
            "what": "Convert every document of the listed repositories and open every diagram once.",
            "files": [],
            "check": "the counts of failures, pages and bytes agree with the research",
            "link": "plan.md#stages"
          }
        ],
        "tests": [
          "gating — `MermaidFileTest`, `PageSafetyTest`: the committed file's checksum, the strict settings and the policy",
          "deterministic — `GithubAnchorsTest`, `DocumentLinksTest`",
          "component — `DocumentConverterTest`, `RawHtmlTest`",
          "integration — `HostileDocumentsTest`, `DiagramPageTest`: time limits on hostile input, and which diagrams are drawn"
        ],
        "risks": [
          "It is assumed that the host serves a folder named `plan.md` like any other. If not, the documents move to `plan.md.html`.",
          "A document that cannot be converted appears as its source text.",
          "A change of Mermaid's version is also looked at by eye: the test shows that diagrams draw, not that they look as before."
        ],
        "source": "plan.md, Documents as pages, diagrams included",
        "link": "plan.md#documents-as-pages-diagrams-included"
      },
      "options": [
        {
          "id": "folder-per-document",
          "name": "A page in a folder named after the document, made in this build",
          "verdict": "accepted",
          "summary": "`plan.md` becomes `plan.md/index.html`, made by commonmark-java and jsoup in a Kotlin module.",
          "source": "research/document-addresses-and-links.md",
          "link": "research/document-addresses-and-links.md#documents"
        },
        {
          "id": "page-beside",
          "name": "A page beside the document, plan.md.html",
          "why": "9,182 links would depend on the script, and a typed address would still start a download.",
          "verdict": "declined",
          "summary": "The document would stay as a file with a web page next to it.",
          "source": "research/README.md",
          "link": "research/README.md#addresses-and-links"
        },
        {
          "id": "server-configuration",
          "name": "The documents sent as HTML by a server configuration file",
          "why": "It rests on a host setting that cannot be tried before it is live, and one faulty line can take down every page below it.",
          "verdict": "declined",
          "summary": "An `.htaccess` file would have the server send `.md` files as HTML.",
          "source": "research/document-addresses-and-links.md",
          "link": "research/document-addresses-and-links.md#f3-addtype-in-htaccess-very-likely-works-and-its-failures-are-live-at-once"
        },
        {
          "id": "github-conversion",
          "name": "GitHub's own conversion service",
          "why": "It takes at most 400 kB and names no version.",
          "verdict": "declined",
          "summary": "Each document would be sent to GitHub's API and come back as HTML.",
          "source": "research/markdown-to-html.md",
          "link": "research/markdown-to-html.md#f5-the-candidates-scored"
        },
        {
          "id": "drawn-ahead",
          "name": "Diagrams drawn ahead of time",
          "why": "Mermaid 11 draws them differently for each font and browser, and version 13, which does not, was 13 days old.",
          "verdict": "declined",
          "summary": "The publishing run would draw each diagram and publish the picture.",
          "source": "research/README.md",
          "link": "research/README.md#drawing-the-diagrams"
        }
      ]
    },
    {
      "id": "keeping-current",
      "group": "Code",
      "name": "Keeping the copies current",
      "where": "`.github/workflows/`",
      "system": "boards-publish",
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          ".github/workflows/publish-boards.yml",
          ".github/scripts/boards/compare.sh",
          "docs/DEPLOYMENT.md"
        ],
        "commits": [
          "8b2755f",
          "a0d33e5",
          "b38be9f",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "The workflow can be started through the API, and `docs/DEPLOYMENT.md` gives the call and the permission its token needs. The rule that asks whoever lands such a change to make the call is still to be set up, outside this repository, as planned.",
            "state": "as-planned"
          },
          {
            "text": "A push to `main` that changes `docs/plans/`, `docs/dashboards/` or `board-pages/` was made to start it, and the landing's own push did: that run passed in its first job and sent nothing.",
            "state": "as-planned"
          },
          {
            "text": "The timer asks for a run at minutes 23 and 53 of every hour. Such a run also takes up the copies an earlier one did not start. GitHub takes the timer from the default branch, where the workflow stands since the landing.",
            "state": "as-planned"
          },
          {
            "text": "All runs share one queue that keeps up to 100 waiting and replaces none, so a start by hand keeps its inputs, and `BoardsWorkflowTest` holds that the comparison is given both of them and the size limit. Each run works from `main` as it then is and compares every repository, so one that finds nothing changed ends after the comparison. An answer of the site that breaks off counts as none: that copy is left as it is, and the run fails. When the id of the page maker, which every record carries, cannot be read whole, the run ends before anything is changed.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "Nothing refreshes a copy when another repository's boards change. The documents publish starts on a push to this repository's `main` or by hand, no workflow here runs on a schedule, and a push in another repository cannot start one here.",
        "evidence": [
          "`.github/workflows/publish-docs.yml:7-14` — the triggers: a push to `main` under `docs/`, and a manual run",
          "#130 — says a push in another repository cannot start this repository's workflow by itself",
          "`research/starting-the-workflow.md` F1 — nothing in another repository starts a workflow here while nothing is added there",
          "`research/starting-the-workflow.md` F3 — a scheduled run can be late or dropped, and GitHub states no limit"
        ],
        "source": "#130",
        "link": "research/starting-the-workflow.md#f3-how-good-a-timed-run-is",
        "detail": "GitHub looks for workflow files only in the repository the event happened in, so a change elsewhere arrives by a request sent here or by a check made here. No sentence of GitHub's says so outright; it follows from its list of what starts a workflow and from what a run's token may reach. GitHub promises no time for a scheduled run, which can start late or be dropped. Outside measurements from late 2026 range from minutes to many hours late. How late this repository's own runs would be is not known."
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Whoever lands a change to a listed repository's boards starts the workflow through the API.",
            "ref": "plan.md#staying-current",
            "excerpt": {
              "ref": "plan.md#staying-current",
              "heading": "Staying current",
              "paragraph": "Two inputs:",
              "hash": "bbb5b75f1a72"
            }
          },
          {
            "text": "This repository's own landings start it by themselves.",
            "ref": "plan.md#staying-current",
            "excerpt": {
              "ref": "plan.md#staying-current",
              "heading": "Staying current",
              "paragraph": "Two inputs:",
              "hash": "bbb5b75f1a72"
            }
          },
          {
            "text": "A check asked for twice an hour catches what the other starts missed.",
            "ref": "plan.md#staying-current",
            "excerpt": {
              "ref": "plan.md#staying-current",
              "heading": "Staying current",
              "paragraph": "Two inputs:",
              "hash": "bbb5b75f1a72"
            }
          },
          {
            "text": "Starts that come close together wait in line and lose nothing.",
            "ref": "plan.md#staying-current",
            "excerpt": {
              "ref": "plan.md#staying-current",
              "heading": "Staying current",
              "paragraph": "Two inputs:",
              "hash": "bbb5b75f1a72"
            }
          }
        ],
        "defense": "A push in another repository starts nothing here, so whoever lands the change starts the workflow. The timed check costs little, because a run that finds nothing changed ends quickly. Every run reads the present state, so no start is lost by waiting.",
        "steps": [
          {
            "id": "starts",
            "what": "Give the workflow its starts: the API call, a push that changes this repository's two folders or the page maker, the timer at minutes 23 and 53, and by hand.",
            "files": [
              ".github/workflows/publish-boards.yml"
            ],
            "check": "`BoardsWorkflowTest` holds the triggers, the cron line and the path filter",
            "link": "plan.md#staying-current"
          },
          {
            "id": "queue",
            "what": "Put the whole workflow in one queue that keeps every waiting start.",
            "files": [
              ".github/workflows/publish-boards.yml"
            ],
            "check": "`BoardsWorkflowTest` holds the four lines of the concurrency block",
            "link": "plan.md#staying-current"
          },
          {
            "id": "call",
            "what": "Describe the call after a landing elsewhere, and the permission it needs.",
            "files": [
              "docs/DEPLOYMENT.md"
            ],
            "check": "the section on operating the workflow holds the call",
            "link": "plan.md#docsdeploymentmd"
          }
        ],
        "tests": [
          "gating — `BoardsWorkflowTest`: the triggers, the cron line, the path filter and the queue",
          "integration — `CompareScriptTest`: a head that moved with both folders the same counts as no change"
        ],
        "risks": [
          "The rule that whoever lands a change makes the call is still to be set up, outside this repository. Until then a change elsewhere waits for the timed check or a start by hand.",
          "Timed runs come late or not at all, and a missing one is not noticed.",
          "GitHub tells one account of a failed timed run, and switches timed runs off after 60 days without activity in the repository."
        ],
        "source": "plan.md, Staying current",
        "link": "plan.md#staying-current"
      },
      "options": [
        {
          "id": "start-at-each-landing",
          "name": "A start at each landing, with a timed check behind it",
          "verdict": "accepted",
          "summary": "One API call with the permission to start workflows on this repository. Nothing is stored in either repository.",
          "source": "research/starting-the-workflow.md",
          "link": "research/starting-the-workflow.md#f2-starting-through-the-api"
        },
        {
          "id": "timed-check-alone",
          "name": "The timed check alone",
          "why": "GitHub starts timed runs minutes to many hours late, and some not at all.",
          "verdict": "declined",
          "summary": "Only the two timed runs an hour.",
          "source": "research/starting-the-workflow.md",
          "link": "research/starting-the-workflow.md#f3-how-good-a-timed-run-is"
        },
        {
          "id": "workflow-in-each-repository",
          "name": "A workflow in each listed repository",
          "why": "It needs a file and a token in 13 other repositories.",
          "verdict": "declined",
          "summary": "Each repository would tell this one of its own pushes.",
          "source": "research/starting-the-workflow.md",
          "link": "research/starting-the-workflow.md#f1-nothing-in-another-repository-starts-a-workflow-here-by-itself"
        },
        {
          "id": "webhook-or-app",
          "name": "An organization webhook or a GitHub App",
          "why": "Something has to run all the time to receive it.",
          "verdict": "declined",
          "summary": "GitHub would send a request to an address at each push.",
          "source": "research/starting-the-workflow.md",
          "link": "research/starting-the-workflow.md#f1-nothing-in-another-repository-starts-a-workflow-here-by-itself"
        },
        {
          "id": "outside-clock",
          "name": "An outside clock",
          "why": "It would add a stored token for little gain.",
          "verdict": "declined",
          "summary": "A timer service elsewhere would call the API.",
          "source": "research/starting-the-workflow.md",
          "link": "research/starting-the-workflow.md#recommendation-for-this-repo"
        }
      ]
    },
    {
      "id": "workflow-checks",
      "group": "Tests",
      "name": "Regression tests of the publish path",
      "where": "`workflow-checks/`",
      "system": "deployment",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "Two cases the plan lists under `FetchScriptTest`, an empty repository and equal trees under a new head, stand in `CompareScriptTest`.",
            "why": "`compare.sh` decides both, and neither repository reaches `fetch.sh`.",
            "when": "S4",
            "ref": "8b2755f",
            "link": "plan.md#workflow-checks"
          },
          {
            "what": "One end-to-end test, `BoardsRunTest`, carries out whole runs of the workflow's file, with the uploader and the page maker themselves.",
            "why": "Each script was tested over files made for the test, so a name changed in one place only would have passed every test.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#whole-runs"
          },
          {
            "what": "The action that gives the site's folders has tests of its own, `SiteFoldersTest` in the gating and in the integration set.",
            "why": "The plan names no test for it. Three workflows take their folders from it, and two folders exchanged there would send a deployment to the wrong place.",
            "when": "Quality Review 1 · Resolution",
            "ref": "a7ec561",
            "link": "plan.md#workflow-checks"
          },
          {
            "what": "`BoardsRunTest` has a second case, of two starts, with three repositories in trouble.",
            "why": "The plan has four starts, and all of them go well. Without this case no test shows that a trouble is handed from one part of a run to the next.",
            "when": "Quality Review 2 · Correction",
            "ref": "383a08d",
            "link": "plan.md#whole-runs"
          }
        ],
        "files": [
          "workflow-checks/build.gradle.kts",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/support/workflows/",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/BoardsWorkflowTest.kt",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/BoardsCopiedRulesTest.kt",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/UploadClientTest.kt",
          "board-pages/src/test/kotlin/com/spartanlaboratories/testing/support/boardpages/Chrome.kt",
          "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/DiagramPageTest.kt",
          "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/LinksScriptTest.kt",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/e2e/workflows/boards/BoardsRunTest.kt",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/SiteFoldersTest.kt",
          "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/SiteFoldersTest.kt"
        ],
        "commits": [
          "9c087a7",
          "8b2755f",
          "cf90954",
          "84aedeb",
          "a0d33e5",
          "001ecec",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "One runner starts the committed scripts as they are, against a local web server, local git repositories and a table of GitHub's answers. `BoardsRunTest` carries out whole runs from the workflow's own file, with the uploader and the page maker themselves, so that a name changed in one place only breaks a run. Four starts go well, and in a second case, of two starts, three repositories are in trouble: one holds a refused file, one has become private, and one stops being public just before its upload. `BoardsWorkflowTest` holds what only the workflow's file says, and `SiteFoldersTest` the action that gives the site's folders. Two cases stand in another test class than the plan names. The run reports that it tried every line of the plan's table of changes that must fail a test, and that all were caught and undone: 33 changes for the 32 lines of the plan as accepted, 21 for the ten lines added after Quality Review 1, and 20 for the four added after Quality Review 2. One was missed at first, a record that is not complete but keeps the former hashes, and `UploadFolderTest` was sharpened to catch it.",
            "state": "amended"
          },
          {
            "text": "`UploadFolderTest` starts the uploader against an FTP server over TLS that refuses or cuts single steps, and after every upload compares each file outside the uploaded folder with its state before.",
            "state": "as-planned"
          },
          {
            "text": "`LinksScriptTest` and `DiagramPageTest` open pages in Chrome and hold where links lead and which diagrams are drawn. Where Chrome or a needed command is missing, the new tests fail on a build server and are skipped elsewhere.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The publish path that skips approval has no committed test. The `workflow-checks` module reads the site deployment's workflow alone, so neither the refusal check nor the target check of the documents publish is exercised by a build.",
        "evidence": [
          "`workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/support/workflows/DeployWorkflow.kt:20` — the module reads `deploy-spaceship.yml`",
          "`docs/DEPLOYMENT.md:184-189` — what the module covers: the staging marking, the staging target check and the push filter",
          "#38 — the documents publish's target check has no committed test"
        ],
        "source": "#130"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The workflow's decisions live in committed scripts that the tests start as they are.",
            "ref": "plan.md#the-tests-of-the-workflow",
            "excerpt": {
              "ref": "plan.md#the-tests-of-the-workflow",
              "heading": "The tests of the workflow",
              "paragraph": "The workflow's decisions live in committed scripts so that tests can start them as committed over fixtures, with the site, the FTP server and GitHub stood in for. Text guards hold what only the YAML says. The page maker is tested in its own module, in Chrome where a browser decides. One test carries out the steps of the workflow's file one after another, over the same stand-ins and with the page maker itself, so that each part gets what the part before it really left. See Test plan.",
              "hash": "113bd14bb288"
            }
          },
          {
            "text": "The uploader is tried against an FTP server that refuses or cuts single steps.",
            "ref": "plan.md#workflow-checks",
            "excerpt": {
              "ref": "plan.md#workflow-checks",
              "heading": "`workflow-checks`",
              "paragraph": "The module keeps its test library, `kotlin.test` on JUnit 4; moving it to JUnit 5 is #37.",
              "hash": "c4f766f365c0"
            }
          },
          {
            "text": "Pages, links and diagrams are tried in Chrome.",
            "ref": "plan.md#board-pages",
            "excerpt": {
              "ref": "plan.md#board-pages",
              "heading": "`board-pages`",
              "paragraph": "JUnit 5, under `board-pages/src/test/kotlin/com/spartanlaboratories/testing/<set>/boardpages/`.",
              "hash": "4ac5d2543d8e"
            }
          }
        ],
        "defense": "A script that a test starts as committed is the script a run uses. The site, the FTP server and GitHub are stood in for, so refusals and cut connections can be made to happen. Text checks hold what only the workflow file says.",
        "steps": [
          {
            "id": "inputs",
            "what": "Declare the actions and the scripts as test inputs, so that a change to them runs the tests again.",
            "files": [
              "workflow-checks/build.gradle.kts"
            ],
            "check": "a changed script reruns the module's tests",
            "link": "plan.md#77-build-files"
          },
          {
            "id": "support",
            "what": "Write one runner for committed scripts, and an FTP server that refuses or cuts single steps.",
            "files": [
              "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/support/workflows/"
            ],
            "check": "the script tests run through them",
            "link": "plan.md#workflow-checks"
          },
          {
            "id": "browser",
            "what": "Start Chrome over the pages, the links and the diagrams.",
            "files": [
              "board-pages/src/test/kotlin/com/spartanlaboratories/testing/support/boardpages/Chrome.kt"
            ],
            "check": "`DiagramPageTest` and `LinksScriptTest` pass",
            "link": "plan.md#board-pages"
          },
          {
            "id": "breaks",
            "what": "Make and undo each of the 32 changes in the plan's table that must fail a test.",
            "files": [],
            "check": "each one fails the test named beside it",
            "link": "plan.md#changes-that-must-each-fail-a-named-test"
          }
        ],
        "tests": [
          "gating — `BoardsWorkflowTest`, `BoardsCopiedRulesTest`, `UploadClientTest`",
          "integration — six classes over the shell scripts, and `UploadFolderTest` over the uploader",
          "integration — `DiagramPageTest`, `LinksScriptTest`: in Chrome"
        ],
        "risks": [
          "Every new test also runs in the build of each site deployment, so a Chrome that does not start on the runner fails it.",
          "Where `bash`, `jq`, Node.js or Chrome is missing, the tests that need it are skipped, but fail on GitHub.",
          "What the host itself does cannot be tested. It is looked at after the landing."
        ],
        "source": "plan.md §9",
        "link": "plan.md#9-test-plan"
      },
      "options": [
        {
          "id": "committed-scripts",
          "name": "Committed scripts that the tests start",
          "verdict": "accepted",
          "summary": "The decisions stand in script files that the workflow and the tests both start.",
          "source": "plan.md",
          "link": "plan.md#the-tests-of-the-workflow"
        },
        {
          "id": "steps-in-the-workflow",
          "name": "Steps written in the workflow file",
          "why": "A test has to cut such a step out of the file by its name and run a copy of its text.",
          "verdict": "declined",
          "summary": "The way the site deployment's steps are written and tested today.",
          "source": "plan.md",
          "link": "plan.md#the-tests-of-the-workflow"
        }
      ]
    },
    {
      "id": "deployment-rules",
      "group": "Documents",
      "name": "The exemption from staging and approval",
      "where": "`CLAUDE.md`, `docs/DEPLOYMENT.md`",
      "system": "deployment",
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          "CLAUDE.md",
          "docs/DEPLOYMENT.md",
          "README.md",
          "CHANGELOG.md"
        ],
        "commits": [
          "b38be9f",
          "17523a5",
          "98a6f1a"
        ],
        "statements": [
          {
            "text": "Rule 10 of `CLAUDE.md` and of `docs/DEPLOYMENT.md` was widened to two publications that go live with no staging and no approval: files under `docs/`, and everything under `/boards/` on the site. Rules 1 and 2 of both documents refer to it, and `README.md` names the same two exemptions.",
            "state": "as-planned"
          },
          {
            "text": "Both documents say that the exemption covers `docs/` and `/boards/` and nothing else, and that a change to the boards workflow or the page maker lands like any other code.",
            "state": "as-planned"
          },
          {
            "text": "The workflow and both documents were built on one branch, so one landing carries them. `BoardsWorkflowTest` holds that the workflow declares no GitHub environment; no test reads the words of the rule. The same landing carries what the deployment guide says on operating the boards, with a remedy for a record that could not be checked, and `README.md` and `CHANGELOG.md`, which were written after the checks from what was built.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The written rules exempt this repository's `docs/` and nothing else. Publishing copies of other repositories' boards directly to production would break rule 10 as it stands in both documents.",
        "detail": "The README states the same single exemption and describes the documents publish.",
        "evidence": [
          "`CLAUDE.md:29-33` — rule 10: the exemption covers `docs/` and nothing else",
          "`docs/DEPLOYMENT.md:31-35` — the same rule in the full reference",
          "`README.md:98-102` — files under `docs/` are the one exemption",
          "#130 — both documents need widening to exactly these copies"
        ],
        "source": "#130"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "Rule 10 of both deployment documents exempts everything under /boards/ from staging and approval, beside docs/.",
            "ref": "plan.md#the-widened-rule",
            "excerpt": {
              "ref": "plan.md#the-widened-rule",
              "heading": "The widened rule",
              "paragraph": "Rule 10 of `docs/DEPLOYMENT.md` and `CLAUDE.md` covers two publications after this change: `docs/`, and everything under `/boards/`. The exact words are in Documentation impact. The workflow and both documents land together, so no state of `main` has a workflow the rules do not cover. The boards workflow declares no GitHub environment.",
              "hash": "401c91cd486a"
            }
          },
          {
            "text": "Nothing but docs/ and /boards/ is exempt.",
            "ref": "plan.md#8-documentation-impact",
            "excerpt": {
              "ref": "plan.md#8-documentation-impact",
              "heading": "8. Documentation impact",
              "paragraph": "Levels touched. Level 1: KDoc in `board-pages` (contracts of every `internal` declaration; file formats and side effects of those that read or write; the module's overview on `fun main`), line comments on the raw HTML list, the anchor expression, the rules of `links.js` and the two rules of the uploader, and head comments in the workflow, the action and the scripts (what each reads and leaves). Level 2: none, `board-pages` is not in the Dokka aggregate. Level 3: `CLAUDE.md`, `docs/DEPLOYMENT.md`, `README.md`, `CHANGELOG.md`. Level 4: the state boards gain this system, in the same landing.",
              "hash": "27b1f81cf792"
            }
          },
          {
            "text": "The workflow and both documents land together.",
            "ref": "plan.md#the-widened-rule",
            "excerpt": {
              "ref": "plan.md#the-widened-rule",
              "heading": "The widened rule",
              "paragraph": "Rule 10 of `docs/DEPLOYMENT.md` and `CLAUDE.md` covers two publications after this change: `docs/`, and everything under `/boards/`. The exact words are in Documentation impact. The workflow and both documents land together, so no state of `main` has a workflow the rules do not cover. The boards workflow declares no GitHub environment.",
              "hash": "401c91cd486a"
            }
          }
        ],
        "defense": "The rules have to allow what the workflow does from the moment it is on `main`. The exemption names an address on the site, not a kind of file, so it covers the copies and the pages made for them and nothing else.",
        "steps": [
          {
            "id": "rule",
            "what": "Rewrite rule 10 in both documents, and the two rules that refer to it.",
            "files": [
              "CLAUDE.md",
              "docs/DEPLOYMENT.md"
            ],
            "check": "both documents name `docs/` and `/boards/`, and nothing else",
            "link": "plan.md#8-documentation-impact"
          },
          {
            "id": "operate",
            "what": "Describe the boards workflow and how it is operated.",
            "files": [
              "docs/DEPLOYMENT.md"
            ],
            "check": "each trouble the summary can name has its remedy",
            "link": "plan.md#docsdeploymentmd"
          },
          {
            "id": "readme",
            "what": "Bring the overview and the changelog up to date after the checks.",
            "files": [
              "README.md",
              "CHANGELOG.md"
            ],
            "check": "they describe what was built",
            "link": "plan.md#readmemd"
          }
        ],
        "tests": [
          "none of its own: a document is read, not tested"
        ],
        "risks": [
          "What goes live under `/boards/` is decided by each repository's own landing rules, with nobody of this repository looking at it.",
          "The site's build must never hold a top-level `boards` entry: a later build without it would make production's sync remove every copy."
        ],
        "source": "plan.md §8",
        "link": "plan.md#8-documentation-impact"
      },
      "options": [
        {
          "id": "everything-under-boards",
          "name": "Everything under /boards/",
          "verdict": "accepted",
          "summary": "The copies, the index, the repositories' own pages and the document pages go live directly.",
          "source": "plan.md",
          "link": "plan.md#the-widened-rule"
        },
        {
          "id": "copied-boards-alone",
          "name": "The copied boards alone",
          "why": "The index and the document pages come from the same run and would each need a staging run and an approval.",
          "verdict": "declined",
          "summary": "Only files copied as committed would be exempt.",
          "source": "plan.md",
          "link": "plan.md#the-widened-rule"
        }
      ]
    },
    {
      "id": "hosting-space",
      "group": "Release",
      "name": "Space on the hosting account",
      "where": "the Spaceship hosting account",
      "system": "boards-publish",
      "asBuilt": {
        "state": "amended",
        "summary": null,
        "changes": [
          {
            "what": "A copy about to be removed does not count towards the size limit.",
            "why": "The plan counts the prepared copies plus the recorded sizes of the others. Removals go before uploads in a run, so the space of a removed copy is free by the time a new one is sent. The total is therefore the prepared copies plus the recorded sizes of the copies that stay.",
            "when": "S4",
            "ref": "8b2755f",
            "link": "plan.md#the-limit-on-size-and-the-hosts-space"
          },
          {
            "what": "The size limit holds back copies and nothing else: removals and the index go ahead whatever the limit is, in a first publish as well.",
            "why": "The plan as accepted has a first publish without a limit, or past it, send nothing. But an index is sent for the first time only after a copy is finished, so there is nothing in it for the limit to hold back.",
            "when": "Quality Review 1 · Resolution",
            "ref": "17523a5",
            "link": "plan.md#the-limit-on-size-and-the-hosts-space"
          }
        ],
        "files": [
          ".github/scripts/boards/limit.sh",
          ".github/scripts/boards/compare.sh",
          ".github/workflows/publish-boards.yml"
        ],
        "commits": [
          "8b2755f",
          "a0d33e5",
          "a7ec561",
          "17523a5",
          "383a08d"
        ],
        "statements": [
          {
            "text": "While `SPACESHIP_BOARDS_MAX_MB` is not set, `limit.sh` lets no copy be sent. It writes down the total, and a run that had a copy to send ends as failed. Removals and the index go ahead whatever the limit is, in a first publish as well. On a fresh site there is nothing to remove or to name, so nothing at all is sent.",
            "state": "amended"
          },
          {
            "text": "The same holds when the total would pass the limit. The total was built as the prepared copies plus the recorded sizes of the copies that stay: one about to be removed is not counted. The run measured the prepared copies of all listed repositories at 228.9 MB, made from 219.9 MB of source files.",
            "state": "amended"
          },
          {
            "text": "The first publish needs the input `first-publish`, which only a start by hand or through the API can set. Its description on GitHub says that without a size limit everything is counted and no copy is sent. Until then a timed run or a push sends nothing: it passes with a notice while no limit is set, and fails once one is. The run the landing started passed with that notice. The first publish has not been made.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "risk",
        "summary": "Whether the copies fit on the hosting account had not been checked. They come to about 220 MB in all, and the account's own figures now show that they fit: 29.24 MB of its 20 GB and 1,135 of its 300,000 files are in use.",
        "evidence": [
          "The hosting account's control panel, figures given 2026-12-29 — 29.24 MB used of 20 GB, 1,135 files used of 300,000",
          "`docs/plans/` and `docs/dashboards/` on the default branches, measured 2026-12-29 — 1,152 files, about 220 MB: 1,070 files in the 13 other repositories and 82 here",
          "#130 — the space limit has not been checked and needs checking first",
          "`docs/DEPLOYMENT.md:131-134` — production is shared hosting, uploaded to over FTP",
          "`research/README.md`, What is live, and the limit on size — with a page for each document the copies need about 2,400 files and folders"
        ],
        "source": "#130",
        "link": "research/README.md#what-is-live-and-the-limit-on-size"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "No copy is sent until a size limit is set.",
            "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
            "excerpt": {
              "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
              "heading": "The limit on size and the host's space",
              "paragraph": "`SPACESHIP_BOARDS_MAX_MB` is a repository variable: a whole number of megabytes (1 MB = 1,000,000 bytes), else the run fails before it fetches anything. An unset limit allows no copy. 1,000 is the suggested value. The copies need about 229 MB of the account's 20 GB (measured: 228.9 MB as prepared, from 219.9 MB of files in the repositories), and about 2,350 files and folders of 300,000 (an estimate).",
              "hash": "d7010409695e"
            }
          },
          {
            "text": "No copy is sent when the total would pass the limit.",
            "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
            "excerpt": {
              "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
              "heading": "The limit on size and the host's space",
              "paragraph": "`SPACESHIP_BOARDS_MAX_MB` is a repository variable: a whole number of megabytes (1 MB = 1,000,000 bytes), else the run fails before it fetches anything. An unset limit allows no copy. 1,000 is the suggested value. The copies need about 229 MB of the account's 20 GB (measured: 228.9 MB as prepared, from 219.9 MB of files in the repositories), and about 2,350 files and folders of 300,000 (an estimate).",
              "hash": "d7010409695e"
            }
          },
          {
            "text": "The first publish is started by hand.",
            "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
            "excerpt": {
              "ref": "plan.md#the-limit-on-size-and-the-hosts-space",
              "heading": "The limit on size and the host's space",
              "paragraph": "`SPACESHIP_BOARDS_MAX_MB` is a repository variable: a whole number of megabytes (1 MB = 1,000,000 bytes), else the run fails before it fetches anything. An unset limit allows no copy. 1,000 is the suggested value. The copies need about 229 MB of the account's 20 GB (measured: 228.9 MB as prepared, from 219.9 MB of files in the repositories), and about 2,350 files and folders of 300,000 (an estimate).",
              "hash": "d7010409695e"
            }
          }
        ],
        "defense": "The copies need about 220 MB of 20 GB, so space is no obstacle today. The limit is there for growth, and because an unset one allows nothing it also keeps the landing itself from publishing.",
        "steps": [
          {
            "id": "limit",
            "what": "Count the prepared copies with the recorded sizes of the others, and send no copy past the limit.",
            "files": [
              ".github/scripts/boards/limit.sh",
              ".github/scripts/boards/compare.sh"
            ],
            "check": "`LimitScriptTest` holds a limit that is not set, enough and exceeded",
            "link": "plan.md#the-limit-on-size-and-the-hosts-space"
          },
          {
            "id": "first",
            "what": "Start the first publish by hand once the variable `SPACESHIP_BOARDS_MAX_MB` is set, after a rehearsal that sends nothing.",
            "files": [],
            "check": "every copy on the live site names the commit it came from",
            "link": "plan.md#after-the-landing"
          }
        ],
        "tests": [
          "integration — `LimitScriptTest`: a first publish and a later one, with removals and the index going ahead",
          "integration — `CompareScriptTest`: one case per row of the size table"
        ],
        "risks": [
          "Once the limit is set, every timed run fails and says how to begin, until the first publish is started.",
          "The time of the first publish, 10 to 20 minutes, is an estimate."
        ],
        "source": "plan.md, The limit on size and the host's space",
        "link": "plan.md#the-limit-on-size-and-the-hosts-space"
      },
      "options": [
        {
          "id": "limit-as-a-variable",
          "name": "A size limit, set as a repository variable",
          "verdict": "accepted",
          "summary": "A whole number of megabytes in the repository's settings. 1,000 is the suggested value.",
          "source": "research/README.md",
          "link": "research/README.md#what-is-live-and-the-limit-on-size"
        },
        {
          "id": "no-limit",
          "name": "No limit, because the copies fit many times over",
          "why": "Nothing would stop the copies from growing past what the host allows.",
          "verdict": "declined",
          "summary": "Every run would send whatever the repositories hold.",
          "source": "research/README.md",
          "link": "research/README.md#what-is-live-and-the-limit-on-size"
        }
      ]
    },
    {
      "id": "copies-only",
      "group": "Left for later",
      "name": "Boards the site draws itself, and boards of work not landed",
      "where": "the website",
      "system": "boards-publish",
      "asBuilt": {
        "state": "as-planned",
        "summary": null,
        "files": [
          ".github/scripts/boards/compare.sh",
          ".github/scripts/boards/fetch.sh",
          "board-pages/src/main/kotlin/com/spartanlaboratories/boardpages/BoardCopy.kt",
          ".github/workflows/publish-boards.yml"
        ],
        "commits": [
          "a6012e7",
          "8b2755f",
          "a0d33e5"
        ],
        "statements": [
          {
            "text": "The workflow was built to copy what the default branch of each listed repository holds. It draws no board: a published board is the committed file with one line added. The pages it makes show documents, folders and which copies there are.",
            "state": "as-planned"
          },
          {
            "text": "`fetch.sh` writes the files of the default branch's newest commit alone, so a board of work that has not landed is not copied.",
            "state": "as-planned"
          }
        ]
      },
      "gap": {
        "kind": "missing",
        "summary": "The site will show copies only. It draws no board itself, and a board of work that has not landed is not on a default branch, so it is not shown.",
        "evidence": [
          "#130 — copies only: the site draws nothing itself, and boards of work that has not landed are not shown"
        ],
        "source": "#130"
      },
      "verdict": {
        "kind": "build",
        "statements": [
          {
            "text": "The workflow publishes what a default branch holds and draws nothing itself.",
            "ref": "plan.md#copies-only",
            "excerpt": {
              "ref": "plan.md#copies-only",
              "heading": "Copies only",
              "paragraph": "The workflow publishes what a default branch holds and draws nothing itself. It reads what anyone can read and uploads with the existing login. The copies are public, carry no `noindex`, and search engines may list them. Boards of work that has not landed are not shown. A failed run on GitHub is the only notice of trouble.",
              "hash": "c7d6f4718022"
            }
          },
          {
            "text": "Boards of work that has not landed are not shown.",
            "ref": "plan.md#copies-only",
            "excerpt": {
              "ref": "plan.md#copies-only",
              "heading": "Copies only",
              "paragraph": "The workflow publishes what a default branch holds and draws nothing itself. It reads what anyone can read and uploads with the existing login. The copies are public, carry no `noindex`, and search engines may list them. Boards of work that has not landed are not shown. A failed run on GitHub is the only notice of trouble.",
              "hash": "c7d6f4718022"
            }
          }
        ],
        "defense": "What a default branch holds is public and has landed, so it can be copied with the login that exists and no new service. Live boards would need one, and could build on the addresses under `/boards/`.",
        "steps": [
          {
            "id": "source",
            "what": "Copy from the default branch alone; the workflow draws no board itself.",
            "files": [
              ".github/scripts/boards/fetch.sh",
              ".github/workflows/publish-boards.yml"
            ],
            "check": "a published board is the committed file with one line added",
            "link": "plan.md#copies-only"
          }
        ],
        "tests": [
          "deterministic — `BoardCopyTest`: a published board without its added line is the committed file"
        ],
        "risks": [
          "Search engines may list the copies: they are public and carry no `noindex`."
        ],
        "source": "plan.md, Copies only",
        "link": "plan.md#copies-only"
      },
      "options": [
        {
          "id": "copies-of-what-landed",
          "name": "Copies of what has landed",
          "verdict": "accepted",
          "summary": "The boards as they stand on each default branch.",
          "source": "plan.md",
          "link": "plan.md#copies-only"
        },
        {
          "id": "live-boards",
          "name": "Live boards",
          "why": "They need a service of their own, which #131 is to plan.",
          "verdict": "deferred",
          "summary": "Boards that change while the work goes on.",
          "source": "plan.md §5",
          "link": "plan.md#5-non-goals"
        }
      ]
    }
  ],
  "impact": {
    "basis": "as-built",
    "summary": "The live site gains one public folder, `/boards/`, with a copy of every listed repository's committed boards and documents. From the first publish on, a change to those folders in any listed repository goes live on the organization's domain with no staging and no approval. No library artifact or version changed. The landing published nothing: the size limit and the first publish are still to come, by hand, and #130 stays open until that publish is seen working.",
    "release": {
      "bump": "none",
      "version": null,
      "nothingPublished": true,
      "note": "no library artifact or version changes, so nothing is bumped or released"
    },
    "downstream": [
      {
        "who": "The live site",
        "kind": "artifact",
        "system": "boards-publish",
        "effect": "additive",
        "summary": "One new public folder, about 229 MB in about 2,350 files and folders, both going by the copies as prepared, with a record beside the index and in each copy that names the commit. Until the first publish `/boards/` answers `404`.",
        "link": "consequences.md#published-artifacts"
      },
      {
        "who": "Whoever lands boards in a listed repository",
        "kind": "operator",
        "system": "boards-publish",
        "effect": "behaviour",
        "summary": "A change to `docs/plans/` or `docs/dashboards/` on the default branch goes live with nobody of this repository looking at it. Nothing is added to or changed in those repositories.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The organization work board's data",
        "kind": "system",
        "system": "boards-publish",
        "effect": "behaviour",
        "summary": "`board.json` has a reader that acts on it. A repository added to the list is published by the next run, and one taken off loses its copy. A new format stops every run until the script can read it.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site deployment and the documents publish",
        "kind": "system",
        "system": "deployment",
        "effect": "none",
        "summary": "Both read the folder defaults from one action. Nothing else that runs in them changes. A push that changes this repository's boards starts the boards publish beside the documents publish.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site's build",
        "kind": "system",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "`./gradlew check`, and with it every site deployment's build, also runs the new tests. On a runner they need `bash`, `jq`, Node.js and Chrome, and a missing one fails the build. One of them carries out whole runs of the boards workflow, so `board-pages` is built before the tests of `workflow-checks`.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Whoever runs the repository's deployments",
        "kind": "operator",
        "system": "deployment",
        "effect": "behaviour",
        "summary": "This landing, and every later change to `board-pages/`, `.github/` or `workflow-checks/`, asks for a production approval although the site does not change. About 48 timed runs a day are asked for, and a trouble that lasts fails each of them. A copy that has to go but whose record cannot be used stays public until its folder is deleted on the host by hand.",
        "link": "consequences.md#blast-radius"
      }
    ],
    "adaptation": [
      {
        "who": "Whoever lands a change to a listed repository's boards",
        "system": "boards-publish",
        "need": "optional",
        "summary": "Start the workflow through the API once the change is on the default branch. Without the call the change waits for the timed check. The rule that says so is still to be set up, outside this repository.",
        "link": "consequences.md#follow-ups"
      },
      {
        "who": "Every listed repository",
        "system": null,
        "need": "required",
        "summary": "Keep the two folders clear of what is refused. One such file stops the whole copy from being refreshed; the last good copy stays up.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The organization work board",
        "system": "boards-publish",
        "need": "required",
        "summary": "Correct the entry of a repository that is renamed or moved. Until then its copy stays as it was, and every run fails.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "The site's build output",
        "system": "deployment",
        "need": "required",
        "summary": "It must never hold a top-level `boards` entry: a later build without it would make production's sync remove every copy.",
        "link": "consequences.md#blast-radius"
      },
      {
        "who": "Whoever starts the first publish",
        "system": "boards-publish",
        "need": "required",
        "summary": "Set `SPACESHIP_BOARDS_MAX_MB` and start the workflow by hand with `first-publish`. Nothing is uploaded before.",
        "link": "plan.md#after-the-landing"
      }
    ],
    "api": [],
    "conversion": [],
    "source": "consequences.md; final-implementation.md; plan.md §8, §9 and §12",
    "link": "consequences.md#blast-radius",
    "changes": [
      {
        "entry": "downstream.0",
        "what": "The copies take about 229 MB, a measured figure, in place of about 220 MB, an estimate.",
        "why": "The estimate counted the files in the repositories. The run measured the prepared copies at 228.9 MB, made from 219.9 MB of those files.",
        "when": "Quality Review 1 · Resolution",
        "ref": "1c0fe4c",
        "system": "boards-publish"
      },
      {
        "entry": "downstream.4",
        "what": "The tests of `workflow-checks` build `board-pages` first.",
        "why": "The revised plan adds a test that carries out whole runs of the boards workflow with the page maker itself.",
        "when": "Quality Review 1 · Resolution",
        "ref": "1c0fe4c",
        "system": "deployment"
      },
      {
        "entry": "downstream.5",
        "what": "A copy to be removed whose record cannot be used is deleted on the host by hand.",
        "why": "The revised plan deletes nothing by guess: without the record nothing says which files belong to the copy.",
        "when": "Quality Review 1 · Resolution",
        "ref": "1c0fe4c",
        "system": "deployment"
      },
      {
        "entry": "downstream.0",
        "what": "The copies take about 2,350 files and folders, going by the copies as prepared, in place of about 2,400, an estimate.",
        "why": "The run counted the prepared copies: 1,393 files in 929 folders, and the 8 files of the index.",
        "when": "Document",
        "ref": "98a6f1a",
        "system": "boards-publish"
      },
      {
        "what": "The state boards gained the boards publish in the same landing, in place of with their next update, apart from this change.",
        "why": "They were written on the work's own branch before the landing and merged with it.",
        "when": "Document",
        "ref": "6305859",
        "system": "boards-publish"
      }
    ],
    "dump": {
      "computed": {
        "base": "8f93671",
        "merge": "02b6a7f",
        "from": "git"
      },
      "dumps": []
    }
  },
  "tests": {
    "updated": "2026-12-29T12:31:59Z",
    "added": [
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.BoardsCopiedRulesTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/BoardsCopiedRulesTest.kt",
        "tests": 3,
        "rows": [
          "upload-target",
          "workflow-checks",
          "deployment-rules",
          "copied-file-refusal"
        ],
        "stage": "S4",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.component.boardpages.DocumentConverterTest",
        "module": "board-pages",
        "testSet": "component",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/component/boardpages/DocumentConverterTest.kt",
        "tests": 10,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 10,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.component.boardpages.RawHtmlTest",
        "module": "board-pages",
        "testSet": "component",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/component/boardpages/RawHtmlTest.kt",
        "tests": 8,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.deterministic.boardpages.BoardCopyTest",
        "module": "board-pages",
        "testSet": "deterministic",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/deterministic/boardpages/BoardCopyTest.kt",
        "tests": 3,
        "rows": [
          "publish-copies",
          "cross-repository-links",
          "copies-only"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.deterministic.boardpages.DocumentLinksTest",
        "module": "board-pages",
        "testSet": "deterministic",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/deterministic/boardpages/DocumentLinksTest.kt",
        "tests": 9,
        "rows": [
          "readable-plan-documents",
          "cross-repository-links"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.deterministic.boardpages.GithubAnchorsTest",
        "module": "board-pages",
        "testSet": "deterministic",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/deterministic/boardpages/GithubAnchorsTest.kt",
        "tests": 3,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.deterministic.boardpages.LiveCopiesTest",
        "module": "board-pages",
        "testSet": "deterministic",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/deterministic/boardpages/LiveCopiesTest.kt",
        "tests": 9,
        "rows": [
          "publish-copies",
          "boards-index"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.boardpages.RepositoryPagesTest",
        "module": "board-pages",
        "testSet": "integration",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/RepositoryPagesTest.kt",
        "tests": 8,
        "rows": [
          "publish-copies",
          "boards-index",
          "readable-plan-documents"
        ],
        "stage": "S2",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.boardpages.MermaidFileTest",
        "module": "board-pages",
        "testSet": "gating",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/gating/boardpages/MermaidFileTest.kt",
        "tests": 3,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "S3",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.boardpages.PageSafetyTest",
        "module": "board-pages",
        "testSet": "gating",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/gating/boardpages/PageSafetyTest.kt",
        "tests": 4,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "S3",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.boardpages.SiteFilesTest",
        "module": "board-pages",
        "testSet": "integration",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/SiteFilesTest.kt",
        "tests": 7,
        "rows": [
          "boards-index",
          "cross-repository-links"
        ],
        "stage": "S3",
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.boardpages.DiagramPageTest",
        "module": "board-pages",
        "testSet": "integration",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/DiagramPageTest.kt",
        "tests": 1,
        "rows": [
          "readable-plan-documents",
          "workflow-checks"
        ],
        "stage": "S3",
        "result": {
          "state": "passed",
          "passed": 1,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.boardpages.LinksScriptTest",
        "module": "board-pages",
        "testSet": "integration",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/integration/boardpages/LinksScriptTest.kt",
        "tests": 4,
        "rows": [
          "cross-repository-links",
          "workflow-checks"
        ],
        "stage": "S3",
        "result": {
          "state": "passed",
          "passed": 4,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.CheckTargetScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/CheckTargetScriptTest.kt",
        "tests": 6,
        "rows": [
          "upload-target",
          "workflow-checks"
        ],
        "stage": "S4",
        "result": {
          "state": "passed",
          "passed": 6,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.CompareScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/CompareScriptTest.kt",
        "tests": 51,
        "rows": [
          "repository-list",
          "keeping-current",
          "hosting-space",
          "workflow-checks",
          "boards-index"
        ],
        "stage": "S8",
        "result": {
          "state": "passed",
          "passed": 51,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.FetchScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/FetchScriptTest.kt",
        "tests": 13,
        "rows": [
          "publish-copies",
          "copied-file-refusal",
          "workflow-checks"
        ],
        "stage": "S4",
        "result": {
          "state": "passed",
          "passed": 13,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.LimitScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/LimitScriptTest.kt",
        "tests": 11,
        "rows": [
          "hosting-space",
          "copied-file-refusal",
          "workflow-checks"
        ],
        "stage": "S4",
        "result": {
          "state": "passed",
          "passed": 11,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.UploadClientTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/UploadClientTest.kt",
        "tests": 3,
        "rows": [
          "upload-target",
          "workflow-checks"
        ],
        "stage": "S5",
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.UploadFolderTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/UploadFolderTest.kt",
        "tests": 35,
        "rows": [
          "upload-target",
          "publish-copies",
          "repository-list",
          "boards-index",
          "workflow-checks"
        ],
        "stage": "S8",
        "result": {
          "state": "passed",
          "passed": 35,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.PublishCopiesScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/PublishCopiesScriptTest.kt",
        "tests": 9,
        "rows": [
          "publish-copies",
          "repository-list",
          "workflow-checks"
        ],
        "stage": "S5",
        "result": {
          "state": "passed",
          "passed": 9,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.boards.ReportScriptTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/boards/ReportScriptTest.kt",
        "tests": 8,
        "rows": [
          "copies-only",
          "workflow-checks",
          "repository-list",
          "copied-file-refusal"
        ],
        "stage": "S5",
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.BoardsWorkflowTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/BoardsWorkflowTest.kt",
        "tests": 15,
        "rows": [
          "keeping-current",
          "deployment-rules",
          "publish-copies",
          "upload-target",
          "workflow-checks"
        ],
        "stage": "S6",
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.SiteFoldersTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/SiteFoldersTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "rows": [
          "workflow-checks",
          "upload-target"
        ],
        "stage": "Quality Review 1 fixes"
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.SiteFoldersTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/SiteFoldersTest.kt",
        "tests": 2,
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "rows": [
          "workflow-checks",
          "upload-target"
        ],
        "stage": "Quality Review 1 fixes"
      },
      {
        "class": "com.spartanlaboratories.testing.e2e.workflows.boards.BoardsRunTest",
        "module": "workflow-checks",
        "testSet": "e2e",
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/e2e/workflows/boards/BoardsRunTest.kt",
        "tests": 2,
        "rows": [
          "publish-copies",
          "workflow-checks"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      },
      {
        "class": "com.spartanlaboratories.testing.nonfunctional.boardpages.HostileDocumentsTest",
        "module": "board-pages",
        "testSet": "nonfunctional",
        "path": "board-pages/src/test/kotlin/com/spartanlaboratories/testing/nonfunctional/boardpages/HostileDocumentsTest.kt",
        "tests": 2,
        "rows": [
          "readable-plan-documents"
        ],
        "stage": "Quality Review 1 fixes",
        "result": {
          "state": "passed",
          "passed": 2,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      }
    ],
    "amended": [],
    "relevant": [
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.DeployPushFilterTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/DeployPushFilterTest.kt"
      },
      {
        "class": "com.spartanlaboratories.testing.gating.workflows.StagingTargetCheckTest",
        "module": "workflow-checks",
        "testSet": "gating",
        "tests": 3,
        "result": {
          "state": "passed",
          "passed": 3,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/gating/workflows/StagingTargetCheckTest.kt"
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.StagingMarkingTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "tests": 7,
        "result": {
          "state": "passed",
          "passed": 7,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/StagingMarkingTest.kt"
      },
      {
        "class": "com.spartanlaboratories.testing.integration.workflows.StagingTargetCheckTest",
        "module": "workflow-checks",
        "testSet": "integration",
        "tests": 8,
        "result": {
          "state": "passed",
          "passed": 8,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        },
        "path": "workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/integration/workflows/StagingTargetCheckTest.kt"
      },
      {
        "class": "com.spartanlaboratories.testing.integration.server.ApiReferenceServingTest",
        "module": "server",
        "testSet": "integration",
        "path": "server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt",
        "tests": 15,
        "rows": [
          "workflow-checks"
        ],
        "result": {
          "state": "passed",
          "passed": 15,
          "failed": 0,
          "skipped": 0,
          "pass": 3,
          "at": "2026-12-29T12:31:59Z"
        }
      }
    ],
    "other": {
      "byModule": {
        "build-logic": {
          "gating": 1,
          "integration": 3,
          "deterministic": 1
        },
        "server": {
          "gating": 1,
          "integration": 1
        },
        "shared": {
          "gating": 1,
          "component": 1
        }
      }
    }
  },
  "roadmap": null,
  "followUps": [
    {
      "name": "The first publish",
      "note": "Still to come, by the owner: `SPACESHIP_BOARDS_MAX_MB` is set, and right after that the workflow is started by hand with `first-publish`. Until then nothing is at `/boards/`. #130 stays open until the first publish is seen working on the live site."
    },
    {
      "name": "The call at each landing",
      "note": "It waits for the owner. Whoever lands a change to a listed repository's boards is to start the workflow. The rule belongs outside this repository. It can be made now that the workflow is on the default branch."
    },
    {
      "name": "The link on the documents landing page",
      "note": "One line to `/boards/`, in a change of its own after the first publish."
    },
    {
      "name": "The three uploads that exist, onto an uploader of this kind",
      "note": "It would settle their flaws together: #132, #134 and #135."
    },
    {
      "issue": 137,
      "name": "The server's certificate",
      "note": "No upload checks it. The first publish logs whether it would pass; checking is then switched on for all uploads together, or the host's certificate is put right first."
    },
    {
      "name": "Notices for the two committed files from outside",
      "note": "Whether GitHub raises notices against Mermaid 11.17.2 and `basic-ftp` 6.2.8 is looked at once after the landing."
    },
    {
      "name": "One diagram that draws nowhere",
      "note": "A class diagram in a plan of `SpartanLabsGaming/MyGameTools` lacks its opening line. The change belongs there."
    },
    {
      "name": "The organization work board's own links",
      "note": "Its template, outside this repository, still writes GitHub addresses. Its copy under `/boards/` leads to the copies all the same."
    },
    {
      "name": "An FTP account confined to a folder",
      "note": "It would hold even against a mistake in the uploader. It has to be made on the host and needs secrets of its own."
    },
    {
      "name": "Reports to the authors of the FTP libraries",
      "note": "The faults found in the trials."
    },
    {
      "issue": 131,
      "name": "Live boards",
      "note": "A roadmap for them. It would build on the addresses under `/boards/`; nothing of it is part of this change."
    }
  ],
  "documents": [
    {
      "label": "Issue #130",
      "path": "https://github.com/SpartanLaboratories/OrganizationPage/issues/130",
      "note": "the problem, what is wanted and the facts to plan with"
    },
    {
      "label": "Research",
      "path": "research/README.md",
      "note": "six questions and their findings, the measurements of the boards and the live host, the verification results and the summary"
    },
    {
      "label": "Plan",
      "path": "plan.md",
      "note": "the design, the changes file by file, the tests and the order after the landing; revised after Quality Review 1"
    },
    {
      "label": "Replaced plan",
      "path": "superseded/plan-2026-12-29.md",
      "note": "the plan as accepted, before the revision after Quality Review 1"
    },
    {
      "label": "Consequences",
      "path": "consequences.md",
      "note": "what landings elsewhere now publish, neighbouring issues, the follow-ups and the known gaps"
    },
    {
      "label": "Final implementation",
      "path": "final-implementation.md",
      "note": "what was built, the state of each requirement, the measurements, and each difference from the plan with its reason"
    }
  ],
  "notes": {
    "corrections": [
      {
        "when": "2026-12-29",
        "what": "The hosting-space Row's Gap gave the size of the boards as about 217 MB, the issue's estimate. Measured on the default branches they come to about 220 MB: 1,078 files, about 197 MiB, in the 13 other repositories, and 82 files, about 13 MB, here."
      },
      {
        "when": "2026-12-29",
        "what": "The keeping-current Row's Gap stated as a fact that a push in another repository cannot start a workflow here by itself. That is the issue's statement and is not confirmed yet; the Gap now says so."
      },
      {
        "when": "2026-12-29",
        "what": "The hosting-space Row's Gap said it was not known whether the copies fit on the hosting account. The account's control panel gives 29.24 MB used of 20 GB and 1,135 files used of 300,000, so the copies, about 220 MB, fit; the Gap now says so."
      },
      {
        "when": "2026-12-29",
        "what": "The keeping-current Row's Gap said that a push in another repository starting a workflow here was still unconfirmed. The research has checked it against GitHub's documentation: such a push cannot start one. The Gap now says so."
      },
      {
        "when": "2026-12-29",
        "what": "The hosting-space Row's Gap counted 1,078 files in the 13 other repositories. Counted at the commits `research/README.md` names, they are 1,070, and 1,152 with the 82 here."
      },
      {
        "when": "2026-12-29",
        "what": "The repository-list Row's Gap said that GitHub answers a private repository and a missing one alike. That holds for its API; no source says what git answers for a private one. The Gap now says both."
      },
      {
        "when": "2026-12-29",
        "what": "Two reports of the plan's stages arrived late and were recorded at their arrival, 09:08:20 and 09:08:21 UTC, and the start of the implementation was then recorded before the plan's acceptance. The record is restored from the reports as they were sent, in their order and at their own times: the check ended and the consequences began at 08:34:33, the consequences ended and the closing report began at 09:05:54, the plan was accepted at 09:07:15, and the implementation began at 09:10:13 UTC. The link of the resolved open point, left out while `plan.md` was not yet in the branch, is restored with them. The record before the first of the reports was rebuilt and shown to give the board as it stood."
      }
    ]
  },
  "links": {
    "workBoard": "../index.html",
    "repoBoard": "../../dashboards/index.html",
    "boards": {
      "boards-publish": "../../dashboards/boards-publish/index.html"
    }
  },
  "issueBoards": {
    "131": "../131-roadmap-live-boards/dashboard.html"
  }
}
);
