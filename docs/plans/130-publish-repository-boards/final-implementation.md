# Final implementation: the boards publish

**Covers:** [SpartanLaboratories/OrganizationPage#130](https://github.com/SpartanLaboratories/OrganizationPage/issues/130),
"Publish every repository's committed dashboards on the website".
**Plan:** [`plan.md`](plan.md). **What it leaves behind:** [`consequences.md`](consequences.md).
**Baseline:** `main` at `c0cc5dc`. **Version:** no bump; no published artifact changes.

## What was built

- **The workflow**, `.github/workflows/publish-boards.yml`, as
  [planned](plan.md#73-githubworkflowspublish-boardsyml-new). It starts twice an hour, on a push to `main` that changes
  this repository's own two folders or the page maker, through the API and by hand. Its first job compares, fetches and
  makes the pages, and does not see the FTP login. The second uploads, removes and reports.
- **One place for the site's folders**, `.github/actions/site-folders`, as
  [planned](plan.md#71-githubactionssite-foldersactionyml-new). The site deployment and the documents publish
  [read theirs from it](plan.md#72-deploy-spaceshipyml-and-publish-docsyml); nothing else that runs in them changed.
- **The decisions of a run**, eight shell scripts in `.github/scripts/boards/`, as
  [planned](plan.md#75-the-shell-scripts-githubscriptsboards), with [deviations](#deviations) 2, 3, 4 and 8.
- **The uploader**, `upload-folder.mjs` in the same folder, as
  [planned](plan.md#74-githubscriptsboardsupload-foldermjs-new), with deviations 6 and 10. Its FTP client, `basic-ftp`
  6.2.8, is committed beside it.
- **The page maker**, the module `board-pages`, as [planned](plan.md#76-board-pages-new), with deviation 1. It turns
  documents into pages and boards into copies with one line added, and makes each repository's own page, the index and
  the files all pages share, the committed Mermaid 11.17.2 among them.
- **The tests**, as [planned](plan.md#9-test-plan), with deviations 5, 7 and 9: 231 new ones, 71 in `board-pages` and
  160 in `workflow-checks`.
- **The documents**, as [planned](plan.md#8-documentation-impact), among them rule 10 in `CLAUDE.md` and in
  `docs/DEPLOYMENT.md`, which also says how the workflow works and is operated.
- **Not changed.** `.github/actions/spaceship-deploy`, `ci.yml`, `docs/index.html`, and everything under `shared/`,
  `server/` and `web/`.

The landing itself puts nothing under `/boards/`. The first publish is started by hand
([what follows it](consequences.md#follow-ups)).

## Acceptance

The requirements hold as far as the tests and the measurements below show. What only the live site can show is looked at
[after the landing](plan.md#after-the-landing).

| [Requirement](plan.md#2-requirements) | State |
|---|---|
| 1. The copies | `RepositoryPagesTest` holds what a copy is made of, `FetchScriptTest` that files arrive byte for byte, and `BoardsRunTest` where they stand on the site. `/OrganizationPage/docs/` is not touched |
| 2. The list | `CompareScriptTest`: both places of the list are read, a repository added is published, one taken off is removed, and an empty or unreadable list ends the run with nothing changed |
| 3. Documents | `DocumentConverterTest` and `DiagramPageTest`. Every document of the listed repositories converts |
| 4. Links | `LinksScriptTest`, in Chrome |
| 5. The index | `SiteFilesTest` |
| 6. No staging and no approval | The workflow declares no environment (`BoardsWorkflowTest`). Rule 10 is widened to `/boards/` and no further, in both documents |
| 7. When a copy goes or stays | `CompareScriptTest`, a case for each row of [the plan's table](plan.md#what-becomes-of-each-copy) |
| 8. Refused files | `FetchScriptTest`: a refused file or a Git LFS stand-in holds back its own repository and is named, and another repository goes on |
| 9. Two repositories with the same name | `CompareScriptTest`: both are named, and a copy that stands stays |
| 10. Staying current | The four ways to start are there, runs queue, and one with nothing to do ends in its first job. That a landing in another repository starts it is [still to be set up](consequences.md#follow-ups) |
| 11. Size | `CompareScriptTest` for the first publish, `LimitScriptTest` for the limit |
| 12. Safety of the upload | `UploadFolderTest` compares everything outside the copy's folder after each case, whatever the server refuses or breaks off. `CheckTargetScriptTest` holds the folder checks, `BoardsWorkflowTest` the time limits |
| 13. One definition | `BoardsCopiedRulesTest` holds that no other file under `.github/` spells out a default, `SiteFoldersTest` that all three workflows read the action |
| 14. No new password or key | The run uses the FTP login that exists and its own token |
| 15. Copies only | Committed files become pages, and no board is drawn. A failed run is the only notice |
| 16. The documents page | Its link comes [after the first publish](consequences.md#follow-ups). The footer's link is as it was |

## Measurements

| Check | Result |
|---|---|
| `./gradlew :board-pages:check :workflow-checks:check` | 252 tests pass and none is skipped: 71 in `board-pages`, 181 in `workflow-checks`, 160 of these new |
| `./gradlew :server:integrationTest --tests '*ApiReferenceServingTest'` | Its 15 cases pass |
| `./gradlew assemble verifyJavaFloor :server:buildFatJar dokkaGeneratePublicationHtml` | Passes |
| [The changes that must each fail a named test](plan.md#changes-that-must-each-fail-a-named-test), 46 rows | Each was made, caught and undone |
| The page maker over every file under the two folders of the 14 listed repositories, this issue's own folder left out | 1,152 files (219.9 MB) become 1,393 files in 929 folders (228.9 MB). Every document converts. 11 of the repositories have something to copy |
| Every diagram of these documents, in Chrome | 296 of 297 draw. The other stands in another repository ([follow-up 5](consequences.md#follow-ups)) |
| The upload steps over these copies, against Pure-FTPd and against ProFTPD, over TLS | See the next table. After each step everything outside the boards folder is as it was |
| A linter for workflows, with one for shell scripts, over the workflows | One complaint: it does not know the key `queue` of `concurrency`, which GitHub [has had since May 2026](research/starting-the-workflow.md#f4-overlapping-starts) |

| Step of the upload trial | Pure-FTPd | ProFTPD |
|---|---|---|
| The first publish: 1,401 files (the 1,393 and the 8 of the index) in 12 uploads | 55 s | 14 s |
| All of it again: no file is sent | 59 s | 14 s |
| One repository with a changed, a new and a missing file: 2 files are sent, 1 is deleted | 5 s | 1 s |
| The same with its folder made read-only: the run fails and names the file | 13 s | 1 s |
| The next run, the folder writable again: the copy is complete | 5 s | 1 s |
| Two copies removed | 14 s | 7 s |
| A copy to be removed whose record cannot be used: nothing is deleted, and the run fails. After its folder is deleted by hand, the next run passes | under 1 s | under 1 s |
| A copy sent again over a record that cannot be used: its new record is complete | 6 s | 2 s |

All were measured on Linux (Ubuntu 24.04, JDK 21, Node.js 22, Chrome 159), not on a runner of GitHub. What was not tried
is among the [known gaps](consequences.md#known-gaps).

## Deviations

Each names the part of the plan it departs from and, where that part rests on a finding, the finding.

1. **The logging settings of `board-pages` are not quite those of `server`.** Differs from the plan's [section
   7.6](plan.md#76-board-pages-new), which takes `logback.xml` over as it is. The line for `io.netty` is left out,
   because the module has no Netty and the line would set the level of a logger that does not exist. The time pattern
   has `yyyy` where that of `server` has `YYYY`, the week-based year, which is a year ahead in the last days of some
   Decembers ([#139](https://github.com/SpartanLaboratories/OrganizationPage/issues/139)).
2. **A copy about to be removed does not count towards the size limit.** Differs from the plan's [limit on
   size](plan.md#the-limit-on-size-and-the-hosts-space), which counts "the recorded sizes of the others". The total in
   `limit.sh` is the prepared copies plus the recorded sizes of the copies that stay. Removals go before uploads in a
   run, so the space of a removed copy is free by the time a new one is sent. *Based on:* [the measured sizes and the
   host's space](research/README.md#what-measurements-settle).
3. **`limit.sh` also ends the run over a prepared copy it cannot vouch for.** Differs from the plan's [section
   7.5](plan.md#75-the-shell-scripts-githubscriptsboards), which names a bad limit and a missing report as its
   failures. Nothing is sent when its second check finds a file that must not be published, when a prepared copy
   cannot be read, or when the page maker's report does not name a copy. A repository's own refused files are found
   before, by `fetch.sh`, and hold back that repository alone. What this check finds was therefore made by the
   preparation itself, and then no copy of that run is to be trusted.
4. **A repository's message names up to five refused files and says how many there are.** Differs from the plan's
   [refused files](plan.md#refused-files), where the run names the file. One run then shows most or all of what has to
   be mended, and a folder full of such files does not fill the summary.
5. **Two cases stand in another test class.** Differs from the plan's [test plan](plan.md#workflow-checks), which
   lists "an empty one" and "equal trees under a new head" under `FetchScriptTest`. They are in `CompareScriptTest`,
   because `compare.sh` decides both: neither repository reaches `fetch.sh`.
6. **A file is asked for whole where the site does not name its length.** Differs from the plan's
   [upload](plan.md#one-upload), where each file answers `HEAD` with `200` and its size. An answer to `HEAD` may leave
   the length out. The file is then asked for by `GET` and its bytes are counted, so one that was cut short is not
   taken for whole. *Based on:* [the trials of the uploader](research/uploading-many-sets.md#an-uploader-of-our-own),
   in which the live site named every length.
7. **The action that gives the site's folders has tests of its own**, `SiteFoldersTest` in `gating` and in
   `integration`. Differs from the plan's [test plan](plan.md#workflow-checks), which names none for it. Three
   workflows take their folders from the action, and two folders exchanged there would send a deployment to the wrong
   place.
8. **A record that could not be checked ends the run.** Differs from the plan's [records](plan.md#the-records) and
   [section 7.5](plan.md#75-the-shell-scripts-githubscriptsboards), which do not name this ending of `compare.sh`. A
   record cannot be used when `jq` says so of its content: it has another shape, or `jq` cannot read it. Any other
   failure of `jq` says nothing about the record, and the run ends before anything is changed. Its message is "The
   record of the boards index could not be checked.", also on a start with `first-publish`, or "The record of the copy
   of `<name>` could not be checked." A good record taken for one that cannot be used would do harm. The index's would
   be begun anew and forget a copy whose repository has left the list, and that copy would stay public unnoticed. A
   copy's would make the run advise to delete the copy's folder.
9. **`BoardsRunTest` has a second case, of two starts.** Differs from the plan's [whole runs](plan.md#whole-runs),
   which have four starts. After a first publish of three repositories, one holds a refused file, one has become
   private, and one stops being public between the comparison and its upload. The run fails with all three messages,
   the private copy is gone, the other two stay as they were, and the index names those two at their former commits.
   No other test hands a repository's trouble from one part of a run to the next.
10. **A file put by hand into a folder further in is named by another message.** Differs from the plan's
    [removal](plan.md#a-removal), which gives one message for a removal that leaves the copy's folder standing, with
    what has to be deleted on the host. That message comes when the file stands directly in the copy's folder. A file
    inside an inner folder keeps that folder from going. The look at the site finds this before the record goes, and
    the run fails with the folders that are still served, for instance
    `The site still serves 2: "docs/plans/", "docs/"`. The copy's record then stays too, so the next runs still know
    the copy. What has to be done is the same, and `docs/DEPLOYMENT.md` says it at "A copy's folder cannot be
    removed".
11. **Some comments are not the plan's text; the code is.** Differs from the plan's [section
    7.3](plan.md#73-githubworkflowspublish-boardsyml-new), its [link script](plan.md#links-between-repositories), its
    [excerpt of the uploader](plan.md#why-an-upload-cannot-leave-its-folder) and its [build
    files](plan.md#77-build-files). The comment over the timed start says that a listed repository *can* start the
    workflow through the API, because that call is [not set up yet](consequences.md#follow-ups). `links.js` has one
    line more, at the head of `toCopy`: "A query or a line anchor such as #L12 asks for a view that only GitHub has."
    The uploader says more on what it holds and in which order it works, and its head has a diagram of one upload. The
    comment on `board-pages` in `settings.gradle.kts` names the scripts and styles the module holds, where the plan's
    text has "holds no site code".
