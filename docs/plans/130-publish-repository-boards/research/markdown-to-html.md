# What turns the documents into web pages, and where it runs

## Question

Which converter turns the committed Markdown documents into the pages under `/boards/`, at which
version, and does the preparing of the copies run as Kotlin in this build, as a Node script or as a
command-line program?

A good answer reads what GitHub Flavored Markdown (GFM) reads and keeps a code block's language;
gives headings GitHub's anchors; lets no raw HTML run a script or swallow the page, while showing a
placeholder such as `<version>` as text; lets every link and image address be changed; passes a
Mermaid block through whole; gives the same bytes for the same input; converts about 620 documents
in well under a minute; is pinned, maintained and licence-compatible; is testable in `gatingTest`
and `integrationTest`; and costs a run with nothing to publish no download.

## Bottom line

- **Use [commonmark-java](https://github.com/commonmark/commonmark-java) `0.33.0` with four of its
  extensions (tables, autolink, strikethrough, task list items), and
  [jsoup](https://github.com/jhy/jsoup) `1.24.1` as a second pass that cleans the HTML.** Run it as
  Kotlin in a new Gradle module (proposed name `board-pages`), not as a script, a program or
  GitHub's API.
- **Three rules have to be written whichever converter is chosen**: GitHub's anchor rule, an allow
  list for raw HTML that only passes *paired* tags, and the address rewrite. commonmark-java's own
  anchor extension is not to be used: it gives the same anchor twice where a repeat's number meets
  another heading's text, and it treats some characters differently.
- **Pairing tags is required, not a refinement.** The documents hold two unmatched tags today
  (`<summary>` and `<a …>` written in prose). An HTML parser, jsoup's included, closes an unclosed
  `<b>` or `<code>` by carrying it into every following block, and an unclosed `<details>` hides the
  rest of the page.
- **jsoup silently drops every relative link** unless it is given a base address and told to
  preserve relative links. This is the easiest way to break the whole site of copies.
- **Cost of the choice**: a run that publishes needs Gradle, its plugins and about seven jars. They
  are kept in GitHub's Actions cache; a refused download fails the run before anything is uploaded,
  and the next start tries again. The check for "nothing to publish" has to come before the Java and
  Gradle steps.
- **Runner-up: markdown-it** (Node). It converted the documents in under 3 seconds, but it does not
  read single-tilde strikethrough, `www.` addresses or task items as GFM does, and testing it from this
  build would add an npm install outside Gradle and its cache to `check`, which runs before every
  site deployment, unless the library's code were committed here.

## Findings

Tiers: **standard** (a specification or GitHub's documentation), **practice** (what mature projects
visibly do, or their source at a pinned version), **trial** (measured once for this report),
**inference** (reasoning from a cited source).

The trials ran on a 4-core Linux machine with Node 22.22.0 over 660 Markdown files: the other
listed repositories' `docs/plans/` and `docs/dashboards/` as of 29 December 2026, and this
repository's `docs/`.

### F1. What GitHub reads, and where the candidates differ

- **Standard.** GFM strikethrough is "any text wrapped in a matching pair of one or two tildes"
  ([GFM spec 0.29-gfm](https://github.github.com/gfm/), 2019-04-06).
- **Trial.** Against micromark's GFM reading (`remark-gfm` 4.0.1) as the reference, over all files:
  tables, rows, headings, `<pre>` blocks, block quotes and list items came out identical from
  markdown-it `15.2.2`, and so did all 5 strikethroughs (as `<s>`; each uses two tildes). 7 files
  differ in link count. marked `18.4.4` differs in links in 10 files and in code spans in 7.
- **Trial.** markdown-it `15.2.2` leaves `a ~one~ b` and `- [x]` as literal text and, with
  `linkify`, leaves `www.x.org` as text. marked passes `[j](javascript:alert(1))` through as a live link and `<version>` as
  a raw tag.
- **Practice.** commonmark-java's strikethrough takes one tilde by default
  (`requireTwoTildes = false`,
  [`StrikethroughExtension`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark-ext-gfm-strikethrough/src/main/java/org/commonmark/ext/gfm/strikethrough/StrikethroughExtension.java));
  autolink covers URLs with a scheme, e-mail addresses and `www.`; tables treat `\|` as a literal
  pipe, inside code spans too
  ([`TableBlockParser.split`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark-ext-gfm-tables/src/main/java/org/commonmark/ext/gfm/tables/internal/TableBlockParser.java));
  a fence's first word becomes `class="language-…"`
  ([`CoreHtmlNodeRenderer`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark/src/main/java/org/commonmark/renderer/html/CoreHtmlNodeRenderer.java)).
- **Practice.** One table deviation is fixed on `main` but not released: in `0.33.0` a line that
  starts a list, quote, heading or fence and holds a pipe, directly after a table, is read as a row
  ([CHANGELOG, Unreleased](https://github.com/commonmark/commonmark-java/blob/5f0760f6c85f8c5e80245d66069cdb4bed5df7ce/CHANGELOG.md)).
  **Trial:** none of the 3,895 tables is followed by such a line.

### F2. Heading anchors

- **Standard.** GitHub documents: letters lower-cased; spaces to hyphens; other whitespace and
  punctuation removed; leading and trailing whitespace removed; markup removed; a repeat gets a
  hyphen and a counter
  ([GitHub docs, Section links](https://github.com/github/docs/blob/main/content/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax.md),
  read 2026-12-29).
- **Practice.** commonmark-java's
  [`IdGenerator`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark-ext-heading-anchor/src/main/java/org/commonmark/ext/heading/anchor/IdGenerator.java)
  keeps `[\w\-_]+` with Unicode classes, which keeps zero-width joiners and drops numbers that are
  not decimal digits. It numbers plain repeats as GitHub does (`X`, `X-1`, `X-2`), and documents that
  `X`, `X`, `X-1` yields the id `X-1` twice.
  [`github-slugger` 2.0.0](https://github.com/Flet/github-slugger/blob/2.0.0/index.js) counts on
  until the id is free (`a`, `a-1`, `a-1-1`).
- **Trial.** Over 16,135 headings, the rule "keep letters, marks, numbers, connectors, spaces and
  hyphens", `github-slugger` and an imitation of commonmark-java's rule gave identical anchors.
  They differ on inputs no heading holds: `x²` is `x` to `github-slugger` and `x²` by the stated
  rule.
- **Trial.** No heading holds raw HTML, so showing a placeholder as text cannot move an anchor
  today.
- **Inference.** GitHub's sanitizer removes an unknown tag (F3), so a placeholder is not part of
  GitHub's anchor. An anchor has to be computed from the heading without its raw HTML nodes.
- **Practice.** pandoc's `gfm_auto_identifiers` replaces emoji with their names
  ([MANUAL, 3.1.3](https://github.com/jgm/pandoc/blob/3.1.3/MANUAL.txt)).

### F3. Raw HTML

- **Practice.** GitHub converts first and sanitizes afterwards: "The HTML is sanitized,
  aggressively removing things that could harm you"
  ([github/markup README](https://github.com/github/markup/blob/master/README.md)).
- **Practice.** commonmark-java offers `escapeHtml` (all raw HTML, `<details>` included),
  `sanitizeUrls`, and replacement of any node's renderer: "the one from the factory that was added
  first wins"
  ([`HtmlRenderer.Builder`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark/src/main/java/org/commonmark/renderer/html/HtmlRenderer.java)).
  It has no GFM tag filter and no allow list.
- **Practice.** jsoup cleans by allow list on a parsed tree. Its `relaxed()` list has no
  `details`, `summary`, `del`, `hr`, `input`, `id` or code `class`
  ([`Safelist`](https://github.com/jhy/jsoup/blob/jsoup-1.24.1/src/main/java/org/jsoup/safety/Safelist.java)),
  so the list has to be written out. Without a base address "those URLs will be removed"
  ([`Jsoup.clean`](https://github.com/jhy/jsoup/blob/jsoup-1.24.1/src/main/java/org/jsoup/Jsoup.java)).
- **Standard.** An HTML parser reopens "all the formatting elements … that haven't been explicitly
  closed" in the following blocks
  ([HTML, parsing](https://html.spec.whatwg.org/multipage/parsing.html), read 2026-12-29).
  **Trial** (parse5 8.1.1): `<p>use <b> for bold</p><p>next</p>` leaves `next` bold, and an
  unclosed `<details>` takes in everything after it.
- **Trial.** A GFM parse finds 599 raw HTML nodes. Of 450 occurrences of tags that would be
  allowed, two are unmatched: a `<summary>` in a code span that wraps onto a new line, and
  `<a pre-rewrite id>` in a table cell. No image and no raw `<img>` stands in any document under a
  `docs/` folder outside code.

### F4. Speed and hostile input

| Converter | All 660 files | Slowest file | Same bytes on a second run |
|---|---|---|---|
| markdown-it 15.2.2 | 2.6 to 2.8 s | 0.08 s | yes |
| marked 18.4.4 | 3.3 to 4.1 s | 0.1 s | yes |
| unified 11.0.5 with remark-gfm, rehype-raw, rehype-sanitize | 49 s | 1.1 s | yes |
| pandoc 3.1.3, one process per file | 146 s | not taken | not checked |
| commonmark-java 0.33.0 with its four extensions, then jsoup 1.24.1, over the 624 files of the two folders | 6.8 s | 0.3 s | yes |

- **Trial.** marked turned a 21 kB wide table into 90 MB of output and 70 kB of reference links
  into 250 MB, and overflowed its stack on deeply nested quotes and lists. markdown-it finished all
  those inputs in under 0.2 s each.
- **Trial.** That last row ran on Java 21, the JVM's own start not counted. It found 3,807 tables in
  566 documents and 15,730 headings, and lost no table in the cleaning. With the anchor rule of F2,
  the boards' 7,624 links to a heading reach one in 7,619 cases, the same as by GitHub's rule. jsoup,
  given a base address and told to preserve relative links, kept 25,104 of 25,112 links; the eight it
  dropped are addresses such as `file:`, `ssh:` and `ftp:`.
- **Trial.** Ten hostile inputs of up to 800 kB (50,000 nested brackets, 65,000 emphasis runs, 100,000
  open tags, 200,000 lines in one paragraph and the like) each took about a second or less. A table of
  more than 1,000,000 cells makes the parser throw an `IllegalArgumentException`.
- **Practice.** commonmark-java's own
  [`PathologicalTest`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark/src/test/java/org/commonmark/test/PathologicalTest.java)
  runs hostile inputs, mostly 100,000 repeats and one of a million lines, under a 3-second limit.
  Releases `0.30.0` and `0.31.0` (August and October 2026) fixed several quadratic cases and added
  limits on nesting and table cells
  ([CHANGELOG](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/CHANGELOG.md)).
  The cell limit is 1,000,000 and parsing throws past it; the most cells in one document is 2,905.

### F5. The candidates scored

✓ built in or nearly; **W** has to be written; ✗ fails.

| Need | commonmark-java 0.33.0 | markdown-it 15.2.2 | remark + rehype | JetBrains markdown |
|---|---|---|---|---|
| 1 GFM reading | ✓ with extensions | partly (F1) | ✓ closest | ✓, with many conformance fixes unreleased |
| 2 Anchors | **W** (about 20 lines) | **W** | ✓ `rehype-slug` | **W** |
| 3 Raw HTML | **W** plus jsoup | **W** plus a sanitizer | `rehype-sanitize` follows GitHub, but removes unknown tags: **W** | **W**; only a link check and a tag filter |
| 4 Every address | ✓ tree or HTML pass | ✓ tokens | ✓ tree | ✓ custom providers |
| 5 Mermaid | ✓ | ✓ | ✓ | ✓ |
| 6 Same bytes | ✓ by design (ordered attribute maps) | ✓ tried | ✓ tried | not checked |
| 7 Under a minute | ✓ 7 s | ✓ 3 s | narrowly, 49 s | not run |
| 8 Pinned, maintained, licence | ✓ 8 releases in 12 months; BSD-2-Clause | ✓ 18 releases in 12 months; MIT | stable, several parts unchanged since 2023; MIT | active; Apache-2.0 |
| 9 Testable in this build | ✓ JUnit in process | through a Node process | through a Node process | ✓ |
| 10 Download to publish | Gradle, plugins, jars | a few npm packages, or none if committed | about a hundred npm packages | as commonmark-java |

The others fall out early:

- **flexmark-java**: last commit 2025-04-16, newest tag `0.64.6` of May 2023
  ([repository](https://github.com/vsch/flexmark-java/tree/bcfe84a3ab6d23d04adce3e5a0bae45c6b791d14)).
- **marked**: "Marked does not sanitize the output HTML"
  ([README](https://github.com/markedjs/marked/blob/master/README.md)), and F4.
- **pandoc and cmark-gfm**: neither is listed on the `ubuntu-24.04` runner image `20261129.29.1`
  ([image contents](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md)),
  so each run would install one. pandoc passed `<script>` and a `javascript:` link straight
  through in the trial. cmark-gfm (tag `0.29.0.gfm.14`, November 2026) writes headings without
  ids ([`html.c`](https://github.com/github/cmark-gfm/blob/0.29.0.gfm.14/src/html.c)), so anchors
  and addresses would need a second program (**inference**).
- **GitHub's Markdown API**: raw mode takes "400 KB or less"
  ([Markdown API](https://docs.github.com/en/rest/markdown/markdown)) and several documents are
  near 700 kB; `GITHUB_TOKEN` has "1,000 requests per hour per repository"
  ([rate limits](https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api)),
  against about 620 documents per full publish; and the output can change when GitHub changes,
  with no version to pin (**inference**).

## How comparable projects do it

| Project | What it does |
|---|---|
| GitHub | Converts, then sanitizes, then adds anchors in later stages ([github/markup](https://github.com/github/markup/blob/master/README.md)). |
| OpenJDK, Gerrit's Gitiles, Apache Tika | Named as users of commonmark-java ([README, "Used by"](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/README.md)). |
| Dokka 2.3.0 | Uses JetBrains markdown `0.7.10` to read KDoc ([version catalog](https://github.com/Kotlin/dokka/blob/v2.3.0/gradle/libs.versions.toml)). |
| unified ecosystem | `rehype-sanitize` defaults to GitHub's sanitation ([hast-util-sanitize 5.0.2](https://github.com/syntax-tree/hast-util-sanitize/blob/5.0.2/readme.md)); `github-slugger` emulates GitHub's anchors ([README](https://github.com/Flet/github-slugger/blob/2.0.0/README.md)). |
| markdown-it | Keeps raw HTML off by default and, when it is on, asks for an external sanitizer ([safety.md](https://github.com/markdown-it/markdown-it/blob/15.2.2/docs/safety.md)). |

The signatures a commonmark-java and jsoup solution rests on, at those versions:

```java
Parser.builder().extensions(Iterable<? extends Extension>).build();   Node parse(String input);

interface NodeRenderer { Set<Class<? extends Node>> getNodeTypes(); void render(Node node); }
HtmlRenderer.Builder nodeRendererFactory(HtmlNodeRendererFactory factory);
HtmlRenderer.Builder attributeProviderFactory(AttributeProviderFactory factory);

public Document Cleaner.clean(Document dirtyDocument);
public static Document Jsoup.parseBodyFragment(String bodyHtml, String baseUri);
public Safelist Safelist.preserveRelativeLinks(boolean preserve);
```

## Pitfalls & regrets

- **Relative links vanishing in the sanitizer** (F3). Give `parseBodyFragment` a placeholder
  `https:` base and set `preserveRelativeLinks(true)`. A test must assert that `plan.md#a` and
  `#a` come out unchanged.
- **Balanced is not the same as harmless.** A sanitizer closes an unclosed tag; it does not stop
  it wrapping the rest of the page. Tags have to be paired before they are let through.
- **jsoup reformats by default** (`prettyPrint = true`). Turn it off, so that code and diagram text
  keep their white space.
- **jsoup's own advisories**: a custom list that allows raw-text elements such as `style` could be
  bypassed from `1.14.3` until `1.23.1`
  ([CVE-2026-71497](https://osv.dev/vulnerability/CVE-2026-71497)). Allow none of them. The latest, of
  20 August 2026, is memory exhaustion in the XML parser, which this work does not use, mended in
  `1.23.2` ([CVE-2026-75140](https://osv.dev/vulnerability/GHSA-65r4-943x-97jj)). None touches
  `1.24.1`, and none is listed for commonmark-java.
- **Table alignment** is emitted as an `align` attribute and task boxes as `input`
  ([table renderer](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark-ext-gfm-tables/src/main/java/org/commonmark/ext/gfm/tables/internal/TableHtmlNodeRenderer.java));
  an allow list that forgets them strips both without an error.
- **A line that starts with a tag name opens an HTML block**, also in the middle of a wrapped code
  span (a line beginning `<address>")` exists in one document). Escaping shows it as text; passing
  it through would lose it.
- **One document must not stop the rest.** The converter throws on its table-cell limit; wrap each
  document in `Result` and report the file.
- **Converters change their output between versions.** A version bump re-uploads many pages. That
  is correct, and is a reason to pin exact versions.
- **Parser limits move.** Both commonmark-java and markdown-it made several denial-of-service fixes
  between August and December 2026; an old pin keeps the old cases.

## Recommendation for this repo

**Converter.** `org.commonmark:commonmark:0.33.0` with `commonmark-ext-gfm-tables`,
`commonmark-ext-autolink`, `commonmark-ext-gfm-strikethrough` and `commonmark-ext-task-list-items`
(autolink brings `org.nibor.autolink:autolink:0.12.0`), and `org.jsoup:jsoup:1.24.1`, all in
`gradle/libs.versions.toml`. It reads GFM closely enough for these documents, its tree is typed and
open at the points this work needs, it is tested in process by the sets this build already has,
and it adds no second language toolchain. markdown-it is faster, but 3 seconds against an expected
few is not a reason to add a separate npm install to the test path.

Leave out the heading-anchor extension (F2). Leave out footnotes and alerts until a document uses
them; `GitHubExtensions.create()` in `0.33.0` adds both in one line, and each then needs its
attributes on the allow list.

**Where it sits.** A new Kotlin/JVM module, `board-pages`, with `organizationpage.java-floor`, the
`application` plugin and the two test sets, added to the root build's `verifyJavaFloor` list. Not
`workflow-checks`, which holds only tests; not a script beside the workflow, which would have no
test harness; not a composite action, which pays off only with a second caller. `workflow-checks`
keeps testing the workflow's own steps.

**The path of one document:**

1. Parse.
2. Walk the tree once: pair the allowed raw tags (inline tags within their block, block tags such
   as `details` across the document), compute each heading's anchor, and note a `mermaid` fence.
3. Render, with a replacement renderer for `HtmlBlock` and `HtmlInline`: emit a paired, allowed tag
   rebuilt from its parsed parts (`details` with `open`, `summary`, `br`, `b`, `i`, `em`, `strong`,
   `code`, `kbd`, `sub`, `sup`, `ul`, `ol`, `li`, `p`, `a` with `href` only); drop comments; escape
   everything else. An attribute provider sets the heading ids.
4. Clean with a written-out jsoup `Safelist`; `http`, `https` and `mailto` only, no `data:`.
5. Rewrite `a[href]` and `img[src]` on the cleaned tree. One place then covers inline links,
   reference links, bare addresses and raw HTML. Serialise without pretty printing.

**Shape in Kotlin.**

```kotlin
data class Page(val body: String, val hasDiagram: Boolean)

fun interface LinkRewrite { fun rewrite(address: String): String }

fun githubSlug(text: String): String =
    text.lowercase().replace(Regex("""[^\p{L}\p{M}\p{N}\p{Pc} -]"""), "").replace(' ', '-')

class Anchors { fun next(headingText: String): String }   // one per document; counts on until free

class DocumentConverter(private val links: LinkRewrite) {
    fun convert(markdown: String): Result<Page>
}
```

`githubSlug` is a function, the repeat counter a small object with one document's lifetime, and the
converter a class only because the parser and renderer are built once. No sealed hierarchy or
pluggable converter interface is needed for one implementation.

**In the workflow.** Decide in a shell step whether anything changed; make the Java, Gradle and
convert steps conditional on it, so a start with nothing changed downloads nothing. Use `actions/setup-java` and
`gradle/actions/setup-gradle` as the other jobs do; runs on `main` then keep the dependencies in the
Actions cache, which drops entries "not accessed in over 7 days"
([dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching)).
The [locked-install design](../../12-untracked-yarn-lock/consequences.md), not yet built, adds
rules for any new Gradle job and module; once it lands, this job and `board-pages` fall under them.

**Tests.** `gatingTest`: a few cases per rule (anchors with repeats, each raw HTML rule, relative
links surviving, a Mermaid block unchanged). `integrationTest`: fixtures with every feature in the
documents, hostile inputs and a 700 kB document under a time limit, and two conversions compared
byte for byte.

**Syntax colouring** is not worth adding now. It would colour 2,215 Kotlin, 1,104 Bash and 157 diff
blocks, mostly helping plans that carry long listings. The `language-…` class that stays on each
block lets a script served by the site
([highlight.js](https://www.npmjs.com/package/highlight.js) 11.13.0, BSD-3-Clause) be added later
without touching the converter.

## Load-bearing claims

1. commonmark-java `0.33.0` is the newest release. "## [0.33.0] - 2026-11-20"
   ([CHANGELOG](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/CHANGELOG.md);
   `main` at `5f0760f`, 2026-12-21, lists only unreleased changes above it).
2. It runs on this build's Java. "The library is supported on Java 11 and later."
   ([README](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/README.md), 0.33.0).
3. Its licence is permissive. "Redistribution and use in source and binary forms, with or without
   modification, are permitted provided that the following conditions are met:"
   ([LICENSE.txt](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/LICENSE.txt), 0.33.0).
4. autolink-java is MIT. "The MIT License (MIT)"
   ([LICENSE](https://github.com/robinst/autolink-java/blob/main/LICENSE), read 2026-12-29).
5. A replacement renderer takes precedence. "If multiple node renderers for the same node type are
   created, the one from the factory that was added first "wins". (This is how the rendering for
   core node types can be overridden; the default rendering comes last.)"
   ([`HtmlRenderer`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark/src/main/java/org/commonmark/renderer/html/HtmlRenderer.java), 0.33.0).
6. Its anchor generator can give one anchor twice, when a repeat's number meets another heading's
   text (`X`, `X`, `X-1`); plain repeats are numbered as GitHub numbers them. "In that case, the three generated IDs will be:
   … X … X-1 … X-1"
   ([`IdGenerator`](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/commonmark-ext-heading-anchor/src/main/java/org/commonmark/ext/heading/anchor/IdGenerator.java), 0.33.0).
7. It has bounds against hostile input. "Tables extension: Limit max number of parsed table cells by
   default (1 million cells)" and "Fix quadratic runtime for a large number of lines in a single
   paragraph starting with potential block opening characters"
   ([CHANGELOG](https://github.com/commonmark/commonmark-java/blob/commonmark-parent-0.33.0/CHANGELOG.md), 0.30.0 and 0.31.0).
8. GFM strikethrough takes one or two tildes. "Strikethrough text is any text wrapped in a matching
   pair of one or two tildes" ([GFM spec](https://github.github.com/gfm/), 0.29-gfm).
9. jsoup `1.24.1` is current. "jsoup 1.24.1 is out now, with major improvements to CSS selectors and
   HTML parsing." ([release note](https://jsoup.org/news/release-1.24.1), 2026-11-03). No notice is
   listed against it; the latest is mended in `1.23.2`
   ([GHSA-65r4-943x-97jj](https://osv.dev/vulnerability/GHSA-65r4-943x-97jj), 20 August 2026).
10. jsoup is MIT. "The MIT License"
    ([LICENSE](https://github.com/jhy/jsoup/blob/jsoup-1.24.1/LICENSE), 1.24.1).
11. jsoup removes relative addresses without a base. "those URLs will be removed, unless the input
    HTML contains a {@code <base href> tag}. If you wish to preserve those, use the {@link
    Jsoup#clean(String html, String baseHref, Safelist)} method instead, and enable {@link
    Safelist#preserveRelativeLinks(boolean)}."
    ([`Jsoup.clean`](https://github.com/jhy/jsoup/blob/jsoup-1.24.1/src/main/java/org/jsoup/Jsoup.java), 1.24.1).
12. Unclosed formatting tags spread into later blocks. "This has the effect of reopening all the
    formatting elements that were opened in the current body, cell, or caption (whichever is
    youngest) that haven't been explicitly closed."
    ([HTML Standard](https://html.spec.whatwg.org/multipage/parsing.html), read 2026-12-29).
13. GitHub's repeat rule. "If the automatically generated anchor for a heading is identical to an
    earlier anchor in the same document, a unique identifier is generated by appending a hyphen and
    an auto-incrementing integer."
    ([GitHub docs](https://github.com/github/docs/blob/main/content/get-started/writing-on-github/getting-started-with-writing-and-formatting-on-github/basic-writing-and-formatting-syntax.md), read 2026-12-29).
14. Actions cache entries expire. "GitHub will remove any cache entries that have not been accessed
    in over 7 days."
    ([dependency caching](https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching), read 2026-12-29).
15. markdown-it 15 does not link bare host names by default. "`linkify-it` no longer recognizes
    fuzzy links such as `example.com` by default."
    ([migration to v15](https://github.com/markdown-it/markdown-it/blob/15.2.2/docs/migration/migration_v15.md), 15.2.2 of 2026-12-27).

## Gaps

- **commonmark-java and jsoup ran in a short trial program**, with raw HTML escaped whole. The
  pairing of raw tags, the replacement renderer and the address rewrite are still to be written.
- **Maven Central refuses some downloads** (`429`, "Your ip has exceeded rate limits") from the
  machine the trials ran on. Each of the seven jars came through within a few tries, and matched its
  published checksum.
- **GitHub's own anchor code is not public.** Its documentation does not say which Unicode classes
  survive; emulations disagree on numbers such as `²`. No current heading is affected.
- **GitHub's Markdown API was not tried**: it could not be called from where this was researched.
  Its size limit is documented for raw mode only.
- **Download size and time of a publishing run** (Gradle distribution, Kotlin plugin, jars) were
  not measured. That a task of one module still resolves the plugins of the other modules of this
  build is an inference from Gradle configuring the projects it finds; if it costs too much, a
  separate build beside `build-logic`, with its own settings file, would need fewer downloads.
- **Release dates from Maven Central** could not be read; dates come from the projects' change logs,
  tags and release notes.
- **The raw HTML trial counted tags with a pattern**, not with the pairing code to be written.
- **The document count** of the trial (660) is higher than the 624 measured elsewhere for the
  copies; the trial took in every `.md` file under this repository's `docs/` and one `README.md`
  outside a `docs/` folder.
