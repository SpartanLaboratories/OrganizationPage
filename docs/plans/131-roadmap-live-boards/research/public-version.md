# What a public board may show before its work lands, and how it says what is held back

Read on 29 December 2026. Library: `SpartanLaboratories/.dashboards` at `b65e83a`, unreleased.

## Question

Which fields of each kind of board data may leave for the website before the work lands, and how does
a reader know that something is held back?

A public board shows only the steps, the stages with their names, each review's outcome, the numbers of
open questions and of review findings, the repository, the issue's number and title, its status and
branch, and the times. An answer covers every field of an issue's board, a tracking issue's board, a
repository's work board and the organization's; lists what may show, so a new field stays back; gives a
document that today's pages and the library's definitions accept and that does not say "nothing" where
something is held back; carries the two counts as numbers; names each place where an allowed value gives
held content away; and has a check.

## Bottom line

- Keep the same data form and schema names. Build the public document new, from a list that names each
  field and the form of its value (closed set, number, time, or free text). Never delete from a copy.
- Mark each trimmed object with `"heldBack": {"until": "landing", "fields": [...]}`. The field list is
  fixed for each kind and never depends on the content. Write `openQuestions` as a number.
- A mark that readers ignore changes nothing. Today's pages and the library accept the trimmed document
  and then state untrue things ("No rows yet", "0 options", "No dated events yet", "0 of 10 units
  landed"). Both have to read the mark before the trimmed data is drawn as a board.
- Some facts the list allows are stored inside held blocks: a unit's state in `rows[].asBuilt.state`,
  a chain's counts in `rows[].chain`. These single fields have to be listed, or landed work reads as not
  started.
- On a trimmed issue board, free text comes out only in titles, the branch, and the names of stages, fix
  stages and document tasks. Stage names are the real leak: some list the classes a change adds.
- The list governs only the copy the sender of board updates sends. A running board that is committed on a default branch
  is public in full, on GitHub and in the copies under `/boards/`.

## Findings

Each finding says how it is established: **tried** (run here), **read** (in the code or data), or a tier
for outside facts.

### What the trials showed

**Method** (tried). A trial list cut the board of issue 33 at three moments of its run, the tracking
board of `.dashboards` issue 1 (7 of 10 units landed), that repository's work board (two rows in
progress) and the organization's board. Each was drawn with the committed board page (embedded data
swapped, its embedded plan document emptied) and with the library (`makeTree`, `previewPage`). No page
threw an error. The latest of the three went from 84,845 to 6,515 characters.

**Untrue once something is held** (tried; "page" is today's page, "library" its preview):

| Board | Held | What is then said or left empty |
|---|---|---|
| Issue | `rows` | page and library: "No rows yet: they are named from the gaps before the research starts"; "ROWS 0", "OPTIONS WEIGHED 0 none yet", "VERDICTS 0 none written yet", "AS BUILT 0 / 0 rows built"; "no options recorded yet"; "No row in this state" |
| Issue | `trail`, `followUps`, `roadmap`, `parent` | "Trail 0 events. No dated events yet"; "Follow-ups and related issues 0. None recorded"; "No roadmap item claims #33: it has no tracking parent" |
| Issue | `impact`, `tests` | library: "No downstream impact recorded yet", "Source: nothing written so far"; both: "No test class added on the branch yet" |
| Issue | `interview`, `research`, `detail` | library: "No interview question was recorded", "The history records nothing for this step"; page: research "not yet" |
| Issue | `baseline`, `current` | an empty BASELINE heading; "that column at work, no single Row named" |
| Issue | (page only) | the Source tab calls the trimmed data "the committed file, embedded verbatim" |
| Tracking | the Rows' `gap`, `options`, `verdict` | 54 times "Not yet written", "0 evidence", "0 steps · 0 tests · 0 risks", "0 changes · 0 commits" |
| Tracking | the Rows' `asBuilt.state` | "0 of 10 units landed"; the true figure returned once the state was listed |
| Tracking | the Rows' `system` | page: a legend entry "undefined (no system colour)"; library: "no system recorded" |
| Work, organization | `chain` counts | page: "undefined of undefined landed"; library: "0 of 0 landed" |
| Work, organization | unit names, `system`, `detail` | units named "#4" alone; "no system recorded"; an empty "Now" column |
| Work, organization | `waitsOn`, `blocks` | empty "Depends on" and "Blocks" cells, which read as "nothing" |

The review verdicts, the findings by kind, the stages, the steps and the step times drew correctly. The
step times need `wip.history`, so it has to be listed.

**The organization's committed board is refused by the library even in full** (tried): `entry-once` at
`/repositories/4/board/rows/6/blockedBy/4/issue` and after. `SpartanLaboratories/GeneralTools` issue 41
lists four blockers twice in `docs/plans/org-work-board/board.json`. It drew once the repeats were
removed. This is a fault in the data or in the reader, and is separate from the trimming.

### How the library treats unknown and missing data

(read) `objectOf` in `dashboards-js/src/boards/reading.js` leaves a field its table does not name
unread, so `heldBack` and `openQuestions` are accepted and ignored. A left-out list becomes an empty
list (`boardReader` in `plan-board/read.js`), so "held" and "none" are one value in the model. A Row
needs an `id` with no space, `/` or `#`. A unit's state comes from `rows[].asBuilt.state` (`rowState`
in `plan-board/standing.js`). The contract states the element tree and the index; the form of board data
is in the definitions and in the boards' own scripts.

