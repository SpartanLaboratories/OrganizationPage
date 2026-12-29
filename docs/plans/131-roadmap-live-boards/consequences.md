# Consequences: live boards on the website

What this work does to its surroundings and what it leaves behind, once the 45 units of
[`architecture.md`](architecture.md#10-decomposition) have landed. It uses that design's terms and
stays at the level of systems: the detail of a change belongs to the plan of the unit that makes it.
A *line* is a line of [the design's assumptions](architecture.md#3-assumptions). The evidence is in
[`research/README.md`](research/README.md). Baselines: this repository at `1a208f6`, `.dashboards` at
`1d84956`. Nothing is built yet. One unit, `js-first-release`, is under way.

## Published artifacts

The design itself publishes nothing. Its units do, in three places:

| What | Where | With |
|---|---|---|
| The library's file for Node.js, its file for a browser, and then each drawing as a folder | releases of `.dashboards` on GitHub, made by hand ([7.5](architecture.md#75-what-a-person-does-by-hand)) | `js-first-release` and `browser-file`; the look with `look-drawing`, `look-whole-boards` and `look-state-boards`; the web pages in Kotlin with `html-drawing` and `kotlin-state-boards`; Compose with `compose-web-app` |
| The build framework's plugin for a library of several targets, its two new conventions and their entries in the catalog | Maven Central | issue 15 there, `framework-browser-programs`, `framework-compose` |
| The site, and beside it the code of the live service | the hosting account, after staging and a person's approval | each unit that lands here |

- **From `browser-file` on, a release of `.dashboards` cannot be changed** (line 34). A mistake in one
  is mended by the next version.
- **The web pages in Kotlin have a version line of their own,** and `compose-web-app` opens the line of
  the Compose applications before the desktop application exists (line 36).
- **The Kotlin library is not published by any unit.** `dashboards-core` and `dashboards-desktop` first
  reach Maven Central with `.dashboards` issue 31. A drawing carries in its folder what it needs of
  them.
- **No version moves in this repository.** It publishes no library.

## Blast radius

**Readers of the website.** Every address that they have today stays, `/boards/` and its pages among
them. Each board gains one address for its whole life. The page of a running board asks
`live.spartanlaboratories.org` every few seconds while it is seen, and asks no other site.

**Whoever works in a listed repository.** A board can be read by anyone while its work runs, within
seconds, and nobody looks at it first. What it holds back is settled by
[requirement 4](architecture.md#1-requirements). The title of an issue, the name of a branch and the
names of stages are not held back, so a name that gives a design away does so at once (line 2).

**The listed repositories.** Nothing is asked of them. The boards' own scripts write a little more into
them: a stamp in the data of each board that lands after `look-takeover`, and, for a state board, its
model as a document and a schema's name in each data file. A repository that wants its closed boards in
a new look commits one file. One that becomes private loses its boards on the website as soon as the
sender notices (line 28).

**The deployments of this repository.**

- The service is an artifact of its own beside the site's. Both go through staging and approval.
- `./gradlew check` builds and tests two modules more, `live-service` and `board-view`.
- The site's build holds every version of a drawing that the setting knows, because closed boards name
  them. From `compose-drawing` on, a build also downloads the Compose folders, about 15 MB a version,
  and fails when GitHub's releases are out of reach or a hash differs.
- Rule 10 of `docs/DEPLOYMENT.md` and `CLAUDE.md` names a third publication that skips staging: the
  board documents that the sender writes to the live service.

**`.dashboards`.** Its design is revised as a whole
([7.3](architecture.md#73-the-revision-of-the-librarys-design)), and its contract changes under its
present major. Thirteen new issues join it. Twelve that exist get a new text, and issue 30 is closed.
`gradle-build`, and with it every unit in Kotlin there, waits for the revision.

**SpartanLabsBuildFramework.** Two conventions join it, for programs in a browser and for Compose. What
uses the framework today changes nothing. All Kotlin work of `.dashboards` goes on waiting for its issue
15, until Maven Central serves a version with that plugin.

**The organization's vocabulary for boards,** in `.github`, gains a kind and three words
([7.2](architecture.md#72-the-work-kept-outside-these-repositories)). They have to stand there before
`state-board-kind` starts.

**The hosting account** runs a program for the first time: one application for staging and one for the
live service, on two new host names with certificates. The memory, the processes and the running time
that the host allows do not matter to a static site. From then on they do. The store takes about 5 KB
for an issue board while its work runs. A landed board stays there whole. Those of this repository and
of `.dashboards` hold between 60 and 440 KB, and the largest of all holds 2.58 MB.

**The private repository** that holds the whole data grows by 50 to 80 MB a month at the present pace
([measured](research/saving-the-full-data.md)). It passes the 1 GB that GitHub advises after one to two
years. A new one is then begun, and the old one is kept.

**Downstream consumers.** None today: no other repository uses this one's modules or workflows. The
desktop applications of `.dashboards` are to read the same store later.

## What working here asks for

| When | What it takes |
|---|---|
| The boards are to be drawn another way | One change of the setting, through staging and approval. The way back is a revert. |
| A drawing that the site has gets a newer version | One pull request with its folder, its hash and its line in the setting. It needs no issue of its own. |
| Compose or Kotlin moves to a newer version in `.dashboards` | Each drawing built with it goes through every check again before the setting names the new version. |
| Today's board pages change while the website still draws with them | The newer page is taken only when it still holds every inner name that the script uses. A check says so. |
| The contract of a drawing, the index or a public form changes | It changes in `.dashboards`, with its fixtures. The site takes the change with a release. |
| The write interface changes | It changes together with the sender, and each implementation passes the new cases. |
| A repository's closed boards are to take a new look | One committed file in that repository. Each board can be seen at the trial address first. |

## Adoption

[Section 7.1](architecture.md#71-what-exists-and-what-adopts-the-new) has the verdict on every existing
part, those that stay as they are among them. What is replaced, and when:

| Today, or on the way | Goes with | In its place |
|---|---|---|
| The library's planned local server, `.dashboards` issue 30 | the filing of the units; it was never built | the website, and the harness page over the fixtures |
| A copied board's link to GitHub, for work that no copy holds | `live-pages` | the board's address |
| Staging under the live site's own address | `staging-host` | a host name of its own |
| A state board reached as its copied page | `state-boards-drawn` | the same board, drawn from the data its copy holds. The copied page stays |
| Today's three pages at a board's address, their script and its check. `live-pages` makes them | `todays-pages-retired` | the look, drawn by the JavaScript library |
| The look in JavaScript as the first in the setting | `web-pages-in-kotlin` | the web pages in Kotlin. The look's versions stay for the closed boards they drew, until the web pages draw those the same |
| The data rules in the boards' own scripts | `scripts-in-js`, then `scripts-in-kotlin` | the library |
| The application on the present hosting | `own-server` | the `server` module, on a server of its own |

## Sibling units

[Section 10](architecture.md#10-decomposition) lists the units with their needs and their order. Each is
an issue of its own in the repository its work lands in, and none is a sub-issue of issue 131, which is
*blocked by* all of them. It closes with the last one.

- **A unit that makes a release stays open until the release is out.** The unit that takes the file
  checks that the release holds it.
- **`design-revision` closes as soon as its document is on the default branch.** Nothing is filed under
  `.dashboards` issue 43, because the units that the revision adds or moves have issues of their own.
  `gradle-build` waits for it.

What later units take from an earlier one, where the two meet at a contract:

| Unit | What is taken from it | By |
|---|---|---|
| `hosting-trials` | its record: Node.js or PHP, the form of a write, and what serves `data/` | `live-service`, and the sender |
| `store-contract` | the index of a store at a web address, the public forms, what `heldBack` and `openQuestions` mean, the form of a link, and how a key leads to a copy's address | `live-service`, `live-pages`, `held-back-definitions`, `drawing-contract`, `scripts-in-js`, `kotlin-board-source` |
| `live-service` | the description of the write interface, its cases, and a store that serves | `live-pages`, `own-server`, and the sender |
| `live-pages` | the lasting parts of a board's page | `trial-page`, `look-takeover`, and all that the page draws after them |
| `browser-file` | the library as a module that a page loads, and a drawn board changed in place | `trial-page`, `look-drawing` |
| `trial-page` | the folder `drawings/`, the script that takes a release, and what the live test has shown | `look-takeover`, `look-whole-boards` |
| `drawing-contract` | what a drawing is given, provides and has to meet, and the harness that tries it | every drawing from `look-drawing` on, and `look-takeover` for the page's side |
| `look-drawing` | the look's markup, its stylesheet and its folder | `look-takeover`, `look-whole-boards`, `look-state-boards`, `html-drawing` |
| `look-takeover` | the setting, the Chooser, the trial address and the comparison of pictures | `state-boards-drawn`, `web-pages-in-kotlin`, `compose-drawing`, `spartanui-drawing` |
| `scripts-in-js` | the rules and writers as calls, with the fixtures they are held to | `scripts-in-kotlin`, and the boards' own scripts |
| `compose-drawing` | frames in the board's page, the tests of what a browser can run, and the checked download | `spartanui-drawing` |

## Neighbouring issues

[Section 10](architecture.md#10-decomposition) names the open issues that bear on a unit and are no
unit. What the units do to some of them:

- **[OrganizationPage#130](https://github.com/SpartanLaboratories/OrganizationPage/issues/130)** (the
  copies). The units build on its addresses, and `live-pages` changes its `links.js`. That ends
  [its known gap](../130-publish-repository-boards/consequences.md#known-gaps) that a link can lead to
  a missing page, for a board that no copy holds yet. Until a landing in another repository starts the
  publish ([its follow-up 1](../130-publish-repository-boards/consequences.md#follow-ups)), a landed
  board is led to its copy only after the next timed check.
- **[#93](https://github.com/SpartanLaboratories/OrganizationPage/issues/93)** (a deployment left waiting
  for approval holds up the later ones). Thirteen units land here, six of them in several pieces, and
  each landing asks for an approval. A change of the setting stands in the same queue.
- **[#36](https://github.com/SpartanLaboratories/OrganizationPage/issues/36)** (the check of the staging
  folder). It has one place more to refuse, the folders of the service.
- **[#132](https://github.com/SpartanLaboratories/OrganizationPage/issues/132)**,
  **[#134](https://github.com/SpartanLaboratories/OrganizationPage/issues/134)**,
  **[#135](https://github.com/SpartanLaboratories/OrganizationPage/issues/135)** and
  **[#137](https://github.com/SpartanLaboratories/OrganizationPage/issues/137)** (flaws of the uploads).
  They reach further, because the same action carries the service's code and the drawings.
- **[#12](https://github.com/SpartanLaboratories/OrganizationPage/issues/12)** with
  **[#58](https://github.com/SpartanLaboratories/OrganizationPage/issues/58)**,
  **[#59](https://github.com/SpartanLaboratories/OrganizationPage/issues/59)** and
  **[#60](https://github.com/SpartanLaboratories/OrganizationPage/issues/60)** (locked and stored
  downloads). The new modules bring build files and npm packages, and `compose-drawing` brings a
  download. Whichever lands second takes the other in.
- **[SpartanLabsBuildFramework#67](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/67)**
  (conventions for an application on the JVM). It holds up the two desktop applications, which are no
  units, and through the SpartanUI application also the last unit, `spartanui-drawing`.

**Filed in `.dashboards` on 29 December 2026, after the design was written.** Section 10 does not name
them, and no unit is linked to one of them.

| Issue | What it is about | What it means for the units |
|---|---|---|
| [88](https://github.com/SpartanLaboratories/.dashboards/issues/88) | A document's key may hold 160 characters. Four real boards have longer ones. | `store-contract` changes the same schema, so whichever lands second takes the other in. Until the limit is raised, no index can list such a board, and it cannot be live. |
| [81](https://github.com/SpartanLaboratories/.dashboards/issues/81), [82](https://github.com/SpartanLaboratories/.dashboards/issues/82) | The Timeline's Legend leaves out kinds of work. Ten small things are left out or said loosely. | They stand against the third of the [seven points](architecture.md#10-decomposition), for the issue board and the tracking board. The look takes neither over while they do, as with the six issues that `todays-pages-retired` is linked to. |
| [80](https://github.com/SpartanLaboratories/.dashboards/issues/80) | A part of a bar cannot say that it is planned. | Today's pages draw such a part dashed. The look can do so once the contract has it, and draws it solid until then. The words tell the parts apart. |
| [83](https://github.com/SpartanLaboratories/.dashboards/issues/83), [85](https://github.com/SpartanLaboratories/.dashboards/issues/85), [86](https://github.com/SpartanLaboratories/.dashboards/issues/86), [87](https://github.com/SpartanLaboratories/.dashboards/issues/87) | Words of the definitions that read false or unclear, and files said to stand in the wrong folder. | No unit waits for them. The record of the seven points shows whether one of them loses a fact. |
| [77](https://github.com/SpartanLaboratories/.dashboards/issues/77), [78](https://github.com/SpartanLaboratories/.dashboards/issues/78), [79](https://github.com/SpartanLaboratories/.dashboards/issues/79), [89](https://github.com/SpartanLaboratories/.dashboards/issues/89) | Flaws of the plain drawing's page. | `trial-page` shows them. The look does not share them. |

## Follow-ups

None of these is part of a unit, and none has an issue yet.

1. **The drawn boards leave the repositories**
   ([7.4](architecture.md#74-what-repositories-keep)). One change in each repository, once every kind of
   board is drawn from its data and this roadmap is done. `design-revision` says when and how.
2. **SpartanUI in a browser** (line 23). It is work in SpartanGraphics and in SpartanUI, and a browser
   shell of the SpartanUI application in `.dashboards`. `spartanui-drawing` cannot land without it, and
   is linked to each part as soon as that part has an issue.
3. **State boards in Compose** (line 15). One more unit in `.dashboards`, if state boards are to follow
   when the setting names Compose.
4. **A list of the copies in the library's form** (line 43). It comes with the desktop applications, if
   they are to list boards that were closed before the service existed.
5. **Retiring the JavaScript library** (line 38). Nothing new uses it once the Kotlin version does all
   that it does, the scripts' work included.
6. **The tier of the contract of a drawing** ([section 8](architecture.md#8-extension-and-stability)). It
   is placed again once two drawings have used the contract on the website, which is when
   `web-pages-in-kotlin` lands.
7. **The site's own page on ES modules, and Board view on the library's own types**
   ([7.1](architecture.md#71-what-exists-and-what-adopts-the-new)). Nothing waits for either.
8. **A workflow for the library's releases** (line 45), if about a dozen by hand turn out to be too many.
9. **What a place is kept for:** a control that lets a visitor choose the drawing
   ([6.3](architecture.md#63-the-seam-the-contract-of-a-drawing)), and a notice that tells a page to look
   again ([section 4](architecture.md#4-non-goals)).

## What only the units can show

The [trials](research/README.md) behind the design ran on copies and away from the hosting account.
These points stay open until a unit has tried them, and each unit's own documents record how they
turned out. A number with a T is one of [what could not be established](architecture.md#3-assumptions).

| What the design takes as given | What shows it |
|---|---|
| T1 and line 29: the hosting account can carry the service | `hosting-trials`, with the week of running that goes on beside the next units |
| T2 and line 26: the sender can save into the private repository from where it runs | its first save, before the first real board stands at `/view/` |
| T3: a page imports what a Kotlin/JS module gives, with no bundler | the first piece of `live-pages` |
| T8: the last write at a landing is the committed file, byte for byte | the first landing after `live-pages` |
| T7: other browsers, a phone and a screen reader behave as Chrome did | `trial-page`, and then each drawing before the setting names it |
| T5: a drawing needs nothing from the page beyond the contract | `look-takeover` for the first drawing, `web-pages-in-kotlin` and `compose-drawing` for the next two |
| T4 and lines 21 and 22: Compose runs in the frame, with faces of its own, and lets the keyboard's focus out | `compose-theme`, long before the web application exists |
| T6: the web server obeys the rules for `.wasm` files | `compose-drawing` |
| Line 37: the build framework takes in the two conventions | the plans of `framework-browser-programs` and `framework-compose` |

## Known gaps

None of a build's, because nothing is built yet. What the design leaves uncovered stands in
[its non-goals](architecture.md#4-non-goals) and
[its risks](architecture.md#11-risks-at-the-systems-level), each with what follows from it.
