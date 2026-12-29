# Deployment

How OrganizationPage gets from a commit to https://spartanlaboratories.org, and the
rules that path must keep. The short form of the rules lives in `CLAUDE.md`; this file
is the full reference.

## Policy

These rules apply to OrganizationPage only. They are a prototype that may later be
adopted by other projects, but they are not organization-wide policy.

1. **Staging first.** Every change outside what rule 10 exempts goes to staging first and
   is checked in a browser before it reaches production.
2. **A person approves production.** Outside what rule 10 exempts, production only changes
   after a person explicitly approves it: no automatic, direct or auto-approved production
   deploys, and no skipping or weakening the approval step.
3. **Ship what was staged.** Production gets the exact build that was staged, never a
   fresh build.
4. **One deploy mechanism.** Staging and production deploy the same way, so staging
   tests the real deploy.
5. **Fail closed.** If the approval step is missing or can't be confirmed, production
   refuses to deploy.
6. **Staging is marked.** Staging is hidden from search engines and visibly marked as
   staging.
7. **Only `main` ships.** Any branch can be staged for review; only `main` can reach
   production.
8. **Project-named workflows.** Workflows are named after the project
   ("OrganizationPage Deploy", "OrganizationPage CI").
9. **Owner go-ahead.** Deploying to the live server needs the owner's go-ahead, and the
   owner checks staging before anything ships.
10. **`docs/` and `/boards/` go live directly.** Two things are published straight to the
    live site, with no staging and no approval, so the boards stay current: files under
    `docs/`, by a push to `main` that changes them; and everything under `/boards/` on the
    site, which the boards workflow writes there by itself: the copies of the listed
    repositories' committed boards and documents, and its own pages for them. Rules 1, 2,
    3, 5 and 9 do not apply to those two publications. The exemption covers `docs/` and
    `/boards/` and nothing else: every other change, including the rest of a push that also
    changes `docs/`, keeps the full path. A change to the boards workflow or the page maker
    lands like any other code, and takes effect on `/boards/` with its next run.

A pull request that changes only boards may be approved and merged by the automated
version control process without the owner's review. This applies to OrganizationPage
only.

## How the policy is implemented

### Workflow

`.github/workflows/deploy-spaceship.yml`, named **"OrganizationPage Deploy"**:

```
build (tests + site artifact) ──> staging (automatic) ──> production (main only, waits for approval)
```

- **build** runs `./gradlew check :web:jsBrowserDistribution` (which also generates the
  API reference with Dokka and fails on any documentation warning), writes
  `build-info.json`, and stores the result as the `site` artifact, kept for 90 days. The
  artifact carries the reference at `docs/api/`.
- **staging** uploads that artifact to the staging folder automatically.
- **production** runs only for `main`, and waits for approval before uploading the same
  artifact.

**Triggers:** a push to `main` that changes a file outside `docs/`, or a file under
`docs/brand/` or `docs/dokka/`, runs staging, then production after approval; a push that
changes only other files under `docs/` does not start this workflow. `docs/brand/` and
`docs/dokka/` are the only parts of `docs/` the site build reads, so they are the only
ones that deploy the site; the rest of `docs/` is published by the documents workflow
alone. If the site build starts reading another folder under `docs/`, add it to the
`paths` list in `deploy-spaceship.yml`: a change to that folder alone starts no
deployment until it is listed. The list is ordered and the last pattern that matches a
path decides, so `'!docs/**'` stays after `'**'` and the two re-includes stay after it.
A manual run (Actions → OrganizationPage Deploy → Run workflow) on a branch other than
`main` deploys to staging only; a manual run on `main` also reaches the production job
and waits for approval there.

Keep the filename. GitHub only shows the "Run workflow" button for workflow files that
are already on `main`, so renaming the file would lose it.

`.github/workflows/ci.yml` ("OrganizationPage CI") builds and tests pull requests and
pushes to branches other than `main`. It never deploys. Its `docs` job, "API docs
(Dokka)", runs `./gradlew dokkaGeneratePublicationHtml`.

### Documents workflow