### The tables of fields

**Shows**: copied. **Held**: left out until landing. **Number**: replaced by a count. **Held +** is held
because the list of allowed facts does not name it, but holding it makes a page say something untrue;
see Gaps. A name not in a table is held. The fields are those the definitions read
(`plan-board/types.js`, `read.js`, `read-run.js`, `runs/read.js`, `org-work-board/read.js`) together
with those found in the committed boards of the repositories on the organization's work board (86 issue
and tracking board addresses and 6 work boards).

#### An issue's board (`plan-board/1`), top level

| Field | | Why |
|---|---|---|
| `schema`, `kind` | Shows | the form of the document |
| `repo`, `issue`, `slug`, `folder` | Shows | repository and number; `slug` and `folder` are the board's address |
| `title`, `issueTitle` | Shows | the issue's title; the board's short title is already in the address |
| `status`, `branch`, `sized`, `closed.at` | Shows | status, branch, times |
| `links.repoBoard`, `repoPage`, `workBoard` | Shows | fixed paths to other boards |
| `links.boards`, `links.pages`, `issueBoards` | Held | keys name the systems and issues the design touches |
| `parent`, `fixOf` (`issue`, `title`, `board`) | Held + | another issue |
| `spans`, `level` | Held | a fact of the design; a planning setting |
| `baseline` (`ref`, `sha`, `date`) | Held | not listed |
| `asBuilt` (`ref`, `sha`, `date`, `at`, `pr`, `merge`, `version`, `into`, `landedWith`, `commits`, `approx`, `footprint`) | Held | exists from landing on |
| `function`, `documents`, `notes`, `followUps` | Held | free text, file names |
| `milestones`, `trail` (`column`, `label`, `date`, `ref`, `note`) | Held | free text; step times come from `history` |
| `systems` (`slug`, `name`, `top`, `slot`, `status`, `plain`, `board`, `page`) | Held | the footprint of the change |
| `rows`, all: `id`, `group`, `name`, `system`, `where`, `considered`, `gap`, `options`, `verdict`, `asBuilt`, `unit`, with everything in them | Held | the design and what was built |
| `impact`, all; `tests`, all; `roadmap`, all; `foundation` | Held | consequences, test names, plan |

#### An issue's board, the run (`wip`, and a unit's mirror of it)

