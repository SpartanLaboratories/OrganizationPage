# Research: every repository's boards on the live site

The boards and documents that each repository on the
[org work board](../../org-work-board/index.html) commits under `docs/plans/` and
`docs/dashboards/` are copied to the live site, at
`https://spartanlaboratories.org/boards/<repository>/docs/…`, as that repository's default branch
holds them. One workflow of this repository makes the copies. It checks for changes every hour, and
can also be started by hand or through the API. Everything under `/boards/`, the workflow's own
pages included, goes live with no staging and no approval. Every Markdown document opens there as a
web page, with its tables and diagrams drawn.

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
  An hourly check that usually finds nothing to do is better off needing neither.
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

- an hourly timed run, with starts by hand and through the API as well;
- a start sent by the other repository's own workflow, which needs a token kept in each repository;
- a push trigger, for this repository's own boards and for the data of the org work board.

An answer has to establish:

- whether a push in another repository can start a workflow of this one when nothing is added to
  that repository;
- which API calls start the workflow, and the least permission a token needs for each;
- how late an hourly run can be and how often one is dropped, which minute of the hour suits it, and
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
the copy it has, and the run ends as failed. The workflow reads only what anyone can read, with no
new key. The options worth comparing:

- the REST API, with the run's own token or with none;
- git over HTTPS without credentials: `git ls-remote`, and a shallow or partial clone limited to the
  two folders;
- the archive download of one commit;
- `actions/checkout` of the other repository.

An answer has to establish:

- what each one answers for a repository that is public, private, internal, missing, renamed, moved
  to another owner, empty or disabled, and what it answers when GitHub is failing, slow, or refusing
  because a request limit is used up;
- the request limits that apply to 14 or more repositories checked hourly from shared runners;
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
  another repository, or to GitHub at the copied commit;
- a Mermaid block comes through whole, ready to be drawn;
- the same document gives the same bytes every time, because the upload sends whatever differs;
- it handles 624 documents, the largest of 713 kB, in well under a minute;
- its version is pinned, it is maintained, and its licence fits this repository's;
- its rules can be tested by the `gatingTest` and `integrationTest` sets of this build;
- an hourly run with nothing to publish does not have to download it.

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
