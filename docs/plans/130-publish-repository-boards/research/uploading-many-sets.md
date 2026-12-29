# Uploading many copies over FTPS

## Question

How are the copies under `/boards/` uploaded so that one repository's failure or removal leaves the
others alone, nothing outside that folder can change, and the first upload finishes?

An answer has to fit these facts: the job has the login and the server that the site already uses,
and no new secret; the site, staging and this repository's documents are uploaded with the same
login, through `.github/actions/spaceship-deploy`, which wraps
`SamKirkland/FTP-Deploy-Action@v4.4.0`, and no copy may ever reach them, whatever the server
refuses; a repository with a forbidden file, or one GitHub does not answer for, keeps its last copy
while the others are updated; a repository that is private, gone or off the list loses its copy; the
list of repositories is known only when a run starts; nothing is uploaded past a set size limit; and
the first upload is 1,152 copied files (220 MB) with the pages made beside them, 1,393 files in 929
folders.

## Bottom line

- **Use a small uploader of our own that names every target by an absolute path and never changes
  the server's current folder**, on the FTP client `basic-ftp` 6.2.8 and the Node.js that the runner
  carries. A step the server refuses then leaves something undone in the right place, and nothing
  that follows can land elsewhere. In trials against two real servers, and a third made to refuse or
  cut single requests, nothing outside the folder it was given ever changed. It needs no new secret.
- **The present action cannot give that.** When the server refuses a step while a folder is made,
  entered or emptied, its library goes on from where it then stands. In trials a copy landed in one
  of its own subfolders, in `/boards/`, and in the site's root, over the front page, each time with a
  successful run. A check before the upload does not close the gap, because the refusal can come
  after it.
- **Send each copy on its own, one after another, and the index last**, with up to three attempts for
  each. Keeping a copy untouched is simply not uploading it, and no lost copy has to be rebuilt. The
  first upload comes to roughly 10 to 20 minutes, the largest copy to 3 to 5.
- **Keep a record in each folder, written before its first file and again at the end.** The first one
  says that the copy is not complete and which files are uncertain, so a run that breaks off leaves
  the next one all it needs. The record also tells a removal what to delete.
- **Ask the site, not the run, whether it worked:** `200` with the recorded size for every file, and
  `404` for every file and folder that left.
- **Refuse, before uploading, any name outside printable ASCII, or with a backslash, `##[` or a part
  that ends in a space.** Names become arguments of FTP commands and lines of the run's log, and one
  of the two real servers stores a name that ends in a space under another name.
- **The library has two more flaws, which stay with the uploads that use it.** Deleting folder `a`
  silently skips the deletion of anything else whose path starts with `a`, such as `a-notes.md` or
  folder `a2`, and the new record forgets them. A path that turns from a file into a folder, or back,
  is not handled either.
- **Count before sending**, from the prepared folders (copies about to be uploaded) and the public
  records (copies left as they are).
- **Disk space and file count are far from the account's limits**: about 2,400 inodes and 220 MB for
  the copies, against 298,865 files and almost 20 GB still free. The number of FTP connections
  Spaceship allows was not found anywhere.

## Findings

Three evidence tiers are used: **source** (read in the code or the specification at the pinned
version), **trial** (reproduced locally) and **one source** (a single page, not corroborated).

The first section is about an uploader of our own. The four after it are about the present action and
its library, which the site, staging and the documents go on using. Their trials ran
`@samkirkland/ftp-deploy` 1.2.5 with `basic-ftp` 5.0.5 (the versions the action bundles) on Node 22,
against Pure-FTPd 1.0.50 from Ubuntu 24.04, over plain FTP on the loopback interface, on 29 December
2026. The action itself runs on Node 24, and the live host runs a server of unknown kind and version
over FTPS.

### An uploader of our own

