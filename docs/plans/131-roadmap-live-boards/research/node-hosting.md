# A small Node.js service on the present hosting

## Question

What can a small Node.js application on the Spaceship shared plan (cPanel, LiteSpeed) be relied on for,
and what has to be tried there before anything depends on it? An answer has to cover how the host runs
and limits it, where it may write, how this repository's upload brings and restarts it with a staging
copy apart from the live one, where its token stands, and what stands in for it if it does not fit.

## Bottom line

- **Make the application take writes only.** It stores each document as a file in a web-served folder,
  and the web server answers every reader. It holds nothing in memory, uses no package, and is safe when
  two copies of it run at once. Documentation supports this shape; the account has not been tried.
- **The host can stop it at any time and may run more than one copy.** How long an idle process may stay
  is a setting of the server, unknown here; the configuration OpenLiteSpeed ships says 300 seconds [5].
  LiteSpeed has had recent defects that left several or old processes running. A write needs a lock that
  a killed process does not keep, plus write-aside and rename. In a local trial, every way without such a
  lock let an older document replace a newer one.
- **The largest risk is the filter in front of the application.** The stock rules of common web firewalls
  refuse `PUT` and a `Content-Encoding` header [13]. ModSecurity's own engine also refuses a JSON body
  over 128 KB [12]; LiteSpeed has an engine of its own, so that limit is not shown for this host. By a
  search engine's text, Spaceship's shared plans run Imunify360 [22]. Which form of write passes is the
  first thing to try.
- **A restart by file upload is documented but not dependable.** `tmp/restart.txt` is the documented way.
  A report of December 2026 shows it, and the panel's Restart button, leaving the old process running.
  The application should also exit by itself when an uploaded release marker changes.
- **The token belongs in a file outside every web-served folder**, not in the panel's environment
  variables, which most likely end as plain text in an `.htaccess` file.
- **The stand-in is a PHP script** with `flock` and rename: no process to restart or idle out, but a
  second language. Uploading each update over FTPS cannot refuse an older document.

## Findings

Strength: **established** (specification, or vendor documentation and code that agree), **common
practice**, **one source**, **observed** (read or run here), **inferred**. All pages were read on
29 December 2026. Numbers in brackets point to the claims below. Spaceship's own pages answer 403 to
automated reads, so what they say is quoted from a search engine's excerpts and counts as weaker.

### What runs on the host

- **CloudLinux's Node.js Selector behind LiteSpeed.** Spaceship's help page names CloudLinux and
  Passenger [1], and the live site answers `server: LiteSpeed` (observed). LiteSpeed reads the Passenger
  lines the panel writes but runs the application with its own launcher, `lsnode` [2]. So Passenger's
  own settings for process count and idle time do not apply. *Fairly sure*: three sources agree, but
  the panel has not been opened.
- **The source of that launcher** is public only in OpenLiteSpeed, LiteSpeed's open sibling. The host
  most likely runs the commercial server, which is closed. Behaviour read from the source is *inferred*
  for this host.
- **Node.js versions.** Spaceship's page is excerpted as offering 6.x to 24.x (one source, weak).
  Node 22 ends in April 2027 and Node 24 in April 2028 [3]. Both are in maintenance; Node 26 has been the
  active long-term version since 28 October 2026. CloudLinux can package it too, and the host decides
  what it installs.
- **The startup file.** The launcher loads it with `require` and takes over `listen()`; standard output
  goes to `/dev/null` unless `LSNODE_CONSOLE_LOG` is set [4]. A CommonJS `app.js` is the safe form.

### Stop, processes, memory, connections

- **Idle stop** (inferred): how long an application may stay without a request is a setting of the
  server, and from 1.9.5 OpenLiteSpeed's launcher itself exits after that time. The configuration
  OpenLiteSpeed ships says 300 seconds for Node.js applications; its help gives "not stopped" as the
  default of the setting [5]. The value on this host is unknown (trial 6). With 320 updates a day the
  average gap is about 4.5 minutes, so at 300 seconds many updates would meet a stopped application.