`.github/workflows/publish-docs.yml`, named **"OrganizationPage Docs Publish"**, uploads
`docs/` to the documents folder on every push to `main` that changes a file under
`docs/`. It implements rule 10. It has no staging step and declares no GitHub
environment, so the `production` environment's required reviewer does not apply to it.

Two guards run before the upload and one after it. A target check on resolved paths
requires the documents folder to be strictly inside the production folder and clear of
the staging folder. A refusal check stops the job on any symbolic link, and on any file
the server would execute or interpret (the names are listed in the workflow): the job
names each one and publishes nothing. A check after the upload compares the live site's
`publish-info.json` with the one this run wrote, so a copy left by an earlier run cannot
pass it. The check after the upload only reports: when it fails, the files have already
been uploaded, possibly to another folder, so look for them on the host before
re-running.

`docs/index.html` must stay: the shared deploy action refuses a folder without one, so
every publish fails if it is removed or renamed.

A push that changes both `docs/` and other files runs both workflows independently:
`docs/` goes live at once, the rest waits for staging and approval. A push that changes
`docs/brand/` or `docs/dokka/` starts both workflows: the files go live in the documents
folder at once, and the site, including the API reference, waits for staging and
approval.

A push that changes `docs/plans/` or `docs/dashboards/` starts the boards workflow beside
the documents publish: the same boards then stand in the documents folder and, as this
repository's copy, under `/boards/OrganizationPage/`.

A workflow that a push does not match leaves no entry in the Actions list: no run, no
skipped entry. A push that changes only `docs/` files other than `docs/brand/` and
`docs/dokka/` therefore shows no "OrganizationPage Deploy" run, and a push with nothing
under `docs/` shows no "OrganizationPage Docs Publish" run. A push shows an
"OrganizationPage Boards Publish" run only when it changes `docs/plans/`,
`docs/dashboards/` or `board-pages/`. That is expected.

To republish by hand: Actions → OrganizationPage Docs Publish → Run workflow on `main`. A
run on any other branch does nothing.

### Boards workflow

`.github/workflows/publish-boards.yml`, named **"OrganizationPage Boards Publish"**, puts
the boards and documents that each repository on the
[org work board](plans/org-work-board/board.json) commits under `docs/plans/` and
`docs/dashboards/` on the live site, each repository as a copy in a folder of its own,
`/boards/<repository>/`, with an index of all copies at `/boards/`. It implements rule 10
and declares no GitHub environment. Its decisions are in the scripts of
`.github/scripts/boards/`, and its pages are made by the module `board-pages`.

**It starts** twice an hour, and on a push to `main` that changes `docs/plans/`,
`docs/dashboards/` or `board-pages/`. It can also be started by hand, and by a call to the
API, for instance after a landing in a listed repository. Every run works from `main` as it
then is and compares all repositories, so one run catches up on everything before it. Runs
wait for each other, up to 100 of them. A run with nothing to do ends in the first job.

**Its two jobs:**

- **Compare and prepare** checks the boards folder, reads the list and the records on the
  site, and asks GitHub about each repository. It fetches the two folders of those that
  changed, makes their pages, and holds the total to the size limit. It uploads nothing
  and does not see the FTP login.
- **Upload and report** runs only when there is something to send or to delete. Removals
  go first, then the copies one after another, then the index. Before each copy it asks
  GitHub once more, and sends nothing of a repository that is no longer plainly public.
  Only changed files are sent. No copy is started once the uploads have run for 55
  minutes, or after the server gave no login: the next run takes up those that are left.

**What is refused.** A repository is held back whole when either folder holds a symbolic
link, a submodule, a Git LFS stand-in, a file the server would execute or interpret (the
same names as in the documents workflow), or a name outside printable ASCII, with a
backslash or `##[` in it, or with a part that ends in a space. Its last good copy stays,
and the other repositories are updated.

**When a copy goes or stays.**

- It is removed when its repository leaves the list, no longer has either folder or a
  commit, or is private, deleted or blocked by GitHub. Where GitHub only refuses the
  repository, without saying that it is private, that has to be so in three rounds five
  minutes apart, while another public repository answers as usual, so that an outage
  removes nothing.