| Field | | Why |
|---|---|---|
| `step`, `steps`, `resume`, `last`, `status` | Shows, closed set | steps and status |
| `since`, `updated`, `branch`, `line.name`, `line.into` | Shows | times, branch |
| `current` | Shows only `built` and ids of shown stages | other entries name design parts |
| `qa[]`: `pass`, `verdict`, `date`, `at`, `findings.{code,test,documentation}`, `severity.{minor,other}` | Shows | outcome and numbers |
| `qa[]`: `route`, `note`, `report`, `reportCopy`, `startUnrecorded`, `inPlace` | Held | free text and paths; how findings are handled |
| `qaMax` | Held + | not listed |
| `interview[]`, `asked[]` (`text`, `options`, `answer`, `asked`, `answered`, `step`) | **Number**: `openQuestions` | entries with neither `answer` nor `answered` |
| `open[]` (`text`, `raised`, `ref`, `resolved`, `shownOpen`) | Held | points raised, not questions |
| `questions[]` (`question`, `rows`, `findings`, `state`, `started`, `returned`) | Held | research subjects |
| `research.since`, `research.nothing` | Shows | times |
| `research.phase`, `research.drafted` | Held | `drafted` counts questions |
| `plan`, `architecture`: `state`, `from`, `against`, `pass`, `since`; their `stages[]` `id` (closed set), `state`, `started`, `finished`, `late` | Shows | stages and times |
| their `report`, `result`, `reopened`, `rounds[]` | Held | free text |
| `stages[]`: `id`, `name`, `state`, `kind`, `late`, `started`, `finished` | Shows | stages with names |
| `stages[]`: `brief`, `ref`, `report`, `result`, `rows` | Held | design |
| `stages[].steps[]` at every depth (`id`, `name`, `state`, `finished`) | Held + | parts inside a stage, with design names |
| `remediation.pass`; `remediation.steps[]` and `document.tasks[]`: `id`, `name`, `state`, `started`, `finished` | Shows | stages of a fix and of the documents |
| their `what`, `report`, `reopened`, `rounds`; `remediation.route` | Held | free text |
| `history.<step>[]`: `since`, `ended`, `endedBy` (closed set), `to`, `held` | Shows | the course and times of the steps |
| a visit's other fields | as in this table | a visit holds the run's fields |
| `waits[]`: `step`, `since`, `ended`, `by`; `outages[]`: `step`, `since`, `ended` | Shows | times |
| `outages[].reason`, a visit's `outage` | Held | free text |
| `recon.<step>`: `ended`, `sized` | Shows; its other fields as above, `trail` and `milestones` held | times |
| `detail`, `waitingOn`, `next`, `event` (`name`, `at`, `note`) | Held | free text; `next` names a unit |
| `blockers` (`waitsOn`, `blocks`) | Held + | other issues |
| `units`, `verdicts`, `deviations`, `rowNames`, `landing` | Held | counts and names of design parts; `landing` exists at landing |

#### A tracking issue's board, what differs

Its own run follows the two tables above. Its Rows are its units. While its architecture is on no
default branch, the Rows are cut as below. Once the architecture is merged there, it is landed work: the
Rows and the top-level design show as committed, and only a running unit's run stays trimmed.

| Field of `rows[]` | | Why |
|---|---|---|
| a Row whose unit has no issue yet | Held, the whole Row | it is design |
| `id` | replaced by `issue-<n>` | a Row must have an id; the real one is a design name |
| `name`, `unit.title`, `unit.issue` | Shows | the filed issue's title and number |
| `asBuilt.state` | Shows, closed set | the unit's status |
| `unit.branch`, `board`, `folder`, `dates`, `landing`, `prior` | Shows | branch, address, times, status |
| `unit.live` | as the run's tables | a running unit |
| `unit.run`, `unit.runs[]`: `visits`, `activeMs`, `untimed`, `sized`, `merged`, `qa` | Shows | times and review outcomes |
| their `rows`, `asBuilt` | Held until that unit lands | counts of design parts |
| `unit.reading`: `unread`, `status`, `step`, `asOf`, `board`, `created`, `landed`, `chain` | Shows | status and times of a unit elsewhere |
| `unit.n`, `slug`; `blockedBy`, `after`, `needs` | Held (`blockedBy`, `needs` +) | design names and order |
| `unit.dump`, `tests`, `versions`, `entry`, `closedOutside` | Held until that unit lands | what it changes |
| `group`, `system`, `where`, `considered`, `gap`, `options`, `verdict`, rest of `asBuilt` | Held | the design |

#### A repository's work board (`work-board/1`)

