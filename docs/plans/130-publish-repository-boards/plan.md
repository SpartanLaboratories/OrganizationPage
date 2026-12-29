# Plan: publish every repository's committed dashboards on the website

**Covers:** [SpartanLaboratories/OrganizationPage#130](https://github.com/SpartanLaboratories/OrganizationPage/issues/130),
"Publish every repository's committed dashboards on the website".
**Architecture:** none. This is one system, the boards publish. Its shape is in [Design](#6-design).
**Branch:** `feat/issue-130-publish-repository-boards`.
**Plans:** a workflow that keeps `/boards/` on the live site equal to what the listed repositories
have landed, an uploader that writes nowhere else, a Kotlin module that turns their documents into
pages, and the widened deployment rule.
**Status:** planning only. **Target version:** none; no published artifact changes.

The evidence behind this plan is in [`research/`](research/README.md). Where this plan and a finding
differ, this plan holds. Where the build differs from this plan, [the as-built
record](final-implementation.md#deviations) says how and why.

---

## 2. Requirements

1. **The copies.** For each repository on the org work board, `docs/plans/` and `docs/dashboards/`
   of its default branch stand on the live site, whole (superseded plans, research and data files
   included) and no other folder of the repository, at `/boards/<repository>/docs/…`, paths as in
   the repository. A Markdown document stands as its page (requirement 3). This repository's own set
   is among them. `/OrganizationPage/docs/` stays as it is.
2. **The list** is read from the org work board's data
   ([`board.json`](../org-work-board/board.json)) in every run. A repository added there is
   published by the next run with no further step. One taken off has its copy removed. An empty or
   unreadable list changes nothing, and the run fails. The list is what that data holds under
   `repositories` and under `organizations[].repositories`; what stands under `notShown` is not on
   it.
3. **Documents** open as web pages of the site, made by the workflow, with tables and diagrams
   drawn.
4. **Links** between boards of different repositories lead to the copies on the site. A link to
   anything that is not copied (code, boards of work that has not landed) leads to GitHub.
5. **An index** at `/boards/` leads to every repository's boards. It lists only repositories that
   have a copy, in the plain style of the documents page, with the commit each copy came from.
6. **No staging and no approval** for everything under `/boards/`, the workflow's own pages
   included. Rule 10 of [`docs/DEPLOYMENT.md`](../../DEPLOYMENT.md) and of `CLAUDE.md` is widened to
   exactly that and no further.
7. **When a copy goes or stays.** Private or gone: removed. Renamed or moved: the last copy stays,
   not refreshed, while the public can read the repository at its new place, the run fails and names
   the new place until the list is corrected, and nothing is copied from there. Blocked by GitHub:
   removed, the run fails and names it, and the copy returns once GitHub opens the repository.
   GitHub gives no answer: the last copy stays and the run fails.
8. **Refused files.** What the documents publish refuses (server-side scripts, server configuration
   files, symbolic links) is refused here too, and so is a Git LFS stand-in. One refused file holds
   back its repository: the last good copy stays, the run names the file and fails, and the other
   repositories are still updated.
9. **Two listed repositories with the same name** are refused and named.
10. **Staying current.** Whoever lands a change to the two folders in a listed repository starts the
    workflow through the API. A push that changes this repository's own two folders starts it by
    itself. A timed check, asked for twice an hour, is the fallback. It can be started by hand.
    Starts that come close together lose nothing, and a start that finds nothing changed ends
    quickly.
11. **Size.** Nothing is uploaded until a size limit is set. No copy is sent when the total would
    pass it. The first publish is started by hand.
12. **Safety of the upload.** It never touches or cleans the site itself, staging or
    `/OrganizationPage/docs/`, whatever the FTP server refuses or breaks off. Its folder checks work
    on resolved paths. Its jobs and upload steps have time limits. Its safety checks have committed
    tests.
13. **One definition** of the production and staging folder defaults, read by all three workflows.
    The two existing workflows change in nothing else that runs; only their comments that become
    false do.
14. **No new password or key.** The workflow reads what anyone can read and uploads with the
    existing login.
15. **Copies only.** The site draws nothing itself. The copies are public and search engines may
    list them. A failed run on GitHub is the only notice of trouble.
16. **The documents page** (`docs/index.html`) gets a link to the index once the boards are up. The
    site's footer link stays as it is.

**Done when:** each listed public repository's boards open at their addresses on the live site and
match its default branch; a run that finds a file the server would execute, or a private repository,
does not publish it and says so; both deployment documents describe the widened exemption.
Observations 1 to 7 of [After the landing](#after-the-landing) show this. The eighth is the link on
the documents page.

## 3. Current state

Baseline: `main` after #129. The branch adds only the research documents of this issue.

### What the change plugs into

| Fact | Where |
|---|---|
| The production and staging folder defaults are written in two workflows, kept in step by hand. | [`deploy-spaceship.yml`](../../../.github/workflows/deploy-spaceship.yml) `:44-54`, [`publish-docs.yml`](../../../.github/workflows/publish-docs.yml) `:19-25` |
| `resolve` applies `.`, `..` and repeated slashes to a folder as text. | `deploy-spaceship.yml:117-129` |
| The documents publish refuses files with one `find` expression. | `publish-docs.yml:81-86` |
| The uploads of the site, of staging and of the documents go through `SamKirkland/FTP-Deploy-Action@v4.4.0`. | [`spaceship-deploy/action.yml`](../../../.github/actions/spaceship-deploy/action.yml) `:127-140` |
| The rules for the FTP settings: all three secrets set; protocol `ftp`, `ftps` or `ftps-legacy`, `ftps` when empty, `ftp` raised to `ftps` with a warning; the port, when empty, 990 for `ftps-legacy` and else 21, never 22, and 443 only with `ftps-legacy`; the timeout, when empty, 90,000 ms, and at least 1,000. | `spaceship-deploy/action.yml:61-64`, `:71-113` |
| The list holds 10 repositories under `repositories` and 4 under `organizations[].repositories`, each with `owner` and `name`. Its `schema` is `org-work-board/2`. | [`board.json`](../org-work-board/board.json) |
| The root `check` names each JVM module's `verifyJavaFloor`. | [`build.gradle.kts`](../../../build.gradle.kts) `:59` |
| No `.sh` or `.mjs` file and no `.gitattributes` is tracked. | |

### Constraints the code puts on the build

- `ApiReferenceServingTest` in `server` needs exactly one line of `publish-docs.yml` that starts
  with `DOCS_URL:` and has a single-quoted default after `||`
  ([test](../../../server/src/test/kotlin/com/spartanlaboratories/testing/integration/server/ApiReferenceServingTest.kt)).
  That line stays as it is.
- [`DeployWorkflow.kt`](../../../workflow-checks/src/test/kotlin/com/spartanlaboratories/testing/support/workflows/DeployWorkflow.kt)
  finds a step by its `- name:` line and takes the next `run: |` block. The names and bodies of the
  tested steps (`Check staging target`, `Mark as staging`) stay letter for letter. An `env:` between
  name and `run: |` does no harm. No new step may take a tested name.
- Gradle reruns a test only when a declared input changed.
  [`workflow-checks/build.gradle.kts`](../../../workflow-checks/build.gradle.kts) `:14-18` declares
  `.github/workflows` alone. Tests that read `.github/actions` or `.github/scripts` need those
  declared too, each once the folder exists: `inputs.dir` on a missing folder fails the task.
- The push filter of `deploy-spaceship.yml` takes everything outside `docs/`. This landing therefore
  starts a staging run and asks for a production approval although no byte of the site changes, and
  so does any later change to `board-pages/`, `.github/` or `workflow-checks/`. That rule stays.
- The deploy workflow's `build` job runs `./gradlew check`, so every new test also runs at each site
  deployment, those that start Chrome or Node included.
- These comments become false: `publish-docs.yml:1-3` ("the project's one exemption"),
  `deploy-spaceship.yml:287-288` (what the production folder also holds), and the comment over the
  JUnit entries in [`libs.versions.toml`](../../../gradle/libs.versions.toml) `:33` ("no module
  depends on these").

### Outside facts the design rests on

| Fact | Source |
|---|---|
| A push in another repository starts nothing here. A timed run can be late or dropped. `queue: max` lets up to 100 runs wait. | [starting the workflow](research/starting-the-workflow.md) |
| A step that runs out of time fails, and the steps marked for that case follow. GitHub ends the step's own shell alone: what that shell had started goes on beside them until the job ends. A job that runs out of time is cancelled. | [time limits](research/starting-the-workflow.md#f5-time-limits), [`ProcessInvoker` 2.339.1](https://github.com/actions/runner/blob/v2.339.1/src/Runner.Sdk/ProcessInvoker.cs) |
| The API redirects a moved repository and git does not. GitHub has answered "not found" wrongly. An anonymous refusal by git proves nothing. | [reading other repositories](research/reading-other-repositories.md) |
| A folder named `plan.md` is redirected to its slash, and browsers keep the heading. | [addresses and links](research/document-addresses-and-links.md) |
| commonmark-java 0.33.0 and jsoup 1.24.1 convert these documents. | [Markdown to HTML](research/markdown-to-html.md) |
| Mermaid 11.17.2 draws 296 of 297 diagrams under the page policy. Its file has SHA-256 `581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8` (3,572,661 bytes). | [diagrams](research/diagrams-in-documents.md) |
| `mermaid.render(id, …)` removes any element of the page that has the id `id`, `d` + `id` or `i` + `id`. | [`mermaidAPI.ts` 11.17.2](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/mermaidAPI.ts) |
| The library behind the present upload action sends what follows into the folder it stands in when the server refuses to enter one, and ends green. It also gets two kinds of change wrong. | [refused steps](research/uploading-many-sets.md#when-the-server-refuses-a-step), [the prefix bug](research/uploading-many-sets.md#the-prefix-bug), [a file that becomes a folder](research/uploading-many-sets.md#a-path-that-turns-from-a-file-into-a-folder-or-back) |
| `basic-ftp` 6.2.8 sends, renames and deletes by the path it is given, without entering a folder. It encrypts both connections and reuses the TLS session, which ProFTPD asks for. | [an uploader of our own](research/uploading-many-sets.md#an-uploader-of-our-own), [`Client.ts` 6.2.8](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/Client.ts) |
| An upload by absolute paths alone wrote and deleted nothing outside its folder on Pure-FTPd, on ProFTPD and on a server made to refuse or cut single requests, whichever step was refused. | [the trials](research/uploading-many-sets.md#an-uploader-of-our-own) |
| The live site answers `HEAD` for every file of the documents folder with its exact length. | [the trials](research/uploading-many-sets.md#an-uploader-of-our-own) |
| The runner image `ubuntu-24.04` carries Node.js 22, Chrome, `git`, `curl` and `jq`, and no `lftp`. | [image contents](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md) |
| `?plain=1` on a GitHub file address shows a Markdown file as source. | [GitHub docs](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-a-permanent-link-to-a-code-snippet) |
| The hosting account uses 29.24 MB of 20 GB and 1,135 of 300,000 files. | [research](research/README.md#what-measurements-settle) |

## 4. Assumptions

| Assumption | If false |
|---|---|
| The host serves a folder named `plan.md`, and pages under `/boards/.dashboards/`, like any other. | Documents move to `plan.md.html` with one more rule in `links.js`, and dot repositories need another folder name. |
| The host's FTP server lets a file be renamed, also over one that stands there. Pure-FTPd does unless renaming is switched off, and ProFTPD where files may be overwritten, as the documents publish does in every run ([source](research/uploading-many-sets.md#an-uploader-of-our-own)). | Every copy fails by name, at its first record or its second, and nothing outside the copies' folders changes. The uploader then has to write the record in place. |
| The time limits fit the first publish. They are estimates. | The run fails and names every copy that was stopped or not started. What is finished stands, and the next run takes up the others. A copy that by itself needs more than 30 minutes needs a higher limit. |
| The runner image keeps Node.js, Chrome, `jq`, `git` and `curl`. | The tests that need them fail in CI, the site's own build included. Without Node nothing is uploaded. |
| The run's token fetches other public repositories over git, by the header `actions/checkout` sends. | Every other repository reads as unanswered; the run fails and every copy stays. |
| The API answers `200` for an empty public repository. | An empty repository reads as unanswered and fails the run. |

## 5. Non-goals

- Live boards, a REST service for them, and any change in the `.dashboards` repository.
- A separate FTP account confined to a folder.
- Changing the org work board's template. Links change only in the published copies.
- The uploads that exist: the site, staging and the documents. They keep the present upload action,
  with what is known to be wrong in it (#132, #134, #135) and with a server certificate that is not
  checked.
- The folder checks, time limits and test helpers of what exists already (#35, #36, #37, #38, #40,
  #55).
- Drawing diagrams during a run, syntax colouring, footnotes and alerts.
- A list of copied files in `links.js`.
- Publishing the raw `.md` files.

## 6. Design

### Parts

The system has one duty: it keeps `/boards/` equal to what the listed repositories have landed, and
writes nowhere else.

| Part | What it is |
|---|---|
| `.github/workflows/publish-boards.yml` | "OrganizationPage Boards Publish": its starts and two jobs, one that prepares and one that publishes |
| `.github/actions/site-folders/action.yml` | the one definition of the production and staging folder defaults |
| `.github/scripts/boards/*.sh` | the decisions a run makes: compare, fetch, refuse, count, which copies go up, report |
| `.github/scripts/boards/upload-folder.mjs` | the uploader: sends, confirms or removes one folder under `/boards/`; its FTP client `basic-ftp` 6.2.8 is committed beside it |
| `board-pages/` | the page maker, a Kotlin/JVM application: documents to pages, boards to copies, the index |
| tests in `workflow-checks/` and `board-pages/` | the proof of all of it |

It is an application, not a library, so it is closed: in `board-pages` everything is `internal` but
`main`. The files passed between its parts and the records it keeps on the site are its own and may
change.

The decisions are shell and the pages are Kotlin because a run that finds nothing changed must not
need Java, Gradle or Maven Central, and `curl`, `git` and `jq` are on the runner. Making pages needs
a Markdown library and is worth typed, tested code. The uploader is JavaScript on Node, which the
runner carries too, because of its client: `basic-ftp`, which the present upload action is built on
as well, logs in once, encrypts both connections and reuses the TLS session. The runner's `curl`
logs in again for every file, `lftp` is not on the runner, and neither Commons Net nor Python's
`ftplib` takes up the session by itself
([compared](research/uploading-many-sets.md#an-uploader-of-our-own)).

### One run

```mermaid
flowchart TD
  start["Start: timer, push, API call or by hand"] --> queue["Wait in the publish-boards queue"]
  queue --> target["Check out main, read the site folders, check the boards folder"]
  target -->|refused| fail["Run fails, nothing changed"]
  target --> list["Read the list and the site's record of the index"]
  list -->|"list or record unreadable"| fail
  list -->|"nothing live, no first-publish, no limit"| notice["Summary with a notice, run passes"]
  list -->|"nothing live, no first-publish, limit set"| fail
  list --> compare["Read each copy's record, ask GitHub about each repository"]
  compare -->|"nothing to do"| summary["Summary, run fails if there is trouble"]
  compare --> fetch["Fetch what changed, refuse bad files"]
  fetch --> pages["Make the pages, check the size, pack"]
  pages -->|"nothing left to send"| summary
  pages --> copies["Each copy in turn: ask GitHub again, upload or remove, confirm"]
  copies --> index["Write the index and the shared files, upload, confirm"]
  index --> report["Summary, run fails if anything was amiss"]
```

### Publishing the copies

One copy is one repository's folder `/boards/<repository>/`, sent on its own by
[the uploader](#where-uploads-go-and-how-they-are-confirmed) and described by a record of its own.
A copy that is not uploaded is not touched. One that fails leaves the others alone. A finished one
is not sent again while nothing about it differs, and of a changed one only the changed files are
sent. In a run the removals go first, then the copies one after another, then the index.

| Address | What stands there |
|---|---|
| `/boards/` | the index |
| `/boards/record.json` | the index's record: which copies are live, each with the commit it came from |
| `/boards/_site/…` | `links.js`, `pages.css`, `theme.js`, `diagrams.js`, `mermaid-11.17.2/` |
| `/boards/<repository>/` | the repository's own page |
| `/boards/<repository>/record.json` | the copy's record: its commit, and every file with size and SHA-256 |
| `/boards/<repository>/docs/…/<file>` | a committed file, byte for byte; a board (`.html`) with one line added |
| `/boards/<repository>/docs/…/plan.md/` | the page of the document `plan.md` (`plan.md/index.html`) |
| `/boards/<repository>/docs/…/<folder>/` | the committed `index.html`, or a plain page that lists the folder |

Every listed repository with a commit that holds at least one of the two folders gets a copy. One
with neither folder, or with no commit, is passed over without failing the run. Every file of the
two folders is sent, whatever its name.

### The list of repositories

`compare.sh` reads `docs/plans/org-work-board/board.json` of `main` before anything else. Only
`owner` and `name` are read from an entry: the default branch and the head there can be old, and
GitHub is asked.

The list is **unreadable** when there is no file, the file is no JSON, `schema` is not exactly
`org-work-board/2`, `repositories` or `organizations` is missing or is no array, or an entry has no
`owner` or `name`. An unreadable or empty list ends the run before it changes anything, with a
message that names the format found. The format is compared exactly, because a repository missed in
a new format would lose its copy while the run passed.

Every name, from the list or from the index's record, passes one check before it becomes part of a
folder, because a removal deletes that folder:

- owner: `[A-Za-z0-9-]+`;
- repository: `[A-Za-z0-9._-]+`, and not `.`, `..`, `_site`, `index.html`, `record.json` or
  `record.json.new`. A name such as `.github` or `.dashboards` is fine.

A name that fails, or that two listed entries share ignoring letter case, is trouble of kind
`refused-name`; what it has on the site stays as it is. A live entry and a listed entry are the same
copy when their names are equal letter for letter, so a name whose letter case changes in the list
is a removal and a new copy.

#### What becomes of each copy

`compare.sh` asks two doors, both with the run's own token. The API is asked for
`GET /repos/{owner}/{name}` with `curl`, without following redirects. Git is asked with
`git ls-remote https://github.com/{owner}/{name}.git HEAD`, or for a removal with `curl` against
`…/info/refs?service=git-upload-pack`. The default branch is the API's `default_branch`.

| State | API | Git |
|---|---|---|
| public | `200`, `full_name` equal ignoring case, `private` false, `visibility` `public` or absent, not `disabled` | answers; no `HEAD` line means no commit |
| private (possible for this repository only) | `200`, `private` true | not asked |
| moved | `301`, or `200` with another `full_name`, and the new place answers as public | not asked |
| private or gone | `404`, here or at the new place | `401`, `403` or `404` |
| blocked | `451`, or `403` with the message `Repository access blocked` | `403` or `451` |
| no answer | anything else, the two doors disagreeing, a failed `ls-remote` or fetch | |

A state of no answer is asked twice more, ten seconds apart, or `retry-after` seconds when the
answer names at most 60. A used-up hourly limit is not waited out.

| What GitHub shows | A copy stands | No copy stands | The run |
|---|---|---|---|
| public, something differs | publish | publish | passes; fails once when the copy's record [cannot be used](#the-records) |
| public, nothing differs | none | – | passes |
| public, no commit or neither folder | remove | none | passes |
| private or gone | remove, once confirmed | none, named in the summary | fails once, at the removal |
| renamed or moved | keep | none | fails until the list is corrected |
| blocked | remove, once confirmed | none | fails for as long as the block lasts |
| no answer | keep | none | fails |
| off the list (not asked) | remove | – | passes |
| name refused | keep | none | fails |
| holds a refused file, or could not be fetched | keep | none | fails |
| anything, but the site gives no usable answer for the copy's record | keep | none | fails |

- **A copy stands** when the site serves a record at its address, whatever is in it, or when
  [the index's record](#the-records) has an entry for it.
- **Something differs** means any of: the copy has no record, or one that is broken or not complete;
  owner, default branch, the tree id of either folder or the page maker's id is another than in the
  record; or `resend` asks for the copy. A head that moved with both trees the same counts as
  nothing: no upload, and the recorded commit stays. A head equal to the recorded commit needs no
  fetch. Otherwise one fetch with `--depth=1 --filter=blob:none` gives the two tree ids.
- **Confirmed** means refused at both doors in three rounds five minutes apart, while in each round
  another public repository answers normally at both: another listed one, else `actions/checkout`.
  All candidates share the rounds. Only a copy that would be removed because its repository was
  refused (private or gone, or blocked) is asked this way. A candidate that is not confirmed is
  kept, as no answer. A `200` that says `private` is no refusal and needs no confirmation, and
  neither does a repository that is off the list or holds neither folder.

A removal that was wrong all the same loses nothing: a failed run names it, and the next good run
puts the copy back, because the files are in the repository.

#### The page maker's id

`<tree id of board-pages>-<blob id of gradle/libs.versions.toml>`, both of the commit the run works
from. A change to either makes every copy again, once; only files that differ are sent. A change to
the workflow or its scripts does not change the id. After a change to what `fetch.sh` writes, a
start with `resend` set to `all` sends every copy again.

### Refused files

A repository with one refused file is held back whole: its last good copy stays, the run names the
file and fails, and the others are updated. Nothing remembers a refusal; a standing one is found
again in each run, at the cost of one fetch.

| Refused | Checked |
|---|---|
| symbolic link (mode `120000`), submodule (`160000`), any mode but `100644` and `100755` | in the tree listing, before a file is written |
| a name outside printable ASCII, with a backslash or `##[` in it, or with a part that ends in a space (Pure-FTPd stores it under another name) | in the tree listing |
| a path with an empty, `.` or `..` part | in the tree listing |
| the names of `publish-docs.yml:81-86`, kept as a copy in `refuse.sh` that a test compares with the original | on the written files |
| a file that starts `version https://git-lfs.github.com/spec/` | on the written files |

`limit.sh` runs `refuse.sh` once more over the prepared folders, so that what is sent is what was
checked. The files are written with `git cat-file blob` from the commit, so no attribute, filter or
archive rule of the source repository changes a byte.

A refused name is printed as a JSON string, and in the summary with `|` and `<` escaped, because the
runner obeys `##[command]` anywhere in a line. Names are held to printable ASCII because each
becomes the argument of an FTP command, which a line break would end, and part of an address.

### Where uploads go and how they are confirmed

#### The boards folder

The boards folder is `<resolved production folder>/boards/`. It has no variable of its own, because
every page uses the fixed address `/boards/`. `check-target.sh` resolves the folders as text and
refuses:

- a production folder that resolves to the root;
- a boards folder that is, is inside, or contains the staging folder;
- the same against the documents folder, when `SPACESHIP_DOCS_REMOTE_DIR` is set.

The run's plan carries the folder. The uploader takes it only as an absolute path that ends in
`/boards/` and has no empty, `.` or `..` part, and adds nothing to it but a checked repository name
for which the plan has something to send or to remove.

#### Why an upload cannot leave its folder

`upload-folder.mjs` works on one folder: `/boards/<repository>/` or, for the index, `/boards/`
itself. One class in it speaks to the FTP server, and that class keeps two rules:

1. **Every command that changes something names its target by an absolute path, and the path is
   checked first.** It is the folder plus a relative path of printable ASCII that has no empty, `.`
   or `..` part and lies in one of the folder's own places: `index.html` and `docs/…` for a copy,
   `index.html` and `_site/…` for the index. Besides these there are only the folder itself and its
   record. So the index's upload can name no copy, and a copy's can name neither the index nor
   another copy. A record on the site that lists a path outside them counts as no record.
2. **No command that changes the server's current folder is ever sent.** The client's helpers that
   send one (`cd`, `cdup`, `ensureDir`, `removeDir`, `clearWorkingDir`, `uploadFromDir`,
   `downloadToDir`) are not used.

A step the server refuses, or a connection that breaks, therefore leaves something undone in the
right place. It cannot move what follows to another place, and no check before or after an upload is
needed to notice that.

```js
// A path of this folder: printable ASCII, no empty, "." or ".." part, in one of its own places.
const ownPlaces = copy === '' ? /^(index\.html|_site\/.+)$/ : /^(index\.html|docs\/.+)$/;
const isOwn = (path) => typeof path === 'string' && /^[\x20-\x7e]+$/.test(path) && ownPlaces.test(path)
  && path.split('/').every((part) => part !== '' && part !== '.' && part !== '..');

/** One login. Nothing else in this file speaks to the FTP server. */
class Remote {
  at(path) {
    if (!isOwn(path)) throw new Stop(`Not a path of ${this.folder}: ${shown(path)}`);
    return this.folder + path;
  }

  // A refusal to make or delete something is no failure by itself: it may be there, or gone,
  // already. The next file, or the look at the site, shows whether it mattered.
  make(path) { return this.client.sendIgnoringError(`MKD ${this.at(`${path}/index.html`).slice(0, -11)}`); }
  dropFile(path) { return this.client.sendIgnoringError(`DELE ${this.at(path)}`); }
  dropFolder(path) { return this.client.sendIgnoringError(`RMD ${this.at(`${path}/index.html`).slice(0, -11)}`); }
  send(local, path) { return this.client.uploadFrom(local, this.at(path)); }

  // Replaced in one step, so that it is never served half written.
  async record(text) {
    await this.client.uploadFrom(Readable.from([Buffer.from(text)]), `${this.folder}record.json.new`);
    await this.client.rename(`${this.folder}record.json.new`, `${this.folder}record.json`);
  }
  // … the folder itself: made by absolute path, and for a copy, never for the index, removed.
}
```

**The client** is `basic-ftp` 6.2.8, committed as published: its `dist/*.js` and its licence, with a
`package.json` reduced to the name and that version as a dependency, so that advisories are raised
for it as for Mermaid. It depends on nothing. It is committed and not installed, so that a run needs
no package registry and the tests run what a run uses. The connection is always encrypted, sign-in
included. The server's certificate is accepted unchecked, as in the uploads that exist; the log says
whether a check would have passed.

#### One upload

The script asks the site for the folder's record before it logs in. It stops, with "Something was
published after this run compared. Start the workflow again.", unless the record's SHA-256 is the
one in the plan, or it answers `404` where the plan has null. This keeps "Re-run failed jobs" on an
old run from publishing that run's old plan. The record and the prepared folder then give what to
send (a file that is new, that has another hash, or whose content the record calls uncertain; with
`resend`, every file), what to delete, and which folders to make.

One attempt, with one login:

1. Make the boards folder and the copy's folder. A refusal means nothing yet; they may be there.
2. **Write the record as not complete**, without a hash for every file about to be sent or deleted.
3. **The site must serve exactly this record** at the folder's address. Nothing else is sent or
   deleted before that, so a login or a setting that leads to a folder other than the one at the
   address costs that folder and one record there, and no more.
4. Delete the files that left, then the folders that left, the deepest first. Make the new folders.
   Send the files.
5. **Look at the site:** every file of the folder answers `HEAD` with `200` and its size, and every
   file and folder that left answers `404`.
6. Write the record again, complete if the look found nothing amiss, and check that it is served.

There are up to three attempts, 30 and 120 seconds apart, each with a login of its own. A file that
was sent, and that the look did not find amiss, is not sent again. What a run leaves behind:

| After the last attempt | Result | Trouble | The record on the site |
|---|---|---|---|
| all as sent | `published` | none | complete |
| everything sent, but the site does not serve a file as sent or still serves one that left | `published` | `site`: how many files, the first few by name | not complete; the files concerned have no hash |
| anything else | `failed` | `upload`: the step and the server's answer | not complete, or as it was when not even the first record was taken |
| not reached: the uploader was stopped after 30 minutes | `failed`, written by `publish-copies.sh` | `upload`: "It was stopped after 30 minutes. The next run tries it again." | the same |

A record that is not complete is something that differs, so the next run finishes the copy, and one
whose trouble lasts fails every run until it is mended. Nothing is emptied on the way: pages that
stay in the copy stay up while it is sent, and a file that turned into a folder, or the other way
round, is an ordinary deletion followed by an ordinary upload.

Every request to the site carries a unique query, asks for no compression, follows no redirect, may
take 30 seconds and is made up to three times when there is no answer or a `5xx`; the look asks
eight at a time. A file of no bytes is held back until its data connection's TLS handshake is done;
otherwise the client closes it too early and ProFTPD refuses the file.

#### A removal

What to delete comes from the copy's record. When every file, folder and the copy's own address
already answer `404`, the copy counts as `removed` without a login. Otherwise an attempt writes the
record without any hash, deletes the files and then the folders, the deepest first, and looks at the
site; only then do the record and the folder itself go, and the copy's address must answer `404`. No
page takes its place. The boards folder itself is never removed.

What stands in the folder without being in the record, a file put there by hand for instance, keeps
the folder from going. The run fails until it is deleted on the host, with "The site still answers
for `<the addresses>`. What stands in `<the folder>` without being in its record has to be deleted
on the host."

**A record that is served but [cannot be used](#the-records)** names nothing to delete. The uploader
then stops before it logs in, and nothing is deleted, the record included: it may only be served
wrongly, and without it a later run would know no more. Every run fails, with "The record of this
copy cannot be used, so which files belong to it is not known, and nothing was deleted. The copy
stays public until `<the folder>` is deleted on the host." Once that is done, the next run finds
`404` and counts the copy as removed.

The server is not asked for a list of the folder in place of the record. Such a list has another
form on each kind of server and can name a link that leads out of the folder. It would also help
only where a record breaks shortly before its copy has to go, because a run gives a copy that stays
a record that can be used.

#### The order, and one more question

`publish-copies.sh` takes what the plan has to remove, then what it has to publish, and starts the
uploader for one copy after another, each for 30 minutes at most. A copy that it does not start is
`withheld`: nothing of it is sent or deleted, the run fails and says why, and the next run decides
afresh. Before each copy it looks for these reasons, in this order:

| A copy is not started when | Its message |
|---|---|
| the server gave no login in any attempt for a copy before it | "It was not started, because the FTP server gave no login. The next run takes it up." |
| 55 minutes have passed since the script began | "It was not started, because no copy is started after 55 minutes. The next run takes it up." |
| it is to be published, and GitHub, asked once more, does not plainly show the repository as public | "GitHub does not show `<owner>/<name>` as public any more, so its copy is not sent. The next run decides what becomes of it." |

**The 55 minutes** make the script end by itself, after 86 minutes at the latest, in a step that may
take 90. At the step's limit GitHub would end only its shell, and the script would go on, start
further copies and upload beside the index. A copy has its whole 30 minutes or is not started,
because the next run sends again everything that a stopped upload had sent.

The index comes last, so that it names every copy that was finished and none that was never sent.
While there is no index yet and no copy is live either, it is not sent.

#### The records

A copy's record, `/boards/<repository>/record.json`, says what stands in its folder:

```json
{
  "complete": true, "made": "2026-12-30T08:23:41Z", "pageMaker": "<id>",
  "owner": "SpartanLaboratories", "name": "WebTools", "branch": "master",
  "commit": "<sha>", "plans": "<tree id or null>", "dashboards": "<tree id or null>",
  "files": [
    { "path": "docs/plans/index.html", "size": 48211, "sha256": "<hash, or null when uncertain>" }
  ]
}
```

The index's record, `/boards/record.json`, has the same `complete`, `made`, `pageMaker` and `files`
for `index.html` and `_site/…`, and instead of one commit the list of the copies that are live:

```json
{ "owner": "SpartanLaboratories", "name": "WebTools", "branch": "master",
  "commit": "<sha>", "plans": "<tree id or null>", "dashboards": "<tree id or null>",
  "pageMaker": "<id>", "files": 270, "bytes": 41234567, "made": "2026-12-30T08:23:41Z" }
```

**Reading them.** Each run asks for the index's record first, then for the record of every listed
name and of every name in `copies`, because a repository that left the list is known only from
there.

| Answer | The index's record | A copy's record |
|---|---|---|
| `404` | nothing is live | the copy has none |
| `200`, JSON of the shape above, with names that pass [the name check](#the-list-of-repositories) | the record | the record |
| `200`, anything else: the record **cannot be used** | the run fails and names the way out: a start with `first-publish`, which begins the record anew | a copy stands of which nothing is known. One that stays is sent whole and so gets a new record; a trouble of kind `site` names its folder, because a file that has left the copy may still stand there. One that has to go is [left as it is](#a-removal) |
| anything else | the run stops before it changes anything, `first-publish` or not | a trouble of kind `site`; that copy is left as it is |

That trouble reads: "The record of this copy on the site cannot be used, so a file that has left the
copy may still stand in `<the folder>`. To be sure, delete that folder on the host; the next run
then sends the copy anew." The run that sends the copy fails with it; the one after that finds the
new record and passes. A record is replaced in one step, so an upload that breaks off leaves none
that cannot be used. A hand on the host can, and so could a change to the record's form: code that
changes it has to go on reading the present one.

**What stands** is worked out from both: a copy's own record when it is complete, else its entry in
`copies`, else, when there is a record all the same, an entry without a commit. When that list is
not what `copies` says, or the index's record is not complete, or an earlier page maker wrote it,
the index is sent again. So a run that broke off between a copy and the index is caught up by the
next one.

**Writing `copies`.** A run's results become the new list:

| The plan | The copy's result | Its entry in the new list |
|---|---|---|
| `publish` | `published` | a new entry |
| `publish` | `failed`, or none | the former entry; an entry without a commit if there was none |
| `publish` | `withheld` | the former entry; none if there was none |
| `remove` | `removed` | gone |
| `remove` | `failed`, `withheld`, or none | an entry without a commit |
| `keep`, `none` | – | the former entry; none if there was none |

An entry without a commit (`branch`, `commit`, `plans`, `dashboards` and `made` null) says that a
copy, or part of one, may stand at that address and is named nowhere: a first upload or a removal
broke off, or a removal was not started. The next run sends the copy, or removes it when the
repository is closed to the public or off the list by then. So that the size limit counts it, its
`files` and `bytes` are those planned for the upload, those of the former entry after a removal, or
those the copy's record lists, 0 when that record is broken.

### The index

The index lists the copies in alphabetical order, letter case ignored: name (to its own page),
plans, state boards, commit (short, linked to GitHub), time (UTC). It says in a sentence what the
pages are and links to the organization work board's copy (when this repository has a copy), the
documents page and the site. It names every entry of the new list that has a commit; so does the
list inside `links.js`.

The upload of `/boards/` holds `index.html` and `_site/` only, and its uploader accepts no other
path, so it can neither send nor delete anything in a copy's folder.

A repository's own page names the repository and links to its boards ("Work board" where
`docs/plans/index.html` is committed, "Plans" where only the folder is there, "State boards" for
`docs/dashboards/`), to the repository on GitHub, and to the commit the copy was made from, with the
time (UTC). No other page of a copy names the commit: every page of a copy would otherwise change,
and be sent again, whenever any file changed.

### Links between repositories

**On the boards** every link is built by script, so the links cannot be changed in the files. Each
committed `.html` file gets one line, before its last `</body>` or, without one, at its end:

```html
<script src="/boards/_site/links.js"></script>
```

Taking the line out gives back the committed file byte for byte. `links.js` changes `href`
attributes and nothing else, and handles links that appear later. Two rules:

1. An address under `/boards/<repository>/` outside the two folders goes to the file on GitHub,
   `blob/<default branch>/<path>`, or `tree/` when it ends in `/`. The pages that do stand there,
   `/boards/<repository>/` and `/boards/<repository>/docs/`, with or without `index.html`, are left
   alone.
2. A GitHub address `…/blob/<default branch>/docs/plans/…` or `…/tree/…`, and the same for
   `docs/dashboards`, of a repository that has a copy goes to `/boards/<repository>/docs/…`. With a
   query or a `#L…` line anchor it stays.

Everything else stays. The script, whole:

```js
(() => {
  'use strict';
  const copies = /* copies */ [];
  const byName = new Map(copies.map((copy) => [copy.name.toLowerCase(), copy]));
  const selector = 'a[href], area[href]';
  const kept = ['docs/plans', 'docs/dashboards'];
  const own = ['', 'index.html', 'docs', 'docs/', 'docs/index.html'];
  const inside = (path) => kept.some((folder) => path === folder || path.startsWith(`${folder}/`));
  const encoded = (path) => path.split('/').map(encodeURIComponent).join('/');

  // Rule 1: under /boards/<repository>/, outside the two folders.
  function toGitHub(url) {
    const [, boards, name = '', ...rest] = url.pathname.split('/');
    const copy = boards === 'boards' && byName.get(decodeURIComponent(name).toLowerCase());
    const path = rest.join('/');
    if (!copy || own.includes(path) || inside(decodeURIComponent(path))) return null;
    const kind = path.endsWith('/') ? 'tree' : 'blob';
    return `https://github.com/${copy.owner}/${copy.name}/${kind}/${encoded(copy.branch)}/`
      + `${path}${url.search}${url.hash}`;
  }

  // Rule 2: a GitHub address of something a copy holds.
  function toCopy(url) {
    if (url.hostname !== 'github.com' || url.search || /^#L\d/.test(url.hash)) return null;
    const [, owner = '', name = '', kind, ...rest] = url.pathname.split('/');
    if (kind !== 'blob' && kind !== 'tree') return null;
    const copy = byName.get(name.toLowerCase());
    if (!copy || copy.owner.toLowerCase() !== owner.toLowerCase()) return null;
    const branch = copy.branch.split('/');
    if (!branch.every((part, at) => decodeURIComponent(rest[at] ?? '') === part)) return null;
    const path = rest.slice(branch.length);
    if (!inside(path.map(decodeURIComponent).join('/'))) return null;
    return `/boards/${encodeURIComponent(copy.name)}/${path.join('/')}${url.hash}`;
  }

  function rewrite(link) {
    const written = link.getAttribute('href');
    if (written === null) return;
    let wanted = null;
    try {
      const url = new URL(written, document.baseURI);
      wanted = url.origin === location.origin ? toGitHub(url) : toCopy(url);
    } catch {
      return; // an address that cannot be read stays as it is
    }
    if (wanted !== null && wanted !== written) link.setAttribute('href', wanted);
  }

  function sweep(element) {
    if (element.matches(selector)) rewrite(element);
    element.querySelectorAll(selector).forEach(rewrite);
  }

  new MutationObserver((changes) => {
    for (const change of changes) {
      if (change.type === 'attributes') {
        if (change.target.matches(selector)) rewrite(change.target);
      } else {
        change.addedNodes.forEach((node) => { if (node.nodeType === 1) sweep(node); });
      }
    }
  }).observe(document.documentElement,
    { subtree: true, childList: true, attributes: true, attributeFilter: ['href'] });
  sweep(document.documentElement);
})();
```

Neither rule's result matches either rule, so the observer's second look at a rewritten link changes
nothing. `SiteFiles.kt` puts the list (`owner`, `name`, `branch`) in place of `/* copies */ []`,
which the resource holds exactly once.

The script knows which repositories have a copy, not which files. So a GitHub link to a board that
landed after the last run, or in a repository whose copy is held back, leads to a missing page until
the next good run.

### Documents as pages, diagrams included

Every `.md` file, whatever its letter case, becomes `<name>.md/index.html`. The raw file is not on
the site, because a file and a folder cannot share a name. No `.htaccess`, no `<base>`, no
`rel="canonical"`.

**One document to a page**, as [the
finding](research/markdown-to-html.md#recommendation-for-this-repo) has it: parse with commonmark
and its four extensions; walk once (pair the raw tags, compute the anchors, note a `mermaid` fence);
render; clean with a written-out jsoup `Safelist`; rewrite the addresses on the cleaned tree;
serialise without pretty printing. A document that fails to convert is published as its escaped
source under a one-line note, and its path goes into the report. It never fails the copy.

**Raw HTML** passes only as matched pairs of `details` (with `open`), `summary`, `br`, `b`, `i`,
`em`, `strong`, `code`, `kbd`, `sub`, `sup`, `ul`, `ol`, `li`, `p`, and `a` with `href` only. Inline
tags pair within their block; block tags such as `details` pair across the document. Comments are
dropped. Everything else shows as text, a placeholder such as `<version>` included.

**The safelist** holds every tag the renderer can emit, so that nothing is stripped silently: `h1`
to `h6` (`id`), `p`, `br`, `hr`, `em`, `strong`, `b`, `i`, `del`, `code` (`class`), `pre`, `kbd`,
`sub`, `sup`, `blockquote`, `ul`, `ol` (`start`), `li`, `table`, `thead`, `tbody`, `tr`, `th` and
`td` (`align`), `input` (`type`, `checked`, `disabled`), `details` (`open`), `summary`, `figure`
(`class`), `a` (`href`, `title`; protocols `http`, `https`, `mailto`), `img` (`src`, `alt`, `title`;
`http`, `https`). No `data:`, no `style`. It is used with a placeholder `https:` base address and
`preserveRelativeLinks(true)`, without which jsoup drops relative links.

**Heading anchors** follow GitHub's rule, with a counter that goes on until the anchor is free. The
heading's text is taken without its raw HTML.

**Addresses in a document:**

| In the document | On the page |
|---|---|
| `#heading`; with a scheme (`https:`, `mailto:`); starting `//` | unchanged; a scheme other than `http`, `https`, `mailto` is dropped |
| relative, to something inside the two folders | one level deeper; a document in its slash form, its heading kept |
| relative, leaving the two folders | the file on GitHub, `blob/<default branch>/<path>` (`tree/` when it ends in `/`) |
| starting with one `/` | counted from the repository's root, as on GitHub, then as the two rows above |
| an image inside the two folders | the image |
| an image outside them, or on another host | a link to it, because the page policy allows no other host |

A `..` at the repository's root stays at the root. No document shows an image today.

**Every page the module writes** has the same head, in this order: character set, page policy,
viewport, title, `theme.js` (no `defer`), `pages.css`, `links.js` (`defer`), and then, only on a
page that has a diagram, the Mermaid file and `diagrams.js` (`defer`). The policy:

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'">
```

It allows no inline script, so `theme.js` is a file.

A document's page adds a header with the way back to its folder and to its repository, and **"Source
on GitHub"**, which leads to `blob/<default branch>/<path>?plain=1`. The query is required: without
it `links.js` would send that link back to the page it stands on, by rule 2. With it GitHub shows
the file's source.

**Light and dark** follow the boards: `theme.js` writes `localStorage["dashboards-theme"]` (`light`
or `dark`) to `document.documentElement.dataset.theme` before the first paint; without it the
system's setting holds. The stylesheet uses the boards' two rules,
`@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){…}}` and
`:root[data-theme="dark"]{…}`. The pages add no switch of their own.

**Style.** The plain style of `docs/index.html`. Documents get more width than its 40rem; a wide
table, a code block or a diagram scrolls sideways inside itself.

**Folders without an `index.html`** (241 today, the repository's own folder and `docs/` among them)
get a page that lists what they hold, documents by their slash address, with a way up.

**Diagrams** are drawn in the reader's browser by Mermaid 11.17.2, from one committed file. A
`mermaid` fence becomes:

```html
<figure class="diagram"><pre><code class="language-mermaid">…source, HTML-escaped…</code></pre></figure>
```

`diagrams.js` and the two stylesheet rules are those of
[the finding](research/diagrams-in-documents.md#the-page-script), with one change:
`mermaid.render` is called with the id `mermaidDiagram-<number>`, not `diagram-<number>`. Mermaid
removes any element of the page that has the id it is given, and a heading "Diagram 1" has the id
`diagram-1`. No heading anchor holds a capital letter.

What must not be lost from the script:

- `securityLevel: 'strict'`;
- all eight entries of `secure`, because the sanitiser bundled in Mermaid has open notices that only
  its own options can reach:

  ```js
  secure: ['secure', 'securityLevel', 'startOnLoad', 'maxTextSize', 'suppressErrorRendering',
    'maxEdges', 'themeCSS', 'dompurifyConfig'],
  ```

- the page policy, because the strict level alone lets a label fetch an image from elsewhere;
- `#59;` for a semicolon in sequence and state diagrams, in the text handed to Mermaid only.

A diagram that cannot be drawn shows its source and one line that says so. The publishing run draws
nothing. A reader without JavaScript gets the source.

The shared files have to keep working for pages an earlier page maker wrote, because a copy that is
kept (a moved repository's) is not made again. When Mermaid's version changes, its former folder
goes, and the diagrams on such pages show their source.

### Staying current

| Start | Detail |
|---|---|
| through the API | `POST /repos/SpartanLaboratories/OrganizationPage/actions/workflows/publish-boards.yml/dispatches` with `{"ref":"main"}`, by whoever lands a change to the two folders of a listed repository, with a token that has **Actions: write** on this repository. Nothing is stored in either repository. |
| push | `main`, changing `docs/plans/**`, `docs/dashboards/**` or `board-pages/**` |
| timer | `23,53 * * * *` |
| by hand | Actions, "OrganizationPage Boards Publish", Run workflow |

Two inputs:

- `first-publish` (boolean, default false): publish although nothing is live yet. Tested for `true`
  only, because a timed or pushed run has no inputs.
- `resend` (string, default empty): the name of a listed repository, or `all`. Every file of its
  copy is sent again, with `all` those of every copy and of the index. It mends what was changed by
  hand on the host. A value that is not on the list fails the run at once. A repository in trouble
  is not resent; its trouble is reported.

The concurrency group covers the whole workflow, with `queue: max`. In a burst one run works and up
to 100 wait; the next to begin publishes all that has landed by then, and those behind it end after
the comparison. A start turned away past 100 loses nothing for the same reason. Under the default
queue a replaced start would lose its inputs and leave a cancelled run in the list.

`prepare` checks out `main`, not the run's own commit, because a run that waited would otherwise
bring an old list and an old page maker. It hands that commit to the job `publish`, so every script
and page of a run comes from one commit. This repository's own copy is fetched from GitHub like the
others. A change to the workflow or its scripts alone starts nothing and takes effect with
the next run.

A start with nothing changed ends in `prepare`: one checkout, one request to the site for the
index's record and one for each copy's, and for each repository one API call and one `ls-remote`,
plus one small fetch (no file contents) for each whose head is not the recorded commit. Estimate:
well under a minute. The token's 1,000 API requests an
hour allow about 70 such runs (estimate).

### The tests of the workflow

The workflow's decisions live in committed scripts so that tests can start them as committed over
fixtures, with the site, the FTP server and GitHub stood in for. Text guards hold what only the YAML
says. The page maker is tested in its own module, in Chrome where a browser decides. One test
carries out the steps of the workflow's file one after another, over the same stand-ins and with the
page maker itself, so that each part gets what the part before it really left. See
[Test plan](#9-test-plan).

### The widened rule

Rule 10 of `docs/DEPLOYMENT.md` and `CLAUDE.md` covers two publications after this change: `docs/`,
and everything under `/boards/`. The exact words are in
[Documentation impact](#8-documentation-impact). The workflow and both documents land together, so no
state of `main` has a workflow the rules do not cover. The boards workflow declares no GitHub
environment.

### The limit on size and the host's space

`SPACESHIP_BOARDS_MAX_MB` is a repository variable: a whole number of megabytes (1 MB = 1,000,000
bytes), else the run fails before it fetches anything. **An unset limit allows no copy.** 1,000 is
the suggested value. The copies need about 229 MB of the account's 20 GB (measured: 228.9 MB as
prepared, from 219.9 MB of files in the repositories), and about 2,400 files and folders of 300,000
(an estimate).

The total is the prepared copies to be sent plus the recorded sizes of the others. The index and the
shared files, a few megabytes, are not counted.

**The limit holds back copies and nothing else.** Removals go ahead, whatever it is, and so does the
index, which is never sent for the first time [before a copy is
finished](#the-order-and-one-more-question). A fresh site has no copy to remove and none to name, so
there a start without a limit sends nothing.

| Nothing is live | `first-publish` | Limit | What happens |
|---|---|---|---|
| yes | no | not set | the run ends at once and passes, with a notice that says what to do; GitHub is not asked |
| yes | no | set | the run fails and says how to start the first publish: a lost record must not pass quietly |
| yes | yes | not set | a rehearsal: everything is read, converted and counted, no copy is sent, and the run fails with the figures |
| yes | yes | set, enough | the first publish |
| yes | yes | set, too small | no copy is sent, and the run fails with both figures |
| no | either | not set, or passed | no copy is sent; a run that had a copy to send fails and names the variable or both figures |
| no | either | set, enough | an ordinary run; with `first-publish` it carries a notice |

"Nothing is live" means that `/boards/record.json` answers `404`. A first publish that was cut off
before the index leaves it so, and is started again with `first-publish`. The copies that were
finished are not sent again, because their own records stand. That start sends the index that names
them, whatever the limit is, and the limit makes it fail only when a copy is still to be sent.

### Copies only

The workflow publishes what a default branch holds and draws nothing itself. It reads what anyone
can read and uploads with the existing login. The copies are public, carry no `noindex`, and search
engines may list them. Boards of work that has not landed are not shown. A failed run on GitHub is
the only notice of trouble.

### Error handling and logging

**Scripts.** A trouble of one repository is data: it is written into `plan.json` or a result file
and the script exits 0, so the others go on. A fault of the whole run (an unreadable list or record,
a bad variable or input, a refused folder) is one `::error::` and a non-zero exit before anything is
changed. `report.sh` turns recorded troubles into the run's failure. Each script runs with
`set -euo pipefail`. `annotate` escapes `%`, CR and LF. The token's encoded form is masked before it
is used.

**The uploader.** Inside it a failure is thrown. One kind, `Stop`, says that trying again cannot
help and ends the script at once: a setting or a name that breaks a rule, a path that is not the
folder's own, a record other than the one compared with, a copy to be removed whose record cannot be
used. Every other failure ends the attempt. One `catch` at the end turns what is left into the
copy's result, the `::error::` line and the exit code, so a copy it was started for gets a result
unless its name breaks the rule or its time ran out. In the second case `publish-copies.sh` writes
the result.

**Kotlin.** An expected failure (a file that cannot be read or written, input that does not parse, a
document that does not convert) is a `Result`. A broken resource or a plan that contradicts itself
throws. Each `Result` is unwrapped in `main`, but the one per document, which `writeCopy` unwraps
into the source-text page.

**What is logged.**

| Where | Event | Level |
|---|---|---|
| scripts | each repository's state and action; each confirmation round | plain line |
| uploader | how many files are to be sent and deleted; whether a check of the server's certificate would have passed; an attempt that failed, with its reason; the result | plain line |
| scripts | nothing live and nothing to do; `first-publish` on an ordinary run | `::notice::` |
| scripts | a fault of the run; a copy that is withheld or was stopped; the one summary line of `report.sh` | `::error::` |
| uploader | a copy or an index that failed, or that the site does not serve as sent | `::error::` |
| `board-pages` | a command starting, with its counts; each copy written, with files and bytes; the index written | INFO |
| `board-pages` | a document not converted: its path and the exception's class | WARN |
| `board-pages` | a command that failed | ERROR |

No log line carries document text, an exception message made from document text, or a secret. A
document could otherwise put `##[` into the run's log. What the uploader prints from outside (a
path, an answer of the server) is one line with that sequence broken up.

### Stages

| id | name | brief | kind | steps |
|---|---|---|---|---|
| S1 | Site folders | The production and staging folder defaults are written once, and both existing workflows read them there. | work | action: The action; deploy: The site deployment; docs: The documents publish; guard: The test inputs and the guard |
| S2 | Page maker | A new module turns a repository's two folders into its web pages, and works out what is live after a run. | work | module: The module; documents: Documents to pages; links: Addresses and board copies; pages: A repository's folder; records: The plan and what is live |
| S3 | Shared files | The index and the files every page shares, with links and diagrams tried in a browser. | work | files: Links, theme, styles and diagrams; index: The index and the site command; browser: The tests in Chrome |
| S4 | Reading and deciding | A run compares the listed repositories with what is live, fetches what changed and holds it to the size limit. | work | common: Shared functions; target: The folder check; compare: The comparison; fetch: Fetch and refusal; limit: The size limit |
| S5 | Uploading and confirming | Copies and the index are uploaded, confirmed and removed by absolute paths alone, and a run's results are reported. | work | client: The FTP client; uploader: The uploader and its tests; copies: The order of a run's uploads; report: The summary |
| S6 | The workflow | The boards workflow ties the parts together, with guards on what only its file says. | work | workflow: The workflow; guards: The guards |
| S7 | The rule | Both deployment documents say what now goes live directly. | work | |
| S8 | Checks | Builds, tests, deliberate breakage, every document converted and an upload rehearsed against a local server. | check | build: Builds and tests; breaks: Each breakage fails its test; corpus: Every document and diagram; rehearsal: Upload against a local server; lint: Workflow linter; status: Stray files and diffs |

Each stage leaves the build green. S2 does not need S1. S3 needs S2; S4 needs S1; S5 needs S4; S6
needs all before it. `.gitattributes` arrives with S2. `README.md` and `CHANGELOG.md` belong to no
stage: they are written after S8, from what was built.

**S8 in detail:**

- `build`: the commands under [What is run](#what-is-run).
- `breaks`: each change of [the table](#changes-that-must-each-fail-a-named-test) made and undone in
  the working tree.
- `corpus`: every document of the listed repositories converted, from shallow clones in a scratch
  folder outside the working tree, with the count of failures, pages and bytes compared with the
  research; all diagrams opened once in Chrome.
- `rehearsal`: the committed scripts, started as the job `publish` starts them, over the copies made
  in `corpus`, against a real FTP server (Pure-FTPd or ProFTPD) over TLS and a web server over the
  same folder: a first publish, the same again, a changed source, a folder made read-only, a removal
  and the index. Everything outside `/boards/` is compared before and after.
- `lint`: a workflow linter over the new files; its one known complaint is the key `queue`.
- `status`: `git status` for stray files; the diffs of the two existing workflows read line by line.

## 7. File-by-file changes

### New and changed files

**New:** the workflow; `.github/actions/site-folders/action.yml`; in `.github/scripts/boards/` eight
shell scripts, the uploader and its FTP client; `board-pages/`; `.gitattributes`; the tests in
`workflow-checks/`.

**Changed:** `settings.gradle.kts`, `build.gradle.kts`, `gradle/libs.versions.toml`,
`workflow-checks/build.gradle.kts`, `deploy-spaceship.yml`, `publish-docs.yml`, `CLAUDE.md`,
`docs/DEPLOYMENT.md`, `README.md`, `CHANGELOG.md`, and after the first publish `docs/index.html`.

### 7.1 `.github/actions/site-folders/action.yml` (new)

The only place where the two folder defaults stand.

```yaml
name: Site folders
description: >-
  The two folders on the hosting account that hold the live site and the staging site, from the
  repository variables or, where one is not set, from the defaults written here and nowhere else.

inputs:
  production:
    description: The repository variable SPACESHIP_REMOTE_DIR. Empty means the default.
    default: ""
  staging:
    description: The repository variable SPACESHIP_STAGING_REMOTE_DIR. Empty means the default.
    default: ""

outputs:
  production:
    description: The production folder as configured, not resolved.
    value: ${{ steps.folders.outputs.production }}
  staging:
    description: The staging folder as configured, not resolved.
    value: ${{ steps.folders.outputs.staging }}

runs:
  using: composite
  steps:
    - name: Settle the site folders
      id: folders
      shell: bash
      env:
        PRODUCTION: ${{ inputs.production || '/spartanlaboratories.org' }}
        STAGING: ${{ inputs.staging || '/spartanlaboratories.org/staging' }}
      run: |
        set -euo pipefail
        printf 'production=%s\nstaging=%s\n' "$PRODUCTION" "$STAGING" >> "$GITHUB_OUTPUT"
```

### 7.2 `deploy-spaceship.yml` and `publish-docs.yml`

The step that reads the folders, the same in all three workflows:

```yaml
      - name: Read the site folders
        id: folders
        uses: ./.github/actions/site-folders
        with:
          production: ${{ vars.SPACESHIP_REMOTE_DIR }}
          staging: ${{ vars.SPACESHIP_STAGING_REMOTE_DIR }}
```

**`deploy-spaceship.yml`:**

- `Checkout deploy action` moves to the top of the `staging` (from `:147`) and `production` (from
  `:265`) jobs, followed by the step above.
- `Check staging target` gets `env:` with `PRODUCTION_REMOTE_DIR` and `STAGING_REMOTE_DIR` from
  `steps.folders.outputs`; `Check production target` gets `PRODUCTION_REMOTE_DIR` the same way.
- Lines 48 and 53 leave the workflow's `env:` block.
- Comments: the sentence at 46 about keeping two files in step goes; what 44-45 say of folders moves
  to the action; the reason for never cleaning production (50-52) stays with the production deploy
  (287-288), which reads: "Never clean: the production folder also holds the staging site, the
  published documents and the boards."
- The `run` bodies, the step names and what the steps hand on stay as they are.

**`publish-docs.yml`:**

- The step above, after the checkout; `Check publish target` gets the same two `env:` entries.
- Lines 22-23 leave the `env:` block; `:25` stays letter for letter.
- The comment at 19-20 keeps only what is true of the documents folder: "Folders are paths as the
  FTP login sees them."
- Lines 1-3 become: "Publish docs/ to the live site on every push to main that changes it, with no
  staging and no approval (docs/DEPLOYMENT.md, rule 10); the site itself goes through
  deploy-spaceship.yml."

Neither step can fail but by a missing checkout.

### 7.3 `.github/workflows/publish-boards.yml` (new)

```yaml
name: OrganizationPage Boards Publish
run-name: OrganizationPage boards publish (${{ github.event_name }})

on:
  # The fallback. GitHub starts timed runs late, and some not at all, so a landing in a listed
  # repository starts this workflow through the API as well.
  schedule:
    - cron: '23,53 * * * *'
  push:
    branches: [main]
    paths:
      - 'docs/plans/**'
      - 'docs/dashboards/**'
      - 'board-pages/**'
  workflow_dispatch:
    inputs:
      first-publish:
        description: Publish although nothing is live yet. Without a size limit, count everything and send no copy.
        type: boolean
        default: false
      resend:
        description: A listed repository whose copy is sent again whole, or "all".
        type: string
        default: ''

permissions:
  contents: read

# Every run reads the present state, so the runs that waited behind one find nothing left to do.
# They queue instead of replacing each other, so that a start by hand keeps its inputs.
concurrency:
  group: publish-boards
  cancel-in-progress: false
  queue: max

env:
  SITE_URL: ${{ vars.SPACESHIP_PRODUCTION_URL || 'https://spartanlaboratories.org' }}
```

The file's head comment also states rule 10's reach. No job declares an `environment`. Values reach
a `run:` body only through `env:`, never as `${{ … }}` inside it. The time limits are estimates, to
be looked at again after the first publish.

#### Job `prepare`

```yaml
  prepare:
    name: Compare and prepare
    if: ${{ github.ref == 'refs/heads/main' }}
    runs-on: ubuntu-24.04
    timeout-minutes: 40
    outputs:
      commit: ${{ steps.compare.outputs.commit }}
      work: ${{ steps.limit.outputs.work }}
```

| Step (`id`) | `if` | Does |
|---|---|---|
| Checkout main | | `actions/checkout@v6`, `ref: main`, `persist-credentials: false` |
| Read the site folders (`folders`) | | the step of 7.2 |
| Check the boards folder (`target`) | | `bash .github/scripts/boards/check-target.sh`; env `PRODUCTION_REMOTE_DIR`, `STAGING_REMOTE_DIR` from `folders`, `DOCS_REMOTE_DIR: ${{ vars.SPACESHIP_DOCS_REMOTE_DIR }}` |
| Compare with what is live (`compare`) | | `compare.sh`; env `GH_TOKEN: ${{ github.token }}`, `BOARDS_DIR: ${{ steps.target.outputs.boards_dir }}`, `MAX_MB: ${{ vars.SPACESHIP_BOARDS_MAX_MB }}`, `FIRST_PUBLISH: ${{ inputs.first-publish }}`, `RESEND: ${{ inputs.resend }}` |
| Fetch what changed (`fetch`) | `steps.compare.outputs.work == 'true'` | `fetch.sh`; env `GH_TOKEN` |
| Set up JDK 21 | `steps.fetch.outputs.work == 'true'` | `actions/setup-java@v5`, temurin 21 |
| Set up Gradle | same | `gradle/actions/setup-gradle@v5` |
| Build the page maker | same | `./gradlew :board-pages:installDist` |
| Make the pages | same | `board-pages/build/install/board-pages/bin/board-pages pages --plan build/boards/plan.json --source build/boards/source --out build/boards/copies --report build/boards/pages.json` |
| Check the size and settle what is sent (`limit`) | same | `limit.sh`; env `MAX_MB` |
| Pack the work | `steps.limit.outputs.work == 'true'` | below |
| Hand the work on | same | `actions/upload-artifact@v5`: `name: boards-work`, `path: build/boards.tar`, `if-no-files-found: error`, `retention-days: 1`, `overwrite: true` |
| Summary | `!cancelled() && steps.compare.outcome == 'success' && steps.limit.outputs.work != 'true'` | `report.sh`; env `JOB_STATUS: ${{ job.status }}` |

```yaml
      # One tar file: the artifact action leaves out names that start with a dot and refuses some
      # characters, and one file is quicker than 1,400.
      - name: Pack the work
        if: ${{ steps.limit.outputs.work == 'true' }}
        run: |
          tar -cf build/boards.tar -C build/boards plan.json copies \
            -C "$PWD/board-pages/build/install" board-pages
```

#### Job `publish`

One job uploads everything, one folder after another. That keeps the FTP password in two steps and
one login open at a time, and leaves out handing results between jobs. In full:

```yaml
  publish:
    name: Upload and report
    needs: prepare
    if: ${{ needs.prepare.outputs.work == 'true' }}
    runs-on: ubuntu-24.04
    timeout-minutes: 120
    steps:
      - name: Checkout the scripts
        uses: actions/checkout@v6
        with:
          ref: ${{ needs.prepare.outputs.commit }}
          sparse-checkout: .github
          persist-credentials: false

      - name: Set up JDK 21
        uses: actions/setup-java@v5
        with:
          distribution: temurin
          java-version: '21'

      - name: Fetch the work
        uses: actions/download-artifact@v5
        with:
          name: boards-work
          path: build

      - name: Unpack the work
        id: work
        run: mkdir -p build/boards/results && tar -xf build/boards.tar -C build/boards

      # No copy is started after 55 minutes and each may take 30, so this step ends by itself before its limit. At
      # the limit GitHub would end its shell alone, and the uploads would go on beside the steps that follow.
      - name: Upload the copies
        timeout-minutes: 90
        env: &login
          GH_TOKEN: ${{ github.token }}
          FTP_SERVER: ${{ secrets.SPACESHIP_FTP_SERVER }}
          FTP_USERNAME: ${{ secrets.SPACESHIP_FTP_USERNAME }}
          FTP_PASSWORD: ${{ secrets.SPACESHIP_FTP_PASSWORD }}
          FTP_PROTOCOL: ${{ vars.SPACESHIP_FTP_PROTOCOL }}
          FTP_PORT: ${{ vars.SPACESHIP_FTP_PORT }}
          FTP_TIMEOUT: ${{ vars.SPACESHIP_FTP_TIMEOUT }}
        run: bash .github/scripts/boards/publish-copies.sh 55

      # Also when the step above failed: the index then names what was finished.
      - name: Write the index and the shared files
        id: pages
        if: ${{ !cancelled() && steps.work.outcome == 'success' }}
        run: >-
          build/boards/board-pages/bin/board-pages site
          --plan build/boards/plan.json --results build/boards/results
          --out build/boards/index --copies build/boards/copies.json

      - name: Upload the index
        id: index
        if: ${{ !cancelled() && steps.pages.outcome == 'success' }}
        timeout-minutes: 15
        env: *login
        run: node .github/scripts/boards/upload-folder.mjs

      - name: Summary
        if: ${{ !cancelled() }}
        env:
          JOB_STATUS: ${{ job.status }}
          INDEX: ${{ steps.index.outcome }}
        run: bash .github/scripts/boards/report.sh
```

`GH_TOKEN` is for the question `publish-copies.sh` puts to GitHub before each copy to publish. It
stands in the block that the two upload steps share, so no other step of the job sees it. The
index's upload does not read it; leaving it out there would mean writing the login twice.

A copy in trouble does not fail "Upload the copies"; "Summary" fails the run for it. That step has
two more time limits inside it: no copy is started after 55 minutes, and each may take 30. For the
index's upload the step's own limit is enough, because nothing that writes follows it.

### 7.4 `.github/scripts/boards/upload-folder.mjs` (new)

[How it works](#where-uploads-go-and-how-they-are-confirmed). It is an ES module without
dependencies but the client beside it, `basic-ftp-6.2.8/`: `dist/*.js` and `LICENSE.txt` as they are
in the [npm package](https://registry.npmjs.org/basic-ftp/-/basic-ftp-6.2.8.tgz), and a
`package.json` of three entries: a name, `"private": true` and the dependency
`"basic-ftp": "6.2.8"`. That file has no `type`, so that Node reads the client as CommonJS. The
script is started with `node` from the repository's root and needs Node 20.12 or later.

| It reads | |
|---|---|
| `COPY` | the repository whose copy is sent or removed; unset for the index |
| `SITE_URL`, `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD`, `FTP_PROTOCOL`, `FTP_PORT`, `FTP_TIMEOUT` | the site and the login; an empty one means the default |
| `WAITS` | the seconds before the second and the third attempt, `30 120` when unset; only tests set it |
| `build/boards/plan.json` | the folder, the records compared with, what is planned |
| `build/boards/copies/<repository>/`, or `build/boards/index/` with `build/boards/copies.json` | the prepared folder, and for the index the new list of copies |

| It leaves | |
|---|---|
| `build/boards/results/copy-<repository>.json` | for a copy, what became of it |
| exit code | 0: as planned; 1: a trouble; 2: a trouble, and the server gave no login in any attempt |

It holds the settings to the deploy action's own rules: the three secrets set; the protocol one of
`ftp`, `ftps` and `ftps-legacy`, over TLS with each of them; the port 990 for `ftps-legacy` and else
21 when empty, not 22, and 443 only with `ftps-legacy`; the timeout 90,000 ms when empty and at
least 1,000. It stops before a login when one of these fails, and also for a boards folder or a name
that breaks its rule, a name for which nothing is planned, a prepared file that is not a regular
file in one of the folder's own places, a record other than the one compared with, a copy to be
[removed](#a-removal) whose record is served and cannot be used, and a site that answers neither
`200` nor `404` for the record. The stop before such a removal, in `main`:

```js
if (planned?.action === 'remove') {
  // The record stays as well: it may only be served wrongly, and without it a later run knows no more.
  if (standing !== null && former === null) {
    throw new Stop(`The record of this copy cannot be used, so which files belong to it is not known, and nothing was deleted. The copy stays public until ${folder} is deleted on the host.`);
  }
  await remove({ settings, boards, folder, site, former });
```

### 7.5 The shell scripts, `.github/scripts/boards/`

Each is started as `bash <file>` from the repository's root, so none needs an executable bit. A
script finds `common.sh` beside itself and reads everything else relative to the working directory,
so that a test can start the committed script over a fixture. They share the work folder
`build/boards/`, which git already ignores. `git` runs under `timeout` (300 seconds), with
`http.lowSpeedLimit` 1000 and `http.lowSpeedTime` 60, `GIT_CONFIG_NOSYSTEM=1`,
`GIT_CONFIG_GLOBAL=/dev/null` and `GIT_TERMINAL_PROMPT=0`. `curl` runs with `--max-time 30` and,
towards the site, `--retry 3`.

The git credential, set by `common.sh` when `GH_TOKEN` is set, is the header `actions/checkout`
sends, for `https://github.com/` alone, given through `GIT_CONFIG_COUNT`, `GIT_CONFIG_KEY_0` and
`GIT_CONFIG_VALUE_0` so that it is in no file and no argument
([commands](research/reading-other-repositories.md#fetching-the-two-folders-byte-for-byte)).

| Script | Reads | Leaves | Fails (non-zero) when | Time (estimate) |
|---|---|---|---|---|
| `common.sh` | sourced | functions: `annotate`, `set_output`, `resolve` (as in `deploy-spaceship.yml:117-129`, letter for letter), `valid_owner`, `valid_name`, `site_get` (`SITE_URL` with or without a closing slash, unique query), `ask_github`, `plainly_public` | | |
| `check-target.sh` | `PRODUCTION_REMOTE_DIR`, `STAGING_REMOTE_DIR`, `DOCS_REMOTE_DIR` (may be empty) | output `boards_dir` | a folder rule of [the boards folder](#the-boards-folder) | a second |
| `compare.sh` | `GH_TOKEN`, `SITE_URL`, `BOARDS_DIR`, `MAX_MB`, `FIRST_PUBLISH`, `RESEND`; `board.json`; the index's and the copies' records | `plan.json`; a bare repository per fetched head in `build/boards/git/<name>`; outputs `commit`, `work` | a bad limit; an unreadable or empty list; an index's record that cannot be used; `resend` not on the list; nothing live, limit set and no `first-publish` | under a minute; 10 minutes more with a removal to confirm |
| `fetch.sh` | `GH_TOKEN`; `plan.json` | `build/boards/source/<name>/docs/…`; `plan.json` brought up to date; output `work` | a fault of its own only; a repository's is trouble `refused-file` or `fetch`, and `keep` | minutes for all copies |
| `refuse.sh <folder>` | the folder | refused names on standard output, one a line | the folder cannot be read | seconds |
| `limit.sh` | `MAX_MB`; `plan.json`; `pages.json`; the prepared folders | `plan.json` with `files`, `bytes`, `unconverted`; output `work` | a bad limit, a missing report | seconds |
| `publish-copies.sh <minutes>` | the minutes after which no copy is started; `GH_TOKEN`; `plan.json`; what the uploader reads | the result of each copy that is withheld or was stopped; starts the uploader for the others | a fault of its own only, a list of copies it cannot read among them | minutes; the first publish 10 to 20; never more than 86 |
| `report.sh` | `plan.json`, `results/`, `JOB_STATUS`, `INDEX` (unset in `prepare`) | the summary table, one `::error::` | see below | a second |

As built, `compare.sh` has two failures more, each for a record that could not be checked
([deviation 8](final-implementation.md#deviations)).

A retried fetch starts in a new, empty folder, because a failed fetch can leave objects that a later
one accepts. `fetch.sh` uses the repository `compare.sh` left when it holds the commit, asks for all
blob ids in one request, and writes with `GIT_NO_LAZY_FETCH=1 git cat-file blob`.

**`compare.sh` order:** check `MAX_MB` if set; read and check the list; check `resend`; read the
index's record; apply [the size table](#the-limit-on-size-and-the-hosts-space) for "nothing live";
read the copies' records with one `curl`; decide each repository by
[the tables](#what-becomes-of-each-copy); confirm removals; work out
[what stands](#the-records) and set `indexStale`. A site with neither an index nor a copy has no
stale index. Where nothing is asked, the plan has no repositories and an empty `live`. A copy that is
to be published over a record that was served and cannot be used gets [its trouble](#the-records)
beside the action, at the end of `decide_public`:

```bash
else
  actions[i]=publish
  # Which files stand there is then not known, so those that have left the copy cannot be deleted.
  usable="$(jq '.usable' "$records/$i.read")"
  if [[ "${statuses[i]}" == 200 && "$usable" == false ]]; then
    kinds[i]=site messages[i]="The record of this copy on the site cannot be used, so a file that has left the copy may still stand in $BOARDS_DIR${names[i]}/. To be sure, delete that folder on the host; the next run then sends the copy anew."
  fi
fi
```

**`limit.sh`** counts what the prepared folders hold. When the limit is unset or passed it turns
every `publish` into `keep`, or `none` where no copy stands, and adds a run trouble of kind `limit`.
It changes neither a `remove` nor `indexStale`, whether an index is live or not. `work` is `true`
while a `publish`, a `remove` or a stale index is left.

**`publish-copies.sh`** is [the order of the uploads](#the-order-and-one-more-question). It reads the
list before it starts anything, so that a plan it cannot read fails the step and does not pass for
one with nothing to do. The uploader's exit code is read and not passed on: 2 means no login, and
124 comes from `timeout`.

```bash
minutes="$1"

# settle <name> <result> <kind of trouble> <message>
settle() {
  annotate error "$1: $4"
  jq -n --arg name "$1" --arg result "$2" --arg kind "$3" --arg message "$4" \
    '{name: $name, result: $result, trouble: {kind: $kind, message: $message}}' > "$work/results/copy-$1.json"
}

jq -r '.repositories | map(select(.action == "publish" or .action == "remove"))
  | sort_by(.action != "remove") | .[] | [.owner, .name, .action] | @tsv' "$work/plan.json" > "$work/to-upload"
login=yes
while IFS=$'\t' read -r owner name action <&3; do
  why=
  if [[ "$login" == no ]]; then
    why="It was not started, because the FTP server gave no login. The next run takes it up."
  elif (( SECONDS >= minutes * 60 )); then
    why="It was not started, because no copy is started after $minutes minutes. The next run takes it up."
  elif [[ "$action" == publish ]] && ! plainly_public "$owner" "$name"; then
    # The comparison can be old by now, and what is sent can be read by anyone.
    why="GitHub does not show $owner/$name as public any more, so its copy is not sent. The next run decides what becomes of it."
  fi
  if [[ -n "$why" ]]; then
    settle "$name" withheld withheld "$why"
    continue
  fi
  status=0
  COPY="$name" timeout 30m node "$here/upload-folder.mjs" || status=$?
  case "$status" in
    2) login=no ;;
    124) settle "$name" failed upload "It was stopped after 30 minutes. The next run tries it again." ;;
  esac
done 3< "$work/to-upload"
```

**`report.sh`** writes a row per repository (action, result, commit, files, size, trouble), lists
the unconverted documents, and says first that an earlier step failed when `JOB_STATUS` is not
`success` on entry. It exits 1 when there is any trouble of the run or of a repository, a result
`failed` or `withheld`, a planned `publish` or `remove` without a result, an index that was not sent
(`INDEX` set and not `success`), or an earlier failure.

#### The files between the parts

`build/boards/plan.json`:

```json
{
  "commit": "<the commit of main this run works from>",
  "made": "2026-12-30T08:23:41Z",
  "pageMaker": "<tree id of board-pages>-<blob id of gradle/libs.versions.toml>",
  "boardsDir": "/spartanlaboratories.org/boards/",
  "index": "<SHA-256 of /boards/record.json as served, or null when it answered 404>",
  "indexStale": false,
  "resend": "",
  "notice": null,
  "troubles": [{ "kind": "limit", "message": "…" }],
  "repositories": [
    {
      "owner": "SpartanLaboratories", "name": "WebTools",
      "state": "public", "action": "publish",
      "record": "<SHA-256 of the copy's record as served, or null when it answered 404>",
      "branch": "master", "commit": "…", "plans": "<tree id or null>", "dashboards": "<tree id or null>",
      "files": 270, "bytes": 41234567, "unconverted": [],
      "trouble": null
    }
  ],
  "live": [ "one entry for each copy that stands, as in the index's record" ]
}
```

- `action` is `publish`, `remove`, `keep` or `none`. A copy that stands and whose repository is off
  the list has an entry here too.
- `state` is what GitHub showed: `public`, `private-or-gone`, `moved`, `blocked`, `unanswered`, or
  null when it was not asked. The summary prints it, which is how a private repository with no copy
  is named although it is no trouble.
- `index` and `record` are what the uploader compares with before it sends or deletes anything. Each
  is the hash of whatever was served, a broken record included.
- `resend` is the input as given: empty, a repository's name, or `all`.
- `live` is [what stands](#the-records), worked out by `compare.sh`; empty when nothing does.
- A trouble is `{ "kind", "message" }`. A repository's kinds: `moved`, `private`, `blocked`,
  `unanswered`, `refused-file`, `refused-name`, `fetch`, `site`; a result's: `upload`, `site`,
  `withheld`. A repository's trouble can stand beside any action: `private` and `blocked` beside
  `remove`, and `site` beside `publish` when the copy's record cannot be used.

`build/boards/pages.json`: `{ "copies": [ { "name", "files", "bytes", "unconverted": [] } ] }`.

`build/boards/results/copy-<repository>.json`:
`{ "name", "result": "published | removed | withheld | failed", "trouble": null }`.

`build/boards/copies.json`: the new list of copies for the index's record, an array of its entries.

### 7.6 `board-pages/` (new)

Package `com.spartanlaboratories.boardpages`, under `board-pages/src/main/kotlin/`.
`server/build.gradle.kts` is the model. It is not part of the Dokka aggregate. Neither its build nor
its tests read `.github`, which `.dockerignore` keeps out of the image, or `docs/`: the site's push
filter rests on the build reading only two folders there. Its fixtures are its own.

```kotlin
// board-pages: turns the listed repositories' boards and documents into the pages under /boards/
plugins {
    id("organizationpage.java-floor")
    alias(libs.plugins.kotlin.jvm)
    alias(libs.plugins.kotlin.serialization)
    application
}

application {
    mainClass.set("com.spartanlaboratories.boardpages.MainKt")
}

dependencies {
    implementation(libs.kotlinx.serialization.json)
    implementation(libs.kotlin.logging)
    implementation(libs.logback.classic)
    implementation(libs.commonmark)
    implementation(libs.commonmark.ext.gfm.tables)
    implementation(libs.commonmark.ext.autolink)
    implementation(libs.commonmark.ext.gfm.strikethrough)
    implementation(libs.commonmark.ext.task.list.items)
    implementation(libs.jsoup)

    testImplementation(platform(libs.junit.bom))
    testImplementation(libs.junit.jupiter)
    testImplementation(kotlin("test-junit5"))
    testRuntimeOnly(libs.junit.platform.launcher)
}

tasks.withType<Test>().configureEach { useJUnitPlatform() }

// One task per test set, by package; `test` runs every test.
fun registerSetTest(name: String, set: String) = tasks.register<Test>(name) {
    description = "Runs the $set tests of the page maker."
    group = "verification"
    testClassesDirs = sourceSets.test.get().output.classesDirs
    classpath = sourceSets.test.get().runtimeClasspath
    filter { includeTestsMatching("com.spartanlaboratories.testing.$set.*") }
}

registerSetTest("gatingTest", "gating")
registerSetTest("deterministicTest", "deterministic")
registerSetTest("componentTest", "component")
registerSetTest("integrationTest", "integration")
registerSetTest("nonfunctionalTest", "nonfunctional")
```

Two commands:

```
board-pages pages --plan <plan.json> --source <folder> --out <folder> --report <pages.json>
board-pages site  --plan <plan.json> --results <folder> --out <folder> --copies <copies.json>
```

- `pages` prepares `<out>/<name>/` for every `publish`. **It makes `<out>` even when it prepares
  nothing**, or packing fails on a run that only removes a copy or sends the index. A missing
  `--source` is fine when nothing is to be published.
- `site` works out [the new list of copies](#the-records), writes it to `--copies`, and writes
  `index.html` and `_site/`.
- Exit code 0 also when documents could not be converted. Anything else that goes wrong ends it with
  a message and another code.
- The same input gives the same bytes in any run: no time but the plan's `made`, listings sorted by
  name, `\n` line ends, UTF-8.

All declarations are `internal` but `main`, immutable, and used from one thread. Each carries KDoc
with `@param`, `@return` and `@throws`; those that read or write files state the format and side
effects.

| File | Declarations | Failure |
|---|---|---|
| `Main.kt` | `fun main(args: Array<String>)`; `sealed interface Command { data class Pages(plan, source, out, report: Path); data class Site(plan, results, out, copies: Path) }`; `fun command(args: List<String>): Result<Command>`; `fun run(command: Command): Result<Unit>`. Its KDoc gives the module's overview and lifecycle. | unwraps: logs, exits 2 for bad arguments, 1 for a failed command |
| `Plan.kt` | `@Serializable data class Plan(val commit, made, pageMaker, boardsDir: String, val index: String?, val indexStale: Boolean, val resend: String, val notice: String?, val troubles: List<Trouble>, val repositories: List<PlannedCopy>, val live: List<LiveCopy>)`; `PlannedCopy(val owner, name: String, val state: String?, val action: Action, val record: String?, val branch: String?, val commit: String?, val plans: String?, val dashboards: String?, val files: Int? = null, val bytes: Long? = null, val unconverted: List<String> = emptyList(), val trouble: Trouble?)`; `enum class Action` (`publish`, `remove`, `keep`, `none` on the wire); `data class Trouble(val kind, message: String)`; `fun readPlan(file: Path): Result<Plan>` | `Result` for a file that cannot be read or decoded; unknown keys fail |
| `LiveCopies.kt` | `data class LiveCopy(val owner, name: String, val branch: String?, val commit: String?, val plans: String?, val dashboards: String?, val pageMaker: String, val files: Int, val bytes: Long, val made: String?)`; `fun liveCopiesAfter(plan: Plan, results: Map<String, CopyResult>): List<LiveCopy>`; `fun writeCopies(copies: List<LiveCopy>, file: Path): Result<Unit>` | the first two pure, by the last table of [the records](#the-records); a result that does not fit the action, `published` for a removal or `removed` for an upload, throws; `Result` for the file |
| `CopyResult.kt` | `data class CopyResult(val name: String, val result: Outcome, val trouble: Trouble?)`; `enum class Outcome` (`published`, `removed`, `withheld`, `failed`), where `withheld` says that the copy was not started, so nothing of it was sent or deleted; `fun readResults(folder: Path): Result<Map<String, CopyResult>>` | a missing result is not a failure; an unreadable one is |
| `DocumentConverter.kt` | `data class Page(val body: String, val hasDiagram: Boolean)`; `fun interface LinkRewrite { fun rewrite(address: String): String }`; `class DocumentConverter(private val links: LinkRewrite) { fun convert(markdown: String): Result<Page> }`. An `img` whose rewritten address has a scheme or starts `//` becomes a link. | `Result`; a `StackOverflowError` is a failure of the document, another `VirtualMachineError` is thrown on |
| `RawHtml.kt` | `fun rawHtmlReplacements(document: Node): Map<Node, String>`: each raw node's literal cut into tags, comments and text, tags paired, the safe form of each | pure; unpaired and unlisted become escaped text |
| `GithubAnchors.kt` | `fun githubSlug(text: String): String` = lowercase, drop all but `\p{L}\p{M}\p{N}\p{Pc}`, space and `-`, spaces to `-`; `class Anchors { fun next(headingText: String): String }`, one per document | cannot fail |
| `DocumentLinks.kt` | `class DocumentLinks(owner, repository, branch, documentPath: String) : LinkRewrite`; `fun percentEncodePath(path: String): String`. A path is kept as the author wrote it; the branch is encoded part by part. | cannot fail |
| `BoardCopy.kt` | `fun withLinksScript(board: ByteArray): ByteArray`, on bytes, `</body>` in any letter case | cannot fail |
| `RepositoryPages.kt` | `data class Written(val files: Int, val bytes: Long, val unconverted: List<String>)`; `fun writeCopy(copy: PlannedCopy, made: String, source: Path, out: Path): Result<Written>` | `Result` for files; a document's failure is unwrapped here into the source-text page |
| `PageLayout.kt` | `fun page(title: String, body: String, header: String? = null, hasDiagram: Boolean = false): String`; `fun escapeHtml(text: String): String`. A document's title is its file name and repository. | cannot fail |
| `SiteFiles.kt` | `fun writeSite(copies: List<LiveCopy>, out: Path): Result<Unit>`; `fun linksScript(template: String, copies: List<LiveCopy>): String`. Both leave out a copy without a commit. | `Result` for files; throws `IllegalStateException` unless the placeholder stands exactly once |

Every link the module writes percent-encodes each part of a path, and every name in a page is
escaped.

Resources under `src/main/resources/`: `site/links.js`, `site/pages.css`, `site/theme.js`,
`site/diagrams.js`, `site/mermaid-11.17.2/{mermaid.min.js, LICENSE, package.json}` from the
[npm package](https://registry.npmjs.org/mermaid/-/mermaid-11.17.2.tgz) (`package.json` reduced to
the name and `"mermaid": "11.17.2"` as a dependency), and `logback.xml` as in `server`.

### 7.7 Build files

- `settings.gradle.kts`: after `workflow-checks`,
  `// board-pages: makes the pages of the boards publish; holds no site code` and
  `include(":board-pages")`.
- `build.gradle.kts:59`: add `":board-pages:verifyJavaFloor"`.
- `gradle/libs.versions.toml`: versions `commonmark = "0.33.0"` and `jsoup = "1.24.1"`; libraries
  `commonmark`, `commonmark-ext-gfm-tables`, `commonmark-ext-autolink`,
  `commonmark-ext-gfm-strikethrough`, `commonmark-ext-task-list-items` (group `org.commonmark`) and
  `jsoup` (`org.jsoup:jsoup`). The comment at `:33` no longer says that no module depends on the
  entries under it.
- `workflow-checks/build.gradle.kts`: declare `.github/actions` and, once it exists,
  `.github/scripts` as test inputs, like `.github/workflows`. The uploader and its client are under
  the second. The set `e2e` gets its task. Its test starts the page maker, and `test` runs that set
  as well, so for both the page maker is built first and is an input. The file's head comment says
  so.

  ```kotlin
  registerLevelTest("e2eTest", "e2e")

  // The e2e tests start the page maker as a run does, so it is built first and is one of their inputs.
  listOf("test", "e2eTest").forEach { name ->
      tasks.named<Test>(name) {
          dependsOn(":board-pages:installDist")
          inputs.dir(rootDir.resolve("board-pages/build/install/board-pages"))
              .withPathSensitivity(PathSensitivity.RELATIVE)
              .withPropertyName("pageMaker")
      }
  }
  ```

### 7.8 `.gitattributes` (new)

It names new paths only, so it changes no tracked file. Without it a checkout on Windows that
converts line endings would break the scripts and the checksums.

```
*.sh text eol=lf
*.mjs text eol=lf
.github/scripts/boards/basic-ftp-6.2.8/** -text
board-pages/src/main/resources/site/mermaid-11.17.2/** -text
board-pages/src/test/resources/** -text
```

The two folders of third-party files keep these names. GitHub reads no `package.json` under a folder
called `vendor`, `third-party` or `external`
([GitHub docs](https://docs.github.com/en/code-security/supply-chain-security/understanding-your-software-supply-chain/troubleshooting-the-dependency-graph)),
and could then raise no advisory.

### 7.9 `docs/index.html`

After the first publish, one line in the list: `<li><a href="/boards/">Boards of every
repository</a></li>`.

## 8. Documentation impact

**Levels touched.** Level 1: KDoc in `board-pages` (contracts of every `internal` declaration; file
formats and side effects of those that read or write; the module's overview on `fun main`), line
comments on the raw HTML list, the anchor expression, the rules of `links.js` and the two rules of
the uploader, and head comments in the workflow, the action and the scripts (what each reads and
leaves). Level 2: none, `board-pages` is not in the Dokka aggregate. Level 3: `CLAUDE.md`,
`docs/DEPLOYMENT.md`, `README.md`, `CHANGELOG.md`. Level 4: the state boards gain this system; they
are brought up to date apart from this change.

`README.md` needs an update in this change.

### `CLAUDE.md`

The opening paragraph's list of modules gains `board-pages` (pages of the boards publish). Rules 1
and 2 say "outside what rule 10 exempts" where they say "outside `docs/`". Rule 10 becomes:

> 10. Two things are published straight to the live site, with no staging and no approval, so the
>     boards stay current: files under `docs/`, by a push to `main` that changes them; and
>     everything under `/boards/` on the site, which the boards workflow writes there by itself: the
>     copies of the listed repositories' committed boards and documents, and its own pages for them.
>     Rules 1, 2, 3, 5 and 9 do not apply to those two publications. The exemption covers `docs/`
>     and `/boards/` and nothing else: every other change, including the rest of a push that also
>     changes `docs/`, keeps the full path. A change to the boards workflow or the page maker lands
>     like any other code, and takes effect on `/boards/` with its next run.

### `docs/DEPLOYMENT.md`

- Rules 1 and 2 as above. Rule 10 gets the bold title "**`docs/` and `/boards/` go live directly.**"
  and the same content.
- A section **"Boards workflow"** beside "Documents workflow": what it does and when; its two jobs;
  what is refused; when a copy goes or stays; what confirms an upload; that every standing trouble
  fails every run.
- "Deploy mechanism": the boards have an uploader of their own, which writes by absolute paths under
  the boards folder and nowhere else, and why; the site, staging and the documents keep the action.
  "Hosting": a table row
  `Boards | /spartanlaboratories.org/boards | https://spartanlaboratories.org/boards/`.
- The list on folders inside the production folder: production deploys must not wipe the boards
  either; never point the staging folder at them; the boards keep `record.json` files and no sync
  record; `boards` joins `OrganizationPage` and `staging` among the names the site's build output
  must never hold at its top level.
- The paragraph on `workflow-checks`: `board-pages` and the new tests.
- The sentences at `:99-103`: a push that changes `docs/plans/` or `docs/dashboards/` now starts the
  boards publish beside the documents publish.
- "Secrets and variables": the boards workflow uses the three secrets; `SPACESHIP_BOARDS_MAX_MB`.
- "Operating it":
  - setting the limit and starting the first publish; what a start without the limit shows;
  - the call that starts the workflow after a landing elsewhere, and the permission it needs;
  - which copies are live, and from which commit: `/boards/record.json`;
  - sending one copy again whole, or everything (`resend`), when something was changed or deleted on
    the host by hand;
  - each trouble the summary can name and what puts it right: correcting the list for a moved
    repository; mending a refused file in its own repository; a list in a new format (teach
    `compare.sh` to read it); a lost or broken record of the index (start with `first-publish`; the
    copy of a repository that left the list in the meantime then has to be deleted on the host by
    hand); files the site does not serve as sent (each run sends them again; when that does not
    help, the host is asked why); and those of [the words below](#these-passages-word-for-word);
  - starting the workflow again rather than re-running failed jobs of an old run;
  - timed runs: some are late or missing, GitHub switches them off after 60 days without activity in
    the repository, and only one account hears of a failed one (the workflow's creator, or whoever
    last changed the `cron` line).

#### These passages word for word

They say what a run does when the time, the login, the limit or a record holds something back. Under
"Boards workflow", the second of its two jobs:

> - **Upload and report** runs only when there is something to send or to delete. Removals go first,
>   then the copies one after another, then the index. Before each copy it asks GitHub once more, and
>   sends nothing of a repository that is no longer plainly public. Only changed files are sent. No
>   copy is started once the uploads have run for 55 minutes, or after the server gave no login: the
>   next run takes up those that are left.

Under "Operating the boards":

> - **Seeing what would be published:** a start with `first-publish` while the limit is not set reads,
>   converts and counts everything, sends no copy, and fails with the figures. On a fresh site it
>   sends nothing at all. After a first publish that was cut off, it still removes the copies that
>   have to go and sends the index that names the finished ones; when no copy is left to send, it
>   passes.

In the table of what the summary can name:

> | Trouble | What to do |
> |---|---|
> | The limit is not set, or passed | Set or raise `SPACESHIP_BOARDS_MAX_MB`, with the host's space in mind. Until then no copy is sent; removals and the index go ahead. |
> | A copy was withheld: it was not started | Nothing: the next run takes it up, or decides what becomes of it. |
> | The record of a copy cannot be used | A copy that stays is sent again whole, but a file that had left it may still stand in its folder. To be sure, delete the folder on the host; the next run sends the copy anew. A copy that was to be removed still stands, and is public, until its folder is deleted on the host. |
> | The record of the index could not be checked | Nothing at first: the next run checks again. The check itself broke off, which says nothing about the record, so there is no reason to begin it anew. |
> | The record of a copy could not be checked | Nothing at first: the next run checks again. The check itself broke off, which says nothing about the copy, so leave its folder on the host alone. |
> | A copy's folder cannot be removed | Something stands in it that its record does not name, such as a file put there by hand. Delete it on the host. |
> | An upload failed | The next run finishes it. If it fails again, the message names the step and the server's answer. One that is stopped after 30 minutes each time needs a higher limit, in `publish-copies.sh` and in the workflow. |

The paragraph on the tests of the boards:

> For the boards the same module runs each script, as committed, against stand-ins for GitHub, the
> site and the FTP server, and carries out whole runs of the workflow, the page maker included. It
> holds the workflow's file to what only it says: its triggers, its queue, and that only the two
> upload steps see the login. The module `board-pages` holds the tests of the pages, some of them in
> Chrome.

### `README.md`

- "Modules": a row `board-pages` (Kotlin/JVM application: makes the pages of the boards publish, with
  their scripts and styles; the site's build output holds nothing of it). The `workflow-checks` row
  also names the boards workflow: its scripts, its uploader and whole runs of it.
- The paragraph on `build-logic/`: "the three modules that build for the JVM" becomes four.
- "Common tasks": a line `./gradlew :board-pages:test`; the comment on `:workflow-checks:test` also
  covers the boards workflow; the one on `verifyJavaFloor` says four. The API reference stays that
  of three modules, here and under "Documentation", because `board-pages` is not in it.
- "Deployment: staging, then production": two exemptions, files under `docs/` and everything under
  `/boards/` on the site. After the paragraph on the documents publish, one on the boards workflow:
  what it puts under `/boards/`, its four ways of starting, no staging and no approval, and that
  `/boards/record.json` names the commit of each copy.
- "One-time setup": the boards publish uses the three secrets too; the variables table gains
  `SPACESHIP_BOARDS_MAX_MB` (the size limit in MB; no default: without it no copy is sent).
- "Documentation": the address https://spartanlaboratories.org/boards/, which answers from the first
  publish on.

### `CHANGELOG.md`, `[Unreleased]`

- Added: the boards publish, `OrganizationPage Boards Publish`: what it publishes at
  https://spartanlaboratories.org/boards/, with no staging and no approval, its four ways of
  starting, and that it uploads nothing until `SPACESHIP_BOARDS_MAX_MB` is set and the first publish
  is started by hand.
- Added: the module `board-pages`, and the tests of the boards workflow in `workflow-checks`. The
  entry on the Java floor, unreleased as well, names `board-pages` too.
- Changed: the site deployment and the documents publish read the folder defaults from one place,
  `.github/actions/site-folders`.

## 9. Test plan

`uat` gets no committed tests: what only the live site can show is looked at [after the
landing](#after-the-landing).

### What is run

Only what exercises the change:

```bash
./gradlew :board-pages:check :workflow-checks:check
./gradlew :server:integrationTest --tests '*ApiReferenceServingTest'   # it reads publish-docs.yml
./gradlew assemble verifyJavaFloor :server:buildFatJar dokkaGeneratePublicationHtml
```

The third line proves the untouched modules by compiling them and building what they publish; their
test suites are not part of these checks.

### `board-pages`

JUnit 5, under `board-pages/src/test/kotlin/com/spartanlaboratories/testing/<set>/boardpages/`.

| Set | Class | Holds |
|---|---|---|
| gating | `MermaidFileTest` | the committed file's SHA-256, the version in its folder's name and in `package.json`, the licence beside it |
| gating | `PageSafetyTest` | `diagrams.js` sets `securityLevel: 'strict'` and names all eight entries of `secure`, and renders under `mermaidDiagram-`; a written page carries the policy, first in its head, word for word |
| deterministic | `GithubAnchorsTest` | the anchor rule; repeats counting on until free; a heading that already ends in `-1` |
| deterministic | `DocumentLinksTest` | one case per row of the address table, `//host`, a `..` above the root, dot repositories and percent-encoding included |
| deterministic | `BoardCopyTest` | the line at the last `</body>`, at the end without one; taking it out gives the same bytes |
| deterministic | `LiveCopiesTest` | one case per result of each row of the last table of [the records](#the-records), a removal that was `withheld` among them; the entry after an upload equals the one a later run reads from the copy's own record |
| component | `DocumentConverterTest` | tables, task lists, autolinks, code, a Mermaid block kept whole, relative links kept, a failing document |
| component | `RawHtmlTest` | paired tags pass, unpaired and unlisted ones show as text, comments go, no script address survives |
| integration | `RepositoryPagesTest` | a small committed repository to its whole folder: which files, which pages, "Source on GitHub" with `?plain=1`, the same bytes twice; `<out>` made with nothing to prepare |
| integration | `SiteFilesTest` | index, shared files, the new list of copies, `links.js` with its list; a copy without a commit is in the new list and named nowhere else; no copy's folder in the output |
| integration | `DiagramPageTest` | in Chrome: which of a committed set of diagrams are drawn |
| integration | `LinksScriptTest` | in Chrome: both rules, the exceptions (`?plain=1` among them), links added or changed after load |
| nonfunctional | `HostileDocumentsTest` | robustness: deeply nested input and a 700 kB document, each within a time limit, because one document must not hold up a run |

- `DiagramPageTest` converts one committed document: a nested `subgraph`, `<br/>`, text outside
  ASCII, `<name>`, sequence notes and blocks, a semicolon in a message, a state and a class diagram,
  one that must fail and shows its source and note, one under a heading "Diagram 0" whose heading
  must still be on the page after drawing, and one that asks for `dompurifyConfig` to forbid `b` and
  must keep the `b` in its label.
- Chrome is started by `testing/support/boardpages/Chrome.kt` against the JDK's `HttpServer` on the
  loopback address, and the test reads `data-state` from what it prints:

  ```bash
  google-chrome --headless=new --no-sandbox --disable-gpu --no-proxy-server --no-first-run \
    --disable-extensions --user-data-dir=<temp> --virtual-time-budget=20000 --timeout=30000 \
    --dump-dom <address>
  ```

  When Chrome is missing the tests fail where `CI` is set and are skipped elsewhere.

### `workflow-checks`

The module keeps its test library, `kotlin.test` on JUnit 4; moving it to JUnit 5 is #37.

**Support** (`testing/support/workflows/`): `ScriptRunner` starts a committed script by its absolute
path in a temporary folder, with the variables it needs, a limit of 60 seconds and a folder of
stand-in executables first on `PATH`, and returns exit code, output and the files left for
`GITHUB_OUTPUT` and the step summary. Its `runBody(body, folder, variables)` does the same for the
body of a step, as the runner does: `bash -e <file>` in the job's folder. The existing tests keep
their own runners (#40). Tests that need `bash`, `jq` or `node` are skipped where one is missing, and
fail where `CI` is set.

`BoardsWorkflow` reads `publish-boards.yml` as text, by its own layout: the jobs, their steps, and of
a step its `run:` body as the runner writes it into a file, its `env:`, an alias followed to its
anchor, and its `with:`. `BoardsWorkflowTest` and [the whole runs](#whole-runs) both read the file
through it.

- **The site** is the JDK's `HttpServer` on the loopback address, and `SITE_URL` points at it, so
  the scripts' own `curl` options, the parallel requests and the redirects are what is tried. That
  server sends `Content-Length` for `HEAD` only when the handler sets it.
- **The FTP server** is `FtpsStandIn.kt`, about a hundred lines on the JDK alone: sign-in and data
  over TLS with a key that `keytool` makes at the start, over a temporary folder that the site's
  server serves as well. It keeps every command it is sent, and a test tells it which one to refuse
  or where to cut the connection.
- **`curl`** is a stand-in that answers for `api.github.com` and `github.com` alone, from a table
  (status, headers, body), logs what it was asked and hands every other call to the real one.
- **`node`** is the real one in the test of the uploader and in the whole runs. In the test of
  `publish-copies.sh` it is a stand-in that logs the copy it was started for, and takes as long and
  ends as the test says.
- **`sleep`** returns at once and logs.
- **`git`** passes on to the real one with `-c url.<fixtures>.insteadOf=https://github.com/`, where
  the fixtures are local bare repositories addressed as `file://`, with `uploadpack.allowFilter` and
  `uploadpack.allowAnySHA1InWant`.
- A test of `compare.sh` runs in a temporary git repository that holds a `board.json`, a
  `board-pages` folder and a version catalogue.

**Gating** (`testing/gating/workflows/`):

| Class | Holds |
|---|---|
| `BoardsWorkflowTest` | the three triggers, the cron line, the path filter; no `environment`; every job limited to `main` directly or through `needs`; `ubuntu-24.04` and `timeout-minutes` on both jobs and both upload steps; `contents: read` and nothing more; the four lines of the concurrency block at the level of the workflow; no `${{` inside a `run:` body; the FTP secrets in the `env:` of the two upload steps and nowhere else; `GH_TOKEN` in the same block, `github.token` three times in the whole file, and no job with an `env:` of its own; "Upload the copies" runs `publish-copies.sh 55`, and these 55 minutes with the 30 of the script's `timeout 30m` end at least four minutes before the step's limit; the limits of both upload steps together stay below the job's; no use of the deploy action; every script named exists |
| `BoardsCopiedRulesTest` | `refuse.sh` holds the same refusal list as `publish-docs.yml`, and `common.sh` the same `resolve` as `deploy-spaceship.yml`; each quoted folder default stands exactly once under `.github/` |
| `UploadClientTest` | the SHA-256 of every file of the committed FTP client, its version in the folder's name and in `package.json`, its licence beside it |

**Integration** (`testing/integration/workflows/boards/`):

| Class | Cases |
|---|---|
| `CheckTargetScriptTest` | the table below |
| `CompareScriptTest` | one per row of the state table and of the size table, the three rounds and the control repository, each answer for the index's record and for a copy's, a copy whose record is not complete, one whose record cannot be used (published, with the trouble that names its folder), an index behind the copies' records, a copy known only from the index's record, `resend`, a list with entries in both places and others under `notShown`, an empty list, each way of being unreadable (another format among them), two equal names, each refused name |
| `FetchScriptTest` | a plain repository byte for byte (with attributes that would change bytes on a checkout), an empty one, one without the folders, equal trees under a new head, a symbolic link, a submodule, a Git LFS stand-in, each kind of refused name, a file of the refusal list |
| `LimitScriptTest` | not set, not a number, enough, exceeded; a first publish and a later one; removals and a stale index going ahead, with an index live and with none; a site without a copy, where nothing is left to do |
| `PublishCopiesScriptTest` | started with `55`, as the workflow starts it: removals first; one failure does not stop the rest; a repository made private, moved or not answered for since the comparison is withheld and not uploaded; a removal asks GitHub nothing; no login for one copy, and each one behind it is withheld by name; one stopped after 30 minutes is `failed` by name, and the next is started; the 55 minutes over after the first of three copies, so the other two are withheld by name and GitHub is not asked about them; a list that cannot be read ends the script with a failure and starts nothing; nothing to do |
| `ReportScriptTest` | every row of the state table; each result, and a planned copy without one; an index not sent; which fail the run; text from outside escaped |

The 55 minutes are tried without waiting for them. bash counts `SECONDS` on from the value its
environment gives it, so the test starts the script with `SECONDS=3297`, three seconds before the
55 minutes are over, and the stand-in for the first upload takes four.

**`UploadFolderTest`**, in the same package, starts the committed uploader with `node` against the
two stand-in servers. After each case it compares every file outside the uploaded folder with its
state before, holds the commands sent to `AUTH`, `USER`, `PASS`, `PBSZ`, `PROT`, `FEAT`, `TYPE`,
`STRU`, `OPTS`, `EPSV`, `PASV`, `STOR`, `MKD`, `DELE`, `RMD`, `RNFR`, `RNTO` and `QUIT`, and holds
every path in them to the folder. The waits are set to nothing. Its cases:

| Group | Cases |
|---|---|
| ordinary | a first publish; the same again, which sends the record alone; one changed file; sent again whole; a removal; a removal of what is gone, without a login; the index, with the copies untouched |
| changes of shape | a file that becomes a folder and the reverse; a folder that leaves beside one whose name begins alike; a dot file; a file of no bytes; names with a space, `#` and `%` |
| a step refused, once and lasting | the login; making the boards folder, the copy's folder and a folder in it; the record; its rename; a file; deleting a file and a folder; the next ordinary run then makes the copy whole |
| a connection cut | at the record, at a file, at a deletion; the next run makes the copy whole, also when its source went back to the version before in between |
| the site | a folder that is not the one at the address; a file served with another size; a file that left and is still served; what stands in a folder to be removed without being in its record, which is named and keeps the folder; no answer |
| the record served | another than the run compared with; one where the run saw none; no JSON; one that lists a path outside the folder. Over each of the last two an upload sends everything. A removal sends no command, leaves the folder as it is and fails with its message, and counts as `removed` once the folder is gone |
| settings | each rule of the deploy action; a boards folder that breaks its rule; a name that breaks its rule; nothing planned for the copy; a prepared symbolic link |

Folders for `CheckTargetScriptTest`, production as the live variable has it
(`/../../spartanlaboratories.org/`) unless the row says otherwise:

| Staging | Documents | Result |
|---|---|---|
| `/spartanlaboratories.org/staging` | not set | `/spartanlaboratories.org/boards/` |
| `/spartanlaboratories.org/staging` | `/spartanlaboratories.org/OrganizationPage/docs` | the same |
| `/spartanlaboratories.org/boards-staging` | not set | the same: a name that begins alike is another folder |
| `/spartanlaboratories.org/boards`, `/spartanlaboratories.org/x/../boards//` | not set | refused: staging is the boards folder |
| `/spartanlaboratories.org/boards/staging` | not set | refused: staging inside it |
| `/spartanlaboratories.org`, `/` | not set | refused: staging contains it |
| `/spartanlaboratories.org/staging` | `/spartanlaboratories.org/boards`, `…/boards/docs`, `/spartanlaboratories.org` | refused, the same three ways |
| any, production `/`, `//`, `/..` or `/spartanlaboratories.org/..` | not set | refused: production is the root |

The existing `DeployPushFilterTest`, both `StagingTargetCheckTest` classes and `StagingMarkingTest`
run unchanged over the edited deploy workflow.

#### Whole runs

**End to end** (`testing/e2e/workflows/boards/`): `BoardsRunTest` carries out the workflow four times,
over the same stand-ins for GitHub, the site and the FTP server, with the real uploader and the real
page maker. No part gets a file made for the test in place of what the part before it left.

| Start | What it shows |
|---|---|
| the first, with `first-publish`, of two repositories, one listed under `repositories` and one under an organization; a document of one holds a table, a diagram and a link to a board of the other | both jobs pass; the pages, the index, the shared files and the records stand on the site, each copy's record complete and the index naming both commits |
| the same once more | the first job finds nothing to do, `publish` is not started, and the FTP server is sent no command |
| one repository changed, the other off the list | what changed is sent and what left is gone, the other copy with its folder is gone, and the index names one copy |
| the same once more | nothing to do, as in the second |

After each start every file outside the boards folder is as it was before. As built, the class has a
second case, of two starts, for what goes wrong in a run
([deviation 9](final-implementation.md#deviations)).

`BoardsRun` in the support folder carries out what the workflow's file says, so that a name or a path
that is changed in one place only breaks a run:

- The jobs run one after the other, each in a new, empty folder, and `publish` only when its `if:`
  holds.
- A step's `run:` body is started as written, with the `env:` of the workflow, the job and the step.
  After a step that failed, only a step whose `if:` holds `!cancelled()` is started.
- An `if:` is read as terms joined by `&&`: `!cancelled()`, `<name> == '<text>'` and
  `<name> != '<text>'`.
- A `${{ … }}` is read as one of `vars.<name>`, also with `|| '<default>'`, `secrets.<name>`,
  `inputs.<name>`, `github.ref`, `github.token`, `job.status`, `steps.<id>.outputs.<name>`,
  `steps.<id>.outcome` and `needs.prepare.outputs.<name>`. An output that no step set is empty.
- Six actions are known. The checkout is a clone of a small repository that stands for `main`: the
  committed `.github`, the list, a `board-pages` folder and a version catalogue for the page maker's
  id, and a `gradlew` that answers `:board-pages:installDist` by copying the page maker that Gradle
  built before the test. `site-folders` hands back the folders it is given. The two artifact actions
  copy the file. The two set-up actions do nothing.
- Any other expression, condition or action fails the test, so that the test cannot pass over a part
  of the workflow it does not know.

Besides what the file says, a run is given `vars` (production folder `/site`, staging folder
`/site/staging`, the site's address, a limit of 50 and the FTP port), `secrets` for the stand-in's
login, the inputs of the start, `WAITS="0 0"`, and `JAVA_HOME` from the JVM the test runs on.

### Changes that must each fail a named test

| Change | Caught by |
|---|---|
| following redirects in the question to GitHub | `CompareScriptTest` |
| reading `403` as gone | `CompareScriptTest` |
| one round instead of three | `CompareScriptTest` |
| leaving out the control repository | `CompareScriptTest` |
| reading a broken index's record as "nothing is live" | `CompareScriptTest` |
| reading a copy's record that is not complete as a finished copy | `CompareScriptTest` |
| believing the index's record where a copy's own says otherwise | `CompareScriptTest` |
| letting an unset limit pass | `LimitScriptTest` |
| reading only `repositories` from the list | `CompareScriptTest` |
| accepting any format of the list | `CompareScriptTest` |
| dropping the name check | `CompareScriptTest`, `UploadFolderTest` |
| entering the copy's folder and sending by a relative path | `UploadFolderTest` |
| accepting every path as the folder's own | `UploadFolderTest` |
| sending files before the site has served the first record | `UploadFolderTest` |
| keeping the former hashes in the record that is not complete | `UploadFolderTest` |
| leaving departed files out of the record that is not complete | `UploadFolderTest` |
| writing the complete record before the look at the site | `UploadFolderTest` |
| dropping the look at files that left | `UploadFolderTest` |
| dropping the comparison with the record the run compared with | `UploadFolderTest` |
| going on to the next copy after no login was given | `PublishCopiesScriptTest` |
| dropping the last question to GitHub | `PublishCopiesScriptTest` |
| starting a copy once the 55 minutes are over | `PublishCopiesScriptTest` |
| leaving a copy that was not started, or was stopped, without a result | `PublishCopiesScriptTest` |
| going on when the list of copies cannot be read | `PublishCopiesScriptTest` |
| giving the copies as much time as their step has | `BoardsWorkflowTest` |
| giving a whole job the token | `BoardsWorkflowTest` |
| holding back a removal or the index together with the copies | `LimitScriptTest` |
| deleting the record of a copy to be removed when that record cannot be used | `UploadFolderTest` |
| sending a copy over such a record without saying what may be left | `CompareScriptTest` |
| going on with half of the page maker's id | `CompareScriptTest` |
| taking a check of a record that itself failed for a record that cannot be used | `CompareScriptTest` |
| going on naming a copy whose removal was not started | `LiveCopiesTest` |
| leaving a failed first upload out of the list of copies | `LiveCopiesTest` |
| naming a copy without a commit in the index | `SiteFilesTest` |
| accepting a symbolic link | `FetchScriptTest` |
| accepting a Git LFS stand-in | `FetchScriptTest` |
| letting an unpaired raw tag through | `RawHtmlTest` |
| dropping `dompurifyConfig` from `secure` | `PageSafetyTest` (no drawing shows it: Mermaid 11.17.2 deletes a diagram's `dompurifyConfig` by itself) |
| rendering under `diagram-<number>` | `DiagramPageTest`, `PageSafetyTest` |
| an anchor counter that stops at the first repeat | `GithubAnchorsTest` |
| "Source on GitHub" without `?plain=1` | `RepositoryPagesTest` |
| `links.js` rewriting only once, at load | `LinksScriptTest` |
| writing `${{ … }}` into a `run:` body | `BoardsWorkflowTest` |
| leaving an input or the limit out of what `compare.sh` is given | `BoardsWorkflowTest` |
| renaming a key of `plan.json`, a file or an output of a step in one place only | `BoardsRunTest` |
| renaming a key of a trouble where one script writes it: `compare.sh`, `fetch.sh` or `publish-copies.sh` | `BoardsRunTest` |

### What cannot be automated

The host's handling of `plan.md/` and dot folders, its FTP server (a rename over a file that stands
there, its certificate), the duration of the first publish, the lateness of timed runs, and how the
pages look on a phone. A passing diagram test shows that diagrams draw, not that they look as
before; a Mermaid version change is also looked at by eye.

### After the landing

The landing itself uploads nothing under `/boards/`. In this order, each result written on #130 with
links to the runs:

1. **Staging run of the landing.** The staging site is unchanged. Both target checks hand on the
   same folders as in the run before.
2. **The documents publish** runs with the landing and passes;
   `/OrganizationPage/docs/publish-info.json` names the commit.
3. **The boards workflow** starts by its push filter, ends in its first job, passes with its notice,
   and `/boards/` still answers `404`. A timed run appears within the day.
4. **A rehearsal:** started by hand with `first-publish` and no limit set, it fails with the figures
   and sends nothing. The figures are near those of the copies as last prepared, 229 MB, and about
   1,393 files (an estimate), and grow with the boards.
5. **The first publish:** `SPACESHIP_BOARDS_MAX_MB` set, the workflow started at once by hand with
   `first-publish`. Until that start, every timed run fails and says how to begin.
6. **The live site:** for every copy, the commit in `/boards/record.json` is the head of its default
   branch or an ancestor with the same two folders; its boards open; one document with tables, one
   with a diagram, one link between repositories and one to code work; a document's address without
   its slash answers `301`, then `200` as `text/html`; a page under `/boards/.dashboards/` answers
   `200`; light and dark, desktop and phone width.
7. **A second start** ends quickly and sends nothing. Note how long it, the first publish and the
   largest copy took, against the time limits, and what the log says of the server's certificate.
8. **The link on the documents page** lands after that, by itself, as a change under `docs/`.

Refused files and private repositories are proven by the committed tests, not tried on the live
site.

## 10. Risks and edge cases

| Risk | What limits it |
|---|---|
| A standing trouble (moved, blocked, refused file, no answer) fails every run, up to about 48 a day and more with starts after landings (estimate), and each sends a notice. | Each names what puts it right. |
| The server refuses a step or breaks the connection, for once or for good. | Every command names its target under `/boards/`, so nothing else on the account is reached. The copy's record says what is uncertain, the attempts that follow or the next run finish it, and a lasting refusal fails every run by name. |
| The FTP client is third-party code held in this repository. | It is committed unchanged with a tested checksum, depends on nothing, and is named in a `package.json`, so that advisories against it are raised. |
| The server's certificate is not checked, so somebody who can redirect the runner's connection could read the login. The three uploads that exist have the same gap. | The log says whether a check would pass. Checking it belongs to all uploads at once. |
| A copy stands for a repository that left the list before any index named it: its first upload broke off together with the index. | It is named nowhere, and has to be deleted on the host by hand. |
| Something stands in a copy's folder that its record does not name, a file put there by hand for instance. It keeps the folder from being removed. | The run fails and says so until it is deleted on the host. |
| A copy's record cannot be used: a hand changed it, or a change to its form no longer reads it. | A copy that stays is sent again whole, and one failed run names its folder, where a file that had left may still stand. A copy that has to go stays public, and every run fails and names its folder, until that is deleted on the host. Nothing is deleted there by guess. |
| The uploads take longer than their time. | No copy is started after 55 minutes and one is stopped after 30, the run fails and names each, and the next run takes up what is left. |
| Maven Central refusing a download stops a run that has something to do, a removal included. | The next run tries again; the build cache usually holds what is needed. |
| Timed runs come late or not at all; a caller never calls. | Every run reads the present state. |
| Pages of the first publish stand without their shared files until the index is sent, last of all. | Minutes. |
| A returning reader's browser keeps an older `links.js`, `pages.css` or `diagrams.js` for a while: the host sends no `Cache-Control`, and a version in the address would change every page. | The shared files stay compatible with older pages. |
| A link to a board that landed after the last run, or in a copy held back, leads to a missing page. | The next good run. |
| Every board runs its own scripts on the site's own origin, as this repository's already do. | The site has no login, and every listed repository is the organization's own. |
| A Chrome that does not start on the runner fails the site's own build. | The runner image carries it. |
| A production approval left waiting for this landing holds up later ones (#93); the `web` module builds only where Yarn can fetch its packages. | Approve or reject the run. |
| A run that waited while the workflow file changed runs the old file with the new scripts and may fail. | The next run is whole again. |
| A new format of the org work board's data stops every run, with nothing changed on the site, until `compare.sh` knows it. | In the 83 states of that data on record the format changed once, without moving the list, and the list never lost an entry. |
| A change to the version catalogue changes the page maker's id, so every copy is made again once. | Only files that differ are sent. |
| A listed name differs from GitHub's spelling only in letter case. | The folder follows the list. |
| Somebody changes or deletes a file of a copy on the host by hand. Its record still calls it finished, so an ordinary run does not see it. | `resend` sends the copy again whole. |
| The locked-install design (#12), when built, adds rules for every job that runs Gradle and every Gradle build file. | Whichever lands second takes in `prepare` and `board-pages`. |

Time estimates for the first publish: 10 to 20 minutes of uploading, and 3 to 5 minutes for the
largest copy ([research](research/uploading-many-sets.md#the-first-upload)).

**Cross-repository impact.** Nothing is added to or changed in another repository. Their boards are
published as committed. A listed repository that commits a refused file, a symbolic link or a Git
LFS file under the two folders stops its own copy from being refreshed.

## 11. Version control

**Branch:** `feat/issue-130-publish-repository-boards`.

- One `feat:` unit: the workflow and its parts, `board-pages`, the tests, the shared folder
  defaults, both widened documents, `README.md`, `CHANGELOG.md`, and this folder's documents. The
  workflow, the documents and the shared defaults land together.
- One `docs:` unit of its own, after the first publish: the link on `docs/index.html`.
- How each of the two refers to #130 is set when it lands. Nothing in the change depends on it: the
  first publish, the observations after it and the link come after the first landing either way.

Keep out of both: `kotlin-js-store/`, everything under `docs/plans/.live/`, and work-board files
that are updated separately. Commit messages end with the attribution trailer the repository's
guidelines set.

## 12. Interfaces with sibling units

None: this is the only unit.

What the outside may rely on:

- **The call that starts the workflow:** `workflow_dispatch` on `publish-boards.yml`, ref `main`, no
  inputs needed.
- **The addresses** under `/boards/`: `/boards/`, `/boards/<repository>/` and
  `/boards/<repository>/docs/…`, a document at its path followed by `/`.

What the workflow relies on: the format of the org work board's data, `org-work-board/2`, with
`owner` and `name` of each entry under `repositories` and `organizations[].repositories`.

## 13. Sequencing and follow-ups

1. S1 to S8, then `README.md` and `CHANGELOG.md`.
2. The `feat:` unit lands; observations 1 to 4.
3. The limit is set and the first publish started; observations 5 to 7.
4. The `docs:` unit with the link on the documents page lands; observation 8.

What this change leaves to others is in [`consequences.md`](consequences.md#follow-ups).

## 14. Considerations

None.