- **Several processes** (established that it happens, not how often here): OpenLiteSpeed configures one
  instance for a Node.js application, but LiteSpeed's release log records fixes for processes left
  running in 6.3.7 and 6.4.0 [6], and LiteSpeed's CloudLinux trouble page records pile-ups of `lsnode`
  processes.
- **Account limits.** The panel shows 2 GB of memory and 20 entry processes. Spaceship's acceptable use
  policy is excerpted as giving 200 processes, and it forbids stand-alone daemons [7]. CloudLinux counts
  threads in that number [8]. An idle Node 22 application here had 7 threads and 47 MB, and 136 MB after
  parsing a 2.5 MB document 20 times (observed, 4-core machine). Memory is no constraint for one writer.
- **Entry processes.** A plain file does not take one: CloudLinux counts new requests for CGI and PHP,
  and says LiteSpeed counts differently [9]. What a request to a Node.js application costs under
  LiteSpeed is not documented. Readers served from files cannot use up the 20 (inferred). Readers served
  or held by the application might.

### Largest body, longest time, what lies between

- **LiteSpeed's own size limit** is a server setting that is practically unlimited on 64-bit systems by
  its documentation [10]. The value on this host is not visible.
- **The web firewall.** Node.js requests are scanned by ModSecurity rules under LiteSpeed since 6.3.4
  [11]. With ModSecurity's recommended settings a JSON body may hold 128 KB; a multipart file part is
  not counted against that, only against 12.5 MB [12]. Those limits belong to the ModSecurity project's
  engine. LiteSpeed has its own, whose release log adds the reading of JSON bodies only in the
  pre-release 6.4.0 RC2 [11], so they are not shown to hold here. The stock OWASP rule set allows `GET`,
  `HEAD`, `POST` and `OPTIONS`, lists `Content-Encoding` and `Expect` (which some clients add to large
  requests on their own) as restricted headers, and does not list `application/gzip` as a body type [13].
  The host's real rules are not known.
- **So the filters constrain the form of a write.** Under those stock values a `POST` as
  `multipart/form-data` with the compressed document as a file part is the form most likely to pass.
  Node reads it without a package, through `new Response(body, {headers}).formData()` (observed, 22.24).
- **Time.** LiteSpeed closes a connection with no traffic for its "Connection Timeout" [14], whose value
  here is unknown. The configuration OpenLiteSpeed ships gives a Node.js application 60 seconds to begin
  its first answer on a new connection [5]. A write here needs well under a second of work: 9 ms to
  decompress and parse 2.5 MB (observed).
- **Buffering, compression, long answers.** The configuration OpenLiteSpeed ships does not buffer an
  application's answers [5]. An unfinished answer counts as activity for the idle exit. How long this
  host lets one answer stay open, and whether it compresses or caches application answers, is not
  documented.
- **What the host does to a plain file** (observed): the 1,061,842-byte
  `OrganizationPage/docs/plans/org-work-board/board.json` arrives uncompressed although `gzip, br` was
  offered. It has `Last-Modified`, no `ETag`, no `Cache-Control`, and a matching `If-Modified-Since`
  gets 304.

### Files, addresses, code and restart

- **Writing.** The application runs as the account's user inside CageFS, so it can write anywhere in the
  home folder, a web-served folder included (inferred from the model; to be tried). Files survive a
  restart. Nothing in memory does.
- **Uploads.** The upload action removes only files that its own record for that `server-dir` lists
  ([`ftp-deploy-nested-sync.md`](../../8-docs-only-deploy-skip/research/ftp-deploy-nested-sync.md)). A
  code upload therefore leaves data, token and counters alone if they stand in other folders. The
  manual `clean` option of staging deletes everything under the staging folder.
- **A path or a subdomain** can each lead to an application: the panel asks for an application URL and
  writes a `CLOUDLINUX PASSENGER CONFIGURATION` block (`PassengerAppRoot`, `PassengerBaseURI`, ...)
  into the `.htaccess` of the folder behind that URL (common practice, seen in public files) [15].
- **The upload action needs one change.** `.github/actions/spaceship-deploy` refuses a folder without
  `index.html` (repository, step "Resolve FTP settings").
- **Restart.** LiteSpeed documents touching `<app root>/tmp/restart.txt` [16]. OpenLiteSpeed restarts
  when the file's modification time changes [17]. The upload action sends a file only when its content
  changed, so the file must hold something new each time, such as the run id.