| Field | | Why |
|---|---|---|
| `schema`, `repo`, `generated`, `asOf`, `live`, `tree`, `base`, `links` | Shows | the document and the repository |
| `systems`, `groups`, `roadmap`, `unscheduled`, all fields | Shows | other issues and the repository's systems, public already |
| a row of work that has landed, or has not started (no run, branch or review) | Shows, all | landed or public |
| every other row (running, stopped, given up): `issue`, `title`, `status`, `state`, `stateReason`, `created`, `step`, `since`, `updated`, `active`, `closed`, `order`, `group`, `branch`, `board`, `folder`, `next` | Shows | number, title, status, branch, times, ordering |
| `qa[]` | as `qa[]` above | |
| `run`: `visits[]` (`step`, `label`, `family`, `shade`, `from`, `to`, `ms`), `activeMs`, `untimed`, `sized`, `merged`, `qa` | Shows | times and outcomes |
| `run.rows`, `run.asBuilt` | Held | counts of design parts |
| (new) `openQuestions` | **Number** | the sender takes it from the issue's board |
| `chain`: `total`, `landed`, `dropped`, `deferred`, `left`, `planned`, `done`, `closed`; `current`, `next`, `units[]` (`issue`, `repo`, `n`, `name`, `state`, `step`) for filed units | Shows | status of public issues |
| `chain` entries for units with no issue (`slug`, `name`); counts while any unit is unfiled | Held | design |
| `detail`, `reconciliation`, `system`, `systemName`, `systemArchived`, `landed`, `landedWith` | Held | free text, design, landing |
| `parent`, `fixOf`, `spans`, `waitsOn`, `blocks`, `blockedBy`, `tracker`, `qaMax`, `unassigned` | Held + | relations to other issues; `waitsOn[].why` stays held in any case |

#### The organization's work board (`org-work-board/2`)

| Field | | Why |
|---|---|---|
| `schema`, `organization`, `url`, `generated`, `live` | Shows | the document |
| `organizations[]` (`owner`, `url`, `parent`), `notShown[]` (`repository`, `url`, `why`) | Shows | about repositories, not about a piece of work |
| `repositories[]`: `owner`, `name`, `url`, `defaultBranch`, `head`, `source.*`, `links.*`, `boards.<n>.{path,ref}` | Shows | repository, address, branch |
| `unlinked[]`: `issue`, `path`, `branch` | Shows | number, address, branch |
| `unlinked[].why` | Held | free text |
| `repositories[].board` | by the work board's table | the same data |

### Where an allowed value gives held content away

| Case | What leaks | What to do |
|---|---|---|
| Stage names (read) | 34 of 428 stage names in the committed boards hold something that reads as a class or file name, for example "commonMain: Lookup, CacheKey, CachePolicy, CacheStats, LoaderRunner, ResponseCache and Disabled" (`WebTools` issue 66) | a naming rule where stages are written: a stage names an area of work, never a type or a file. The sender cannot judge a name |
| Fix-stage names (read) | what a review found: "Test the concurrency group" | the same rule |
| Branch (read) | `docs/issue-12-locked-resilient-dependencies` states the design chosen | name branches from the issue's title |
| `title`, `issueTitle`, `slug`, `folder` | whatever the title says | the issue's title is public on GitHub; the board's short title is written before the design and is not rewritten |
| Stage ids, unit slugs, Row ids, ids of a stage's parts | names such as `build-logic` | ids of stages match their names' rule; unit and Row ids are replaced; parts are held |
| `links.boards`, `reportCopy`, document paths | systems touched, commit hashes, research subjects | held |
| `stages[].rows`, `current`, `next`, `rowNames` | the list of design parts | held, or filtered to shown ids |
| Counts that change: Rows, options, research questions, verdicts, deviations, tests, units before filing | the size and pace of the design | held. The counts of stages, reviews, findings and open questions show by requirement |
| `systems`, `roadmap` on a work board | a system added on a running branch would appear | read them from the default branch and GitHub only |
| The board page itself (read) | it embeds the data and the whole plan document (`plandoc`, 448 KB on issue 33) | a page that leaves early carries neither |
| Committed boards (read) | `.dashboards` issue 11's board stood on the default branch while it ran, review notes included; the organization's committed board holds `detail` of running issues | outside this list; see Gaps |

### The mark

It stands on the object that was cut: the top of an issue's or tracking board, a `wip` or `unit.live`,
a trimmed Row, and a trimmed work-board row.

```json
{ "schema": "plan-board/1", "repo": "SpartanLaboratories/OrganizationPage", "issue": 33,
  "status": "building",
  "heldBack": { "until": "landing", "fields": ["function", "rows", "impact", "tests", "trail", "documents"] },
  "wip": { "step": "qa", "openQuestions": 0,
    "heldBack": { "until": "landing", "fields": ["detail", "interview", "asked", "questions", "open"] },
    "stages": [ { "id": "S1", "name": "The shared build", "state": "done" } ] } }
```

