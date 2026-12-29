# Research: every repository's boards on the live site

The boards and documents that each repository on the
[org work board](../../org-work-board/index.html) commits under `docs/plans/` and
`docs/dashboards/` are copied to the live site, at
`https://spartanlaboratories.org/boards/<repository>/docs/…`, as that repository's default branch
holds them. One workflow of this repository makes the copies. A change to the two folders that lands
in a listed repository starts it through the API, a change to this repository's own two folders starts
it by itself, and it asks for a check twice an hour, which picks up what neither start brought. It can
also be started by hand. Everything under `/boards/`, the workflow's own pages included, goes live with
no staging and no approval. Every Markdown document opens there as a web page, with its tables and
diagrams drawn.

This repository, findings already on file, and measurements of the boards and of the live host
settle most of what the design needs. The six questions below need evidence from outside.

## What existing findings already answer

- **The upload action.** What its sync record holds, what it deletes, how a first upload goes, what
  it leaves out and what a run cut off partway leaves behind:
  [`ftp-deploy-nested-sync.md`](../../8-docs-only-deploy-skip/research/ftp-deploy-nested-sync.md).
  It is current: `.github/actions/spaceship-deploy` still uses
  `SamKirkland/FTP-Deploy-Action@v4.4.0`.
- **Files the server would execute or obey.** Which names are refused, and why:
  [`host-executable-files.md`](../../8-docs-only-deploy-skip/research/host-executable-files.md).
  It is current. It prefers a list of refused names to an allow list of file types, and advises the
  allow list once anyone but this organization's maintainer writes to the folder. All 14 repositories
  are the organization's own, so the list of refused names still fits.
- **Timed workflows.** When GitHub switches one off, who is told when one fails, and why nothing is
  added to keep one alive:
  [`keeping-packages-between-runs.md`](../../12-untracked-yarn-lock/research/keeping-packages-between-runs.md),
  finding F3.
- **Downloads during a run.** Maven Central has refused downloads to this repository's runs, and the
  npm registry has failed one:
  [the research on builds that outlast a registry outage](../../12-untracked-yarn-lock/research/README.md).
  A check that usually finds nothing to do is better off needing neither.
- **One definition of the production and staging folder defaults.** A composite action beside
  `.github/actions/spaceship-deploy` is this repository's own way of sharing a step between
  workflows, and it needs no outside evidence.

## What measurements settle

Measured on 29 December 2026, on the default branches of the 14 listed repositories, on the live
host, and in the logs of this repository's own uploads.

**The copies.** 1,152 files in 283 folders, about 220 MB: 155 HTML boards (127 MB), 624 Markdown
documents (42 MB), and 373 data files and scripts. The largest file is 3.8 MB. No file has a refused
name, none is a symbolic link, none stands in for a file kept in Git LFS, and every file name is
plain ASCII. The count takes every file under `docs/plans/` and `docs/dashboards/` at these commits;
a later commit changes it, this folder's own files among them:

| Repository | Commit | Files |
|---|---|---:|
| `.dashboards` | `8e89d93` | 98 |
| GeneralTools | `45bca42` | 7 |
| KotlinBottools | `f60d01d` | 312 |
| MyGameClient | `02974ac` | 3 |
| MyGameServer | `ac3135e` | 3 |
| MyGameTools | `85cdfcb` | 54 |
| OrganizationPage | `c0cc5dc` | 82 |
| SpartanGraphics | `e8b11c3` | 95 |
| SpartanLabsBuildFramework | `52c27b7` | 262 |
| SpartanUI | `a461d4e` | 1 |
| WebTools | `8116494` | 235 |
| MagicBot (`9cdcc59`), RivenFell (`b414068`), `.scripts` (no commits) | | 0 |

**The boards' links.** The 155 boards make 21,437 links when opened, all of them by script:

| Links | Lead to |
|------:|---------|
| 9,182 | a Markdown document in the copied folders, 7,624 of them at a heading in it |
| 4,024 | another board or data file in the copied folders |
| 54 | a file of the same repository outside the copied folders (19 files, such as `README.md`) |
| 641 | a board or document on GitHub, on the default branch, that is copied too |
| 7,536 | GitHub for everything else: issues, pull requests, commits, code, boards of a repository that is not listed, and work that has not landed |