- **It can fail** (one source, 4 December 2026): the old process stayed after `tmp/restart.txt`, the
  Restart button and the panel's command line tool; only Stop followed by Start ended it [18].

### Where the panel keeps variables

Under LiteSpeed the panel maintains a second block, `CLOUDLINUX ENV VARS CONFIGURATION`, inside
`<IfModule Litespeed>` in that same `.htaccess` [15], and LiteSpeed's documentation sets a Node.js
application's variables there with `SetEnv` [19]. The two public files seen had no `SetEnv` line in the
block, so that the panel writes values there is *inferred*. The web server does not normally serve
`.htaccess`, but it is a plain-text copy of the secret in a web-served folder.

### Two processes writing one document (observed)

Two processes, no shared memory, one 2.6 MB document under a fixed name, a counter in the document, 150
sends each, and a third process reading without pause. Node 22.24, Linux. Two runs without kills.

| Way | Reader saw half a document | Older replaced newer |
|---|---:|---:|
| Compare, write over the file | 185 of 287 and 284 of 411 reads | 0 and 1 |
| Compare, write aside, rename, no lock | 0 | 11 and 8 |
| A file per counter, then link the highest to the fixed name | 0 | 4 and 6 |
| Lock file with a fixed name, broken when it looks old | 0 | 3 and 2 (one run ended without the newest) |
| Lock made of numbered names never used twice (`link`), then rename | 0 | 0 and 0 |
| Lock on a Linux abstract socket, then rename | 0 | 0 and 0 |

- The last two also held in three runs each with four processes, and in runs where writing processes
  were killed with `SIGKILL` 15 to 121 times; no run stuck. Holders were made to stall 120 ms now and
  then, which is what defeats the age-based lock.
- A file per counter that is never overwritten is safe by itself. The race returns at whatever single
  name points to the newest one, an index included, so that pointer needs the lock too.
- Node's `fs` offers no `flock`. PHP does, and the kernel releases it when the file is closed [20].

## How comparable projects do it