- It stays as it is when GitHub gives no usable answer, when the repository was renamed or
  moved, when its files are refused or cannot be fetched, and when the site does not
  answer for its record.

**What confirms an upload.** Each copy and the index carry a `record.json` with every
file's size and SHA-256. An upload first writes a record marked as not complete, and goes
on only when the site serves exactly that record at the folder's address. After the files
it asks the site for each of them, and for those it deleted, and only then marks the
record as complete. A record that is not complete makes the next run finish the copy.

Every trouble that lasts fails every run until it is put right, because a failed run is
the only notice of it. The run's summary has a line for each repository;
[Operating the boards](#operating-the-boards) says what to do about each trouble.

### Approval

- The `production` GitHub environment must have a required reviewer (the repository is
  public, so this works on any plan), with deployment branches limited to `main`.
- The `production` job reads the environment's protection rules through the API before
  uploading, and fails if there is no required reviewer or the rules can't be read.
- Approve with **Review deployments** on the run page, after checking staging.
  Rejecting leaves production untouched.

### Deploy mechanism

One shared composite action, `.github/actions/spaceship-deploy`, uploads over FTPS
(FTP-Deploy-Action) for staging, production and the published documents.
The boards have an uploader of their own, described below.

- `ftp` is upgraded to `ftps`, because Spaceship commonly times out on plain FTP.
- The port defaults to `21`, or `990` for `ftps-legacy`. Port `443` (control-connection
  FIN disconnects) and port `22` (SFTP, unsupported) are rejected.

The boards are uploaded by `.github/scripts/boards/upload-folder.mjs`, with the same login
and the same rules for its settings. It writes by absolute paths under the boards folder
and nowhere else: each path is checked to lie in the one folder it was started for, and no
command that changes the server's current folder is ever sent. The action enters folders
and uploads by relative paths, so when the server refuses one step, what follows can land
in another folder. With many folders that change by themselves, unwatched, that risk is
not taken. The site, staging and the documents keep the action.

### Hosting

Spaceship shared hosting (cPanel). The FTP login starts in the hosting account's home
folder, so folders below are paths as the FTP login sees them.

| Site       | Folder                             | URL |
|------------|------------------------------------|-----|
| Production | `/spartanlaboratories.org`         | https://spartanlaboratories.org |
| Staging    | `/spartanlaboratories.org/staging` | https://spartanlaboratories.org/staging/ (`staging.spartanlaboratories.org` redirects there) |
| Documents  | `/spartanlaboratories.org/OrganizationPage/docs` | https://spartanlaboratories.org/OrganizationPage/docs/ |
| Boards     | `/spartanlaboratories.org/boards`  | https://spartanlaboratories.org/boards/ |

The repository variable `SPACESHIP_REMOTE_DIR` is set to `/../../spartanlaboratories.org/`,
which resolves to the same production folder.

Because staging, the published documents and the boards sit inside the production folder:

- production deploys never wipe their folder (a clean-slate upload would delete
  staging, the published documents and the boards); their normal sync only removes files
  they uploaded themselves;
- the manual "clean" option applies to staging only. The documents publish refuses a
  documents folder that is, sits inside, or contains the staging folder, but it checks
  this only when it runs: the staging job does not, so never point
  `SPACESHIP_STAGING_REMOTE_DIR` at a folder that holds the documents. The same holds for
  the boards: the boards workflow refuses to run when the staging or the documents folder
  is, sits inside, or contains the boards folder, but the staging job does not look for
  it, so never point `SPACESHIP_STAGING_REMOTE_DIR` at the boards either;
- the staging folder must differ from the production folder, and neither can be the
  FTP root. The staging job compares resolved paths: it applies the `.` and `..`
  segments of both folders (a `..` at the root stays at the root) and collapses repeated
  slashes, so a staging folder that resolves to the production folder is refused however
  it is written (`/../../spartanlaboratories.org/` and `/spartanlaboratories.org/` are the
  same folder), and so is one that resolves to the FTP root. It uploads to the resolved
  staging folder;
- the documents folder must be strictly inside the production folder and must not be,
  sit inside, or contain the staging folder;
- each of the three folders the action uploads to keeps its own sync record
  (`.ftp-deploy-sync-state.json` in the folder), so no sync removes what another uploaded.
  The boards have none: they keep a `record.json` in each copy and one for the index;
- the site's build output must never contain a top-level `OrganizationPage`, `staging` or
  `boards` entry: a later build without it would make production's sync remove that whole
  folder, with the documents, staging or the boards in it;
- the site's build output holds `docs/api/` (the API reference), which production's and
  staging's own sync records list, so nothing else may be placed under `/docs/` at the
  site root; that `/docs/` is not the documents folder, which is
  `/OrganizationPage/docs`.

### Staging marking

The staging upload gets a `[Staging]` prefix on the page title and a
`noindex, nofollow` robots meta tag on every page of the site: the home page and each
page of the API reference. Dokka's `navigation.html` files are fragments its pages load
by script, not pages, so they are left as built. The step fails if the home page has no
`<head>` or `<title>`, if the artifact has no `docs/api/index.html`, or if that page has
no `<head>` or `<title>`. Only the staging copy is changed; production gets the artifact
exactly as built. `robots.txt` isn't used, because crawlers only read it at the site
root.

The `workflow-checks` module runs this step, as committed, over a fixture of the packaged
site (`StagingMarkingTest`), runs the staging target check, as committed, over pairs of
folders, and asserts the push filter's patterns and their order (`DeployPushFilterTest`).
Two classes named `StagingTargetCheckTest` cover the target check: the gating one runs it
over three folder pairs before each commit, and the integration one runs it over the full
list. `./gradlew build` and `check` run them, so the deploy build stops on any of them.

For the boards the same module runs each script, as committed, against stand-ins for
GitHub, the site and the FTP server, and carries out whole runs of the workflow, the page
maker included. It holds the workflow's file to what only it says: its triggers, its queue,
and that only the two upload steps see the login. The module `board-pages` holds the tests
of the pages, some of them in Chrome.

### Secrets and variables

Secrets (Settings → Secrets and variables → Actions): `SPACESHIP_FTP_SERVER`,
`SPACESHIP_FTP_USERNAME`, `SPACESHIP_FTP_PASSWORD`. The site deployment's staging and
production jobs, the documents publish and the boards publish use them; environment
secrets of the same name on `staging` override them for staging.

Optional variables: `SPACESHIP_REMOTE_DIR`, `SPACESHIP_PRODUCTION_URL`,
`SPACESHIP_STAGING_REMOTE_DIR`, `SPACESHIP_STAGING_URL`, `SPACESHIP_DOCS_REMOTE_DIR`,
`SPACESHIP_DOCS_URL`, `SPACESHIP_FTP_PROTOCOL`, `SPACESHIP_FTP_PORT`,
`SPACESHIP_FTP_TIMEOUT`, `SPACESHIP_BOARDS_MAX_MB`. Defaults and meanings are listed in the
table in the README's one-time setup section.

`SPACESHIP_BOARDS_MAX_MB` is the most that all copies of the boards may take together, a
whole number of megabytes (1 MB is 1,000,000 bytes). Without it no copy is sent.

## Operating it

- **Rolling back:** re-run the `production` job of an earlier successful `main` run and
  approve it. This works while that run's `site` artifact exists (90 days).
- **Rolling back the documents:** revert the change on `main`; that push publishes the
  reverted `docs/`. The site rollback above does not touch the documents.
- **Checking what's live:** `/build-info.json` on either site shows the commit and run
  it was built from.
- **Removing a published document:** delete it from `docs/` on `main`; the next publish
  removes it from the site.
- **The documents and `/build-info.json`:** that file describes the site build only, so
  it says nothing about the documents.
- **Checking which documents are live:** `/OrganizationPage/docs/publish-info.json` shows
  the commit, run and attempt last published.
- **Seeing the API reference:** https://spartanlaboratories.org/docs/api/ (staging:
  https://spartanlaboratories.org/staging/docs/api/). It is generated by the build and
  ships inside the `site` artifact, so it changes only when the site does and rolls back
  with it. The same files are in the server jar under `static/docs/api/`.

### Operating the boards

- **Starting the boards for the first time:** while nothing is live and the limit is not
  set, every run passes with a notice and does nothing. Set the repository variable
  `SPACESHIP_BOARDS_MAX_MB` (1000 is a good start), then at once: Actions →
  OrganizationPage Boards Publish → Run workflow on `main` with `first-publish`. With the
  limit set, runs without `first-publish` fail and say so until the first one has
  finished. A first publish that was cut off is started again the same way.
- **Seeing what would be published:** a start with `first-publish` while the limit is not
  set reads, converts and counts everything, sends no copy, and fails with the figures. On
  a fresh site it sends nothing at all. After a first publish that was cut off, it still
  removes the copies that have to go and sends the index that names the finished ones;
  when no copy is left to send, it passes.
- **Starting it after a landing in another repository:**
  `POST /repos/SpartanLaboratories/OrganizationPage/actions/workflows/publish-boards.yml/dispatches`
  with `{"ref":"main"}`, by a token that has **Actions: write** on this repository. Without
  the call, the next timed run brings the change.
- **Checking which copies are live:** `/boards/record.json` lists each copy with the commit
  it came from. `/boards/<repository>/record.json` lists the files of one.
- **Sending a copy again:** when something under `/boards/` was changed or deleted on the
  host by hand, an ordinary run does not see it. Start the workflow with `resend` set to
  the repository's name, or to `all` for every copy and the index.
- **After a failed run:** start the workflow again. Do not re-run the failed jobs of an old
  run: it works from an old comparison and stops as soon as something was published since.
- **Timed runs** start late and are sometimes left out. GitHub switches them off after 60
  days without activity in the repository, and tells only one account of a failed one: the
  workflow's creator, or whoever last changed the `cron` line.

What the summary can name, and what puts it right:

| Trouble | What to do |
|---|---|
| A repository moved or was renamed | Correct its entry in the list, `docs/plans/org-work-board/board.json`. |
| A repository is private or gone | Nothing: its copy was removed, and the next run passes. If it stays on the list it is passed over. |
| GitHub has blocked a repository | Settle it with GitHub, or take the repository off the list. |
| GitHub gave no usable answer | Nothing at first: the next run asks again. |
| A file must not be published | Rename or remove it in its own repository. |
| The files could not be fetched | Nothing at first: the next run tries again. |
| A name is refused, or two repositories share one | Correct the list. A name becomes a folder, and letter case does not tell two apart. |
| The list cannot be read | Correct it. If its format is a new one, teach `compare.sh` to read it. |
| The limit is not set, or passed | Set or raise `SPACESHIP_BOARDS_MAX_MB`, with the host's space in mind. Until then no copy is sent; removals and the index go ahead. |
| A copy was withheld: it was not started | Nothing: the next run takes it up, or decides what becomes of it. |
| The record of the index is lost or cannot be used | Start with `first-publish`, which begins it anew. If a repository left the list in the meantime, delete its folder on the host by hand. |
| The record of a copy cannot be used | A copy that stays is sent again whole, but a file that had left it may still stand in its folder. To be sure, delete the folder on the host; the next run sends the copy anew. A copy that was to be removed still stands, and is public, until its folder is deleted on the host. |
| The record of the index could not be checked | Nothing at first: the next run checks again. The check itself broke off, which says nothing about the record, so there is no reason to begin it anew. |
| The record of a copy could not be checked | Nothing at first: the next run checks again. The check itself broke off, which says nothing about the copy, so leave its folder on the host alone. |
| The site gives no usable answer for a record | See whether the site is up. The copy is left alone until it answers. |
| The site does not serve files as sent | Nothing at first: each run sends them again. If that does not help, ask the host why. |
| A copy's folder cannot be removed | Something stands in it that its record does not name, such as a file put there by hand. Delete it on the host. |
| An upload failed | The next run finishes it. If it fails again, the message names the step and the server's answer. One that is stopped after 30 minutes each time needs a higher limit, in `publish-copies.sh` and in the workflow. |
