# Research: how the website takes the library, and which version draws each board

## Question

How does the website take a released version of `dashboards-js`, and draw each board with the version that belongs to it?

An answer has to meet these:

- A visitor's browser asks no other site for anything, and the build outlasts an outage of the place the file comes from.
- Open boards and state boards move to a new version by themselves. A closed board does not until its repository accepts it.
- It is known which version drew a board, and which versions can read its data.
- A correction can reach every board, closed ones included.
- The version questions of [`.dashboards` issue 43](https://github.com/SpartanLaboratories/.dashboards/issues/43) have an answer or a place.

## Bottom line

- **Commit each released file in the website's repository**, under its version, beside a list with each version's SHA-256. The build downloads nothing for it, so no outage of releases or registries can stop it. A fetch at build time works, but fails whenever the cache is empty and GitHub does not answer.
- **Keep every taken version side by side** on the site, at addresses that never change, outside `/boards/` and `docs/`. A release reaches the site as site code: a pull request, then staging, then a person's approval.
- **A closed board carries one stamp**, the version that was current when it landed. A repository accepts a new look with one line naming a version. A closed board is drawn by the higher of the two. With neither, its committed page is its drawing.
- **A correction is declared, not inferred.** The list says that version A is now drawn by version B. That reaches every library-drawn board, closed ones included. It does not reach a committed page.
- **Old looks cannot be rebuilt by releases.** The 83 closed boards carry 37 different page versions. Their committed pages are the frozen drawings. When a repository removes them, that removal is its acceptance, or the pages must be kept elsewhere.
- **Release 0.1.0 has to be fit for a browser.** It needs one ES module with no `node:` import, a callable plain drawing and a version string. It has to read every committed board, and release immutability has to be on before it is published (today it is off).

## Findings

Tiers: **spec** (a standard or vendor documentation), **practice** (seen in mature projects' code or docs), **trial** (run here on 29 December 2026), **repository** (read in these two repositories).

### The committed boards today (trial)

Read from the default branches on 29 December 2026 (the website's from the branch of this work, the library from `b65e83a`). Each page had its data blocks, embedded documents and `<title>` taken out. The rest was hashed. 159 board pages were found in 7 repositories; the other 7 repositories on the work board have none at the paths looked at.

"Closed" here means an issue or tracking board whose data says `status: "built"`. Every other board is open.

| Board | Closed: boards / versions | Open: boards / versions | Size of one version, median page (gzip) |
|---|---|---|---|
| Issue and tracking | 83 / 37 | 11 / 3 | 745 KB (244 KB), of which fonts 49 KB |
| Repository work | none | 6 / 3 | 226 KB (72 KB) |
| Organization work | none | 1 / 1 | 221 KB (71 KB) |
| State | none | 58 / 6 | 263 KB (81 KB) |
| **All** | **83 / 37** | **76 / 13** | 47 different versions in all |

- The styles and scripts alone give the same counts, so nothing else differs between versions.
- The closed boards' latest times run from 22 October to 28 December 2026. So there is on average one issue-board look for about every two days.
- The largest of the 37 groups holds 7 boards. 24 versions are on one or two boards only.
- 13 closed boards carry a look that some open board also carries.

### What the library reads today (trial, `b65e83a`, unreleased)

Every issue, tracking and work board's embedded data was put through `boardKinds` and `makeTree`.

- All 83 closed boards were read.
- 10 of 11 open issue and tracking boards were read. `SpartanGraphics` `docs/plans/22-split-game-client` was refused (`field-form` at `rows/*/unit/needs/*/from`).
- All 6 repository work boards were read.
- The organization's work board was refused (`entry-once` at `repositories/4/board/rows/6/blockedBy/*/issue`).
- One field more in a `plan.json` (`look`) was accepted and left the tree unchanged. The same data gave the same tree twice.

### What the library ships today (repository)

- The design asks for "one self-contained file that a consumer can run or `require`" (architecture, section 6.2). Issue 12 puts "all of module 1" in it.
- All of module 1 includes the command line (`node:fs`, `node:util`) and `src/preview/script.js`, which imports `node:crypto`. `preview/page.js` imports that file. A browser cannot load such a file.
- The package's entry (`src/index.js`) exports elements and board kinds, not the preview's drawing, and no version string was found in `src/`.
- Each board kind already states the schemas it reads (`BoardKind.schemas`).
- The contract is Experimental: the same schema name may change its meaning in a later version (`contract/README.md`, "The rule for versions"). So the schema name alone does not say which versions read a board.
- The source without the command line is 1.30 MB, 328 KB gzip, unminified and with its JSDoc. It has no board look yet.

### GitHub release assets (spec)

- An immutable release locks its tag and its files. Title and notes stay editable. It gets a signed release attestation. [Immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases), generally available since [28 October 2025](https://github.blog/changelog/2025-10-28-immutable-releases-are-now-generally-available/).
- The setting applies only to releases published after it is switched on ([Preventing changes to your releases](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/prevent-release-changes)).
- On `.dashboards` it is off: `GET repos/SpartanLaboratories/.dashboards/immutable-releases` answered `"enabled": false`, and there is no release yet (29 December 2026).
- Without immutability, a user with push access can rename or delete an asset ([release assets API](https://docs.github.com/en/rest/releases/assets)).
- GitHub shows a SHA-256 digest for every uploaded asset ([3 June 2025](https://github.blog/changelog/2025-06-03-releases-now-expose-digests-for-release-assets/)).
- `gh release verify-asset <tag> <file>` checks a local file against the attestation ([Verifying the integrity of a release](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/verify-release-integrity)).

### Taking the file in a Gradle build (trial, Gradle 9.8.0)

An Ivy repository with a pattern over the download address, `metadataSources { artifact() }`, and `gradle/verification-metadata.xml`. A local server stood in for GitHub, with the same 302 redirect.

| Case | Result |
|---|---|
| Wrong hash, or file replaced at the source (empty cache) | Build fails, "Dependency verification failed" |
| File in the Gradle cache; source answers 503, is gone, or has changed | Build passes and asks nothing |
| Empty cache, source answers 503 | Three tries, then the build fails |
| Empty cache, source unreachable | Build fails |
| Empty cache, source never answers | Three read time-outs, then the build fails (the run took 141 s) |
| Two versions in one configuration | Only the higher one is resolved; each version needs its own configuration |
| `<trust group="^(?!SpartanLaboratories$).*" regex="true"/>` | Verification covers only the group's files |

- GitHub answers `HEAD` on a release download with 302, then 200 (seen on the Gradle 9.8.0 download). Gradle sends `HEAD` first.
- The repository has already lost its saved Gradle cache after a quiet week ([research of issue 12](../../12-untracked-yarn-lock/research/README.md), "What the logs of 80 CI runs show"). That cache is what a fetch at build time would rest on.

### Registries (spec, repository)

- The design says "Nothing goes to npm" (architecture, section 8.8).
- GitHub Packages' npm registry needs a token even to install a public package ([working with the npm registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry)).
- Registries have refused this repository's runs before (research of issue 12).
- A registry's one gain is that update tools see it.

### Tools that propose a new release (practice)

- Dependabot's Gradle reader collects Maven repository addresses only ([`repositories_finder.rb`](https://github.com/dependabot/dependabot-core/blob/main/gradle/lib/dependabot/gradle/file_parser/repositories_finder.rb), read 29 December 2026). It would not see a release asset behind an Ivy pattern or a committed file.
- Renovate can: a regex manager with the `github-release-attachments` datasource moves a version and its digest together ([`GithubReleaseAttachmentsDatasource.getDigest`](https://github.com/renovatebot/renovate/blob/45.57.0/lib/modules/datasource/github-release-attachments/index.ts), 45.57.0). It edits text. It does not add a downloaded file.
- Neither is set up in the website's repository.

### Comparing two drawings (trial)

Issue 33's committed page, headless Chrome on one machine, 1440 by 1800.

| Change | Pixels that differ | Visible text | DOM as text |
|---|---:|---|---|
| None (same page again) | 0 | same | same |
| None, clock three days later | 0 | same | same |
| One padding, 1 px | 164,402 | same | same |
| One colour token | 12,067 | same | same |
| Another committed board's look, same data | 14,182 | differs | differs |

- Text and DOM comparison miss changes of style. Pictures catch them.
- On one machine and one browser the pictures raised no false alarm in these runs. Across systems and browser versions they do ([Playwright, visual comparisons](https://github.com/microsoft/playwright/blob/v1.66.1/docs/src/test-snapshots-js.md), 1.66.1). So old and new must be drawn in the same run, not against stored pictures.
- An element tree holds no look. Comparing trees finds changes of content and structure, and nothing of the renderer.
- [pixelmatch](https://github.com/mapbox/pixelmatch) 8.0.0 ignores anti-aliased pixels and gives a difference image. [Playwright's accessibility snapshots](https://github.com/microsoft/playwright/blob/v1.66.1/docs/src/aria-snapshots.md) are a text comparison of the same blind kind.

### Caching and addresses (spec, trial)

- A file that never changes is served well with `Cache-Control: immutable` and a long lifetime, under a versioned address ([RFC 8246](https://www.rfc-editor.org/rfc/rfc8246.html), September 2017).
- The live host sends no `Cache-Control` header (`HEAD /web.js`, 29 December 2026).
- LiteSpeed documents response headers set in `.htaccess` ([security headers](https://docs.litespeedtech.com/lsws/security-headers/)). That this host does it for `Cache-Control` has not been tried.
- The upload deletes a file that the previous upload listed and the new build lacks ([`ftp-deploy` `HashDiff.getDiffs`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/HashDiff.ts); see also [the earlier research](../../8-docs-only-deploy-skip/research/ftp-deploy-nested-sync.md)). So every kept version must be in every build.

## How comparable projects do it

| Project | Old content, new drawing code | What it teaches |
|---|---|---|
| Vega-Lite with vega-embed 8.0.2 ([`guessMode`](https://github.com/vega/vega-embed/blob/v8.0.2/src/embed.ts)) | A chart names a `$schema` version. A library of another major logs a warning and draws anyway. | The data names a version; a mismatch is soft. Good for charts, not for a record that must not change. |
| Mermaid | A diagram names no version. Version 11 changed how labels wrapped; a later fix restored part of it and kept the rest ([11.13.0 changelog](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.13.0/packages/mermaid/CHANGELOG.md)). | Unpinned content changes its look when the renderer does. |
| Jupyter, nbformat 5.10.4 ([format](https://github.com/jupyter/nbformat/blob/v5.10.4/docs/format_description.rst), [API](https://github.com/jupyter/nbformat/blob/v5.10.4/docs/api.rst)) | A file carries major and minor. `read(…, as_version=)` converts. Stored outputs are a frozen drawing inside the file. | Both together: a converter for data, frozen results for what must not move. |
| Grafana 12.3.0 ([`schemaversion`](https://github.com/grafana/grafana/blob/v12.3.0/apps/dashboard/pkg/migration/schemaversion/migrations.go)) | `schemaVersion` in each dashboard, migrated forward step by step (0 to 42). | Migrating every old form forward is a standing cost that grows with each version. |
| Docusaurus 3.10.2 ([versioning](https://github.com/facebook/docusaurus/blob/v3.10.2/website/docs/guides/docs/versioning.mdx)) | Keeps a copy per version, and advises against it unless needed. | Every kept version costs build and care. Keep them where they are cheap: here, one file each. |

## Pitfalls and regrets

- **A release that is not immutable.** Switching the setting on later does not protect releases already published.
- **Fetching "latest".** `releases/latest/download/…` makes the build depend on the day it runs. Production must get what was staged.
- **Writers ahead of the site.** A board script that writes a new form before the site has taken the version that reads it gets its board refused. The version goes live first, then the writers change.
- **A reader that refuses whole.** The library refuses a document for one bad entry. Two of today's boards show this. The page needs a fallback, and a release needs a check over all committed data.
- **Removing a version.** A build without a once-taken version deletes it from the server. A closed board that names it then has no drawing.
- **Deploying an older run again** puts an older list and fewer files on the site. A stamp newer than the list must fall back, not fail.
- **Two versions in one page.** Each module address loads as its own module, but their styles share one document. A page that shows one board loads one version. A page that shows several needs shadow roots.
- **Inferring a correction from the number.** A small release can change the look. Closed boards move along a declared replacement only.
- **Removing the drawn boards from repositories** (issue 43's follow-up) also removes the frozen copies from the website, which copies committed boards. One release cannot equal 37 old looks. "Equal" can only mean equal content.
- **webpack and `import()`.** The site's bundler reads `import()` and tries to bundle what it names. It leaves one alone only with `/* webpackIgnore: true */` ([module methods](https://webpack.js.org/api/module-methods/)).

## Recommendation for this repository

**Take the library as committed files.** Not at build time: the trial shows that an empty cache and a silent GitHub fail the build. Not from a registry: there is none, and one adds a second release path. An Ivy repository with verification is the fallback choice if binary-like files in git become a burden.

Names and paths below are proposals.

### From the tag to the live site

| Step | What happens | Who or what acts |
|---|---|---|
| 1 | In `.dashboards`: tests, build the file, draft release `dashboards-js-X` with the file attached, publish it (immutable) | A person, by hand |
| 2 | In the website: `gh release download`, `gh release verify-asset`, add the file under `web/src/jsMain/resources/lib/dashboards-js/X/`, add its entry to `versions.json`, set `current`; open a pull request | A small script, run as the last step of the release |
| 3 | Checks on the pull request (below) | GitHub Actions |
| 4 | Merge; build; upload to staging | GitHub Actions |
| 5 | Look at boards on staging; approve | A person |
| 6 | The staged files go to production | GitHub Actions |
| 7 | Open, work, organization and state boards load `current` | The visitor's browser |

No bot is needed at first: releases are cut by hand. A workflow that opens the pull request can come later. A pull request made with `GITHUB_TOKEN` needs an approval before its checks run.

### Where the versions stand

- `lib/dashboards-js/<version>/dashboards.js`, on production and on staging, outside `/boards/` and `docs/`. Pages ask for it relatively, so staging loads its own.
- Versioned files: `Cache-Control: public, max-age=31536000, immutable`, from an `.htaccess` in `lib/`. To be tried on the host.
- `versions.json`: `Cache-Control: no-cache`, and the page asks with `cache: "no-cache"`.

```json
{ "current": "0.2.1",
  "versions": [ { "version": "0.2.1", "sha256": "…", "reads": ["plan-board/1", "work-board/1", "org-work-board/2"] } ],
  "replaced": { "0.2.0": "0.2.1" } }
```

A test in `workflow-checks` holds that every listed file has its hash, that no version once listed is gone, and that `current` and every replacement name listed versions.

### How a board names its version

| Board | Version that draws it |
|---|---|
| Open issue or tracking board, work board, organization board, state board | `current` |
| Closed, with a stamp or an acceptance | The higher of the two, then `replaced` |
| Closed, with neither | Its committed page |
| The chosen version is missing or cannot read the data | Its committed page; where there is none, `current`, with a line that says so |

- **Stamp:** one optional field in `plan.json`, such as `"drawnWith": "0.2.0"`. The boards' own scripts, kept outside these repositories, write it in the commit that lands the work, from the live site's `versions.json`. The stamp travels with the data, so every application can read it. A board that is opened again is open, and is stamped anew when it lands.
- **Acceptance:** one committed file in each repository, such as `docs/plans/look.json`: `{ "accepts": "0.3.0" }`. It reaches the site with the committed copies. It moves every closed board of that repository below that version. A board that landed later under a higher version keeps its own.
- **No stamp** means a board from before the library, or one landed while the list could not be read. Its committed page is the honest drawing of it.
- **Why not derive the version from dates:** the day a version went live is not in the data, and a redeploy would move it. A written stamp says which version drew the board.
- **Why not in the index alone:** the index is rebuilt from documents. Acceptance and stamp must be committed records.
- **Which versions read a board's data:** `reads` gives the schemas. It is not enough while the contract is Experimental. A closed board's data and pinned version are both frozen, so what read once reads again. Only two moves need a fresh reading: an acceptance, and a rewrite of old data.

### Comparing before boards move

On the website pull request that adds a version, over all committed board data the checkout or the public repositories give:

1. Every board must be read by the new version. Any refusal fails the check.
2. Element trees, old `current` against new, compared as text. Differences are listed, not failed.
3. Pictures, old against new, drawn in the same job by one browser: a fixed set of each kind, light and dark, wide and phone width. Difference images are attached to the run.
4. A person looks on staging.

For a repository's acceptance, run 1 to 3 over its closed boards, stamped version against the new one. Let a board page take `?look=<version>`, so a reader sees a closed board in the new look before the line is committed.

### An urgent correction

Release a new version. The website change adds it and writes `"replaced": { "0.2.0": "0.2.1" }`. It takes the usual staging and approval. Every library-drawn board that names 0.2.0 is then drawn by 0.2.1. If the old file is itself the harm, it may be removed once the replacement stands, and the test must then allow exactly that. A committed page is corrected only by a commit in its own repository.

### The version questions of issue 43

| Question | Answer, or where it is answered |
|---|---|
| How a repository obtains the version that draws its boards | For the website it obtains nothing: the site holds the versions. For local viewing: the release asset the stamp names, checked with `gh release verify-asset`, with or without Gradle. The local tool belongs to follow-up F14. |
| When it moves to a newer one | Open boards: when the website takes it. Closed boards: when the repository commits its acceptance. |
| How a closed board keeps its look | Stamp and kept versions; before the library, its committed page. |
| What happens to a board no released version reproduces | Its committed page stays as its drawing until the repository accepts a version. F14's removal commit is that acceptance. A repository that will not accept keeps its pages. |
| How a reader sees a board of a fresh clone, or on GitHub | F14. |
| Where boards are published; what replaces links between boards | The design of the website's addresses. |
| Checks that read the drawn files; CI checking a repository's data | F14. A CI check would run the library at the site's `current` over the repository's data. |
| What removes the files | F14: one change per repository. "Shown equal" means equal content, not equal pictures. |

### What the first release has to carry beyond issue 13

- One ES module a browser can `import`, with no `node:` import and no dependency. The command line can be a second file.
- The plain drawing as a public, pure function that runs in a browser, since the website's first library page uses it.
- An exported version string, and the schemas it reads (`boardKinds` gives them).
- A reading of every committed board, or a written list of those it refuses and why.
- A fixed asset name, and a licence and version header in the file, since the website redistributes it.
- Release immutability switched on first; publish from a draft that already holds the file.

### Idiomatic Kotlin

The list and the rule are a small model in `shared`: a value class for a version, a sealed type for the drawing (`Library(version)` or `CommittedPage`), and one pure function from board, stamp, acceptance and list to that type, with a test per row of the table. The library's exports are `external` declarations. Loading a chosen version is best left to a few lines of plain JavaScript in the site's resources, which webpack does not read.

### What it takes, by repository

| Piece | Repository | Needs first |
|---|---|---|
| Switch release immutability on | `.dashboards` (setting) | nothing |
| Browser ES module, public plain drawing, version export | `.dashboards` (issue 12, design section 6.2) | nothing |
| Decide and fix the two refused boards, in the reader or in the data | `.dashboards`, and the repository holding the data | nothing |
| Release 0.1.0 | `.dashboards` (issue 13) | the three above |
| Vendored versions, `versions.json`, its test, the take-a-release script | website | release 0.1.0 |
| Cache headers, tried on the host | website | the folder above |
| Version rule in `shared` and the loader | website | release 0.1.0 |
| Comparison checks and `?look=` | website | two versions, or one and today's pages |
| Stamp at landing | the boards' own scripts; the field named in the design of `.dashboards` | the site serves `versions.json` |
| Acceptance file, read from the committed copies | each repository, and the website | the copies of issue 130; the version rule |
| Removal of drawn boards | each repository (F14) | the library draws the look; its acceptance recorded |

## Load-bearing claims

1. Immutable release files cannot be changed or deleted. "All files attached to the release (such as binaries and archives) are protected from modification or deletion." [Immutable releases](https://docs.github.com/en/code-security/concepts/supply-chain-security/immutable-releases), read 29 December 2026.
2. The setting is not retroactive. "Be aware that immutability will only apply to future releases." [Preventing changes to your releases](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/establish-provenance-and-integrity/prevent-release-changes), read 29 December 2026.
3. Assets have digests. "GitHub now automatically computes and displays SHA256 checksums (digests) for all uploaded release assets." [Changelog](https://github.blog/changelog/2025-06-03-releases-now-expose-digests-for-release-assets/), 3 June 2025.
4. A local file can be checked against a release. "To verify a local artifact is an exact match for a release asset, run the following command: `gh release verify-asset RELEASE-TAG ARTIFACT-PATH`." [Verifying the integrity of a release](https://docs.github.com/en/code-security/how-tos/secure-your-supply-chain/secure-your-dependencies/verify-release-integrity), read 29 December 2026.
5. The upload deletes what was listed before and is now absent. `else if (fileNameCompare > 0) { deleteList.push(serverFile);` in `getDiffs`. [`HashDiff.ts`](https://github.com/SamKirkland/ftp-deploy/blob/v1.2.5/src/HashDiff.ts), v1.2.5.
6. Versioned addresses allow long caching. "This design pattern allows a very large freshness lifetime to be used for the sub-resource without guessing when it will be updated in the future." [RFC 8246](https://www.rfc-editor.org/rfc/rfc8246.html), section 1, September 2017.
7. LiteSpeed takes headers from `.htaccess`. "You can add security response headers to the `.htaccess` file in your web application's root directory, like so:" [LiteSpeed security headers](https://docs.litespeedtech.com/lsws/security-headers/), read 29 December 2026.
8. webpack can be told to leave an import alone. "Disables dynamic import parsing when set to `true`." [webpackIgnore](https://webpack.js.org/api/module-methods/), read 29 December 2026.
9. GitHub Packages needs a token. "You need an access token to publish, install, and delete private, internal, and public packages." [npm registry](https://docs.github.com/en/packages/working-with-a-github-packages-registry/working-with-the-npm-registry), read 29 December 2026.
10. Pictures depend on where they are drawn. "For consistent screenshots, run tests in the same environment where the baseline screenshots were generated." [Playwright](https://github.com/microsoft/playwright/blob/v1.66.1/docs/src/test-snapshots-js.md), 1.66.1.
11. A pull request made with `GITHUB_TOKEN` waits for approval. "when a workflow using `GITHUB_TOKEN` creates or updates a pull request, the resulting `pull_request` event creates workflow runs in an **approval-required** state." [GitHub docs source](https://github.com/github/docs/blob/main/data/reusables/actions/actions-do-not-trigger-workflows.md), read 29 December 2026.

## Gaps

- **When a board is closed.** `status: "built"` stands for it here. Whether it is set exactly at landing, and what a given-up board's data says, was not established. The rule needs one field that says it.
- **Whether the copies of issue 130 carry a new committed file** such as `docs/plans/look.json`, and start on a change of it alone, was not checked.
- **The stamp field and the boards' own data checks.** The library accepts an extra field. The boards' own scripts and templates were not tried with it.
- **Cache headers on this host** were not tried. Nothing here writes to it.
- **Repository-wide acceptance** moves all of a repository's closed boards at once. Acceptance board by board would need the version on each board instead.
- **How often the library will be released** is unknown. It sets how many versions stand on the site and in git history. At about 1 MB each, the host's space is no limit.
- **Picture comparison** was tried on one board, one machine and one browser, on a closed board. A board that shows ages or moving marks needs a fixed clock and still motion.
- **Gradle's verification** was tried with an artifact-only Ivy module. The website's full dependency graph was not run with the trust rule.
- **The Kotlin version of the library** draws with its own versions. How a stamp of a `dashboards-js` version maps to it is open.