(The lists are shortened here.) It says: for a field named here, absence means "not told", never "none".
A field not named keeps its usual meaning, so a missing `qa` still means no review. The list is every
held field of that kind of object, filled or not, so it tells nothing about the content. A reader that
does not know the mark ignores it and draws as today, untruths included; it shows no held content.

## How comparable projects do it

The numbers in brackets point at the claims below.

- **Same form plus a label:** FHIR. A resource returned in part keeps its type and is tagged `SUBSETTED`
  (2); the code `masked` says why a single value is absent (1). Established by a standard.
- **A smaller form of its own:** CalDAV's free and busy time (3). It works because its consumers want only
  that. Established by a standard.
- **A marker per field:** GraphQL answers `null` and adds an entry in `errors`, so the reader can tell it
  from a plain `null` (4). Established by a standard.
- **Counted but anonymous:** GitHub's private activity on a public profile (8). One product's practice.
- **Against leaks:** name each returned property and check the response against a schema (5). A JSON Schema
  lets unnamed properties through unless it closes the object (6). Established.

A smaller public form is rejected here: today's pages and the definitions read `plan-board/1` and
`work-board/1`, and a second form would need a second definition of every board in two languages. A
document with the rest left out and no mark is rejected: the trials show what it then says.

**Kotlin, later.** A separate `@Serializable` public type is an allow-list the compiler holds: decoding
the full data into it with `ignoreUnknownKeys` and encoding it drops every unnamed field. Two limits:
a property of type `JsonElement` or `Map` lets anything through, and by default a property at its default
is not written, so `openQuestions: 0` must not have a default. A filter over a JSON tree against the
closed schema needs no second set of classes and stays the same list in JavaScript and Kotlin. Use the
filter in the sender. In the library's model, give each section that can be held a sealed value
(`Held` or `Shown(value)`), so that every `when` has to say what a held section reads as.

## Pitfalls and regrets

- **A deny-list, or a copy with fields deleted.** A field added later leaves at once.
- **A text field "cleared" to empty**, such as `"function": ""` or `"rows": []`. The
  library reads an empty string as left out and an empty list as none.
- **Placeholder entries to carry a count** (`[{}, {}]` for two questions). The pages drop a question
  with no text and would count zero.
- **A free-text field where a closed set was meant.** `status`, `endedBy`, ids and `kind` are words that
  can carry any word unless the check holds each to its set.
- **A mark that lists only the filled fields.** It then tells which parts of the design exist.
- **A status read from a held block**, as above: cutting the block changes what the board says happened.
- **Trimming a live copy of a board whose design is already committed.** The trimmed copy would replace
  a board that shows the design.

## Recommendation for this repository

Send the same schemas, built from one closed JSON Schema per public board form that is itself the list:
the builder copies what the schema names, with `unevaluatedProperties: false`. Add `heldBack` and
`openQuestions`. Teach the library both before it draws trimmed data as a board. This keeps one form for
every application and makes a new field held until someone adds it to the schema.

**The check.**

1. Build a new document from the schema; never remove from the original.
2. Validate the result against the same closed schema before sending. On a failure send nothing for that
   document and report it. The service stays free to accept anything.
3. **Canary test.** In full fixtures, add an unknown field to every object and a marker to every string,
   the marker shaped like a name (no space), so that pattern checks do not hide a leak. The marker may
   appear only at paths the test names. Tried on the trial list, it came out at titles, branch, stage,
   fix and task names, and also at `links`, `id`, `kind`, `endedBy` and `plan.state`, which the trial
   checked by shape alone. Those must be closed sets or fixed values.
4. **No-effect test.** Change, add and remove held values, list lengths included; the output is the same
   bytes. Only the question fields may move `openQuestions`.
5. **Coverage test.** Every field the library's readers name is classed as shows, number or held. A new
   unclassed field fails the test and stays held in the sender.

**What the contract and the definitions change.** The contract gains the public board forms as closed
schemas with pairs of fixtures (full, public), the meaning of `heldBack` and `openQuestions`, and the
rule that a listed, absent field is unknown. The definitions read both fields; each sentence and tile
that states "none" or a zero for a listed field says that it is held, or is left out.

