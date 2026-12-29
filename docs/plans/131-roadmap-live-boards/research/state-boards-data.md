# State boards drawn from their data

Read on 29 December 2026: `.dashboards` at `b65e83a`, this repository's working branch, and the
committed state boards of 18 public boards in six repositories.

## Question

What is still missing before the library can draw a state board from the data committed beside it, so
that a state board takes a new look with no change in its repository, and how does that work divide
into pieces?

## Bottom line

- **The content is already data.** On all 18 boards the data blocks of the page equal the files beside
  it, and pages made from one template version run the same script. No board keeps content of its own
  in markup or script. The design's condition for its follow-up F1, a data form for a system board's
  `MODEL` and hand-written panels, is met by `state-board/2`.
- **Three things about the data are still missing:** the C4 model as JSON (`workspace.dsl` is text, and
  the contract's store takes JSON documents only), a `schema` name in `state.json` and `systems.json`,
  and a written form of `content.json` that the library can hold itself to.
- **The contract needs only additions its rule for growth allows:** a board kind, a label and a state
  on an Arrow, a span on a Cell, and two text roles for bold and stress. All 31 element kinds stay.
- **One kind, `state-board`, not two.** All state boards share one content schema, and the registry
  gives a schema name to one kind only.
- **Layout is the one real design point.** The page measures text to place decision paths and
  sequences, and a pure definition cannot. A grid of elements joined by Arrows says the same and
  leaves routing to the renderer. A trial validated against the library as it stands.
- **The JavaScript definition waits for no release and no look,** only for the kind's name, the
  contract's additions and the data's two additions. The website's own page for state boards waits for
  a release that holds the definition, and takes over from the copies only when the look exists.

## Findings

### The data files and what stands where

Established by reading the pages' scripts and comparing every embedded block with its file.

| File | Schema name | What it holds | Who has it |
|---|---|---|---|
| `content.json` | `state-board/2` | header, figures, side names, Tabs (component map with positions, C4 element ids, threads, decision paths, sequence, lifecycle cards, bodies of 11 block kinds), guarantees, context, footer, links, record | every state board |
| `state.json` | none | version, stamps, last amendment, consumers, figures, public surface, figure stamps, system type and adoption | every state board (fields vary) |
| `systems.json` | none | the repository's systems: parent, status, function, paths, visibility, board and model paths | the repository board |
| `workspace.dsl` | none (Structurizr DSL) | elements, relationships, views, element styles | every state board |

What stands only in the page or its script is the template's, the same on every board:

- the fixed markup (C4 ladder, step buttons, inspector, section headings);
- fixed words: the inspector's default texts, Legend texts, band names, the labels of the added Tabs;
- fixed vocabularies: the system type tree, the adoption states, the visibility classes, the colour
  slot rules. A definition carries these as code, as `WAITS_WORDS` does in
  `dashboards-js/src/boards/work-board/kind.js`.

The scripts differ between boards by template version alone. The public boards carry three versions of
the repository board's script and two of the system board's. Older versions place decision paths at a
fixed pitch, and newer ones measure text.

### By part of a state board

R is a repository's board, S a system's. "Elements" names contract kinds.

| Part | Board | Data | The script works out | Elements | Missing |
|---|---|---|---|---|---|
| Header | R S | `content.header`; `state` version, stamps, type | model counts; systems built and planned; chips dropped when empty | Text, Chip, CodeLabel, Group | nothing |
| Figure Tiles and bars | R S | `content.figures`; `state.figures`, `figureStamps` | Tiles from figures, bar shares, which hand-written Tiles give way | Tile, StatBar, ShareBar | nothing |
| Tabs, ledes, Legends, inspector | R S | `content.tabs`, `hints`, `words` | which Tabs show; Legends from what is drawn | Tab, Panel, Legend, inspector entries | nothing |
| Systems | R | `systems.json`, `state` | cards nested by parent, grouped by visibility or system type; colour slots; planned, archived | Group, Card, Badge, Tag, Switch | nothing |
| Component map | R S | `content` structure Tab | dependency lines cut to box edges; planned from the model's tags | canvas Group, Box, Text, Line | nothing |
| C4 views and source | R S | `workspace.dsl`, `content` c4 Tab | parse; scope each view; imply relationships; bands and routed lines; dynamic view as a sequence | Tab, Group, Card, Arrow, CodeBlock | the model as JSON; Arrow label |
| Threads | R S | `content` threads Tab | grouping, planned | Group, Card, Pill, Row, Cell | nothing |
| Decision paths | R S | `content` datagrams Tab: controls, nodes on a grid, edges, paths | the lit path for each choice; layout; label places; Legend | Tab, grid Group, Card, Arrow | Arrow label and state |
| Sequence | R S | `content` reliable Tab | columns and rows from text widths; step, previous, next, play | grid Group, Text, Arrow | Arrow label; stepping |
| Lifecycles, guarantees, context, footer | R S | `content`; `state.lastAmended`, `systemType`, `adoption` | chain StepBar; "delinquent" from release readings; adoption card | Panel, Card, Row, Cell, StepBar, Badge | Cell span |
| Own Tabs (body blocks) | R S | `content.tabs[].body` | state machines and body maps at stored positions | Text, Card, Row, Cell, StatBar, canvas | Cell span; bold, stress |
| Public surface and Reach Tabs | S, and R in part | `state.surface`, `consumers`; the model | counts, filters, folding, Orbits | Row, Card, Disclosure, Orbit, Chip, Arrow | the filter buttons (no element of several positions) |
| Theme and inspector switches, keyboard | R S | none | none | the renderer's | nothing in the tree |

Counts over the 18 boards: 1,267 marked texts holding 129 bold or stress runs; 34 cells with a column
or row span; 32 decision paths, the largest with 36 control states and a control with 9 options; links
`file:` 302, `issue:` 214, `at:` 86, `board:` 69, outside 68, `work-board:` 17. No `at:` link names a
Tab. Every link form has an action: `openFile`, `openLink` or `openBoard`.

### The contract

Source: `contract/README.md` ("The rule for versions") and
`contract/schema/board-elements/1.schema.json`.

| Addition | Why | Allowed by the rule for growth |
|---|---|---|
| Board kind `state-board`, in both schemas | a kind to register; the index lists boards by kind | yes, "or a board kind" |
| Optional `text` and `state` on the Arrow mark | edge, relationship and message labels; planned edges | yes, "an optional field" |
| Optional column and row span on Cell | 34 cells | yes; an older reader draws the columns shifted |
| Two text roles for bold and stress | 129 runs | yes, "a text role" |

- Not needed: tones. The side colours of a system board are the values of `system-1` to `system-3`.
- Not possible as an addition: `workspace.dsl` as a data document. A key must end in `.json` and is
  served as `application/json`.
- Waits on another repository, if wanted: an element of several positions or a step-through control.
  A new element kind enters only once its term is in SpartanUI's vocabulary. Nothing needs it to
  start: decision paths fit in nested Tabs.
- Dropped by the form itself: the DSL's element colours (8 distinct over the 18 boards). A tree takes
  a tone, never a colour.

`addBoardKind` refuses an id outside `plan-board`, `work-board` and `org-work-board` (tried). The
organization's naming rule (R-140) names no kind id for a state board.

### Trials against the library as it stands

Node 22.24, the library's `src` imported, nothing built.

- One decision path of `WebTools`' UDP board (23 nodes) as a grid Group of Cards with Arrow marks
  validated with no problem, at about 4 KB. With the lit path as a copy for each of its 36 states it is
  about 140 KB.
- The same board's two paths as positioned Boxes, Lines and Texts, copied per state in nested Tabs,
  validated at 617 KB, against 99 KB for its whole `content.json`. Made in 222 ms, validated in 73 ms.
- `select` can light nodes of one drawing by their `subject`, but it replaces the whole selection, so
  several controls cannot be combined that way, and a mark has no subject, so edges stay unlit.
- The Arrow constructor refuses a `text` field.
- The page's own DSL reader (`parseDsl`, about 40 lines) read 358 of 358 declared elements.

### What the definition itself lacks

- All three shipped kinds read one document (`readFirst`). A state board is the first to read several,
  and a problem names a JSON Pointer only, not which document it points into.
- Documents arrive in index order. `systems.json` is absent for a system board, so position alone does
  not say which document is which. A `schema` name in each does.
- The content's schema is kept outside these repositories, with the boards' own scripts. A definition
  writes its own reader, as the work boards' do, and a field it does not know is silently not drawn.

## How comparable projects do it

- **Backstage TechDocs** (docs read 29 December 2026): the recommended setup generates in CI from the
  repository, stores static files and has one reader draw them.
  [Architecture](https://backstage.io/docs/features/techdocs/architecture).
- **Structurizr** (binaries v2026.09.19): the DSL is the source; `export -format json` gives the JSON
  workspace ([export](https://docs.structurizr.com/export)). A third-party site generator reports that
  the export holds no layout, which its server computes with Graphviz
  ([structurizr-mini](https://github.com/bensmithett/structurizr-mini)).
- **LikeC4** 1.62.0: `export json` writes the computed model, with or without positions; layout is
  Graphviz, bundled as WASM ([CLI](https://likec4.dev/tooling/cli/)).
- **D2** (`@terrastruct/d2` 0.1.33): compiles in the browser through WASM with `dagre` or `elk` as the
  layout engine ([README](https://cdn.jsdelivr.net/npm/@terrastruct/d2@0.1.33/README.md)).

The common shape: text is the source, JSON is derived from it, and a layout engine places it. The
library has no dependency at run time and ships as one file, so it takes no layout engine. Its
drawings need simple placement of its own, which grids, stored positions and Arrows give.

**Kotlin.** A second definition takes a sealed interface for the 11 block kinds and one for the runs of
a marked text, pure functions over them, and a `Result` for data that does not read. The golden trees
hold it equal to the JavaScript one, which is a further reason to keep measuring out of definitions.

## Pitfalls and regrets

- **Measured layout in a definition.** Two languages and two fonts would give two trees. Positions in a
  tree must come from the data or from whole-number arithmetic.
- **Copies per control state** grow as the product of the options. Keep each copy a grid with Arrows,
  and hold a size test on the largest board.
- **A second and third DSL parser.** The page's reader skips a line it does not know without a word. A
  port to JavaScript and then Kotlin repeats that. One writer of a JSON model, checked against the DSL,
  avoids it.
- **Data lags the reader.** Each repository's files change only when its boards are next stamped. A
  definition that requires a new field or file draws nothing for a repository that has not been
  stamped since.
- **The data form grows unseen.** A field added to `content.json` for the template is ignored by the
  definition. While both draw, each addition needs both.
- **The look changes.** Renderer-routed connectors do not repeat the page's routing, and the DSL's
  colours go.

## Recommendation for this repository

Draw state boards from their data with one library kind, `state-board`, and serve the committed copies
until then. Keeping the copies for good costs nothing now, but a new look then needs a regeneration
and a commit in every repository, which a state board is meant not to need.

- **One kind** reading `content.json`, `state.json`, a model document and, for a repository's board,
  `systems.json`, told apart by their `schema`, and branching on `content.kind`. Two kinds would need
  the content schema split, although the two templates share nearly all their parts. A supersystem
  board is written as `system` or drawn like one today.
- **A model document**, `model.json`, written beside `workspace.dsl` by whatever writes the boards:
  elements, relationships, views and tags, in a small form of its own. The DSL stays the source.
  Structurizr's export is not used: it needs a Java tool, carries far more than the boards read, and
  places nothing.
- **Layout by form:** stored positions on a canvas (component map, state machines, body maps); a grid
  joined by Arrows (decision paths, sequences, C4 views, bands as rows). No new placement.
- **Controls:** nested Tabs for decision paths. Stepping through a sequence is a renderer's behaviour,
  or is left out at first. No new element kind.

**How a state board then takes a new look by itself.** A page of the website, outside the copied
folders, reads `content.json`, `state.json`, `systems.json` and `model.json` from
`/boards/<repository>/docs/dashboards/…`, finds the system boards through the `board` entries of
`systems.json`, makes the tree and draws it with the library file the website currently holds. When
the website takes a new file, every state board is drawn anew at its next visit, with no commit
anywhere. It reads neither `index.html` nor `workspace.dsl`. A board whose folder has no `model.json`
yet stays a link to its committed page.

**What a visitor sees until then.** On 29 December 2026 `/boards/…` answers 404, and only this
repository's own state board is on the site, under `/OrganizationPage/docs/dashboards/`. Once the
copies are published, a visitor sees each repository's committed pages: complete, since each page
holds its data and asks for none, not live, and each in the look of the template that last made it.

### What it takes, by repository

Pieces in an order in which each can land on its own. "Nothing" means it can start now.

| # | Repository | Piece | Waits for |
|---|---|---|---|
| 1 | organization policies (`.github`) | name the kind `state-board` in the boards' naming rule | nothing |
| 2 | the boards' own scripts, kept outside these repositories, then each repository with state boards | write `model.json`; put a `schema` name in `state.json` and `systems.json`; restamp the boards | nothing |
| 3 | `.dashboards` | the design: F1 becomes scheduled work, its JavaScript half no longer tied to the Kotlin unit | nothing |
| 4 | `.dashboards` | contract and elements: the kind, the Arrow fields, Cell span, the text roles; a problem names its document | 1 |
| 5 | `.dashboards` | JavaScript definition, first part: readers, marked text, header, figures, body blocks, guarantees, context, footer, Legends; fixtures and golden trees | 4; the data form of 2 |
| 6 | `.dashboards` | the drawings: component map and C4 views | 5 |
| 7 | `.dashboards` | threads, decision paths, sequence, lifecycles | 5 |
| 8 | `.dashboards` | the repository board: Systems Tab, colour slots, planned and archived | 5 |
| 9 | `.dashboards` | what `state.json` adds: figures, public surface, reach, adoption | 5 |
| 10 | `.dashboards` | a release that holds 5 to 9 | 5 to 9; release 0.1.0 (issues 12 and 13) first |
| 11 | `.dashboards` | the Kotlin definition, to the same golden trees | 5 to 9; the Kotlin unit for board kinds (issue 17) |
| 12 | this repository | a page that draws a state board plainly from the copied data, beside the copies | 10; issue 130 |
| 13 | this repository | the same page with the boards' look takes over from the copies | 12; the look in the library |

- Waiting for a release of the library: 12 and 13. For the look: 13. For nothing: 1 to 3.
- The design gives F1 two waits, units 3 and 14. Unit 3 has landed (issue 6). Unit 14 is Kotlin, so
  only piece 11 needs it.
- Pieces 6 to 9 do not wait for one another.
- Issue 13's release holds the three work board kinds. Nothing here needs to delay it.

## Load-bearing claims

1. The Structurizr export command turns a DSL workspace into Structurizr's own JSON format. Quote:
   "json: exports the workspace to the Structurizr JSON format".
   <https://docs.structurizr.com/export>, binaries v2026.09.19, read 29 December 2026.
2. Structurizr's DSL parser is Java. Quote: "Since the DSL parser is written in Java, you can use it
   directly by adding a dependency on the structurizr-dsl library".
   <https://docs.structurizr.com/dsl/cookbook/dsl-and-code/>, read 29 December 2026.
3. A JSON export of a DSL workspace holds no layout. Quote: "while the Structurizr CLI can export your
   local `workspace.dsl` to JSON, **it will not include any diagram layout info.**" Third party, about
   the earlier Structurizr CLI, undated.
   <https://github.com/bensmithett/structurizr-mini>, read 29 December 2026.
4. LikeC4 separates the computed model from its layout. Quote: "Skip layout: views are computed, but
   have no positions (faster)". <https://likec4.dev/tooling/cli/>, 1.62.0.
5. Generated architecture pages are commonly built in CI and stored as static files. Quote: "We
   recommend using a CI/CD pipeline with the repository that has a dedicated step/job to generate docs
   for TechDocs." <https://backstage.io/docs/features/techdocs/architecture>, read 29 December 2026.

## Gaps

- 18 state boards were read. The design counted 50 on 23 December 2026. Other boards, private
  repositories' among them, may hold older data.
- The written schema of `content.json` was not read; its form here comes from the pages' reader
  (`parts`, `parseText`) and the files.
- No definition was written. The table's element choices are tried only for decision paths. Nothing was
  drawn, so how a grid with Arrows looks for a large C4 view or decision path is unknown, and so is
  whether the look can be matched closely enough.
- Whether a board with routed connectors and no DSL colours is acceptable as "the boards' own look" is
  open.
- Whether stepping and playing a sequence must survive is open. If it must, as data rather than
  renderer behaviour, it needs a new element and a term in SpartanUI's vocabulary.
- `/boards/` was not yet published, so which files the copies hold was not observed. A new
  `model.json` is copied only if the whole `docs/dashboards/` folder is.
- The live host serves this repository's `workspace.dsl` as `application/octet-stream` (observed). A
  page can still read it as text.
- `WebTools`' registry lists `webtools-http` as a supersystem, while its content says `system` and its
  page runs the system board's script. Whether that is intended was not established.
- The Kotlin definition and the size of a whole state board's tree were not tried.
