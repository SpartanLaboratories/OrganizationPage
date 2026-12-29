# Consequences: the boards publish

What this change does to its surroundings and what it leaves behind. The design is in
[`plan.md`](plan.md), the evidence behind it in [`research/README.md`](research/README.md), and what
was built and measured in [`final-implementation.md`](final-implementation.md).

## Published artifacts

No library artifact or version changes, so nothing is bumped or released.

The live site gains one public folder, `https://spartanlaboratories.org/boards/`, stored at
`/spartanlaboratories.org/boards` inside the production folder. It holds the copies, the pages made
for them, the files all pages share, and a `record.json` beside the index and in each copy, which
names the commit and lists every file with its size and SHA-256. The addresses others may rely on
are in [the plan](plan.md#12-interfaces-with-sibling-units).

Landing the change puts nothing there. The size limit, the first publish and the observations after
it follow in [the plan's order](plan.md#13-sequencing-and-follow-ups), and until the first publish
`/boards/` answers `404`.

## Blast radius

**Landings in other repositories now publish here.** A change to `docs/plans/` or `docs/dashboards/`
on the default branch of a listed repository goes live on the organization's domain with no staging,
no approval and nobody of this repository looking at it. What stands under `/boards/` is therefore
decided by each repository's own landing rules. A board runs its own scripts on the site's origin,
as this repository's boards already do.

**The listed repositories.** Nothing is added to or changed in them. Under the two folders they now
have to keep clear of [what is refused](plan.md#refused-files): one such file stops the whole copy
from being refreshed. A repository that is renamed or moved has to be corrected on the org work
board, or its copy stays as it was.

**The org work board's data** ([`board.json`](../org-work-board/board.json)) has a reader that acts
on it. Adding a repository to the list publishes its two folders with the next run, and taking one
off removes its copy. A new format of that data stops every run, with nothing changed on the site,
until `compare.sh` can read it.

**The two workflows that deploy today** read the production and staging folder defaults from
`.github/actions/site-folders`. Nothing else that runs in them changes. A push that changes this
repository's own boards now starts the boards publish beside the documents publish.

**The site's build.** `./gradlew check`, and with it `OrganizationPage CI` and the build of every
site deployment, also builds and tests `board-pages` and runs the new `workflow-checks` tests. On a
runner these need `bash`, `jq`, Node.js and Chrome, and a missing one fails the build. On another
machine the tests that need it are skipped. One of the `workflow-checks` tests carries out whole runs
of the boards workflow, so that module's tests now build `board-pages` first.

**Deployments that change nothing.** This landing starts a staging run and asks for a production
approval although no byte of the site changes, and so does every later change to `board-pages/`,
`.github/` or `workflow-checks/`.

**The deployment rules.** Rule 10 of `docs/DEPLOYMENT.md` and `CLAUDE.md` covers a second
publication, everything under `/boards/`. `boards` joins `OrganizationPage` and `staging` among the
names that the site's build output must never hold at its top level: a later build without it would
make production's sync remove every copy. The other documents that change are listed in [the
plan](plan.md#8-documentation-impact). The state boards gain this system with their next update,
apart from this change.

**The hosting account** takes about 229 MB of its 20 GB and about 2,350 files and folders of its
300,000, going by the copies [as prepared](final-implementation.md#measurements).

**Runs and notices.** About 48 timed runs a day are asked for, and one more starts with each landing
that calls. One that finds nothing changed takes well under a minute (estimate). A trouble that
lasts fails every run, and GitHub tells one account of a failed timed run.

**Downstream consumers.** None: no other repository uses this workflow or the page maker.

## Adoption

- **The uploader.** The uploads of the site, of staging and of the documents stay on
  `.github/actions/spaceship-deploy`, with what is known to be wrong there: #132 and #134, and for
  the site and staging #135. Moving them is follow-up 2 below.
- **The folder defaults.** All three workflows read them from the one action, and a test holds that
  no other file under `.github/` spells one out.
- **Comparing folders as resolved paths.** The staging check's function now also stands in the
  boards scripts, and a test holds the two copies equal. The production job's check still compares
  text (#35), and the documents publish still uses `realpath` (#38).
- **The refusal list.** `publish-docs.yml` and `refuse.sh` each hold it, and a test holds the two
  equal. The tests of the boards scripts are the first committed ones that try it.
- **The tests of the workflows.** `workflow-checks` gains one shared runner for committed scripts.
  The existing classes keep a runner of their own for the steps they test (#40).

## Sibling units

None: this is the only unit of the work.

## Neighbouring issues

- **[#8](https://github.com/SpartanLaboratories/OrganizationPage/issues/8)** (publishing `docs/` to
  the live site). Of the follow-ups in [its
  consequences](../8-docs-only-deploy-skip/consequences.md#follow-ups), this change closes the
  shared folder defaults and part of the regression check, the refusal list. The board's links lead
  to the copies under `/boards/` only (follow-up 6), and the confined FTP account stays open
  (follow-up 7).
- **[#12](https://github.com/SpartanLaboratories/OrganizationPage/issues/12)** and its units
  **[#58](https://github.com/SpartanLaboratories/OrganizationPage/issues/58)**,
  **[#59](https://github.com/SpartanLaboratories/OrganizationPage/issues/59)** and
  **[#60](https://github.com/SpartanLaboratories/OrganizationPage/issues/60)** (locked and stored
  downloads for the Gradle jobs). The boards workflow's first job is a fourth job that runs Gradle,
  and `board-pages` is one more build file. Whichever lands second takes them in.
- **[#35](https://github.com/SpartanLaboratories/OrganizationPage/issues/35)** (the production check
  compares text). The boards workflow refuses a production folder that resolves to the root for
  itself only.
- **[#36](https://github.com/SpartanLaboratories/OrganizationPage/issues/36)** (a staging folder
  that contains production or the documents). The check it asks for should know the boards folder
  too. Until then a staging run with `clean_staging` on a folder that holds the boards would delete
  every copy: the boards workflow refuses such a staging folder, but the staging job does not.
  `docs/DEPLOYMENT.md` says never to set one.
- **[#37](https://github.com/SpartanLaboratories/OrganizationPage/issues/37)** (JUnit 4). The new
  tests in `workflow-checks` follow the module as it is and move with it. `board-pages` starts on
  JUnit 5.
- **[#38](https://github.com/SpartanLaboratories/OrganizationPage/issues/38)** (the documents
  publish resolves with `realpath`). The function it asks for now also stands in a script of its
  own, `common.sh`.
- **[#40](https://github.com/SpartanLaboratories/OrganizationPage/issues/40)** (one runner for the
  step tests). It can build on the new runner for scripts, which also starts the body of a step.
- **[#54](https://github.com/SpartanLaboratories/OrganizationPage/issues/54)** (type and adoption
  state of each system). The boards publish is one more system to record.
- **[#55](https://github.com/SpartanLaboratories/OrganizationPage/issues/55)** (time limits). The
  new workflow has them. The three jobs that issue names still have none.
- **[#93](https://github.com/SpartanLaboratories/OrganizationPage/issues/93)** (a deployment left
  waiting for approval holds up the later ones). The approval this landing asks for is one of those:
  it has to be given or refused.
- **[#131](https://github.com/SpartanLaboratories/OrganizationPage/issues/131)** (a roadmap for live
  boards). It would build on the addresses under `/boards/`. Nothing of it is part of this change.
- **[#132](https://github.com/SpartanLaboratories/OrganizationPage/issues/132)**,
  **[#134](https://github.com/SpartanLaboratories/OrganizationPage/issues/134)** and
  **[#135](https://github.com/SpartanLaboratories/OrganizationPage/issues/135)** (flaws of the
  present uploads). None of them reaches the boards, whose uploader does not use that action. All
  three stay open for the uploads that do.
- **[#139](https://github.com/SpartanLaboratories/OrganizationPage/issues/139)** (the server's log
  lines carry a wrong year in the last days of some Decembers). `board-pages` takes its logging
  settings from the server's, [without that
  mistake](final-implementation.md#deviations). The server's stay as they are until that issue.

## Follow-ups

Two steps come after the landing, in this order:

- **The first publish,** by the owner. The repository variable `SPACESHIP_BOARDS_MAX_MB` is set
  (1,000 is the suggested value), and right after that the workflow is started by hand with
  `first-publish`. A start with `first-publish` before the variable is set is a rehearsal: it reads,
  converts and counts everything, sends no copy, and fails with the figures. What to look at before
  and after each start is in [the plan](plan.md#after-the-landing).
- **The link on the documents page.** `docs/index.html` gets [one line](plan.md#79-docsindexhtml)
  that leads to `/boards/`. It lands after the first publish, in a change of its own that touches
  only `docs/`, because until then that address answers `404`.

What else is left open:

1. **The call at each landing.** It waits for the owner. Whoever lands a change to a listed
   repository's boards is to start this workflow, and the rule that says so belongs outside this
   repository. It can be made once the workflow is on the default branch, because [GitHub starts
   nothing before that](research/starting-the-workflow.md#f2-starting-through-the-api). What it needs
   from this work:

   | | |
   |---|---|
   | The call | `POST /repos/SpartanLaboratories/OrganizationPage/actions/workflows/publish-boards.yml/dispatches` with the body `{"ref":"main"}`. With GitHub's command line: `gh api -X POST repos/SpartanLaboratories/OrganizationPage/actions/workflows/publish-boards.yml/dispatches -f ref=main`. |
   | Ref and inputs | `ref` is this repository's `main`, whatever the listed repository's default branch is called. No inputs: both are for a start by hand. |
   | The answer | `204`, or `200` with the run's id and addresses under API version `2026-03-10`. |
   | Least permission | A fine-grained token with **Actions: write** on this one repository, or a classic token with the scope `repo`. The token that a workflow of another repository is given cannot start it. |
   | Which landings | Each one that changes a file under `docs/plans/` or `docs/dashboards/` on the default branch of a repository on the org work board. This repository's own landings start the workflow by themselves. One call after the last of several landings is enough. |
   | When the call fails | Nothing is lost, and the landing has not failed. The next start of any kind publishes all that has landed by then, the timed check at the latest. The call may be sent again: a start with nothing to do ends quickly. |

   Until the rule stands, a change elsewhere reaches the site with the next timed check, which [can
   be hours late](research/starting-the-workflow.md#f3-how-good-a-timed-run-is), or with a start by
   hand.
2. **The three uploads that exist, onto an uploader of this kind.** It would settle their three
   flaws together (#132, #134, #135). It needs a rule for each upload's own places, because the
   site's root also holds staging, the documents and the boards, and a first run that takes over
   what the present action has recorded.
3. **The server's certificate** (#137). No upload of this repository checks it, the new one included, so
   somebody who can redirect the runner's connection could read the FTP login. The first publish
   logs whether the host's certificate would pass. If it does, checking is switched on for all
   uploads together. If not, the host's certificate has to be put right first.
4. **Keeping the two committed files from outside current:** Mermaid 11.17.2 and `basic-ftp` 6.2.8.
   Each has a `package.json` that names its version, so that GitHub can raise notices against it.
   Whether alerts are switched on here, and whether a `package.json` without a lock file is matched,
   is to be looked at once after the landing. Mermaid 13 is [worth another look
   later](research/README.md#drawing-the-diagrams).
5. **One diagram that draws nowhere.** In `SpartanLabsGaming/MyGameTools`, the class block in
   `docs/plans/87-world-systems/76-world-system-core/plan.md` is an excerpt without its opening line
   `classDiagram`. Its page shows the source with a note. The change belongs there: the opening
   line, or a fence that does not say `mermaid`.
6. **The org work board's own links.** Its template, which is outside this repository, still writes
   GitHub addresses. Its copy under `/boards/` leads to the copies all the same. The same board
   under `/OrganizationPage/docs/` leads to GitHub until the template changes.
7. **An FTP account confined to a folder.** The uploads share the account that can write the whole
   site. The uploader cannot leave its folder, but only its own code and the folder check say so. A
   confined account would hold even against a mistake in them. It has to be made on the host and
   needs secrets of its own.
8. **Reports to the authors of the libraries:** the prefix bug and the change of kind to
   `SamKirkland/ftp-deploy`, its old bundled client to `SamKirkland/FTP-Deploy-Action`, and the
   empty file under TLS 1.3 to `patrickjuchli/basic-ftp` ([what was
   found](research/uploading-many-sets.md#recommendation-for-this-repo)).

## Outcome of the plan's assumptions

None of the [plan's assumptions](plan.md#4-assumptions) has failed. Each can be tested only by a run
on GitHub or on the live site, so each stays unconfirmed until the event named here. The numbers are
those of [the observations after the landing](plan.md#after-the-landing).

| Assumption | Confirmed or refuted by |
|---|---|
| The host serves a folder named `plan.md`, and pages under `/boards/.dashboards/`, like any other | observation 6 |
| The FTP server lets a file be renamed, also over one that stands there | the first copy of the first publish: its second record replaces its first |
| The time limits fit the first publish | the first publish, and the times noted in observation 7 |
| The runner image keeps Node.js, Chrome, `jq`, `git` and `curl` | the checks of this change on GitHub, then every run |
| The run's token fetches other public repositories over git | the rehearsal, observation 4 |
| The API answers `200` for an empty public repository | the rehearsal: `SpartanLaboratories/.scripts` is on the list and has no commit |

## Known gaps

**What was not tried.** All that was [tested and measured](final-implementation.md#measurements) ran
on another machine than a runner of GitHub, and against other servers than the host's:

- **The workflow has not run on GitHub.** The whole runs in the tests carry out its file elsewhere.
  None of its starts has been seen: the timer, a push, the API, by hand.
- **`compare.sh` and `fetch.sh` have not met GitHub and the real repositories.** In the tests
  stand-ins answer them, and the measured copies were made from files that were fetched another way.
  The first time is the rehearsal, [observation 4](plan.md#after-the-landing), which sends nothing.
- **The uploader has not met the host's own FTP server.** It was tried against two real servers and
  one made to fail, all over explicit TLS, as the uploads that exist run today. The protocol
  `ftps-legacy` was not tried. The first publish is its first run on the host.
- **Some things no committed test shows:** they are listed in [the
  plan](plan.md#what-cannot-be-automated).

**What the design accepts.** The reasons and what limits each are in [the plan's
risks](plan.md#10-risks-and-edge-cases).

- **Damage by hand on the host is not seen.** An ordinary run trusts a copy's record. A start with
  `resend` sends the copy again whole.
- **Three leftovers need a deletion on the host by hand.** The first two are named by a failed run,
  the third by none:
  - what stands in a copy's folder without being in its record, a file put there by hand for
    instance, when that copy is to be removed;
  - a copy whose record cannot be used: the whole of it, still public, when the copy is to be
    removed, and otherwise whatever had left it before it was sent again;
  - what was sent of a copy whose first upload broke off together with the index, when its
    repository leaves the list before the next run.
- **A missing timed run is not noticed,** and only one account hears of a failed one.
- **A link can lead to a missing page** until the next good run, when it names a board that landed
  after the last one or that is in a copy held back.
- **A returning reader may see an older `links.js`, `pages.css` or `diagrams.js` for a while,**
  because the host sends no `Cache-Control`.