- 7,619 of the 7,624 links to a heading reach one under GitHub's own rule for heading anchors. The
  headings of the other five are missing in the documents themselves.
- Of the 641 links to copied boards on GitHub, 600 are on the org work board, which builds all its
  links to other repositories in one line of script. The other 41, on 18 pages, stand as whole
  addresses in the pages' data.
- The 54 links out of the copied folders are written relative to the page, as `../../../README.md`.
- A board asks no other site for anything. It does look for up to four files in `.live/` folders,
  which exist only where boards are being worked on, and copes with their absence.
- Its light or dark look follows the reader's system, unless the reader has chosen one. The choice is
  kept in the browser as `dashboards-theme`, where every page of the site can read it.

**The documents.** 566 of the 624 have tables, and 176 hold 297 Mermaid diagrams: 205 flowcharts, 84
sequence diagrams, 4 state diagrams, 3 class diagrams, and one whose opening line is missing, so
that no renderer can tell its type. 33 more do not draw as they are written, 32 sequence diagrams and
one state diagram, because a semicolon in the text of a message ends the statement there. The largest
diagram is 2,671 characters long. Reference links appear in 99 documents and strikethrough in two.
None has footnotes or formulas. Raw HTML is rare (`details` in three documents, `summary` in five, `a`
in nine), while placeholders such as `<name>` and `<version>` stand in the text of many, and `<script`
appears in text on 105 lines. The largest document is 713 kB.

**The live host.** It answers a request for a folder without its closing slash with a `301` to the
address with the slash, keeping the query. It serves the `index.html` of a folder with dots in its
name (`com.spartanlaboratories.shared.content/`) as a page. It sends `.md` files as
`application/octet-stream`, which browsers download. It sends no `Cache-Control` header.

**Uploads.** Of 92 documents publishes, three failed, each while connecting, after the 90-second
limit. Connecting usually takes about a second, a file about 0.4 seconds, and a new folder between
0.3 and 1 second. The largest upload so far, 206 files and 43 folders, took 85 seconds once and 147
seconds another time. The action has removed a file on this host, but never a folder.

**The hosting account.** Its control panel shows 29.24 MB used of 20 GB of disk space, and 1,135 of
300,000 files, read on 29 December 2026. The copies fit many times over.

**This repository's own landings.** Between 8 November and 26 December 2026, 91 landings on `main`
changed files in the two folders, 81 of them on the org work board, which records what landed in the
other repositories. A push trigger on the two folders starts the workflow at each of them. The org
work board is not brought up to date at every landing: on 29 December, three of the 12 other
repositories that hold commits had moved on from the commit it records.

## Questions

### 1. How does the workflow learn of a change in another repository, and what happens when its runs are late, overlap or are cut off?

The options worth comparing:

- a timed run, with starts by hand and through the API as well;
- a start sent by the other repository's own workflow, which needs a token kept in each repository;
- a push trigger, for this repository's own boards and for the data of the org work board.

An answer has to establish:

- whether a push in another repository can start a workflow of this one when nothing is added to
  that repository;
- which API calls start the workflow, and the least permission a token needs for each;
- how late a timed run can be and how often one is dropped, which minutes of the hour suit it, and
  what a dropped run costs when the next one reads the current state anyway;
- what `concurrency` does with a second and a third start while a run is uploading, and whether a
  waiting start that is replaced loses anything;
- what a job's time limit does to a step in the middle of an upload;
- how a run finishes its work for the other repositories and still ends as failed, with the reason
  readable on its page.

GitHub's documentation of events, workflow syntax, concurrency and tokens settles most of this.

Findings: [`starting-the-workflow.md`](starting-the-workflow.md)

### 2. How does the workflow read what each listed repository holds, at one commit, and tell a private repository from one GitHub could not answer for?

A repository that is private, or that is gone, loses its copy. One GitHub does not answer for keeps
the copy it has, and the run ends as failed. One that was renamed or moved keeps its copy as well, no
longer refreshed, for as long as the public can read it at its new place. One that GitHub has blocked
loses its copy, and gets it back once GitHub opens the repository again. A file that Git LFS keeps
elsewhere counts as a refused file. The workflow reads only what anyone can read, with no new key. The
options worth comparing:

