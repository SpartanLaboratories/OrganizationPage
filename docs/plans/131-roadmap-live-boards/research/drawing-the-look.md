# Drawing the boards' look from an element tree in a browser

## Question

How is the boards' look drawn from the library's element tree in a browser, and how large is its first part?

An answer has to meet these:

- It stands in `dashboards-js`, which has no run-time dependency and ships as one file, with colours from the
  contract's tokens.
- Light and dark, a phone's width, the keyboard and a screen reader all work.
- A change in the data leaves open what the reader opened, and keeps the place and the focus.
- The first part is what a public live board shows: repository, issue, status, branch, steps, stages, each review's
  outcome, the two numbers, the times and the live mark.
- The first part never stands in for a whole board: a landed board keeps showing its design.
- Size is counted: kinds of element, style rules, functions, lines.
- It names what the plain drawing has to show on live data before the look takes over.

The question has no Kotlin in it: the Kotlin drawing is separate.

## Bottom line

- **Draw text, then patch the page.** Pure functions make HTML from the tree and the reader's choices (open
  Disclosures, chosen Tab). The text is parsed into a `<template>` and the live DOM is patched by element key. A small
  patcher of the library's own (24 lines in a trial) kept focus, selection and what was open. Replacing the text whole
  lost all of them.
- **Make markup for the tree and carry over today's values, not today's markup.** The upper part's rules name 99
  classes, and more than half depend on nesting. The tree holds many of those distinctions only in element keys.
- **The first part is the tree's `header` list:** 14 of the 31 kinds. On today's page it corresponds to 213 of 1,358
  style rules and 98 of 465 top-level functions. The plain drawing already draws all 14 kinds. The stylesheet, the
  behaviour, stable ids and a browser entry are new.
- **It can be built now**, on the landed definitions, without the design's follow-ups F2 and F3. It is F4's renderer
  pulled forward. F4 keeps the switch of the committed templates to it.
- **The data decides who draws.** The look draws a board only when it can draw all of it: at first, a running board
  whose design is held back. Every other board stays on today's page.