### What it takes, by repository

| Piece | Repository | Needs first |
|---|---|---|
| Closed schemas of the public forms, the meaning of the two new fields, fixture pairs | `.dashboards` (`contract/`) | the Gaps on the list settled |
| Readers and displays that honor `heldBack` and `openQuestions` | `.dashboards` (`dashboards-js/`) | the schemas |
| The builder, the validation and the three tests, moved with the sender of board updates | with the sender now (the boards' own scripts, kept outside these repositories), `.dashboards` when they move | the schemas |
| The public form of the pages' data, with no embedded plan document | the boards' own scripts | the builder |
| The naming rule for stages and branches | where the organization's conventions for them stand | none |
| The repeated blockers in the organization's board | the boards' own scripts, or the reader in `.dashboards` | none |

## Load-bearing claims

1. "The information is not available due to security, privacy or related reasons."
   (code `masked`) <https://hl7.org/fhir/R5/valueset-data-absent-reason.html>, FHIR 5.0.0.
2. "Servers SHOULD mark the resources with the tag SUBSETTED to ensure that the incomplete resource is
   not actually used to overwrite a complete resource." <https://hl7.org/fhir/R5/search.html>, FHIR 5.0.0.
3. "Calendar users often wish to allow other users to see their busy time information, without viewing
   the other details of the calendar components" <https://www.rfc-editor.org/rfc/rfc4791.html#section-6.1.1>,
   RFC 4791, March 2007.
4. "If an execution error is raised while resolving a field (either directly or nested inside any
   lists), it is handled as though the response position at which the error occurred resolved to null,
   and the error must be added to the "errors" list in the execution result."
   <https://spec.graphql.org/September2025/#sec-Handling-Execution-Errors>, September 2025.
5. "Avoid using generic methods such as `to_json()` and `to_string()`." and "Implement a schema-based
   response validation mechanism as an extra layer of security."
   <https://api-security.owasp.org/editions/2023/en/0xa3-broken-object-property-level-authorization>,
   2023 edition.
6. "By default any additional properties are allowed." and `unevaluatedProperties` "can recognize
   properties declared in subschemas"
   <https://json-schema.org/understanding-json-schema/reference/object>, read 29 December 2026.
7. "By default, unknown keys encountered during deserialization produce an error." and "Default values
   of properties are not encoded by default because they will be assigned to missing fields during
   decoding anyway." <https://github.com/Kotlin/kotlinx.serialization/blob/v1.11.0/docs/json.md>,
   v1.11.0, the version this repository pins.
8. "You can choose to show activity from both public and private repositories, with specific details of
   your activity in private repositories anonymized."
   <https://docs.github.com/en/account-and-profile/concepts/contributions-visible-on-your-profile>,
   read 29 December 2026.

## Gaps

These could change the design:

- **Fields marked Held +.** With `parent`, `waitsOn` and `blocks` held, a running issue drops out of its
  tracking group and reads as free of dependencies. All three are public on GitHub, but the list of
  allowed facts does not name them. With the parts inside a stage held, a long stage shows no progress.
  `qaMax` held changes "review 2 of at most 3". Whether any of these joins the list is open.
- **What "open questions" counts.** Taken here as unanswered questions put during the run
  (`interview`, `asked`). Unresolved `open[]` points and research questions are not counted.
- **When a tracking issue's work lands.** Taken here as: each part when it reaches the default branch.
  Read as "when the whole tracking issue lands", the design stays held for the whole chain, although it
  is committed and public, and the trimmed copy would replace a board that shows it.
- **Committed running boards.** Some stand on a default branch before landing and are public in full.
  A promise that nothing of the design shows before landing cannot be kept by the sender alone.
- **Stage names.** They must show, and some are design. Only a rule at the source helps, and nothing
  checks it.

Weaker points:

- The trial list is cruder than the tables: it copied the work board's document-level blocks and landed
  rows whole, dropped filed units' names, and checked several words by shape alone. Its output is not a
  fixture.
- The field lists come from the definitions and from real data. A field that the boards' own scripts
  write and neither holds is not in the tables; it would be held.
- No running unit's mirror (`unit.live`) was drawn after trimming, and no tracking board before its
  architecture was merged existed to try.
- The organization's board was drawn from a copy with the repeated blockers removed.