- the REST API, with the run's own token or with none;
- git over HTTPS without credentials: `git ls-remote`, and a shallow or partial clone limited to the
  two folders;
- the archive download of one commit;
- `actions/checkout` of the other repository.

An answer has to establish:

- what each one answers for a repository that is public, private, internal, missing, renamed, moved
  to another owner, empty or disabled, and what it answers when GitHub is failing, slow, or refusing
  because a request limit is used up;
- the request limits that apply to 14 or more repositories checked several times an hour from shared
  runners;
- how to tell, with a request or two per repository, that nothing has changed since the last publish;
- how to fetch the two folders at one known commit, without the rest of the repository and byte for
  byte as committed, given that git attributes, Git LFS, submodules and symbolic links can each make
  a copy differ from the commit or point outside it;
- what happens when a repository is made private between the check and the copy.

GitHub's REST and git documentation, and git's own, settle most of this.

Findings: [`reading-other-repositories.md`](reading-other-repositories.md)

### 3. At which address does each document's page stand, so that the boards' own links reach it, and how do a board's other links lead to the right place?

A board links to a document by its file name, `plan.md#some-heading`, relative to itself. The boards'
template does not change; only the published copies may. For the documents, the options worth
comparing:

- a folder named after the document, `plan.md/`, that holds the page as `index.html`;
- the page under the document's own name, with a server configuration file that has `.md` sent as
  HTML;
- a page beside it, such as `plan.md.html`, with the boards' links changed in the published copies;
- the folder of rendered documents that 93 of the 155 boards already look for,
  `docs/plans/.live/docs/`.

For the 54 links to files that are not copied, and the 641 GitHub links to boards that are:

- changing the addresses in the text of the published copy;
- one small script added to each published board, which changes where a link leads;
- a small page at the address of each linked file that is not copied, leading to that file on GitHub.

An answer has to establish:

- that LiteSpeed under cPanel serves a folder whose name ends in `.md` as a folder, with the `301` to
  its slash and its `index.html`;
- that a browser keeps `#some-heading` across that redirect, and in which cases it does not;
- whether that server obeys `AddType` in a `.htaccess` file, and what one mistake in such a file does
  to every page under it, since nothing under `/boards/` is staged first;
- whether that server serves folders whose names start with a dot, which `/boards/.dashboards/` needs
  under every option;
- for an added script, how links that a page builds later are caught, for a click, a middle click, the
  keyboard and "copy link address";
- how each option leaves the published boards comparable with the committed ones.

LiteSpeed's, Apache's and cPanel's documentation, the HTTP and Fetch specifications, and MDN settle
most of this.

Findings: [`document-addresses-and-links.md`](document-addresses-and-links.md)

### 4. What turns the documents into web pages, and where does it run?

The options worth comparing:

- a JVM library in a Gradle module of this build: JetBrains `markdown`, commonmark-java,
  flexmark-java;
- a JavaScript library run by Node: markdown-it, marked, remark with rehype;
- a command-line program: cmark-gfm, pandoc;
- GitHub's own Markdown API.

An answer has to meet these:

- it reads what GitHub reads: tables, reference links, bare addresses as links, strikethrough, task
  items, nested lists, and fenced code with its language kept;
- heading anchors follow GitHub's rule, repeated headings included, so that all 7,619 links with a
  matching heading reach it;
- raw HTML cannot run a script or change the page around it. The few harmless tags still work, and a
  placeholder such as `<version>` shows as text;
- every link and image address can be changed on the way: to another document's page, to a copy in
  another repository, or to the file on GitHub;
- a Mermaid block comes through whole, ready to be drawn;
- the same document gives the same bytes every time, because the upload sends whatever differs;
- it handles 624 documents, the largest of 713 kB, in well under a minute;
- its version is pinned, it is maintained, and its licence fits this repository's;
- its rules can be tested by the `gatingTest` and `integrationTest` sets of this build;
- a run with nothing to publish does not have to download it.

The libraries' own documentation, source and release history, and the GitHub Flavored Markdown
specification settle this.