- **[`write-file-atomic` 7.0.0](https://github.com/npm/write-file-atomic/blob/v7.0.0/README.md)** writes
  aside and renames, and queues writes to one file (`writeFileAtomic(filename, data, [options])`). The
  queue lives in one process, so it does not order two processes.
- **[`proper-lockfile` 4.1.2](https://github.com/moxystudio/node-proper-lockfile/blob/v4.1.2/README.md)**
  locks with `mkdir`, refreshes the lock's `mtime`, breaks a stale one (`stale`, default 10,000 ms) and
  reports a lost one (`onCompromised`). A lock judged by age can be lost; its owner is told, not stopped.
- **LiteSpeed's `lsnode.js`**
  ([v1.9.6](https://github.com/litespeedtech/openlitespeed/blob/v1.9.6/dist/fcgi-bin/lsnode.js)) ends
  its process when its socket is replaced, and after the idle time the server hands it, if it hands it
  one. An application on it has to expect both.
- **Passenger** describes `restart.txt` as made for shared hosts that offer only FTP
  ([Restarting applications](https://www.phusionpassenger.com/library/admin/apache/restart_app.html)).

## Pitfalls and regrets

- **State in memory** (a counter cache, a queue of unsaved writes) is lost at an idle stop and differs
  between two processes.
- **Keeping the application alive** with a cron ping or a timer spends processes and drifts toward the
  daemon the host forbids. Let it stop.
- **`Last-Modified` has a resolution of one second** and there is no `ETag`: two writes within a second
  can leave a reader with the older one behind a 304. The application can set each new file's time at
  least one second past the previous one (`fs.utimes`).
- **A temporary file inside a served folder** can be read by anyone who guesses it, and stays behind
  after a kill. Write it in the private folder and rename it in; clear old ones.
- **One wrong `.htaccess` line** takes down everything below it. Keep the data folder's file, if it needs
  one, in the repository and test it on staging.
- **Staging shares the account.** Its folders, token and processes can be separate; the user, the limits
  and the FTPS password are not. A staging fault can exhaust, or delete, what the live site uses.
- **The FTPS password reads the whole home folder**, the token file included. Anyone who can change a
  workflow that uses it can read the token.
- **A lock that records a process id** can be kept for ever if the system gives the id to another
  process. Record the process start time (`/proc/<pid>/stat`) beside it.

## Recommendation for this repository

**The service.** A Node.js 24 application (22 if 24 is not offered): `app.js` in CommonJS, only
`node:http`, `node:fs`, `node:zlib`, `node:crypto`, no dependency, and no "Run NPM Install". It answers
two things: the write, and a small status request that names the release and the Node version, for the
upload to check. Readers get files from the web server, so no reader waits for a process to start,
holds one, or depends on the application being up. An application that also answers readers is not
chosen for those reasons.

**A write.** Queue per document in the process. Then take the numbered-name lock, read the held counter,
ignore an older one, record the counter in the private folder, write the document aside there, set its
time, rename it into the served folder, release. Record the counter *before* the rename and accept an
equal counter again: a process killed between the two is then repaired by the sender's retry. The lock
over files is preferred to the abstract socket because it stays inside the account's folders, while a
socket name lives in a space other accounts on the machine may share (inferred).

**Folders** (as the FTP login sees them; the names are placeholders):

```
/live-service/production/app/        code; app.js, package.json
/live-service/production/app/tmp/    restart.txt and the release marker (second upload)
/live-service/production/private/    token, counters, locks, temporary files; never uploaded
/live-service/staging/app/           the same for staging
/live-service/staging/private/
/spartanlaboratories.org/<data>/           live documents, served as files
/spartanlaboratories.org/staging/<data>/   staging documents
```

- Which URL leads to the application and to `<data>` is a matter of addresses. The hosting asks three
  things of them: the data folder is not under `/boards/` or `OrganizationPage/docs`; the folder behind
  the application URL, whose `.htaccess` the panel writes, is in no folder that an upload can empty
  (staging's `clean` can); and the site build never contains an entry of the same top-level name.
- Each copy derives its folders from where its own code stands, so staging cannot be pointed at live
  data by a setting.
- **Token:** `private/token`, mode 0600, made by hand, read at each request so that replacing it needs
  no restart. It travels in a header or the body, never in the address, and is never logged.
- **Upload:** first the code into `app/`, then a changed `restart.txt` and release marker into `app/tmp/`,
  which then has its own upload record. The application compares the marker at each request and on a
  timer and exits when it changed; LiteSpeed starts a new process at the next request. The workflow
  then asks for the status until it names the new release, and fails if it does not.
- **Staging first:** the service is code of the site, so staging gets it automatically and production
  gets the same artifact after approval. It is an artifact of its own, since the site artifact goes into
  a web-served folder.

**If Node.js does not fit: PHP.** It does the same with `flock` and rename, needs no panel application
and no restart, and goes up with the present action. Against it: it is a second language beside the
JavaScript of the library and the Kotlin to come; its code stands in the served folder; and each request
takes one of the 20 entry processes. The same firewall stands in front of it. It is thrown away at the
later move, as the Node.js application is.

**No service (FTPS per update) is rejected.** FTP has no "replace only if older", so two senders or a
late retry can put old data over new. The sender would hold a password that can write the site, or
needs a second FTP account limited to the data folder [21], and it would have to change at the later
move.

### On the account: what a person does once

1. cPanel, "Setup Node.js App" (Spaceship lists it under its "Exclusive" section), "Create application".
2. Choose the Node.js version, mode "production", application root `live-service/staging/app`, the
   staging application URL, startup file `app.js`. Note every field the screen offers.
3. Add no environment variable and do not run NPM install.
4. In File Manager, make `live-service/staging/private/token` with a new long random value, mode 0600.
   Give the sender the same value through its own secret store.
5. Copy what the panel wrote: the `.htaccess` behind the application URL.
6. Repeat for production, with its own token, once the trials have passed.

### Trials, in order

All on the staging copy. "Workflow" means a manual workflow with a throwaway token.

| # | What is tried | How | Who | Passed when | It decides | A failure means |
|---|---|---|---|---|---|---|
| 1 | The panel's offer | Open "Create application" | Person | Node 22 or 24 offered; application root outside a served folder accepted | Node.js or not | No current Node: PHP |
| 2 | A hello application | Steps 1 to 5; request it over HTTPS | Person, then anyone | 200; Node version shown; `.htaccess` blocks and log file located | The shape at all | It does not start: PHP |
| 3 | Writes get through | `POST` and `PUT`; `Authorization`; JSON of 100 KB, 200 KB, 2.6 MB; gzip as a multipart file part, as `application/gzip`, with `Content-Encoding`; a body of boards' real text. From where the sender runs, too | Workflow and sender | A form carrying a 2.6 MB document arrives byte for byte, with no block or challenge | The form of a write | Ask the host to relax the rule, or see whether the panel's ModSecurity switch for that domain helps. PHP meets the same filter. Nothing passes: no service on this host |
| 4 | Files | Read a private file, write aside in `private/`, rename into the served folder; fetch at once, again and again | Workflow | New content at once; rename works; file readable by the web server, private folder not reachable | Readers served as files | Stale or unwritable: the application answers reads, or PHP |
| 5 | Restart by upload | Change code and marker, upload, poll the status; 10 times, also while requests run | Workflow | New release within seconds, every time | Unattended deploys | A person presses Stop and Start after each deploy, or PHP |
| 6 | Idle stop | Wait 15 minutes, request, compare process id | Workflow | Answers within the sender's time limit | Sender's timeout and retry | Longer timeout |
| 7 | Several processes | 10 slow requests at once, each naming its process id; also across a restart | Workflow | Count known; lock holds with real processes | Nothing to drop: the lock stays | Lock fails: find another before use |
| 8 | Environment variable | Add a dummy one, search the `.htaccess` files | Person | Known where it lands | Confirms the token file | Nothing; the file is used anyway |
| 9 | Limits seen | "Resource Usage" while a modest burst of writes and static reads runs | Person | No faults; static reads take no entry process | Readers from files | Look at the limit hit before building on |
| 10 | Logs | Read the application's and the access log | Person | No token in either | Where the token travels | Change the header or the logging |
| 11 | A week of running | Hello application and a daily round of writes | Workflow, person | No piled-up processes, no warning from the host | Whether to move on | PHP |

### What stays the same on a later server

The addresses, the token check, the counter rule, write-aside and rename, documents served as files, and
code that needs only Node.js. What goes: the panel application, `restart.txt`, the release marker and
these filters and limits. The lock stays correct with one process and costs nothing to keep or remove.

**Kotlin:** this question has no Kotlin in it; the folders and the write rule are what a Kotlin service
would take over.

### What it takes, by repository

| Repository | Piece of work | Has to be there first |
|---|---|---|
| OrganizationPage | A trial application and a manual workflow for trials 3 to 7 | The panel steps; a token for staging |
| OrganizationPage | An input of the upload action for the file a folder must contain | Nothing |
| OrganizationPage | The service, with a test of two processes writing one document | Trials 1 to 5 passed; the form of a write and the addresses settled |
| OrganizationPage | Deploy jobs: own artifact, two uploads, status check, staging then approved production | The service; the upload action's input |
| OrganizationPage | A check that the site build holds no entry named like the data or application folder; `docs/DEPLOYMENT.md` | The addresses |
| `.dashboards` | Nothing from this question | |

The sender stands outside these repositories and has to send the form that trial 3 lets through.

## Load-bearing claims

1. "The feature is powered by CloudLinux and runs applications using Passenger."
   [Spaceship help](https://www.spaceship.com/knowledgebase/setup-nodejs-application-spaceship-hosting/).
   **Unclear:** the page answers 403 to a direct read, and only a search engine's text of it shows the
   sentence.
2. "LiteSpeed supports the Apache mod_passenger configuration generated through CloudLinux selectors.
   However, behind the scenes, LiteSpeed's is a completely different implementation."
   [LiteSpeed CloudLinux](https://docs.litespeedtech.com/lsws/cp/cpanel/cloudlinux/), read 29 December 2026.
3. Table rows "22.x ... Maintenance LTS ... 2027-04-30" and "24.x ... 2028-04-30".
   [Node.js Release](https://raw.githubusercontent.com/nodejs/Release/main/README.md), read 29 December 2026.
4. `var consoleLog = process.env.LSNODE_CONSOLE_LOG || '/dev/null';` and
   `serveApplication(require(startupFile));`
   [`lsnode.js` v1.9.6](https://github.com/litespeedtech/openlitespeed/blob/v1.9.6/dist/fcgi-bin/lsnode.js).
5. The idle time is a setting of the server. OpenLiteSpeed's shipped configuration holds
   `extMaxIdleTime 300`, `initTimeout 60` and `respBuffer 0` under `nodeDefaults`
   ([`httpd_config.conf.in` v1.9.6](https://github.com/litespeedtech/openlitespeed/blob/v1.9.6/dist/conf/httpd_config.conf.in)).
   Its help says: "When set to "-1", the external application will not be stopped by the server unless
   running in ProcessGroup mode where idle external applications will be stopped after 30 seconds.", with
   the default value -1
   ([App Server help, v1.9.6](https://github.com/litespeedtech/openlitespeed/blob/v1.9.6/dist/docs/App_Server_Help.html)).
   The launcher exits by the time the server hands it:
   `console.error('lsnode: no request in ' + maxIdleSecs + ' seconds, exit.');` (`lsnode.js`, v1.9.6;
   absent in v1.9.4). The line `setMaxIdleTime(300)` in `appconfig.cpp` is no evidence of a default: the
   configuration is read over it a few lines further on. All of this is OpenLiteSpeed's code, not the
   commercial server's.
6. "Improve nodejs process management to avoid lingering idle workers." (6.3.7, 23 September 2026) and
   "Address Node.js application process management issue that leaves multiple worker processes running."
   (6.4.0 RC1, 13 August 2026).
   [Release log](https://download.litespeedtech.com/products/litespeed-web-server/release-log).
7. "Running stand-alone, unattached server-side processes/daemons is strictly prohibited."
   [Spaceship hosting AUP](https://www.spaceship.com/legal/hosting-aup/). **Unclear:** the page answers
   403 to a direct read. A search engine's text of it shows the sentence, though not in every search, and
   gives 20 entry processes and 200 processes on the Essential, Pro and Supreme plans.
8. "NPROC controls the total number of processes and threads within LVE."
   [CloudLinux limits](https://docs.cloudlinux.com/cloudlinuxos/limits/), read 29 December 2026.
9. "The process enter's into LVE when there is a new HTTP request for CGI/PHP." and "In the case of
   working with the LiteSpeed web server, the Entry processes limit implementation differs from the one
   implemented in Apache." (same page).
10. "Specifies the maximum size of an HTTP request body. For a 32Bit OS, 2GB is the hard limit. For a
    64Bit OS, it is virtually unlimited."
    [Server tuning help](https://github.com/litespeedtech/openlitespeed/blob/031b2c8973b3d377efad54f165decd5ce8b9a4a5/dist/docs/ServTuning_Help.html).
11. "Fix nodejs/python applications skipping modsecurity scanning issue." (6.3.4, 1 August 2025) and "Add
    JSON request body processing for mod_security engine." (6.4.0 RC2, a pre-release),
    [release log](https://download.litespeedtech.com/products/litespeed-web-server/release-log).
12. "With the default settings, ModSecurity allows 12.5MB for SecRequestBodyLimit and 128kB for
    SecRequestBodyNoFilesLimit", "every byte that is not part of the file content counts against the
    SecRequestBodyNoFilesLimit" and "if the content type of the request is JSON, XML, or URL-encoded,
    then SecRequestBodyNoFilesLimit (the lower value) will be the effective limit".
    [ModSecurity project](https://modsecurity.org/20260222/how-big-is-too-big-a-deep-dive-into-modsecurity-request-body-limits/),
    22 February 2026. It describes the ModSecurity project's engine, not LiteSpeed's.
13. `tx.allowed_methods=GET HEAD POST OPTIONS`; `tx.restricted_headers_basic=/content-encoding/ ... /expect/`; the
    default `tx.allowed_request_content_type` lists urlencoded, multipart/form-data, XML, SOAP, JSON and
    two report types, and no gzip type.
    [`crs-setup.conf.example` v4.20.0](https://github.com/coreruleset/coreruleset/blob/v4.20.0/crs-setup.conf.example).
    The newest rule set, 4.32.0 of 22 December 2026, has the same methods and headers and no gzip type
    either; it drops the two report types from the list and lets any `application/*+json` type pass.
    Whether this host runs these rules is not known.
14. "Specifies the maximum connection idle time allowed during processing one request. The connection will
    be closed if it has been idle, i.e. no I/O activity, for this period of time." (source of claim 10).
15. "# DO NOT REMOVE. CLOUDLINUX PASSENGER CONFIGURATION BEGIN" and "# DO NOT REMOVE OR MODIFY.
    CLOUDLINUX ENV VARS CONFIGURATION BEGIN" followed by `<IfModule Litespeed>`. Two public files:
    [one](https://github.com/adharshchottu/nodejs_in_cpanel/blob/main/.htaccess),
    [two](https://github.com/avsp20/QCA/blob/master/.htaccess), read 29 December 2026.
16. "The application can be restarted by touching the <app_root_dir>/tmp/restart.txt file."
    [LiteSpeed CloudLinux](https://docs.litespeedtech.com/lsws/cp/cpanel/cloudlinux/).
17. `if (st.st_mtime != m_lastmod)` in `RestartMarker::checkRestart`,
    [`localworker.cpp` v1.9.6](https://github.com/litespeedtech/openlitespeed/blob/v1.9.6/src/extensions/localworker.cpp).
18. "On the test account, the process started by the first publish was still running after each of these:"
    and "Stop app, then Start app, clears it. Stop app alone doesn't."
    [siteorigin/builder issue 3382](https://github.com/siteorigin/builder/issues/3382), 4 and 5 December 2026.
19. "Normally, entering the environment variables in the Node.js selector should be enough but if you find
    they are not taking effect then you can manually do it." followed by `SetEnv SAMPLE_ENV_VAR ...` in
    `.htaccess`.
    [LiteSpeed CloudLinux issues](https://docs.litespeedtech.com/lsws/cp/cpanel/ts-cloudlinux/).
20. "the lock is released either by an explicit LOCK_UN operation on any of these duplicate file
    descriptors, or when all such file descriptors have been closed."
    [flock(2)](https://man7.org/linux/man-pages/man2/flock.2.html); and "If newpath already exists, it will
    be atomically replaced" [rename(2)](https://man7.org/linux/man-pages/man2/rename.2.html); "If newpath
    exists, it will not be overwritten." [link(2)](https://man7.org/linux/man-pages/man2/link.2.html).
21. "The Directory text box defines the new FTP account’s top level of directory access."
    [cPanel FTP Accounts](https://docs.cpanel.net/cpanel/files/ftp-accounts/), read 29 December 2026.

22. "All Shared Hosting plans include Imunify360, a comprehensive security suite that actively protects
    your website."
    [Spaceship help](https://www.spaceship.com/knowledgebase/protect-website-with-imunify360-spaceship/).
    **Unclear:** the page answers 403 to a direct read. A search engine's text shows the sentence, but it
    could not be tied to this page.

## Gaps

- **Nothing was tried on the account.** Versions offered, the server product and version, the firewall
  rules, the real idle time, the process count and every timeout are unknown.
- **Spaceship's pages were read only as search excerpts.** The excerpted policy gives 512 MB of memory
  to the smallest plan, while the panel shows 2 GB with that plan's file and disk figures. The panel is
  taken as right. A person can open the policy and the help pages in a browser.
- **Processor time, disk traffic and connection limits of this account** were not read from the panel.
- **What a request to a Node.js application, or a held answer, costs in entry processes** under
  LiteSpeed is not documented.
- **Whether the panel writes variable values into `.htaccess`** is inferred (trial 8).
- **Whether Imunify360 challenges or blocks a program that writes many times a day** from a changing
  cloud address was not established (trial 3).
- **Whether the sender can reach the host from every place it runs** was not checked.
- **SSH:** excerpts say it is offered, jailed and off by default. Nothing here needs it.
- **The age of the two public `.htaccess` files** is unknown.
- **The trial of two processes** ran on one local machine and filesystem. It shows which methods are
  wrong; that the right one holds on the host is trial 7.
