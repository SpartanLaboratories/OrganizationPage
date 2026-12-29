# Uploading many copies over FTPS

## Question

How are the copies under `/boards/` uploaded so that one repository's failure or removal leaves the
others alone, and the first upload finishes?

An answer has to fit these facts: the upload goes through `.github/actions/spaceship-deploy`, which
wraps `SamKirkland/FTP-Deploy-Action@v4.4.0`; a repository with a forbidden file, or one GitHub does
not answer for, keeps its last copy while the others are updated; a repository that is private, gone
or off the list loses its copy; the list of repositories is known only when a run starts; nothing is
uploaded past a set size limit; and the first upload is about 1,200 files (220 MB) in 283 to 900
folders.

## Bottom line

- **Use one upload per repository, plus one index upload at `/boards/`, all through the existing
  composite action.** The index upload also puts one small marker file in each `/boards/<repo>/`.
  Its sync record therefore lists every repository folder, and leaving a marker out removes that
  whole folder: content, child sync record and stray files. Keeping a copy untouched is simply not
  uploading that repository. No lost copy has to be rebuilt.
- **Run the repository uploads as a matrix** (`fail-fast: false`, `max-parallel: 2`), only for
  repositories that changed, after the index upload. Give each three attempts of the composite step
  (pauses of 30 s and 120 s). A repeat after a cut is safe, and a finished repository is never sent
  again. The first upload comes to roughly 10 to 30 minutes of uploading, and the largest single
  repository to under 10.
- **Refuse any file or folder name with a control character before uploading.** The bundled FTP
  library (5.0.5) sends names to the server unchecked, so a file name containing a line break in a
  copied repository runs as an FTP command under the site's login. A local trial confirmed it.
- **The sync library has a deletion bug that leaves public files behind.** Deleting folder `a`
  silently skips the deletion of anything else whose path starts with `a`, such as `a-notes.md` or
  folder `a2`, and the new record forgets them. A refused removal is also swallowed and the run stays
  green. Detect the first from the old record and re-upload that repository clean; catch both by
  expecting a `404` from each removed folder afterwards. A path that turns from a file into a folder,
  or back, is not handled either, and needs the same clean upload.
- **A green upload can stand in the wrong folder.** When the server refuses a step while a folder is
  made, entered or emptied, the library goes on from where it then stands. In trials a copy landed in
  one of its own subfolders, in `/boards/`, and in the site's root, over the front page, each time with
  a successful run. After every upload, compare the sync record that the site serves at the copy's
  address with the one the action has just written: it is sent last, so it is there only when nothing
  went astray.
- **Count before sending** from the prepared folders (repositories about to be uploaded) and the
  public sync records (repositories left as they are). Stop if a record cannot be read.
- **Disk space and file count are far from the account's limits**: about 1,500 to 2,100 inodes and
  220 MB for the copies, against 298,865 files and almost 20 GB still free. The number of FTP
  connections Spaceship allows was not found anywhere.

## Findings

Three evidence tiers are used: **source** (read in the code or the specification at the pinned
version), **trial** (reproduced locally) and **one source** (a single page, not corroborated).

The trials ran `@samkirkland/ftp-deploy` 1.2.5 with `basic-ftp` 5.0.5 (the versions the action
bundles) on Node 22, against Pure-FTPd 1.0.50 from Ubuntu 24.04, over plain FTP on the loopback
interface, on 29 December 2026. The action itself runs on Node 24, and the live host runs a server of
unknown kind and version over FTPS.

### Removing a whole copy

| Method | Files and folders | Child sync record | The folder `/boards/<repo>/` | Files no record lists |
|--------|-------------------|-------------------|------------------------------|-----------------------|
| Upload one placeholder page into the folder | Removes what the record lists | Replaced | Stays | Stay, unless inside a removed folder |
| `clean-remote` with a placeholder page | Lists the server and removes everything | Replaced | Stays | Removed |
| Drop the folder from the parent's upload | Lists the server and removes everything | Removed | Removed | Removed |