Findings: [`markdown-to-html.md`](markdown-to-html.md)

### 5. How are the diagrams in the documents drawn?

The options worth comparing:

- in the reader's browser, by a Mermaid script that the site itself serves;
- ahead of time, as SVG placed in the page, by Mermaid in a headless browser on the runner;
- ahead of time, by a renderer that needs no browser, if one covers these diagram types.

An answer has to meet these:

- the reader's browser asks no other site for anything;
- flowcharts, sequence, state and class diagrams all draw, with the line breaks and nested groups
  that these documents use;
- a diagram that cannot be drawn still shows its source, and leaves the rest of the page alone;
- it reads well on a light and on a dark page, following the same choice as the boards;
- text inside a diagram cannot run a script;
- the script's size, or the SVGs' together, is known, and a page without diagrams loads none of it;
- drawing ahead of time gives the same bytes for the same diagram;
- the version is pinned, and a newer version that stops drawing one of these diagrams is noticed
  before it goes live.

Mermaid's documentation, releases and security notices, and its command-line tool settle this.

Findings: [`diagrams-in-documents.md`](diagrams-in-documents.md)

### 6. How are the copies uploaded so that one repository's failure or removal leaves the others alone, and the first upload finishes?

The options worth comparing:

- one upload of the whole `/boards/` folder, with one sync record;
- one upload per repository, each into its own `/boards/<repository>/` folder with its own record,
  and one more for the index;
- another uploader, such as `lftp`, in place of the action.

An answer has to establish:

- how a whole copy is removed when its repository is private, gone or off the list: files, folders and
  the sync record, and whether an empty folder is left behind;
- how the last copy of one repository stays untouched while the others are updated;
- how one job uploads to a list of folders known only when it runs, and what a matrix of jobs costs
  against a loop in one job;
- how long a first upload of about 1,200 files in 283 folders takes, or about 900 folders when each
  document gets its own, what cuts a long FTPS session off, and what a second try then sends again;
- how many FTP connections at once the host allows, and how the action behaves when it is refused one;
- what retry suits a connection that times out, as three of 92 did;
- what Spaceship publishes about disk space, number of files and FTP connections on its shared plans.

The action's source at `v4.4.0`, the library it bundles, cPanel's and Pure-FTPd's documentation, and
Spaceship's own pages settle most of this.

Findings: [`uploading-many-sets.md`](uploading-many-sets.md)

## Verification results

The load-bearing claims that the design rests on were opened again at their own sources on 29
December 2026, each at the version it cites: 17 in `starting-the-workflow.md`, 13 in
`reading-other-repositories.md`, 5 in `document-addresses-and-links.md`, 9 in `markdown-to-html.md`,
11 in `diagrams-in-documents.md` and 14 in `uploading-many-sets.md`. Of these 69, 61 hold, six fail
in a part and two are unclear in a part. The findings carry the corrected statements. Claims about
this repository were checked against its files, its run history and the live site instead.