A login at an FTP server has a current folder, and a relative path counts from it. The library behind
the present action sends relative paths, so where a file lands depends on every folder change before
it ([refused steps](#when-the-server-refuses-a-step)). When every command names its target by an
absolute path, and none changes the folder, no command depends on an earlier one: a refused step has
no effect, and the next one still names its own target.

**The client.** It has to send paths as they are given, over one login for a whole copy, and to
encrypt the data connection with the TLS session of the control connection, which ProFTPD demands
unless it is told not to
([`mod_tls.html`](https://github.com/proftpd/proftpd/blob/v1.3.9g/doc/contrib/mod_tls.html)).

| Client | Fits | Why |
|---|---|---|
| `basic-ftp` 6.2.8, the newest release (24 December 2026) | yes | One login. It sends, renames and deletes by the path it is given ([`Client.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/Client.ts)) and reuses the TLS session ([`transfer.ts`](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/transfer.ts)). MIT licence, no dependencies, 16 script files. No published notice applies to it: the newest ones were mended in 6.2.6 to 6.2.8 ([changelog](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/CHANGELOG.md)). |
| `curl` 8.5.0, on the runner | no | It signs in again for every file: 17 logins for 15 files on both real servers (trial), so about 1,400 for a first upload. Ubuntu's build does not reuse a connection that began unencrypted when TLS is demanded ([changelog](https://changelogs.ubuntu.com/changelogs/pool/main/c/curl/curl_8.5.0-2ubuntu10.9/changelog)). When TLS is only preferred, one login holds, but ProFTPD refuses the second file (trial). |
| `lftp` | no | It is not on the runner, so every run would have to install it. |
| Commons Net 3.13.0 and Python's `ftplib` 3.14 | no | Both open each data connection as a new TLS session ([`FTPSClient.java`](https://github.com/apache/commons-net/blob/rel/commons-net-3.13.0/src/main/java/org/apache/commons/net/ftp/FTPSClient.java), [`ftplib.py`](https://github.com/python/cpython/blob/v3.14.0/Lib/ftplib.py)). |
| The present library, started in the account's root and given whole paths | no | Its record would stand in the account's root and list all copies as one set. One it cannot read still counts as a first upload, and its two other flaws stay. |

**What a check before the upload cannot do.** It shows that a folder could be entered at that moment.
The library enters it again with a login of its own, and a refusal then still moves everything that
follows. An FTP account that the host confines to `/boards/` would close the gap for any uploader, but
it has to be made on the host and brings two new secrets.

**The trials** (29 December 2026). An uploader of about 350 lines ran on Node 22 over FTPS, with TLS
1.2 and 1.3, on the loopback interface: against Pure-FTPd 1.0.50 and ProFTPD 1.3.8b from Ubuntu 24.04,
and against a server built on pyftpdlib 2.2.0 to refuse or cut single requests. A web server over the
same folder stood in for the site.

| What was tried | Cases | What came of it |
|---|---|---|
| A first upload; the same again; many changes at once, among them names that begin alike, a file that becomes a folder and a folder that becomes a file; the way back; everything sent again; a removal; a removal of what is gone | 7 on each of the three servers | As sent and marked complete, or gone. One login each, and none for what was gone already |
| One kind of request refused, for once or for good, the connection cut, or half a file kept: signing in, making a folder, sending the record, renaming it, sending a file, deleting a file or a folder; during a first upload, a change and a removal | 37 | What passed was mended by the next attempt. What lasted failed the run, and each further run under it. The first run without it brought the exact copy, also when the source had gone back in between |
| Records on the site that name paths outside the folder; files added or deleted by hand; a boards folder, a repository name or a folder at the address that is wrong; folders the login may not write or enter, on both real servers; the index beside the copies | 50 | Refused without a login, stopped at the first record, or done right |

- **Nothing outside the folder it was given changed in any case.** The servers saw no command that
  changes the current folder, only `AUTH`, `USER`, `PASS`, `PBSZ`, `PROT`, `FEAT`, `TYPE`, `STRU`,
  `OPTS`, `EPSV`, `PASV`, `STOR`, `MKD`, `DELE`, `RMD`, `RNFR`, `RNTO` and `QUIT`, and every path in
  them lay under that folder.
- **A folder on the server that is not the one at the address** cost one folder with one record there.
  The site did not serve the record, so nothing else was sent.
- **Effort.** A copy of 371 files in 67 folders (70.8 MB) took one login and 830 commands, one changed
  file 24 commands, and the removal 456.
- **The same cases can be tried in this repository's tests.** An FTP server over TLS made of about 100
  lines of Kotlin on the JDK alone ran ten of them in 5 seconds.

**What the servers taught** (trial, where no source is named).

- **Renaming replaces a file in one step**, so a record sent under another name and then renamed is
  never served half written. Pure-FTPd calls `rename()`
  ([`ftpd.c`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/src/ftpd.c)) unless it is told to
  refuse every renaming, which its sample configuration leaves out. ProFTPD allows it where
  `AllowOverwrite` is on
  ([`mod_core.c`](https://github.com/proftpd/proftpd/blob/v1.3.9g/modules/mod_core.c)). The same
  setting decides whether `STOR` may replace a file
  ([`mod_xfer.c`](https://github.com/proftpd/proftpd/blob/v1.3.9g/modules/mod_xfer.c)), and the
  documents publish replaces one in every run.
- **An empty file needs care under TLS 1.3.** The client closes its data connection before the
  handshake is done, and ProFTPD refuses the file. Waiting for the handshake first puts it right.
- **ProFTPD hides why it refused a file.** The client sees only that the data connection was reset, so
  a message has to name the step itself.
- **Pure-FTPd stores a name that ends in a space with `_` in its place.** The site then answers `404`
  for the name that was sent. ProFTPD keeps the name.

**What asking the site can rest on.** The live site answered `HEAD` for all 87 files of the documents
folder with `200` and a `content-length` equal to the recorded size, when the request asked for no
compression. That took 3.4 seconds from Node, eight at a time (29 December 2026). A folder without its
slash answered `301`, a missing file or folder `404`.

### Removing a whole copy

What the present library can do:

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
- **What does not prevent it.** A dry run makes the upload's folder and sends nothing, and when the
  folder could not be made, it changed nothing (trial). So a new copy's folder could be made and
  confirmed first. A passing refusal to enter it afterwards still moves the upload. The uploads of the
  site, of staging and of the documents are open to that (#135 for the first two).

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
and a clean upload removed the survivor (trial). No published report of this was found. The uploads of
the site, of staging and of the documents are exposed to it (#132).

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
  tree, and afterwards by asking the site for every file the record lists.
- The uploads of the site, of staging and of the documents are open to it too (#134).

### Leaving one copy untouched

- **One upload per repository:** a repository that is not uploaded is not touched at all (source: an
  upload only names paths of its own folder).
- **One upload for all of `/boards/`:** the kept copy must be present locally, byte for byte, or the
  sync deletes or replaces it. That means rebuilding it from the commit last published, with the
  same page generator, or downloading it from the site.
- **An index upload that owns the list of folders**, with the present library: its record lists the
  index files, the repository folders and one small marker file in each. Leaving a marker out removes
  that whole folder. This upload has to come before the copies, so its page cannot say which copies
  are live, and it has every flaw of the library.

### Uploading to a list of folders known only at run time

- A composite or workflow step cannot be repeated over a list, so one job can only use the action a
  fixed number of times. A dynamic list needs a script or a matrix.
- **A script** goes through the list in one step of one job, with one login at a time. Nothing has to
  be handed over between copies. [An uploader of our own](#an-uploader-of-our-own) is used that way.
- **Matrix** (source: GitHub docs at commit `4810584`, 23 December 2026). At most 256 jobs.
  `fail-fast` defaults to `true`, so it has to be set to `false`
  ([failfast](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/data/reusables/actions/jobs/section-using-a-build-matrix-for-your-jobs-failfast.md)).
  An empty list is an error, not a skip, so the job needs
  `if: needs.prepare.outputs.uploads != '[]'`
  ([community discussion 27096](https://github.com/orgs/community/discussions/27096)).
- **Passing files between jobs:** `upload-artifact` leaves out hidden files and folders unless
  `include-hidden-files` is set
  ([README](https://github.com/actions/upload-artifact/blob/v5/README.md); the newest release, v7.0.2,
  says the same). Without it `.dashboards` and every dot-named path would silently vanish from the
  artifact, and an upload made from it would then delete them from the site. One archive file that
  holds everything avoids that. `retention-days: 1` keeps 220 MB from piling up.
- **What a matrix costs:** about 20 seconds a job. A run that finds one changed repository starts one
  job. Only the first upload, or a change to the page generator, starts about a dozen.
- **Looping the library's own command** in one job avoids artifacts and job overhead, but keeps the
  library's flaws. The command defines no `--timeout` option
  ([`cli.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/cli.ts)), and fetching it
  from npm at run time resolves `basic-ftp` to a newer version than the action bundles and adds a
  registry dependency.

### The first upload

**Estimate.** Through the present action this repository measured 0.4 s a file and 0.3 to 1 s a folder,
and the two timings of the 206-file upload imply up to about 0.7 s a file. The action sends several
commands for each folder. An uploader with absolute paths sends one, counted here as 0.1 s. The
transfer rate for large files was never measured; 2 MB/s is assumed, which adds under 2 minutes for
220 MB.

| | All copies: 1,393 files, 929 folders | The largest: 371 files, 257 folders |
|-|--------------------------------------|-------------------------------------|
| Files (0.4 to 0.7 s) | 9 to 16 min | 2.5 to 4.5 min |
| Folders (one command each) | 1.5 min | 0.5 min |
| Asking the site for every file | 1 min | 0.3 min |
| **Total** | **10 to 20 min** | **3 to 5 min** |

Through the present action the folders alone would take 5 to 15 minutes.

- **The library creates every new folder before it uploads any file.** For each it sends `MKD` and
  `CWD` for every level from the upload root, then `CDUP` back (source).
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
  ProFTPD server. At one command a folder, the largest copy's 257 stay far below it.
  cPanel [offers either server](https://docs.cpanel.net/whm/service-configuration/ftp-server-selection/).
- **The library does not reconnect.** A `4xx` reply is retried once, at once; `421` and any socket
  error end the run
  ([`utilities.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/utilities.ts)).
- **What a second try sends** (source and trial). The library writes its record only after everything
  else. After a cut first publish, all of that folder's files are sent again. After a cut later run,
  every change since the last successful run is sent again, and repeated deletions are tolerated. An
  uploader that writes its record first, and asks the site what arrived, sends only what is missing.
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
- Copies sent one after another hold one connection at a time. The other two publishing workflows can
  each hold one as well, so the total stays at three or fewer.

### Trying again

- A script repeats an attempt by itself. A `uses:` step is repeated by giving the first attempt
  `continue-on-error: true` and running the next when `steps.<id>.outcome == 'failure'`; `outcome` is
  the result before `continue-on-error` is applied
  ([contexts](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/reference/workflows-and-actions/contexts.md)).
- YAML anchors avoid writing the same settings for two steps
  ([reusing workflow configurations](https://github.com/github/docs/blob/4810584fb4e8cbac9a162cda0bdcad0b35de0dea/content/actions/concepts/workflows-and-actions/reusing-workflow-configurations.md)).
  The page's example anchors an `env:` mapping.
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

- A record that lists every file with its size, served by the site, gives the size of a copy without
  asking the FTP server. The present library's `.ftp-deploy-sync-state.json` is one, and the live host
  serves it publicly (this repository's documents record answered `200`).
- A record does not include itself, nor what somebody put there by hand.
- The present library leaves out anything whose name starts with `.git`, and `node_modules`
  ([`module.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/module.ts)). An uploader of
  our own sends every file it is given, so its count needs no such rule.

## How comparable projects do it

- **`FTP-Deploy-Action` v4.4.0**, released April 2026, is the newest release. Inputs used here:
  `local-dir`, `server-dir`, `state-name`, `dry-run`, `dangerous-clean-slate`, `exclude`, `timeout`
  ([`action.yml`](https://github.com/SamKirkland/FTP-Deploy-Action/blob/v4.4.0/action.yml)). One
  `server-dir` with its own record per site is its ordinary use; it has no notion of several folders
  in one call.
- **This repository** already runs three independent uploads (production, staging, documents), each
  with its own record, two of them into folders inside the first one's.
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
  v4.4.0, still its newest release, bundles 5.0.5. The later notices, mended between 5.2.0 and 6.2.8,
  need a hostile server, which can stall or crash the client, or a text encoding that the sync library
  does not set. The worst of them
  ([GHSA-5rq4-664w-9x2c](https://github.com/advisories/GHSA-5rq4-664w-9x2c)) is in a method for
  downloading whole folders that the sync library does not call.

## Pitfalls & regrets

- **Names from other repositories reach the FTP command line.** Git allows line breaks in file names.
  `basic-ftp` 5.0.5 sends them unchecked, so a file name with a line break ran as an FTP command under
  the site's login (trial). 6.2.8 refuses such a command, and then the upload stops half way. The
  name is better refused before anything is sent.
- **They reach the run's log as well**, wherever an upload prints the names it sends. The runner obeys
  `##[command]` [wherever it stands in a
  line](https://github.com/actions/runner/blob/v2.338.2/src/Runner.Common/ActionCommand.cs#L132), so
  a file named `x##[add-mask]e` would hide that letter in everything the job prints or hands on.
- **A green run proves neither a removal nor a place.** With the present library a refused step, an
  unreadable record and the prefix bug all end successfully. Whatever the uploader, ask the site
  afterwards.
- **Only what is written last can say that an upload finished.** Any other file of the upload may be
  replaced early in a run that is then cut.
- **A record cut while being written** is read by the present library as "first publish" (trial): the
  run ends green with its record in place, and a file that had left the copy is still served. A record
  sent under another name and then renamed cannot be cut.
- **A half-replaced file whose source goes back** before the next successful run is judged unchanged
  by a record that knows only the last success, and stays broken until that file changes again (trial
  with the present library). A record written first, without a hash for each file about to change,
  prevents it (trial).
- **Damage done by hand on the host is not seen** by an uploader that trusts its record (trial). It
  needs a way to send a copy again whole.
- **The client must not be fetched during a run.** A package registry that is slow or down would then
  stop a removal, and the tests would not run what a run uses.
- **A top-level `boards` entry in the site's build output** would, on the build that later dropped it,
  make production's sync remove every copy. It belongs on the reserved list beside `OrganizationPage`
  and `staging` in `docs/DEPLOYMENT.md`.
- **The present action leaves out every name that starts with `.git`**, so a repository named
  `.github`, or a file with such a name, would be missing without a word. An uploader of our own sends
  what it is given.

## Recommendation for this repo

Send each copy on its own with an uploader of our own, one after another, and the index last. No
refused step can then reach the site, staging or another copy; a copy that is left alone needs no
rebuilding; a removal is complete; and what is finished stays finished whatever breaks afterwards.

**Layout on the server**

```
/boards/                        the index, sent last
    index.html
    record.json                 its record, which also lists the copies that are live
    _site/…                     the files all pages share
    <repo>/                     one copy, sent on its own
        record.json             its record: the commit, and every file with size and SHA-256
        index.html
        docs/…
```

**Two rules in the uploader**

- Every command that changes something names its target by an absolute path, checked first: the folder
  it was given plus a relative path in one of the folder's own places, with no empty, `.` or `..` part.
  So the index's upload can name no copy, and a copy's can name neither the index nor another copy. A
  record on the site that lists a path outside them counts as no record.
- No command that changes the current folder is sent, so none of the client's helpers that do
  (`ensureDir`, `clearWorkingDir`, `uploadFromDir` and others) is used.

**One upload, with one login for each attempt**

1. Ask the site for the folder's record, and stop if it is not the one the run compared with.
2. Make the folder and write the record as not complete, without a hash for every file about to be
   sent or deleted. Go on only when the site serves exactly this record at the folder's address. That
   shows that the folder on the server is the one behind the address.
3. Delete the files that left and then the folders, the deepest first. Make the new folders. Send the
   files that differ.
4. Ask the site for every file of the folder, and for every file and folder that left.
5. Write the record again, complete when nothing was amiss.

A refusal to make or delete something is no failure by itself, since it may be there, or gone,
already. The next file, or step 4, shows whether it mattered. Up to three attempts, 30 and 120 seconds
apart, each send only what is still missing. When something stays amiss, the record stays "not
complete", so the next run takes the copy up again.

**A removal** writes the record the same way, deletes what it lists, asks the site, and only then
deletes the record and the folder. The copy's address has to answer `404`. A file that somebody put
there by hand keeps the folder from going, and the run has to say so.

**Size check.** Total = prepared files and bytes for what will be uploaded, plus the recorded sizes of
each copy left as it is. A `404` for a record means that nothing is there. Any other failure means
unknown, and that copy is not touched. Keep the limit as a repository variable.

**The client** is committed as published, with its licence and a `package.json` that names its version,
so that GitHub can raise notices against it.

**The uploads that exist stay as they are.** The site, staging and the documents keep the present
action, with the flaws found here: #132, #134 and, for the first two, #135.

**Report upstream:** the prefix bug and the change of kind to `SamKirkland/ftp-deploy`, the old bundled
`basic-ftp` to `SamKirkland/FTP-Deploy-Action`, and the empty file under TLS 1.3 to
`patrickjuchli/basic-ftp`.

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

20. `basic-ftp` sends a file to the path it is given.
    > `return this._uploadWithCommand(source, toRemotePath, "STOR", options)`

    [Client.ts](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/Client.ts), 6.2.8.
21. It renames by the two paths it is given.
    > `await this.send("RNFR " + validSrc)` `return this.send("RNTO " + validDest)`

    [Client.ts, `rename`](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/Client.ts), 6.2.8.
22. Its helper for making folders changes the current folder.
    > This function also changes the current working directory to the given path.

    [Client.ts, `ensureDir`](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/Client.ts), 6.2.8.
23. Its data connection takes up the TLS session of the control connection.
    > `session: ftp.tlsSessionStore ?? ftp.socket.getSession()`

    [transfer.ts](https://github.com/patrickjuchli/basic-ftp/blob/v6.2.8/src/transfer.ts), 6.2.8.
24. ProFTPD demands that.
    > As of ProFTPD 1.3.3rc1, `mod_tls` only accepts SSL/TLS data connections that reuse the SSL session of the control connection, as a security measure.

    [mod_tls.html](https://github.com/proftpd/proftpd/blob/v1.3.9g/doc/contrib/mod_tls.html), 1.3.9g.
25. The runner's `curl` does not reuse a connection that began unencrypted when TLS is demanded.
    > debian/patches/CVE-2026-4873.patch: do not reuse a non-tls starttls connection if new requires TLS in lib/url.c.

    [Ubuntu's changelog](https://changelogs.ubuntu.com/changelogs/pool/main/c/curl/curl_8.5.0-2ubuntu10.9/changelog), 8.5.0-2ubuntu10.9; the runner image carries 8.5.0-2ubuntu10.16.
26. Commons Net leaves taking up the session to whoever uses it, and Python's `ftplib` has no way to.
    > The default implementation is a no-op

    > `conn = self.context.wrap_socket(conn, server_hostname=self.host)`

    [FTPSClient.java, `_prepareDataSocket_`](https://github.com/apache/commons-net/blob/rel/commons-net-3.13.0/src/main/java/org/apache/commons/net/ftp/FTPSClient.java), 3.13.0; [ftplib.py, `ntransfercmd`](https://github.com/python/cpython/blob/v3.14.0/Lib/ftplib.py), 3.14.0.
27. Both servers replace a file by renaming another over it, ProFTPD where files may be overwritten.
    > `if (rename(renamefrom, name) < 0) {`

    > Deny the rename if AllowOverwrites are not allowed, and the destination rename file already exists.

    [ftpd.c, `dornto`](https://github.com/jedisct1/pure-ftpd/blob/1.0.55/src/ftpd.c), 1.0.55; [mod_core.c](https://github.com/proftpd/proftpd/blob/v1.3.9g/modules/mod_core.c), 1.3.9g.
28. ProFTPD asks for the same setting before `STOR` replaces a file.
    > `pr_log_debug(DEBUG6, "AllowOverwrite denied permission for %s", cmd->arg);` `pr_response_add_err(R_550, _("%s: Overwrite permission denied"), cmd->arg);`

    [mod_xfer.c](https://github.com/proftpd/proftpd/blob/v1.3.9g/modules/mod_xfer.c), 1.3.9g.
29. The present library accepts any server certificate unless it is told to be strict, and
    `spaceship-deploy` does not tell it.
    > `const rejectUnauthorized = args.security === "strict";`

    > `"security": withoutDefaults.security ?? "loose",`

    [deploy.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/deploy.ts) and [utilities.ts](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/utilities.ts), 1.2.5.

## Gaps

- **The live host's FTP server is unidentified**, and no connection was made to it. The first upload
  has to be watched for three things that the trials cannot show: that the host lets a file be renamed
  over one that stands there, what its certificate says, and how long a file and a folder take.
- **`ftps-legacy`**, which encrypts from the first byte, was not tried with the uploader.
- **The present library** was tried on fewer servers: the `//` removal, hidden-file listing and in-place
  overwrite on Pure-FTPd 1.0.50 only, the refused steps on pyftpdlib only. Whether this host ever
  refuses a step is not known. Whether cPanel's ProFTPD configuration sets the 300-second transfer gap
  was not established.
- **FTP connection limits of this account and plan:** not found.
- **Spaceship's own pages** were not opened. This account's limits come from its control panel; those
  of the other plans rest on a review and a search excerpt.
- **Upload rate for large files** to this host was never measured, so the time estimates carry it as
  an assumption. They are estimates, not measurements.
- **cPanel's default values** for connection and idle limits are not on its documentation page.
- **Artifact storage** allowance and compressed size for 220 MB in a public repository were not
  established; one-day retention limits the exposure.
- **The trials ran on a local machine**, none of them in a run on GitHub. The prefix bug, the paths that
  change kind and the misplaced uploads were reproduced with the action's released file, the line-break
  injection through the library from npm.
- **Dot folders over HTTPS:** reading the record under `/boards/.dashboards/` assumes the host serves
  a dot-named folder.