- **Dropping a folder from the parent's upload removes all of it** (source and trial).
  `removeFolder` calls `removeDir`, which enters the folder, lists it, deletes every entry
  recursively and then removes the folder itself
  ([`syncProvider.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/syncProvider.ts),
  [`Client.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/Client.ts)). In the trial,
  folders holding their own sync records, files the parent never listed, a hidden folder and a
  dot-named repository folder (`.dashboards`) all went, and nothing was left.
- **The leading `//` works on Pure-FTPd** (trial). `//site/boards/WebTools` and `//../../dd/gone`
  were both removed. Pure-FTPd passes the path to `chdir`, and `RMD` is sent the path the server
  itself reports, without the doubled slash.
- **The listing includes hidden files** (source). `basic-ftp` uses `MLSD` when the server advertises
  it, else `LIST -a`, else `LIST`. Pure-FTPd's `domlsd` writes every `readdir` entry except names with
  control characters
  ([`ls.c`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/src/ls.c)), and so does ProFTPD's
  handler ([`mod_facts.c`](https://github.com/proftpd/proftpd/blob/v1.3.9g/modules/mod_facts.c)).
  Pure-FTPd returns at most 10,000 entries for a folder by default, far above any folder here.
- **`clean-remote` empties the folder and then publishes as if for the first time** (source and
  trial). It keeps the folder, so the placeholder's address still answers.
- **A refused removal does not fail the run** (source and trial). `removeFolder` treats any `550`
  as "not found". It stops at the first refusal, so a file the FTP account could not delete left the
  folder in place, the run succeeded, and the new record no longer listed it, so no later run tries
  again.
- **A sync record that cannot be read turns the run into a first publish** (source). Everything is
  sent, nothing is deleted, and the run succeeds. For the index upload that means a removal silently
  does not happen.
- **The live host lists a folder that has no `index.html`** (one source: the host itself).
  `https://spartanlaboratories.org/OrganizationPage/` answered `200` with a LiteSpeed directory
  listing on 29 December 2026, and `/boards/`, which does not exist, answered `404`. A folder left
  behind is therefore visible, and a `404` from `/boards/<repo>/` shows that the folder is gone.

### When the server refuses a step

**Source and trial.** The library sends every path relative to the folder it stands in. It wraps
reading the old record, making and entering the folder and, for a clean upload, emptying it in one
`catch` that treats any error as a first publish
([`deploy.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/deploy.ts)). `ensureDir` and
`clearWorkingDir` do not go back to where they began when they fail
([`Client.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/Client.ts)). So the copy and
its record go into whatever folder the refusal happened in.

These trials ran the action's own released file (`dist/index.js` at v4.4.0, on Node 22) against
pyftpdlib 2.2.0, over plain FTP on the loopback interface, with single requests refused on purpose:

| Refused | The action ended | What then stood on the server |
|---|---|---|
| Deleting one file in a subfolder, in a clean upload | green | The new copy and its record inside that subfolder, the copy's own front page gone |
| The same, with one neutral page as the whole upload | green | The page in the subfolder, most former pages still in place |
| Making the folder of a new copy | green | The copy and its record in `/boards/` |
| Making `/boards/` itself | green | The copy in the site's root, over the site's front page and its record |
| Entering the folder of an existing copy, in a clean upload | green | The copy in `/boards/`, over the index page; no folder above was emptied |
| Entering a new folder, once, with a passing `450` | failed | One stray file |
| Reading the old record, after a file had left the copy | green | The copy in its place, with the file that had left still served |

- **What puts it right** (trial). The same clean upload once more, with nothing refused. For a copy
  that landed in `/boards/` or in the site's root, the next upload of that folder: the stray record
  names the strays, so the library deletes them and sends its own files again.
- **What shows it.** The action leaves the record it has just written in the local folder. Two
  requests to the site cover every case above: the record at the copy's address is byte for byte that
  one, and every file that the former record lists and the new one does not answers `404`.
- **What prevents most of it.** A dry run makes the upload's folder and sends nothing (trial). When the
  folder could not be made, it changed nothing. So for a new copy, a dry run first, and no upload until
  the folder's address stops answering `404`. What is left is a passing refusal to enter a folder that
  exists, to which this repository's two other publishes are open as well.

### The prefix bug

**Source and trial, unfixed in 1.2.5, which is the newest release.** `HashDiff.getDiffs` drops a
deletion as redundant when its path starts with the path of a folder being deleted:
`itemToDelete.name.startsWith(folder.name)`, with no `/`
([`HashDiff.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/HashDiff.ts)). Folder
records carry no trailing slash. In the trials:

- removing folders `GKB` and `GKB2` together removed only `GKB`;
- removing folder `8-docs` and, in the same run, the file `8-docs-v2/y` left `y` on the server;
- removing folder `research` and the file `research.md` left `research.md` on the server.

Each time the new record no longer listed the survivor. The action's own released file does the same,
and a clean upload removed the survivor (trial). No published report of this was found. The existing
documents publish is exposed to it too.

### A path that turns from a file into a folder, or back

**Source and trial.** `HashDiff.getDiffs` compares a path that stands in both records only
`if (localFile.type === "file" && serverFile.type === "file")`
([`HashDiff.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/HashDiff.ts)). When its kind
changed, nothing is deleted and nothing is made there. Two trials, set up like those of the
[refused steps](#when-the-server-refuses-a-step) but with nothing refused:

| Change | The action ended | What then stood on the server |
|---|---|---|
| A file becomes a folder with a page in it | failed, with `550 Not a directory`, and again when repeated | The former file and the former record |
| A folder with a page in it becomes a file | green | An empty folder in the file's place, while the new record lists the file |

- **What puts it right** (trial). A clean upload, in both cases.
- **What shows it.** Not the two requests above: in the second case the record is the new one, and the
  page that left answers `404`. It is found beforehand by comparing the former record with the new
  tree, and afterwards by asking the site for every file the record lists. The 87 files of the live
  documents folder were asked for their headers in 1.4 seconds, eight at a time; all answered `200`
  with the size in the record (29 December 2026).
- This repository's two other publishes are open to it too.

### Leaving one copy untouched

- **One upload per repository:** a repository that is not uploaded is not touched at all (source: a
  sync only names paths relative to its own folder).
- **One upload for all of `/boards/`:** the kept copy must be present locally, byte for byte, or the
  sync deletes or replaces it. That means rebuilding it from the commit last published, with the
  same page generator, or downloading it from the site.
- **Index upload with markers:** the parent's record lists only the index files, the repository
  folders and the markers, so it can never delete a file inside a repository folder except by
  removing the folder.
- **A child's `clean-remote` also deletes the marker**, and the parent does not send it again,
  because its record says the marker is unchanged. Removal still works, since it rests on the folder
  entry, not on the marker (source). Nothing should rely on the marker being served.

### Uploading to a list of folders known only at run time

- A composite or workflow step cannot be repeated over a list, so one job can only use the action a
  fixed number of times. A dynamic list needs a matrix, or a script that calls the library.
- **Matrix** (source: GitHub docs at commit `4810584`, 23 December 2026). At most 256 jobs.
  `fail-fast` defaults to `true`, so it has to be set to `false`
  ([failfast](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/data/reusables/actions/jobs/section-using-a-build-matrix-for-your-jobs-failfast.md)).
  An empty list is an error, not a skip, so the job needs
  `if: needs.prepare.outputs.uploads != '[]'`
  ([community discussion 27096](https://github.com/orgs/community/discussions/27096)).
- **Passing the files between jobs:** one artifact per repository, each job downloading only its own.
  `upload-artifact` leaves out hidden files and folders unless `include-hidden-files` is set
  ([README](https://github.com/actions/upload-artifact/blob/v5/README.md); the newest release, v7.0.2,
  says the same). Without it `.dashboards`
  and every dot-named path would silently vanish from the artifact, and the sync would then delete
  them from the site. `retention-days: 1` keeps 220 MB from piling up.
- **Cost:** about 20 seconds a job. A run that finds one changed repository starts one matrix job. Only
  the first upload, or a change to the page generator, starts about a dozen.
- **Looping the library's own command** in one job avoids artifacts and job overhead, but is a second
  deployment mechanism. The command defines no `--timeout` option
  ([`cli.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/cli.ts)), and fetching it
  from npm at run time resolves `basic-ftp` to a newer version than the action bundles and adds a
  registry dependency.

### The first upload

**Estimate** (derived from this repository's measured 0.4 s a file, 0.3 to 1 s a folder, and the two
timings of the 206-file upload, which imply up to about 0.7 s a file). Transfer rate for large files
was never measured; 2 MB/s is assumed, which adds under 2 minutes for 220 MB.

| | 283 folders | 900 folders |
|-|-------------|-------------|
| Files (1,200 at 0.4 to 0.7 s) | 8 to 14 min | 8 to 14 min |
| Folders (0.3 to 1 s) | 1.5 to 5 min | 4.5 to 15 min |
| One upload, total | 10 to 21 min | 13 to 31 min |
| Largest repository alone (312 files, 71 MB) | 3 to 6 min | 4 to 9 min |

Per-repository jobs add about 4 to 5 minutes of job overhead in total, and `max-parallel: 2` roughly
halves the wall time.

- **The library creates every new folder before it uploads any file.** For each it sends `MKD` and
  `CWD` for every level from the upload root, then `CDUP` back (source). A per-repository upload
  starts one or two levels lower than one upload of `/boards/`.
- **`timeout` is an inactivity limit on a socket, not a limit on the upload** (source). `basic-ftp`
  applies it to the control connection only while a command is pending, and hands it to the data
  connection during a transfer
  ([`FtpContext.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/FtpContext.ts),
  [`transfer.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/transfer.ts)). A large
  file may take longer than 90 seconds as long as bytes keep moving.
- **Server limits** (source). Pure-FTPd's built-in idle limit is 15 minutes, it allows 24 hours for a
  transfer, and it has no limit on the length of a session
  ([`ftpd.h`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/src/ftpd.h)). ProFTPD documents
  `TimeoutIdle` 600 s and `TimeoutNoTransfer` 300 s
  ([`mod_xfer.html`](https://github.com/proftpd/proftpd/blob/v1.3.9g/doc/modules/mod_xfer.html)).
  The second counts from the last data transfer, so a long run of folder creation could reach it on a
  ProFTPD server.
  cPanel [offers either server](https://docs.cpanel.net/whm/service-configuration/ftp-server-selection/).
- **The library does not reconnect.** A `4xx` reply is retried once, at once; `421` and any socket
  error end the run
  ([`utilities.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/utilities.ts)).
- **What a second try sends** (source and trial). The record is written only after everything else.
  After a cut first publish, all of that folder's files are sent again. After a cut later run, every
  change since the last successful run is sent again, and repeated deletions are tolerated. With one
  upload per repository, finished repositories are not repeated.
- **A file being replaced is overwritten in place** (trial). After a cut, a 600 kB file stood on the
  server at 64 kB until the second try.

### Connections at once

- Pure-FTPd's sample configuration has `MaxClientsPerIP 8`, `MaxClientsNumber 50` and
  `MaxIdleTime 15`
  ([`pure-ftpd.conf.in`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/pure-ftpd.conf.in)). These
  are upstream samples, not a statement of what cPanel or Spaceship set. cPanel's page has two limits
  and gives a default for neither: "Maximum Connections", for the whole server and not for one account,
  and "Maximum Connections Per IP Address"
  ([FTP Server Configuration](https://docs.cpanel.net/whm/service-configuration/ftp-server-configuration/)).
- A refusal is a `421` at login: `421 Too many connections (2) from this IP` in the trial with a limit
  of 2. The action reports that it failed to connect and stops.
- Each matrix job runs on its own runner, so a per-address limit is unlikely to be shared between
  jobs. The other two publishing workflows can each hold a connection at the same time, so
  `max-parallel: 2` keeps the total at four or fewer.

### Trying again

- A `uses:` step is repeated by giving the first attempt `continue-on-error: true` and running the
  next when `steps.<id>.outcome == 'failure'`; `outcome` is the result before `continue-on-error` is
  applied
  ([contexts](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/reference/workflows-and-actions/contexts.md)).
  YAML anchors avoid writing the inputs three times
  ([reusing workflow configurations](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/concepts/workflows-and-actions/reusing-workflow-configurations.md)).
  The page's example anchors an `env:` mapping, and nothing there says that a `with:` mapping differs.
- Three of 92 publishes failed while connecting. At that rate, and if failures were independent,
  three attempts would all fail about three times in 100,000. They are probably not independent
  during a host outage, and the next run is the backstop.

### What Spaceship publishes

- **One source, a third-party review updated 5 November 2026**
  ([Hosting Engines](https://hostingengines.com/spaceship-review/)): the smallest plan (Essential)
  allows 300,000 files and 20 GB; Pro has 50 GB; the hosting usage panel shows storage used, number
  of files and number of FTP accounts.
- **Weaker:** a search-engine excerpt of Spaceship's
  [hosting acceptable use policy](https://www.spaceship.com/legal/hosting-aup/) gives inode caps of
  300,000, 500,000 and 700,000 for Essential, Pro and Supreme, and 20 entry processes and 200
  processes. The page itself was not opened.
- **Nothing was found on FTP connection limits.**
- **This account**, as its control panel shows it on 29 December 2026: 29.24 MB used of 20 GB of disk
  space, 1,135 of 300,000 files, bandwidth without a limit, 1 of 50 FTP accounts, 20 entry processes
  and 2 GB of memory. Those are the figures published for the smallest plan. The panel's reading did
  not cover the FTP server's type (Pure-FTPd or ProFTPD) or its connection and idle limits.

### Counting before sending

- Each upload folder's record `.ftp-deploy-sync-state.json` lists every file (with `size`) and folder
  it sent, and the live host serves these files publicly (this repository's documents record answered
  `200`).
- A record does not include itself, files a cut run left behind, or folders created by hand.
- The library leaves out anything whose name starts with `.git`, and `node_modules`
  ([`module.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/module.ts)), so a count of
  prepared files must apply the same rule.

## How comparable projects do it

- **`FTP-Deploy-Action` v4.4.0**, released April 2026, is the newest release. Inputs used here:
  `local-dir`, `server-dir`, `state-name`, `dry-run`, `dangerous-clean-slate`, `exclude`, `timeout`
  ([`action.yml`](https://github.com/SamKirkland/FTP-Deploy-Action/blob/v4.4.0/action.yml)). One
  `server-dir` with its own record per site is its ordinary use; it has no notion of several folders
  in one call.
- **This repository** already runs three independent uploads (production, staging, documents), each
  with its own record, one of them nested inside another.
- **`lftp mirror -R --delete`** keeps no record and compares the server's listing with local files by
  time and size
  ([`lftp.1`, v4.9.2](https://github.com/lavv17/lftp/blob/v4.9.2/doc/lftp.1)). A fresh checkout makes
  every local file newer, so it would send everything each run; `--ignore-time` leaves size alone as
  the test and misses a change that keeps the size. The Ubuntu 24.04 runner image
  (20261129.29.1) [lists no `lftp`](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md),
  so it would have to be downloaded during the run.
- **`basic-ftp`** fixed line-break injection through paths in 5.2.1
  ([GHSA-chqc-8p9q-pq6q](https://github.com/advisories/GHSA-chqc-8p9q-pq6q)) and completed it in 5.2.2,
  for the folder names that `MKD` sends and for the login
  ([GHSA-6v7q-wjvx-w8wg](https://github.com/advisories/GHSA-6v7q-wjvx-w8wg), April 2026). The action at
  v4.4.0, still its newest release, bundles 5.0.5. The other notices against 5.0.5, mended between
  5.2.0 and 6.2.4, need a hostile server, which can stall or crash the client. The worst of them
  ([GHSA-5rq4-664w-9x2c](https://github.com/advisories/GHSA-5rq4-664w-9x2c)) is in a method for
  downloading whole folders that the sync library does not call.

## Pitfalls & regrets

- **Names from other repositories reach the FTP command line.** Git allows line breaks in file names.
- **They reach the run's log as well**, since the action prints each name it sends. The runner obeys
  `##[command]` [wherever it stands in a
  line](https://github.com/actions/runner/blob/v2.338.2/src/Runner.Common/ActionCommand.cs#L132), so
  a file named `x##[add-mask]e` would hide that letter in everything the job prints or hands on.
- **A green run proves neither a removal nor a place.** A refused step, an unreadable record and the
  prefix bug all end successfully. Ask the site afterwards.
- **A file inside the upload cannot say that the upload finished.** It may be replaced early in a run
  that is then cut. Whether a commit's copy is fully live has to be read from the sync record, which is
  written last (for example by comparing its hash of the repository's publish-info file with the hash
  of the file that run would write).
- **A record cut while being written** is read as "first publish" (trial): the run ends green with its
  record in place, and a file that had left the copy is still served. `clean-remote` for that one
  repository repairs it.
- **A half-replaced file whose source reverts** before the next successful run is judged unchanged
  and stays broken until that file changes again (trial): the next upload ends green, its record in
  place, with the wrong version still served. Retrying within the same job avoids this, and a clean
  upload mends it.
- **A top-level `boards` entry in the site's build output** would, on the build that later dropped it,
  make production's sync remove every copy. It belongs on the reserved list beside `OrganizationPage`
  and `staging` in `docs/DEPLOYMENT.md`.
- **A repository named `.git…` (such as `.github`)** would have its marker excluded from the index
  upload and could never be removed that way. Refuse such a name, and `node_modules`.
- **A dry run still creates folders.** It is no harmless rehearsal of an upload to a folder that does
  not exist, but it is a way to make one without sending anything.

## Recommendation for this repo

Upload per repository, with an index upload that owns the list of folders. It gives isolation without
rebuilding anything, removes a copy completely with no new tool, saves progress after every
repository, and uses the composite action unchanged. One upload of all of `/boards/` is not used: a
kept copy would have to be recreated exactly, one failure repeats the whole first upload, and one
record ties every repository together. A loop over the library's command and `lftp` are not used for
the reasons above.

**Layout on the server**

```
/boards/                        index upload, one record
    index.html                  (and any shared files)
    <repo>/copy.json            marker: constant content, e.g. the repository's owner and name
    <repo>/                     repository upload, its own record
        index.html              required by the composite action
        docs/…
```

**Which folders the index upload names:** every listed repository except those known to be private or
gone, and those GitHub answered for that hold neither folder. A repository with a forbidden file, or
one GitHub did not answer for, stays named. Naming one too many costs an empty folder; naming one too
few deletes a copy.

**Jobs**

1. `prepare`: read the list, check names and files, build the folders, compute the plan and the size,
   and stop before any upload if the limit would be passed or a needed record cannot be read.
2. `index`: the index upload. It runs before the copies, so every folder that receives content is
   already in the parent's record. The index page must therefore not claim that a copy is current;
   the commit belongs on the repository's own page, which travels with its copy.
3. `copies`: the matrix.

```yaml
copies:
  needs: [prepare, index]
  if: needs.prepare.outputs.uploads != '[]'
  timeout-minutes: 45
  strategy:
    fail-fast: false
    max-parallel: 2
    matrix:
      copy: ${{ fromJSON(needs.prepare.outputs.uploads) }}   # repo name, clean flag
  steps:
    # checkout of .github/actions, then this repository's artifact
    - id: first
      uses: ./.github/actions/spaceship-deploy
      continue-on-error: true
      with: &upload
        local-dir: copy/
        remote-dir: ${{ needs.prepare.outputs.boards_dir }}/${{ matrix.copy.name }}/
        clean-remote: ${{ matrix.copy.clean }}
        # server, username, password, protocol, port, timeout as in publish-docs.yml
    - if: steps.first.outcome == 'failure'
      run: sleep 30
    - id: second
      if: steps.first.outcome == 'failure'
      uses: ./.github/actions/spaceship-deploy
      continue-on-error: true
      with: *upload
    - if: steps.second.outcome == 'failure'
      run: sleep 120
    - if: steps.second.outcome == 'failure'
      uses: ./.github/actions/spaceship-deploy
      with: *upload
```

The index job takes the same three attempts, and never `clean-remote`.

**Guards around removal**

- Before the index upload, read the previous record at `/boards/.ftp-deploy-sync-state.json`. The
  folders it lists that the new set does not are the removals.
- If one removal's name is a prefix of another's, run the index upload twice in the job: the first
  keeps the longer name, the second drops it.
- After the upload, request each removed folder, with a unique query string. Anything but `404` fails
  the run and names the folder. A private or gone repository still on the list is checked every run;
  if its folder answers, name it in a first index pass and drop it in a second.
- After every upload, of a copy or of the index, compare the served record with the one the action
  wrote, and expect a `404` from each file that left. If either check fails, upload that folder again
  and check once more, a copy with `clean-remote`, the index without it, because emptying `/boards/`
  would remove every copy. If it still fails, fail the run, look for this upload's record in `/boards/`
  and in the site's root too, and name the folder it stands in.
- Before the first upload of a copy, a dry run makes its folder.
- For each repository upload, compare the old record with the new tree. If a deletion's path starts
  with a deleted folder's path but is not inside it, or if a path was a file and is a folder now, or
  the other way round, set `clean-remote` for that repository. Set it as well when the last upload of
  that repository broke off and its source has gone back to the version published before.
- After a repository's upload is confirmed, ask for the headers of every file its record lists, and
  name those that do not answer `200` with the size in the record.
- Refuse, as a forbidden file, any name outside printable ASCII, or containing a backslash or `##[`.
  No name today does. The repository keeps its last copy.

**Size check.** Total = prepared files, folders and bytes for what will be uploaded, plus the record's
entries and `size` values for each repository left as it is, plus the index folder, plus one record
file per upload folder. A `404` for a record means nothing is there; any other failure means unknown,
and the run stops. Keep the limit as repository variables for bytes and for files plus folders.

**Shape in Kotlin.** The plan is data and the decisions are pure functions, testable in `gatingTest`:
a sealed type for each repository's fate (refresh, keep, withdraw), a function from fates to the
folders the index names, one that finds shadowed deletions from two lists of paths, and a
`Tally(files, folders, bytes)` with `plus`. A record read returns `Result`, so "absent" and "could not
read" stay different. No uploader abstraction is needed: the YAML does the uploading.

**Report upstream:** the prefix bug to `SamKirkland/ftp-deploy`, and the old bundled `basic-ftp` to
`SamKirkland/FTP-Deploy-Action`.

## Load-bearing claims

1. The action bundles library 1.2.5 and `basic-ftp` 5.0.5.
   > `"node_modules/basic-ftp": {` `"version": "5.0.5",`

   [package-lock.json](https://github.com/SamKirkland/FTP-Deploy-Action/blob/v4.4.0/package-lock.json), v4.4.0.
2. The record is written after all changes.
   > `this.logger.all(`🎉 Sync complete. Saving current server state to "${this.serverPath + this.stateName}"`);`

   [syncProvider.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/syncProvider.ts), 1.2.5.
3. Removing a folder lists it, clears it and removes it.
   > `await this.clearWorkingDir()` … `await this.removeEmptyDir(absoluteDirPath)`

   [Client.ts, `removeDir`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/Client.ts), 5.0.5.
4. A `550` during folder removal is swallowed.
   > `this.logger.standard("Directory not found or you don't have access to the file - skipping...");`

   [syncProvider.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/syncProvider.ts), 1.2.5.
5. Deletions are dropped by plain string prefix.
   > `const parentFolderExists = itemToDelete.name.startsWith(folder.name);`

   [HashDiff.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/HashDiff.ts), 1.2.5.
6. An unreadable record is treated as an empty server, and so is every other error in that step, the
   making, entering and emptying of the folder among them.
   > `// set the server state to nothing, because we don't know what the server state is`

   [deploy.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/deploy.ts), 1.2.5.
7. Paths are only protected against leading spaces.
   > `if (!path.startsWith(" ")) {` `return path`

   [Client.ts, `protectWhitespace`](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/Client.ts), 5.0.5.
8. The `timeout` covers control and data connections.
   > `@param timeout - Timeout in milliseconds to apply to control and data connections. Use 0 for no timeout.`

   [FtpContext.ts](https://github.com/patrickjuchli/basic-ftp/blob/v5.0.5/src/FtpContext.ts), 5.0.5.
9. It is an idle limit.
   > Sets the socket to timeout after `timeout` milliseconds of inactivity on the socket.

   [Node `net` docs](https://github.com/nodejs/node/blob/v24.0.0/doc/api/net.md), Node 24.
10. Pure-FTPd's `MLSD` lists every entry.
    > `while ((de = readdir(dir)) != NULL) {`

    [ls.c, `domlsd`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/src/ls.c), 1.0.55.
11. Pure-FTPd's sample limits.
    > `MaxClientsPerIP              8`

    [pure-ftpd.conf.in](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/pure-ftpd.conf.in), 1.0.55.
12. ProFTPD's transfer-gap limit.
    > The `TimeoutNoTransfer` directive configures the maximum number of *seconds* a client is allowed to spend connected, after authentication, without issuing a data transfer command

    [mod_xfer.html](https://github.com/proftpd/proftpd/blob/v1.3.9g/doc/modules/mod_xfer.html), 1.3.9g.
13. cPanel's total connection limit is server-wide. A second one, "Maximum Connections Per IP Address",
    stands on the same page.
    > Your FTP server applies this limit server-wide and not on a per-user basis.

    [FTP Server Configuration](https://docs.cpanel.net/whm/service-configuration/ftp-server-configuration/), read 29 December 2026.
14. `fail-fast` defaults to true.
    > If `jobs.<job_id>.strategy.fail-fast` is set to `true` or its expression evaluates to `true`, … will cancel all in-progress and queued jobs in the matrix if any job in the matrix fails. This property defaults to `true`.

    [GitHub docs source](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/data/reusables/actions/jobs/section-using-a-build-matrix-for-your-jobs-failfast.md), 23 December 2026.
15. An empty matrix is an error.
    > Error when evaluating 'strategy' for job 'Job-2'. (Line: 52, Col: 11): Matrix vector 'cfg' does not contain any values

    [community discussion 27096](https://github.com/orgs/community/discussions/27096), read 29 December 2026.
16. `outcome` shows the failure that `continue-on-error` hides.
    > When a `continue-on-error` step fails, the `outcome` is `failure`, but the final `conclusion` is `success`.

    [contexts.md](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/reference/workflows-and-actions/contexts.md), 23 December 2026.
17. Workflows accept YAML anchors.
    > You can use YAML anchors and aliases to reduce repetition in your workflows.

    [reusing-workflow-configurations.md](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/concepts/workflows-and-actions/reusing-workflow-configurations.md), 23 December 2026.
18. Artifacts leave hidden files out by default.
    > By default, hidden files are ignored by this action to avoid unintentionally uploading sensitive information.

    [upload-artifact README](https://github.com/actions/upload-artifact/blob/v5/README.md), v5 (the major version this repository uses).
19. The account's file limit is 300,000, by its own control panel (29 December 2026) and as one
    third-party source gives it for the smallest plan.
    > For example, their cheapest “Essential” plan offers store to a maximum of 300,000 files.

    [Hosting Engines](https://hostingengines.com/spaceship-review/), updated 5 November 2026.

## Gaps

- **The live host's FTP server is unidentified.** No connection was made to it. The `//` removal,
  hidden-file listing and in-place overwrite were tried on Pure-FTPd 1.0.50 only, and the refused steps
  on pyftpdlib only. Whether this host ever refuses one is not known. If it is ProFTPD,
  `//` paths and the 300-second transfer gap are untested; whether cPanel's ProFTPD configuration
  sets that limit was not established. The first removal on the live host should be watched.
- **FTP connection limits of this account and plan:** not found.
- **Spaceship's own pages** were not opened. This account's limits come from its control panel; those
  of the other plans rest on a review and a search excerpt.
- **Upload rate for large files** to this host was never measured, so the time estimates carry it as
  an assumption. They are estimates, not measurements.
- **Folder depth of the 900-folder case** was not measured; deeper trees cost more per folder.
- **cPanel's default values** for connection and idle limits are not on its documentation page.
- **Artifact storage** allowance and compressed size for 220 MB in a public repository were not
  established; one-day retention limits the exposure.
- **The trials ran on a local machine.** The prefix bug, the paths that change kind and the misplaced
  uploads were reproduced with the action's released file, the line-break injection through the library
  from npm, none of them in a run on GitHub.
- **Dot folders over HTTPS:** reading the record under `/boards/.dashboards/` assumes the host serves
  a dot-named folder.