- **Two things the tree cannot show yet:** the number of open questions (it is counted from question texts that a
  public copy leaves out), and a press on a finished step (a StepBar's step takes no action).

## Findings

Each finding says how well it is established. **Measured** means a trial on 29 December 2026 in Chrome 159, with the
committed board of issue 33 cut or whole, and `dashboards-js` at `b65e83a`.

### What the upper part is made of

- **Measured.** The header tree of 17 issue and tracking boards of the two public repositories, whole and cut, uses
  these kinds: Group, Panel, Card (tracking boards), Tab, Disclosure, Legend, StepBar, Text, Label, Pill, Chip, Tag,
  CodeLabel, Box. Marks: FullPulse, Ring. Actions: openLink, openFile, openBoard. Placements: wrap and column.
- **Measured.** The cut board's header is 310 elements, 9 of them Tabs (the present step and one per finished step).
- **Measured.** The tree holds every fact of today's upper part but the breadcrumbs (the repository is only in the
  document's `title`), the live mark and the three switches. The legends are worded differently.
- **Measured.** The stages are Disclosures. A stage's status Pill is in its body, while today's page shows it in the
  row's head.
- **Repository fact.** A StepBar's step has `key`, `text` and `status` and no action (`board-elements/1`, `step`).
  Today's `stepsLine` makes each finished step a button.

### Drawing and changing in place (measured)

A trial: a list of `<details>` and a tablist. The reader opens one, picks a tab, focuses a summary and selects text.
Then new data inserts an item and changes texts.

| Way | Open kept | Focus kept | Selection kept | Chosen tab kept |
|---|---|---|---|---|
| Replace the markup whole | no | no | no | no |
| morphdom 2.7.8, defaults | no | no | no | no |
| morphdom 2.7.8, `onBeforeElUpdated` guarding `open` and tabs | yes | no | no | yes |
| idiomorph 0.9.0, defaults | no | yes | no | no |
| idiomorph 0.9.0, guarding `open` and tabs | yes | yes | yes | yes |
| Own keyed patcher, 24 lines | yes | yes | yes | yes |

- With two items swapped and `moveBefore` removed (as in Safari), the own patcher lost focus until it put it back with
  `focus({preventScroll: true})`.
- Today's `dashboardRedraw` rebuilds with `innerHTML` and restores scroll, Tab, inspector, open items and focus by
  hand (`DISC_OPEN`, `renderWip`).
- **The plain drawing's ids are not stable.** `numberDocument` numbers in document order. Between two moments of one
  board, 415 of 465 shared keys got another id. An in-place update needs ids that follow the key.

### Styles

- **Measured.** The upper part fits a 360 px screen on today's page.
- **Measured.** Today's StepBar and Pill rules applied to markup made from the tree gave today's picture. A Pill lost
  its colour when the markup differed by one `<span>`.
- **Measured.** Today's neutral colours are not the tokens' (tones such as `good`, `accent` and the system slots
  agree):

  | Light theme | Today's page | `tokens.json` |
  |---|---|---|
  | ground | `--bg #f6f6f3` | `background #f3f5f8` |
  | surface | `#ffffff` | `#fcfcfd` |
  | ink | `#111110` | `plain #0e1420` |

  Today's hairline, line, second surface, muted ink and focus colour have no token.
- **Common practice, with versions.** `light-dark()` with `color-scheme` gives both themes from one declaration: Chrome
  123, Firefox 120, Safari 17.5. It is already the plain drawing's floor. Container queries (Chrome 105, Firefox 110,
  Safari 16) and cascade layers (99, 97, 15.4) are within it
  ([compat data 8.1.14](https://github.com/mdn/browser-compat-data/tree/v8.1.14/css), 17 December 2026).
  `@scope` came much later (Firefox 146, Safari 26.4) and is not needed.

### Keyboard and screen reader

- **Spec.** Tabs need `tablist`, `tab`, `tabpanel`, `aria-selected`, arrow keys
  ([APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/)). A native `<details>` gives a disclosure its keys and
  state ([APG Disclosure](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/) for the behaviour expected).
- **Spec.** A row of steps: an ordered list, `aria-current="step"` on the present one
  ([WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/#aria-current), 6 June 2023), each state in words. The APG lists
  no stepper pattern ([patterns](https://www.w3.org/WAI/ARIA/apg/patterns/)). Today's page does this (`sbState`).
- **Spec.** One small `role="status"` element says what changed, in a few words. The board itself is no live region,
  and neither is the live mark that counts seconds
  ([SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html)).

### Barlow

- **Licence text.** Barlow is under the SIL Open Font License 1.1, "Copyright 2017 The Barlow Project Authors", with no
  Reserved Font Name on that line ([OFL.txt](https://github.com/jpt/barlow/blob/main/OFL.txt), read 29 December 2026).
  Subset files may therefore keep the name (inference).
- Today's page carries four subset faces as data URLs, about 49,000 characters. Served by the site, they are four
  WOFF2 files with `OFL.txt` beside them.

### The design's order

- The drawing needs Elements and the board definitions, which have landed. It needs neither F2 (the boards' data rules
  and scripts take the library) nor F3 (the templates move). Design section 11.
- **What they still hold.** F2: one source for the data rules. F3: templates, embedders and checks move. F4: the
  committed templates replace their renderers with this one, display by display, with sound, progress notes and the
  Source Tab, which the tree does not hold (F7).
- **Risk until F2.** Nothing ties a change of a template to the definitions (design section 12). The look can lag
  today's page. A text comparison shows it.

## Size

Rules are CSS style rules that match an element of the part in Chrome. Functions are top-level functions of today's
script that the part's draw call enters. First part: the cut board in 7 states (running, review, implementation,
halted, landed). Later parts: what 5 whole boards add to the parts above them; a lower bound, since absent states match
nothing.

| Part | Kinds of element (new) | Rules of today | Functions and lines of today | The library has |
|---|---|---:|---|---|
| 1. Header and strip | 14: listed above | 213 (169 in one snapshot) | 98; 384 lines of functions | all 14 drawn plainly, marks, wrap, column, tones, safe text |
| 2. Design Tab, inspector, page frame | Row, Cell; on some boards Orbit, DualStatePill, CodeBlock, Badge, Timeline, ShareBar, SlotBar | 182 | 59; 182 lines, inspector's clicks not counted | plain drawing, Orbit rings, selection shown as links |
| 3. Timeline Tab | Tile, Line (and Timeline, ShareBar, SlotBar) | 63 | 44; 255 lines | plain bars, lines, connectors' geometry |
| 4. Decisions, As built, Tests | Switch (and Orbit, Badge) | 18 or more | 6 or more; most come with part 2's call | plain drawing |
| 5. Tracking board's Tabs | Bar, DualStatePill, canvas placement, Arrow | not separable in the sample | not counted | plain canvas, arrows |
| 6. The two work boards | 25 kinds in all | own pages: 575 and 557 lines of styles | own pages: 1,260 and 1,209 lines of script | plain drawing |
| Whole look | 31 in the contract; 27 occur on these boards | issue page: 1,358, of them 99 for plan documents no element holds | issue page: 465; 1,635 lines of functions in 3,936 of script | all 31 plainly |

Never seen on a board: TextBoard, Image, StatBar, Button.

Of the styles of part 1: 100 rules are the strip, panel and stages, 28 the title and facts, 26 the StepBar, 22 the top
bar, 17 pills and marks, 13 the page's base, 6 the legend, and one for the theme. By characters they are about 22,600 of
120,000, fonts aside.

For comparison, `dashboards-js/src/preview/` is 2,343 lines: `kinds.js` 196, `boxes.js` 308, `bars.js` 186,
`page-script.js` 517, `style.js` 228 (174 rules).

## How comparable projects do it

- **Turbo 8.0.23** patches a page with idiomorph `~0.7.4`
  ([`package.json`](https://github.com/hotwired/turbo/blob/v8.0.23/package.json)).
- **Phoenix LiveView 1.2.0** patches with morphdom `2.7.8`
  ([`package.json`](https://github.com/phoenixframework/phoenix_live_view/blob/v1.2.0/package.json)). Attributes that
  belong to the reader have to be named: `JS.ignore_attributes` in
  [`js.ex` at v1.1.0](https://github.com/phoenixframework/phoenix_live_view/blob/v1.1.0/lib/phoenix_live_view/js.ex),
  with a `<dialog>`'s `open` as its example.
- **idiomorph 0.9.0** (0BSD, no dependencies) says it is 4.1 kB compressed and restores focus and selection
  ([README](https://github.com/bigskysoftware/idiomorph/blob/v0.9.0/README.md)). **morphdom 2.7.8** matches nodes by
  `id` ([README](https://github.com/patrick-steele-idem/morphdom/blob/v2.7.8/README.md)).
- **Playwright** compares pictures, and says rendering differs between platforms, so baselines hold for one environment
  ([visual comparisons](https://playwright.dev/docs/test-snapshots)).
- **The plain drawing** is held by gating tests on its text in Node and by browser checks run by hand (preview's plan).

## Pitfalls and regrets

- Replacing markup whole looks fine until a reader opens something. Then each kind of state needs its own restore code,
  as today's page shows.
- A patcher that overwrites attributes closes what the reader opened. One that never overwrites them stops the data
  from opening the present stage. The reader's choice has to be an input of the drawing: the choice where there is
  one, the document's `open` otherwise.
- Ids by position make a patcher reuse the wrong node.
- `moveBefore` keeps focus across a move, but Safari lacks it.
- A definition refuses a whole document over one broken rule. The organization's work board, as committed in this
  repository on 26 December 2026, is refused (`entry-once`: a `blockedBy` list names each blocker twice). A live page
  must keep its last drawing and say that the newer data could not be drawn.
- `previewPage` cannot run in a browser: `preview/script.js` imports `node:crypto`. `src/index.js` exports no drawing
  at all. A trial page reaches `drawBody` only by importing source modules.
- Picture tests tie the look to one machine's fonts and engine, and today's look uses colours the tokens lack.

## Recommendation for this repository

**Drawing.** A new folder `dashboards-js/src/look/`, beside `preview/`, which stays plain.

- `draw(tree, choices)` is pure and returns text. It reuses `text.js`, `bounds.js`, the palette, the bars' arithmetic
  and the walk without recursion. It runs in Node, so it is tested there against the fixtures' golden trees.
- A small `mount(element, tree)` keeps the choices, parses the text into a `<template>` and patches by key. Keys map to
  numbers that the mounted view keeps and never reuses, so no document string enters an id.
- Disclosures are `<details>`; Tabs follow the APG; links are real `<a>` elements.
- **Not lit-html or Preact:** the drawers would be rewritten in their templates, and third-party code would ride in the
  one file. **Not custom elements or shadow DOM:** they add nothing for one stylesheet with prefixed classes.
- **Not idiomorph at first:** the library writes all the markup, with an id on every node it moves. If the own patcher
  grows past that case, idiomorph is the one to vendor.

**Styles.** One stylesheet in the library, in `@layer`, colours generated from the tokens with `light-dark()`. A
reader's theme choice sets `color-scheme` on the board's root and so overrides the system's. Width rules are container
queries, so the board fits wherever the site puts it. Reduced motion is handled as in the preview. The library names
`"Barlow"` with system fallbacks; the site serves the files.

**Layout.** Select by kind, tone, state, role and marks first. Where that cannot tell places apart (title row, issue
line, facts, strip head, the two columns, a stage's heading line: about eight), name the keys in one table of the look,
and test the table against the golden trees. If a second renderer needs the same, make it a contract field.

**The pieces.** Each lands alone.

1. **Live view of a tree:** stable ids, patching, a browser entry without Node modules. It works with the plain drawing
   too, so the live trial page proves it before any look exists.
2. **First part:** the header drawers and styles, Tabs, Disclosures, links, theme, and `lookCovers(document)`.
3. **Design Tab, inspector and selection.**
4. **Timeline Tab.**
5. **Decisions, As built, Tests.**
6. **Tracking board's Tabs.**
7. **The work boards.**

**What stands on a page while only the first part exists.** `lookCovers` is true only for an issue or tracking board
that has not landed and whose data holds no Row. A mark in the public copy that says it is cut would be a firmer test
than the missing Rows. The website asks it for each board. True: the look draws the header,
with a line that says the design shows when the work lands. False: today's page, unchanged. That covers a landed board,
a whole running board and the work boards. A board that lands while it is open goes to its committed copy; until the
copy is there, the page keeps the last drawing and says that the work has landed. The live mark and the breadcrumbs are
the site's, outside the tree.

**What the plain drawing has to have shown on live data** (each can be checked):

1. Every published document, of every kind of board, was accepted by its definition. A refusal left the last drawing
   standing and was seen.
2. Every change of a document showed on the page, in the state planned, running, halted, escalated and landed, and for
   a board given up.
3. A script found every fact of today's page in the tree, for each kind and state.
4. No "This part could not be drawn" line and no unknown name appeared.
5. The largest documents drew and updated on a phone, with the time written down.
6. Focus, scroll and selection survived updates.
7. It ran in Chrome, Edge, Firefox and Safari, on iOS and Android too. The preview was run in Edge and Chrome only.

**How the new drawing is held to today's look.** Not by comparing pixels: markup, colours and fonts differ.

- Node tests: every kind and tone drawn, no document string becomes markup, no colour outside the tokens.
- The text comparison of item 3, run on the look.
- A checklist by hand, with pictures of the fixture boards beside today's pages at 1,440 and 360 px, light and dark,
  and one pass with the keyboard and a screen reader.

### What it takes, by repository

| Piece | Repository | What has to be there first |
|---|---|---|
| Plain drawing callable from the built file in a browser | `.dashboards` | the built file (issue 12) |
| Live view: stable ids, patching | `.dashboards` | nothing |
| Today's neutrals as token values, the missing ones added, or the choice to drop them | `.dashboards` (contract) | nothing |
| First part of the look and `lookCovers` | `.dashboards` | the live view |
| The number of open questions drawn from a public document | `.dashboards` | the form of the public document |
| Optional `action` on a StepBar's step, so a finished step shows its Tab | `.dashboards` (contract, definitions) | nothing; the Tabs work without it |
| A release that holds the first part | `.dashboards` | the pieces above (issue 13 releases 0.1.0) |
| Barlow files with `OFL.txt`; the page that mounts, the live mark, breadcrumbs, the hand-over to today's page | website | the release; the live data |
| Parts 3 to 7 | `.dashboards` | the part before; live data passing the list above |

## Load-bearing claims

1. Parsed `<template>` contents run no script. "they aren't in a browsing context and thus remain inert (e.g. scripts
   do not run)." [HTML Standard](https://html.spec.whatwg.org/multipage/scripting.html#the-template-element), updated
   21 December 2026.
2. `light-dark()` follows `color-scheme`. "To enable support for the light-dark() color function, the color-scheme must
   have a value of light dark".
   [MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/light-dark), read 29 December
   2026.
3. Its floor. `"version_added": "123"` (chrome), `"120"` (firefox), `"17.5"` (safari).
   [color.json 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/types/color.json).
4. Container queries. `"version_added": "105"` (chrome), `"110"` (firefox), `"16"` (safari).
   [container.json 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/at-rules/container.json).
5. Cascade layers. `"version_added": "99"` (chrome), `"97"` (firefox), `"15.4"` (safari).
   [layer.json 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/css/at-rules/layer.json).
6. `moveBefore` keeps state. "it doesn't remove and then reinsert the node. This means that the state of the node
   (which would be reset if moving it with insertBefore() and similar mechanisms) is preserved".
   [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Element/moveBefore), read 29 December 2026.
7. Safari lacks it. `"version_added": false, "impl_url": "https://webkit.org/b/281223"`.
   [Element.json 8.1.14](https://github.com/mdn/browser-compat-data/blob/v8.1.14/api/Element.json).
8. idiomorph. "Idiomorph is a small (4.1k min/gz'd), dependency free JavaScript library."
   [README v0.9.0](https://github.com/bigskysoftware/idiomorph/blob/v0.9.0/README.md).
9. Tabs. "Each element that serves as a tab has role tab and is contained within the element with role tablist." and
   "The active tab element has the state aria-selected set to true and all other tab elements have it set to false."
   [APG Tabs](https://www.w3.org/WAI/ARIA/apg/patterns/tabs/), read 29 December 2026.
10. The present step. "step Represents the current step within a process."
    [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/#aria-current), 6 June 2023.
11. Status elements. "Elements with the role status have an implicit aria-live value of polite and an implicit
    aria-atomic value of true." Same document.
12. Too many announcements. "there is a risk of making an application too 'chatty' for a screen reader user."
    [Understanding SC 4.1.3](https://www.w3.org/WAI/WCAG22/Understanding/status-messages.html), read 29 December 2026.
13. Barlow may be bundled and served. "The fonts, including any derivative works, can be bundled, embedded,
    redistributed and/or sold with any software provided that any reserved names are not used by derivative works."
    [OFL.txt](https://github.com/jpt/barlow/blob/main/OFL.txt), version 1.1.
14. Web fonts keep their notices. "Make sure the font file contains the needed copyright notice(s) and licensing
    information in its metadata." [OFL FAQ 2.4](https://openfontlicense.org/ofl-faq/), read 29 December 2026.

## Gaps

- **Today's neutral colours against the tokens** is open: change the token values and add the missing ones, which also
  changes the preview and later the Kotlin applications, or let the look differ from today's pages.
- **Layout by key.** The contract promises that a key stays while its element does, not how it is spelled. A table of
  keys rests on the golden trees. A contract field would be firmer and costs a change in both languages.
- **The cut header still holds step Tabs** with lines such as "The history records nothing for this step". Whether a
  public copy says "held back" there depends on its form, which also decides how the two numbers are carried.
- **Firefox and Safari** were run in none of the trials. The patcher is a proof of method, not tested on a real board's
  header.
- **Screen readers** were not tried, on today's page or on a trial.
- **Later parts' rules and functions** are lower bounds from 5 boards. Work boards' rules and functions were not
  counted, only their lines. State boards are not counted.
- **The fonts' subset** of today's page covers "the Latin the boards write"; its character list was not checked against
  all boards.
- **Release dates** of morphdom and idiomorph tags were not checked.