| Claim | What fell, or stayed unclear | What is true, and what the design rests on |
|---|---|---|
| [reading](reading-other-repositories.md#load-bearing-claims), 7 | that only the API shows a move | The repository's web page answers with a redirect too. Git says nothing of a move, so the API is asked. |
| [uploading](uploading-many-sets.md#load-bearing-claims), 13 | that cPanel limits connections for the whole server only | The same page has a limit per address as well, and gives a default for neither. Two uploads at a time stay below any limit found. |
| [converter](markdown-to-html.md#load-bearing-claims), 6 | that commonmark-java numbers repeated headings differently from GitHub | Plain repeats are numbered alike. Where a repeat's number meets another heading's text, it gives one anchor twice, so the anchors are made here. |
| [converter](markdown-to-html.md#load-bearing-claims), 9 | that jsoup's latest security notice was the one mended in 1.23.1 | A later one, of 20 August 2026, concerns its XML parser and is mended in 1.23.2. None touches 1.24.1. |
| [diagrams](diagrams-in-documents.md#load-bearing-claims), 16 | that Mermaid 13 lays diagrams out with ELK by default, as 12 does | 13.0.0 took ELK out of its core again. 11.17.2, which is used, does not have it as its default either. |
| [diagrams](diagrams-in-documents.md#load-bearing-claims), 13 | that no known notice touches the Mermaid file | None stands against Mermaid 11.17.2 itself, but seven stand against the DOMPurify 3.4.12 inside it, one of them high. No diagram can reach them, which was tried, and the page closes the same door a second time. |
| [reading](reading-other-repositories.md#load-bearing-claims), 1 | unclear: what git answers without a credential for a private repository | No source says. Git is asked with the run's own token, and only a refusal at both doors counts. |
| [reading](reading-other-repositories.md#load-bearing-claims), 6 | unclear: whether the API gives `visibility` without a token | It is optional in GitHub's own description, so its absence says nothing. `private` is always there. |

Points of precision that bear on how the claims are used:

- **GitHub gives no figure for how late a timed run can be.** None was found in its documentation,
  changelog, status reports or service level agreement. The agreement counts its five minutes from
  the moment a trigger fires, so a late one falls outside it.
- **Timed runs were getting later.** The probe that measured a median of 40 minutes for 22 to 27
  December measured 47 on the 28th and 114 over the first 14 times of the 29th.
- **An anonymous refusal by git is no sign of a private repository.** Since 19 October 2026 GitHub
  may ask for authentication on clones and fetches of public ones.
- **One fault can give a wrong `404` at the API and in git together.** The incident of 27 October
  2026 did so for GitHub App tokens. A workflow's own token was not among them.
- **An upload whose folder could not be entered or emptied is worse than claimed.** It ends green
  with the copy in another folder. Trials with the action's released file showed it in one of the
  copy's own subfolders, in `/boards/` and in the site's root.
- **`basic-ftp` 5.0.5, inside the upload action, has later notices** than the line break in a name,
  mended between 5.2.0 and 6.2.4. They need a hostile server.
- **The redirect from a folder's name to its slash is read in OpenLiteSpeed's source.** This host
  runs LiteSpeed Web Server, which is closed. The first upload shows whether a folder named
  `plan.md` is treated like any other.
- **A failed `git fetch` can leave objects behind** that a later one then accepts, so a repeated
  fetch starts in a new, empty folder.
- **That an input's `default` is not applied in a timed or pushed run** follows from two sentences
  of GitHub's and is not said outright. The design tests for `true` only.

Claims 22 and 23 in `starting-the-workflow.md`, 20 to 24 in `reading-other-repositories.md`, and 18
and 19 in `diagrams-in-documents.md` were added after that and read at their sources the same day.

## Summary of findings

### Starting the workflow

A push in another repository starts nothing here: GitHub looks for workflow files only in the
repository the event happened in ([`starting-the-workflow.md`](starting-the-workflow.md), F1). A
change elsewhere therefore arrives by a request, or by a check this workflow makes.

- **The normal way is a start through the API at each landing** that changes the two folders of a
  listed repository: `workflow_dispatch` on the workflow's file. The sender needs a token with
  **Actions: write** on this repository, and nothing is stored in either repository (F2).
- **A push that changes this repository's own two folders** starts it by itself.
- **A timed check, asked for at minutes 23 and 53 of every hour, is the fallback.** GitHub warns
  that timed runs come late or not at all, and recent measurements run from minutes to many hours
  (F3). It costs little, because a run that finds nothing changed asks GitHub two short questions
  per repository and needs neither Java nor Gradle (F7).

Starts can come close together without loss, because every run reads the present state (F4). The
concurrency group covers the whole workflow, with `cancel-in-progress: false` and `queue: max`. In a
burst one run works and up to 100 wait. The next one to begin publishes everything that has landed
by then, and the ones behind it end after the comparison. Under the default queue a waiting start
that is replaced would lose nothing either, except the inputs of a start by hand, and would leave a
cancelled entry that reads like trouble.

Upload steps have a time limit of their own below the job's. A step that runs out of time fails and
is reported. A job that does is cancelled, which is not a failed run (F5, F6).

*Where the design differs from the finding.* The finding puts the comparison in one job and all the
uploading in a second one, with the group on that second job. The design uploads each copy in a job
of its own, for the reasons under "Uploading" below. A group on a job covers that job alone, so it
moves to the workflow.

*What does not fit.* A workflow in each listed repository would need a file and a token in 13 other
repositories. An organization webhook or a GitHub App needs something that runs to receive it. An
outside clock would add a stored token for little gain.

### Reading the repositories, and when a copy goes

Each repository is asked about at two doors, both with the run's own token, which reads public
repositories and this one and no other private one
([`reading-other-repositories.md`](reading-other-repositories.md#what-each-door-answers)). The API
says whether the listed name is still a public repository of that owner. Git says at which commit
its default branch stands.

| What the doors show | The copy | The run |
|---|---|---|
| public | brought up to date | passes |
| renamed or moved, public at its new place | stays as it is, and nothing is copied from the new place | fails, naming the new place, until the list is corrected |
| private or gone | removed | fails once, naming it |
| blocked by GitHub | removed, and back by itself once GitHub opens the repository | fails, naming it, for as long as the block lasts |
| no answer, or answers that disagree | stays as it is | fails, naming it |

A repository taken off the list, or left with neither folder, loses its copy as well, and the run
passes.

**A copy is removed only on a refusal seen at both doors**, in three rounds five minutes apart,
while another public repository answers normally at both doors in every round
([why](reading-other-repositories.md#false-not-found)). GitHub has answered "not found" wrongly at
least three times. Waiting for a second run would guard a little better, but timed runs can be hours
apart, and the pages of a repository made private would stay public until then. A removal that was
wrong all the same loses nothing: a failed run names it, and the next good run puts the copy back.

**An unchanged repository costs two requests.** When its head has moved, one small fetch gives the
ids of the two folders, and equal ids end it there. Otherwise the files are written straight from
the commit with `git cat-file`, so that no attribute, filter or archive rule changes a byte ([the
commands](reading-other-repositories.md#fetching-the-two-folders-byte-for-byte)). GitHub is asked
once more just before each upload, and a repository that is no longer public by then is not
uploaded.

*What does not fit.* `actions/checkout` applies each repository's attributes and cannot be repeated
over a list. The archive holds the whole repository and obeys the same attributes. The API for file
contents needs a request per file, 1,152 against a limit of 1,000 an hour. Git without a credential
can be refused for a public repository, and git alone would follow a moved one without a word.

### What is refused

The refusal list of the documents publish applies to every copy as it stands ([earlier
finding](../../8-docs-only-deploy-skip/research/host-executable-files.md)). Four more things are
refused because these files come from other repositories: symbolic links and submodules, a file that
Git LFS keeps elsewhere, and a name outside printable ASCII, or with a backslash or `##[` in it. The
last one matters most: the upload library sends names to the server unchecked, so a line break in one
runs as an FTP command under the site's login, and the runner obeys a `##[command]` in any line that
the upload prints ([trial and source](uploading-many-sets.md#pitfalls--regrets)).

One refused file holds back its whole repository. The last good copy stays, the run names the file
and fails, and the other repositories are updated. None of the 1,152 files is refused today. A
refusal is not remembered; each run finds a standing one again, at the cost of one fetch.

The list of repositories is checked as well. It stands in two places of the org work board's data,
`repositories` and `organizations[].repositories`; what stands under `notShown` is not part of it.
Data in any format but today's, `org-work-board/2`, counts as unreadable and changes nothing, because a
repository missed in a new format would lose its copy. A name or owner with characters GitHub does not
use, two names that are equal ignoring case, and a name that the site's own files need or the host
refuses (`_site`, `index.html`, `.git`) are refused and named. What such an entry already has on the site
stays as it is. The upload finding also refuses every name that begins with `.git`, because the
upload action leaves such names out of a folder it sends. In this design no upload holds a
repository's name, so `.github` would be published like any other.

### Addresses and links

**A document stands in a folder named after it**, `plan.md/index.html`
([`document-addresses-and-links.md`](document-addresses-and-links.md), F1, F2). The boards' 9,182
links to documents then work with no change: the server sends `plan.md` on to `plan.md/`, and
browsers keep the heading across that step. Repositories whose names start with a dot keep them
(F4).

**Every other link is a matter of one script**, loaded by one line added to each published board
(F6). An address of the same repository outside the two folders leads to the file on GitHub, and a
GitHub address of a copied board or document leads to the copy. Take the line out again and the
published board is byte for byte the committed one.

*Where the design differs from the finding.*

- Links to GitHub name the default branch, not the copied commit. The boards' own links do the same,
  and the script and the pages keep the same bytes from one publish to the next.
- The script knows which repositories have a copy, not which files. A list of files is 85 kB and
  would have to stay true for copies that are left alone. All 641 GitHub links into the two folders
  lead to files or folders that the copies hold. A link to a board that landed after the last run,
  or in a repository whose copy is held back, leads to a missing page until the next good run.
- Every folder without an `index.html`, 241 of them, gets a plain page that lists what it holds. The
  host would list it anyway, and the script then needs no rule for such folders.
- A board without a `</body>` gets the line at its end, so the line never holds a copy back.
- No `rel="canonical"`: the server's permanent redirect already names the address with the slash.

*What does not fit.* A server configuration file that has `.md` sent as HTML rests on a host setting
that cannot be tried before it is live, and one faulty line can take down every page below it (F3).
Pages beside the documents (`plan.md.html`) would leave 9,182 links to the script and typed
addresses to a download. The rendered-documents folder that the boards already look for is known to
93 of the 155.

### Turning the documents into pages

**commonmark-java 0.33.0 with four of its extensions, then jsoup 1.24.1, in a Kotlin module of this
build** ([`markdown-to-html.md`](markdown-to-html.md), F5). Over all 624 documents that took 6.8
seconds, lost no table, gave the same bytes twice, and let 7,619 of the 7,624 links to a heading
reach it, as many as under GitHub's own rule. Three rules are written here, as they would be with
any converter:

- GitHub's rule for heading anchors, with a counter that goes on until the anchor is free (F2);
- a list of the raw HTML that may pass, in matched pairs only, because one unclosed tag changes the
  rest of the page (F3). Everything else shows as text;
- the addresses of links and images, one folder level deeper than in the document.

A document that cannot be converted appears as its source text, and the run lists it. The raw `.md`
file is not on the site, since a file and a folder cannot share a name; each page links to its
source on GitHub.

*What does not fit.* markdown-it reads less of GitHub's Markdown and would add an npm install to the
tests. marked passes script addresses through and overflows on nested input. The remark tools need
49 seconds and about a hundred packages. pandoc and cmark-gfm would be installed in every run and
need a second program after them. GitHub's own API takes at most 400 kB and names no version.
flexmark-java has had no release since 2023.

### Drawing the diagrams

**Mermaid 11.17.2 draws them in the reader's browser**, from one file that is committed here and
served by the site ([`diagrams-in-documents.md`](diagrams-in-documents.md)). It is the engine GitHub
was last reported to use, so a drawing looks as its author saw it. Of the 297 diagrams, 296 draw.
For 33 of them that takes one step: the page hands Mermaid `#59;` where a message holds a semicolon,
and shows the document's own text as the source. The one without its opening line shows its source
with a note, as any diagram that fails does.

**A page policy keeps the browser on this site**, because Mermaid's strict setting alone lets a
label fetch an image from elsewhere ([Safety](diagrams-in-documents.md#safety)). The same settings
bar a diagram from the sanitiser's own options, which every one of the seven notices against it
needs.

*Where the design differs from the finding.* The finding has the publishing run draw every diagram
and list the ones that fail. The design leaves that out: the page itself says so, few read the
summary of a run that passed, and it would add a browser to the publishing job. A test draws a
committed set in Chrome instead, and stops a new version that breaks one.

*What does not fit.* Drawing ahead of time with 11 gives different bytes for each font and browser.
Mermaid 13 draws without a browser and gives the same bytes every time, but it is a rewrite 13 days
old, and the few of its drawings looked at were laid out differently from GitHub's. It is worth
another look later. Mermaid 12 changes the look as well and weighs 2.2 MB more.

### Uploading, confirming and removing

**One upload per repository, each with its own sync record**, through this repository's upload
action, two at a time, and one last upload for the index page and the shared files
([`uploading-many-sets.md`](uploading-many-sets.md#uploading-to-a-list-of-folders-known-only-at-run-time)).
A copy that is not uploaded is not touched. One that fails leaves the others alone, and a finished
one is not sent again. Each upload has three attempts, 30 and 120 seconds apart, since three of 92
publishes failed while connecting.

**A green upload is not proof** ([refused
steps](uploading-many-sets.md#when-the-server-refuses-a-step)). When the server refuses to make,
enter or empty a folder, the library carries on from wherever it stands and ends as successful. So
the workflow asks the site after every upload:

1. The sync record served at the copy's address is byte for byte the one the action has just
   written. It is sent last, so it is there only when everything before it was.
2. Every file that has left the copy answers `404`.

If either fails, the copy is emptied and sent again, and checked again. The index page and the
shared files are only sent again, because emptying `/boards/` would remove every copy. If it still
fails, the run looks for the record in `/boards/` and in the site's root, names the folder it stands
in, and fails. Before a copy's first upload a dry run makes its folder, and nothing is sent until
that address stops answering `404`. That prevents the worst case seen in the trials, a copy landing
on the site's front page.

Once a copy is confirmed, the run asks for the headers of every file it holds, and names those that
are missing or of another size.

**The library gets some changes wrong**, and a copy with one of them is emptied first and sent whole:

- When a folder goes, anything else whose path begins with the same letters stays on the server for
  good ([the prefix bug](uploading-many-sets.md#the-prefix-bug)).
- A path that turns from a file into a folder, or back, is not touched at all
  ([trials](uploading-many-sets.md#a-path-that-turns-from-a-file-into-a-folder-or-back)).
- What an upload that broke off had already replaced passes as unchanged when the source is back at
  the version published before.

After any other upload that broke off, the next run sends the copy again over what is there, so its
pages stay up.

**A copy is removed by an upload of its own**, emptied first, with one plain page in its place that
names no repository. Every former page then has to answer `404`.

*Where the design differs from the finding.* The finding removes a copy by leaving its marker file
out of the upload of `/boards/`, which therefore has to come before the copies. Using the copy's own
upload instead makes a removal the same step as any other. It can simply be repeated, it does not
depend on the record of `/boards/` being readable, and the index can come last and say only what is
true. The cost is a folder that stays, holding that one page.

**The first upload** is 1,393 files in 929 folders besides the shared ones: 14 to 32 minutes one
after another, about half that two at a time, and 4 to 9 minutes for the largest copy. These are
estimates from this repository's other uploads.

*What does not fit.* One upload for all of `/boards/` would need every kept copy rebuilt exactly,
and one failure would repeat the whole first upload. `lftp` keeps no record and is not on the
runner. A loop over the library's own command would be a second way of deploying.

### What is live, and the limit on size

A small file on the site, `copies.json`, records what is live: for each copy its repository, branch
and commit, the ids of its two folders, the version of the page maker, its files and bytes, and when
it was made. Every run compares against it. It is written with the index, last of all, and gives a
copy's commit only after that copy's upload was confirmed. A copy whose upload failed is marked, so
that the next run sends it again. A first upload that failed is marked too, without a commit: what
had arrived may stand there, and it has to go if the repository is closed by the next run. The record
counts only when the sync record beside it lists it with the same SHA-256.

- **Nothing live yet**, which the site answers with `404`: only a first publish started by hand
  uploads.
- **A record that cannot be read for another reason** stops the run. The reading finding would treat
  every repository as changed; that would send everything again over a passing fault.
- **The total size has a limit**, a repository variable. While it is not set, no copy is sent. The
  total is the copies about to be sent plus the recorded sizes of the others. Past the limit no copy
  is sent, removals still go ahead, and the run fails with both figures.

The copies need about 220 MB of the account's 20 GB, and about 2,400 files and folders where it
allows 300,000.

### What only the live site can show

- That this host serves a folder named `plan.md` like any other, and pages under
  `/boards/.dashboards/`. One request for each settles it.
- How long the first upload takes, and with it whether the time limits fit.
- How this host's FTP server behaves when a folder is emptied. The action has removed files here,
  but never a folder.
- How late this repository's timed runs are. Only the fallback depends on it.
