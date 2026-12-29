# Research: how the diagrams in the documents are drawn

## Question

Are the Mermaid diagrams in the copied documents drawn in the reader's browser or ahead of time,
with which version, and how is a diagram that fails noticed and shown?

An answer has to meet these: the browser asks no other site for anything; flowchart, sequence, state
and class diagrams draw near enough as GitHub draws them; a failed diagram still shows its source and
leaves the page alone; light and dark pages both read well, following the boards' `dashboards-theme`
choice; diagram text cannot run a script; the weight is known and a page without diagrams loads none
of it; drawing ahead of time gives the same bytes; the version is pinned and a newer one that stops
drawing a diagram is noticed before it goes live; readers without JavaScript, search engines, printers
and screen readers get something usable.

## Bottom line

- **"All diagrams drawn" cannot be met from the documents as committed: 34 of the 297 are invalid
  Mermaid and draw in no version tried (11.16.1, 11.17.2, 12.4.1, 13.0.0).** 33 have a `;` in message
  or note text, which ends the statement: 32 sequence diagrams and one state diagram. 1 lacks its
  opening line. The other 263 draw. The fix is `#59;` for `;`. The page script below makes it in the
  text it hands to Mermaid and shows the source as the document has it: 296 of the 297 then draw,
  each with its semicolons showing.
- **Draw in the reader's browser, with Mermaid 11.17.2's single file `mermaid.min.js`, committed to
  this repository with a checksum and served from the site.** GitHub was reported on 11.16.1 in
  August 2026, so this is the same engine, layout and themes. It weighs 3.57 MB, 745 kB as Brotli,
  which the host applies to scripts.
- **`securityLevel: 'strict'` alone does not keep the browser on this site.** In 11 and 12, an
  `<img>` in a label, an image shape or a `themeCSS` directive made a request to another host. A
  `Content-Security-Policy` meta element on the page, and `themeCSS` added to `secure`, stopped all
  three in a trial of every diagram.
- **No diagram reaches the seven notices that stand against the DOMPurify inside the file** (3.4.12,
  one of them high). Each needs a sanitiser option that is off by default, and 11.17.2 drops a
  diagram's request for one. `dompurifyConfig` in `secure` closes the same door a second time.
- **A failed diagram keeps its source on the page with one quiet line.** The publishing run lists
  the failed ones without failing, and a test renders a committed set of diagrams with the pinned
  script in the runner's own Chrome, so a version change that breaks one stops in CI. Neither needs
  a download.
- **Mermaid 13.0.0 (16 December 2026) is the thing to look at again later, not now.** It draws with
  no browser, byte for byte the same, one SVG for both themes, 3.4 MB for all 263. It is a rewrite
  13 days old, and the few of its drawings looked at were laid out visibly differently from 11's; the
  whole set was not compared.

## Findings

Tiers: **consensus** (specification or several independent sources), **common practice** (what mature
projects visibly do), **one source**, and **measured** (a trial on 29 December 2026 over all 297
diagrams, Chrome 159, Node 22).

### Releases

- **The newest release is 13.0.0, of 16 December 2026**
  ([npm registry](https://registry.npmjs.org/mermaid)). 12.0.0 came on 10 September 2026, and 11.17.2,
  the last 11 release, on 25 August 2026. Consensus.
- **The pace is high.** The registry lists 11.13.0 (March 2026), 11.14.0 (April), 11.15.0 (May),
  11.16.0 (June), 11.17.0 (August), then 12.0.0 to 12.4.1 between September and December, then
  13.0.0. Two major versions came in four months. Consensus.
- **GitHub draws in the browser**, in an iframe it fills with the Mermaid source
  ([GitHub blog](https://blog.github.com/developer-skills/github/include-diagrams-markdown-files-mermaid/),
  February 2022, updated July 2024). **It was reported on 11.16.1 on 20 August 2026**
  ([community discussion 70672](https://github.com/orgs/community/discussions/70672)). One source;
  GitHub publishes no number and says to check with an
  [`info` diagram](https://docs.github.com/en/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams).
- **12 changes the look.** ELK became the default layout for flowchart, state, class, ER, requirement,
  use-case and agentflow diagrams, `redux-color` became the default theme, and it requires Safari 17.4
  ([12.0.0 changelog](https://github.com/mermaid-js/mermaid/blob/mermaid%4012.0.0/packages/mermaid/CHANGELOG.md)).
  Consensus.
- **13 changes it again.** ELK left the core for a package of its own, `@mermaid-js/layout-elk`, and
  without that package 13 draws with its own `layered` layout
  ([13.0.0 changelog](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/packages/mermaid/CHANGELOG.md)).
  Consensus.
- **13 is a rewrite.** It renders without a browser DOM and says its output is deterministic
  ([README](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/README.md)). Labels are SVG
  text, `securityLevel` has other levels, and HTML labels, math and icons moved to plugins
  ([MIGRATION.md](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/v13/docs/MIGRATION.md)).
  No 13.0.x patch release existed on 29 December 2026.

### What draws

- **The same 34 diagrams fail in 11.16.1, 11.17.2, 12.4.1 and 13.0.0.** Measured. Mermaid documents
  the cause: a semicolon can stand for a line break, so text needs `#59;`
  ([sequence syntax](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/docs/syntax/sequenceDiagram.md)).

  | Repository | `;` in message or note text | No opening line |
  |---|---:|---:|
  | KotlinBottools | 15 | 0 |
  | WebTools | 11 | 0 |
  | MyGameTools | 6 | 1 |
  | SpartanLabsBuildFramework | 1 | 0 |

  They stand in 25 documents. One of KotlinBottools' 15 is a state diagram, with the `;` in the text of
  its transitions; the rest are sequence diagrams.
- **Placeholders such as `<name>` and `<app bytes>` in labels show as text** in 11.17.2, 12.4.1 and
  13.0.0 (the diagrams with them that fail above were tried with `#59;`). `<br/>` breaks lines and
  nested `subgraph`s draw in all three. Measured.
- **Most diagrams are wide.** Under 11.17.2 the median natural width of the 263 is 1,380 px and 125
  are wider than 1,500 px. Fitted to a text column, the widest are unreadable. Measured.
- **11.17.2 and 11.16.1 give the same size of drawing for 260 of the 263**; three flowcharts differ.
  Measured.

### Safety

- **In 11 and 12, `strict` means sanitised HTML in labels, not encoded text**, although the schema
  says "HTML tags in the text are encoded". With HTML labels on (the default), `sanitizeText` passes
  the label through DOMPurify and keeps what DOMPurify keeps, `<img>` included
  ([`common.ts`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/diagrams/common/common.ts)).
  Consensus (source) and measured.

  | `securityLevel` in 11 and 12 | HTML in labels | Clicks | Isolation |
  |---|---|---|---|
  | `strict` (default) | sanitised by DOMPurify | off | none |
  | `antiscript` | scripts removed | on | none |
  | `loose` | allowed | on | none |
  | `sandbox` | as `strict` | limited | sandboxed iframe |

  13 has `strict`, `loose` and `stricter`; `antiscript` and `sandbox` become `strict` with a warning.
- **Measured under `strict`**: an `onerror` handler, a `<script>` in a label, a `javascript:` click
  target and a diagram trying to set `securityLevel: loose` all ran nothing. Requests to another host
  did happen:

  | Diagram text | 11.17.2 | 12.4.1 | 13.0.0 |
  |---|---|---|---|
  | `<img src="https://…">` in a flowchart label | request | request | none |
  | image shape `@{ img: "https://…" }` | request | request | request |
  | `themeCSS` with `url(https://…)` in a directive | request | request | none |

  None of the 297 diagrams uses any of the three today.
- **Security notices published since August 2025**
  ([OSV](https://api.osv.dev/v1/query), `mermaid` on npm;
  [GitHub advisories](https://github.com/mermaid-js/mermaid/security/advisories)). All are fixed in
  11.16.1 or earlier; none was listed against 11.17.2, 12.x or 13.0.0. Consensus.

  | Published | CVE | Subject | Fixed in 11 |
  |---|---|---|---|
  | 2025-08-19 | 2025-54880 | XSS, architecture diagram `iconText` | 11.10.0 |
  | 2025-08-19 | 2025-54881 | XSS, sequence diagram labels | 11.10.0 |
  | 2026-05-11 | 2026-41148 | CSS injection, `classDefs` | 11.15.0 |
  | 2026-05-11 | 2026-41149 | HTML injection, state `classDef` | 11.15.0 |
  | 2026-05-11 | 2026-41150 | endless loop, gantt | 11.15.0 |
  | 2026-05-11 | 2026-41159 | CSS injection, configuration | 11.15.0 |
  | 2026-08-06 | 2026-50159 | CSS injection reaching sibling elements | 11.16.1 |
  | 2026-08-06 | 2026-71436 | endless loop, XY chart | 11.16.1 |
  | 2026-08-06 | 2026-71437 | prototype pollution, architecture diagram | 11.16.1 |
  | 2026-08-06 | 2026-71438 | prototype pollution, configuration APIs | 11.16.1 |
  | 2026-08-06 | 2026-71439 | denial of service, radar diagram | 11.16.1 |

  Four of the eleven are CSS or HTML injection through configuration or class definitions, which is
  why the page-level policy matters as well as the library's own sanitiser.
- **The DOMPurify inside 11.17.2 is 3.4.12, and seven notices stand against it**
  ([OSV](https://api.osv.dev/v1/query), `dompurify` on npm). 11.17.2 is the last 11 release, so a
  newer DOMPurify comes only with 12 or 13, or with another 11 release. Consensus.

  | Published | CVE | Severity | Needs the option | Fixed in |
  |---|---|---|---|---|
  | 2026-08-07 | 2026-75838 | moderate | `IN_PLACE`, with a hook that removes an element | 3.4.13 |
  | 2026-10-05 | 2026-109345 | low | `IN_PLACE` | 3.4.16 |
  | 2026-10-22 | 2026-116802 | low | `PARSER_MEDIA_TYPE` set to XHTML | 3.4.17 |
  | 2026-10-22 | 2026-116803 | low | `IN_PLACE`, with a hook that removes an element | 3.4.17 |
  | 2026-10-22 | 2026-116804 | low | `SAFE_FOR_TEMPLATES`, with the result returned as DOM | 3.4.17 |
  | 2026-12-03 | 2026-140391 | moderate | `SAFE_FOR_TEMPLATES` | 3.4.18 |
  | 2026-12-03 | 2026-144292 | high | `SAFE_FOR_TEMPLATES` | 3.5.0 |

- **A diagram cannot switch any of those options on.** Mermaid calls DOMPurify with three fixed sets
  of options, none of which holds one of them, and with `dompurifyConfig` when the page has set it
  ([`common.ts`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/diagrams/common/common.ts),
  [`mermaidAPI.ts`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/mermaidAPI.ts)).
  A diagram's own configuration keeps only the keys that Mermaid's defaults hold, and
  `dompurifyConfig` has no default, so it is deleted
  ([`sanitizeDirective.ts`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/utils/sanitizeDirective.ts)).
  Consensus (source) and measured, with a copy of the script that records what DOMPurify is given:

  | Tried | Reached DOMPurify |
  |---|---|
  | eight ways for a diagram to ask (directive, front matter, nested, with an empty `secure`) | none |
  | the same, with Mermaid's key filter opened in a test copy and `secure` as shipped | four |
  | the same test copy, with `dompurifyConfig` in the page's `secure` | none |
  | the page itself setting `dompurifyConfig` | yes, as it should |
  | the 297 committed diagrams | only the three fixed sets; no diagram has a configuration |

  `dompurifyConfig` is not in the `secure` list as shipped, so the page script names it: it then takes
  two mistakes, one in a later Mermaid and one here, for a diagram to reach a notice.

### The options, scored

| Requirement | Browser, 11.17.2 | Ahead of time, 11 in headless Chrome | Ahead of time, 13 in Node | Ahead of time, `beautiful-mermaid` 1.1.3 |
|---|---|---|---|---|
| No other site | yes, with the page policy | yes, with the page policy | yes, with the page policy | no: every SVG imports Google Fonts |
| As GitHub draws | same engine | same engine, runner's text widths | different layout in the few looked at | different look |
| Failure shows source | yes | yes | yes | yes |
| Light and dark | redraws | two SVGs each | one SVG, CSS variables | not examined |
| No script from text | DOMPurify in the reader's browser | same, on the runner | no HTML at all | not examined |
| Weight | 3.57 MB script, 745 kB Brotli, once | 8.7 MB per theme (1.67 MB gzip) | 3.4 MB (0.71 MB gzip) | not compared |
| Same bytes | nothing generated | only with seeds, one font set, one Chrome | yes, two runs identical | not examined |
| Without JavaScript | source text | drawing | drawing | drawing |

Details behind the table, all measured:

- **11 ahead of time is not byte-stable by default.** 10 of 263 SVGs differed between two runs
  (hand-drawn path data in shapes). With `handDrawnSeed` and `deterministicIds` set, two runs were
  identical. With another font, all 263 changed size, so the runner's fonts decide the bytes, and a
  reader whose `trebuchet ms` or `verdana` differs from the runner's substitute gets text in boxes
  measured for another font.
- **Script weights** (raw / gzip -9 / Brotli, bytes):

  | | `mermaid.min.js` | ES module chunks loaded for these four types |
  |---|---|---|
  | 11.17.2 | 3,572,661 / 983,687 / 745,043 | 1,065,908 / 295,372 / 254,373, 33 files |
  | 12.4.1 | 5,757,583 / 1,671,038 / 1,252,244 | 1,130,650 / 319,411 / 274,843, 34 files |
  | 13.0.0 | 2,661,855 / 942,709 / 740,868 | 696,717 / 264,379 / 237,862, 46 files |

- **The host compresses scripts**: a `GET` of a script under `/docs/api/` answered
  `content-type: text/javascript`, `content-encoding: br`, `server: LiteSpeed`.
- **A renderer outside Mermaid was tried once.** `beautiful-mermaid` accepts 296 of the 297,
  including the 33 that GitHub refuses, so it does not show what the author sees on GitHub.

## How comparable projects do it

- **GitHub**: Mermaid in the reader's browser, inside an iframe on another origin
  ([blog](https://blog.github.com/developer-skills/github/include-diagrams-markdown-files-mermaid/)).
- **mdBook, through `mdbook-mermaid` v0.17.1**: a copy of `mermaid.min.js` (11.6.0) committed in the
  tool's source, embedded with
  [`include_bytes!`](https://github.com/badboy/mdbook-mermaid/blob/v0.17.1/src/bin/mdbook-mermaid.rs)
  and written into the book.
  [`mermaid-init.js`](https://github.com/badboy/mdbook-mermaid/blob/v0.17.1/src/bin/assets/mermaid-init.js)
  calls `mermaid.initialize({ startOnLoad: true, theme })` with `'default'` or `'dark'`, and reloads
  the page when the theme changes.
- **Docusaurus v3.10.2**: in the browser. Themes default to `{light: 'default', dark: 'dark'}`
  ([`validateThemeConfig.ts`](https://github.com/facebook/docusaurus/blob/v3.10.2/packages/docusaurus-theme-mermaid/src/validateThemeConfig.ts));
  `useMermaidRenderResult` calls `initialize` then `render` again when the colour mode changes, and
  removes the element Mermaid leaves behind on an error
  ([`client/index.ts`](https://github.com/facebook/docusaurus/blob/v3.10.2/packages/docusaurus-theme-mermaid/src/client/index.ts)).
- **Material for MkDocs 9.8.3**: in the browser, fetching `mermaid@11` from unpkg at run time
  ([`mermaid/index.ts`](https://github.com/squidfunk/mkdocs-material/blob/9.8.3/src/templates/assets/javascripts/components/content/mermaid/index.ts)).
  A request to another host, so not a model here.

Drawing in the browser is common practice; keeping the script among the site's own files is what
`mdbook-mermaid` does.

## Pitfalls & regrets

- **The semicolon.** The 33 failures read as ordinary prose. They fail on GitHub's engine too, and
  were committed unnoticed. A list in the run summary makes the next one visible.
- **`render()` leaves an error drawing in `<body>`** unless `suppressErrorRendering` is set.
- **Mermaid is one mutable configuration.** Draw one diagram after another, and queue a redraw behind
  the one in progress.
- **A meta policy starts where it stands.** Put it first in `<head>`; `frame-ancestors`, `sandbox` and
  `report-uri` do not work there. `script-src 'self'` also forbids inline scripts, the theme line
  included.
- **ES module builds add risk here**: dozens of hashed files to upload and delete at each version
  change, and `.mjs` must arrive with a JavaScript content type, which was not checked on this host.
  They would save about 500 kB on a first visit.
- **No `Cache-Control` from the host**, so put the version in the script's folder name; a new version
  then has a new address.
- **A committed copy is invisible to dependency alerts.** A small `package.json` naming the version
  beside it gives GitHub something to read. DOMPurify is built into the file, and its own notices
  are not matched that way: seven stand against the one inside today, and no alert would name them.
  Whoever changes the version looks both names up.
- **11.x may stop receiving fixes.** 10.9 received backports after 11 appeared, but no 11 release
  has followed 12.0.0. A notice against 11 with a fix only in 12 or 13 would force a move, with 12's
  `layout: 'dagre'`, `theme` and `look: 'classic'` to set for GitHub's appearance.
- **GitHub will move** to 12 or later at some point, and its drawings will then differ from the
  site's.

## Recommendation for this repo

Draw in the reader's browser with Mermaid 11.17.2. It matches what authors see on GitHub, measures
text with the reader's own fonts, and leaves the publishing run with nothing to generate and nothing
that changes between runs. Drawing 11 ahead of time is not used because its bytes and label widths
depend on the runner; 13 is not used yet because of its age and because its layout differed from 11's
in the drawings looked at; 12 is not used because its defaults differ from GitHub and its file is
2.2 MB larger.

The cost, stated plainly: a reader without JavaScript, and a crawler that runs none, get the source
text and no drawing.

### The files

- `mermaid.min.js` from the
  [npm tarball of 11.17.2](https://registry.npmjs.org/mermaid/-/mermaid-11.17.2.tgz), committed
  outside `docs/` among the workflow's page assets, with:
  - SHA-256 `581ed7d74bd9048d0e3a91363927d72ef22942d7722546b27f7cc29e35390eb8` (the file), checked by
    a test;
  - the package's `LICENSE` (MIT), published beside the script. The DOMPurify notice stays inside the
    file;
  - a `package.json` naming `"mermaid": "11.17.2"`.
- A committed copy, not npm or a WebJar: a run then downloads nothing for it.
- Published once, at an address holding the version, for example
  `/boards/_site/mermaid-11.17.2/mermaid.min.js`. The folder name must be one the workflow refuses as
  a repository name. A page without a diagram gets neither script tag.
- The 3.57 MB counts toward the size limit of the upload.

### Markup the converter writes

```html
<figure class="diagram"><pre><code class="language-mermaid">…source, HTML-escaped…</code></pre></figure>
```

And in `<head>`, before anything that loads:

```html
<meta http-equiv="Content-Security-Policy"
      content="default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; base-uri 'none'; form-action 'none'">
<script src="/boards/_site/mermaid-11.17.2/mermaid.min.js" defer></script>
<script src="/boards/_site/diagrams.js" defer></script>
```

`style-src` needs `'unsafe-inline'` because Mermaid writes `<style>` and `style` attributes into its
SVG. Under this policy, the only violations over all diagrams came from the probe images added to
test it.

### The page script

Tried as written over all 297 in Chrome, under the policy above and with a switch from light to dark:
296 drawn, one failed with its source and note (the one without its opening line), no request to
another host and no report from the policy.

```js
(() => {
  const figures = [...document.querySelectorAll('figure.diagram')];
  const system = matchMedia('(prefers-color-scheme: dark)');
  const chosen = () => { try { return localStorage.getItem('dashboards-theme'); } catch { return null; } };
  const theme = () => (chosen() ?? (system.matches ? 'dark' : 'light')) === 'dark' ? 'dark' : 'default';
  const semicolonsEndStatements = /^\s*(?:%%[^\n]*\n\s*)*(?:sequenceDiagram|stateDiagram(?:-v2)?)\b/;
  let drawn;
  let queue = Promise.resolve();

  function drawable(text) {
    if (!semicolonsEndStatements.test(text)) return text;
    return text.split('\n').map((line) => {
      const colon = line.indexOf(':');
      if (colon < 0) return line;
      return line.slice(0, colon + 1)
        + line.slice(colon + 1).replace(/#\w+;|;/g, (match) => (match === ';' ? '#59;' : match));
    }).join('\n');
  }

  async function draw() {
    const wanted = theme();
    if (wanted === drawn) return;
    drawn = wanted;
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      secure: ['secure', 'securityLevel', 'startOnLoad', 'maxTextSize', 'suppressErrorRendering',
        'maxEdges', 'themeCSS', 'dompurifyConfig'],
      suppressErrorRendering: true,
      theme: wanted,
    });
    for (const [number, figure] of figures.entries()) {
      const source = figure.querySelector('pre');
      try {
        const { svg } = await mermaid.render(`diagram-${number}`, drawable(source.textContent));
        let drawing = figure.querySelector('.drawing');
        if (!drawing) {
          drawing = figure.insertBefore(document.createElement('div'), figure.firstChild);
          drawing.className = 'drawing';
          const details = figure.appendChild(document.createElement('details'));
          details.appendChild(document.createElement('summary')).textContent = 'Diagram source';
          details.appendChild(source);
        }
        drawing.innerHTML = svg;
        const chart = drawing.firstElementChild;
        chart.style.minWidth = `${Math.round(chart.viewBox.baseVal.width * 0.6)}px`;
        figure.dataset.theme = wanted;
        figure.dataset.state = 'drawn';
      } catch (error) {
        figure.dataset.state = 'failed';
        if (!figure.querySelector('figcaption')) {
          figure.appendChild(document.createElement('figcaption')).textContent =
            'This diagram could not be drawn. Its source is shown.';
        }
        console.warn(error);
      }
    }
  }

  const redraw = () => { queue = queue.then(draw); };
  system.addEventListener('change', redraw);
  addEventListener('storage', (event) => { if (event.key === 'dashboards-theme') redraw(); });
  addEventListener('pageshow', redraw);
  redraw();
})();
```

With it, in the page's stylesheet:

```css
figure.diagram { margin-inline: 0; overflow-x: auto; }
@media print {
  figure.diagram[data-theme="dark"] { background: #0d1117; print-color-adjust: exact; }
}
```

- `secure` holds Mermaid's own list and two more. `themeCSS` can fetch from another host, and
  `dompurifyConfig` would weaken the sanitiser.
- `drawable` writes a `;` after the first colon of a line as `#59;`, in sequence and state diagrams
  only, and leaves an entity such as `#59;` alone. "Diagram source" shows the document's text, not the
  text handed to Mermaid. The document itself still fails on GitHub until its author writes `#59;`.
- The minimum width keeps text at 60 % of its natural size or more and lets the figure scroll
  sideways; GitHub instead fits to width and offers zoom.
- `storage` covers a choice changed in another tab, `pageshow` a return by the back button.
- The kept source gives a screen reader and a searcher the words in the order written; the SVG's own
  text order follows the layout. No diagram sets `accTitle` or `accDescr`.
- A sandboxed iframe (`sandbox` level) is not used: it complicates sizing and theming, and the page
  policy already forbids inline script and other hosts.

### Noticing a failure

1. **On the page**: the source and the one line above.
2. **In the publishing run**: render the diagrams of the pages being published and write the failed
   ones (repository and document) to the run summary. Do not fail the run: one diagram fails today,
   and only its own repository can mend it. The runner's Chrome does this with no npm package: a local page with the script, `diagrams.js` and the
   figures, then
   `google-chrome --headless=new --disable-gpu --virtual-time-budget=120000 --dump-dom "file://$PWD/check.html"`,
   and count `data-state`. All 297 took 21 s.
3. **Before a new version goes live**: a test in `workflow-checks` runs the same page over a committed
   set of diagrams that covers the forms in use (nested `subgraph`, `<br/>`, non-ASCII text, `<name>`,
   sequence notes and blocks, `;` in a message, state, class, one that must fail, and one that asks for
   `dompurifyConfig` and must be drawn as if it had not), and compares which are drawn. The 296 that
   draw today could be that set, about 340 kB of public text. It also checks the SHA-256.
   It should fail in CI when Chrome is missing, not skip. It then runs wherever `./gradlew check`
   runs, the site deployment's build included. A passing test shows that diagrams draw, not that they
   look the same, so a version change is also looked at by eye.

In Kotlin this is one function from a list of diagram sources to a `Result` of outcomes, with Chrome
behind `ProcessBuilder`; no module of its own is needed.

## Load-bearing claims

1. The newest release is 13.0.0: `"13.0.0":"2026-12-16T20:52:04.687Z"`, and 11.17.2 is
   `"2026-08-25T11:52:39.930Z"`. [npm registry](https://registry.npmjs.org/mermaid), read
   29 December 2026.
2. "Mermaid v13 is a rewrite of Mermaid, and its code is now in this repository. It accepts the same
   diagram syntax as v12. It renders without a browser DOM, so it runs in Node, Deno, web workers and
   browsers, and the same input always gives the same output."
   [README](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/README.md), 13.0.0.
3. "GitHub is running Mermaid v11.16.1 (checked via the `info` diagram)"
   [discussion 70672](https://github.com/orgs/community/discussions/70672), 20 August 2026.
4. "we generate an iframe that takes the raw Mermaid syntax and passes it to Mermaid.js"
   [GitHub blog](https://blog.github.com/developer-skills/github/include-diagrams-markdown-files-mermaid/),
   2022, updated July 2024.
5. "Because semicolons can be used instead of line breaks to define the markup, you need to use `#59;`
   to include a semicolon in message text."
   [sequenceDiagram.md](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/docs/syntax/sequenceDiagram.md),
   11.17.2.
6. `if (level === 'antiscript' || level === 'strict' || level === 'sandbox') { text = removeScript(text);`
   [`sanitizeMore`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/diagrams/common/common.ts),
   11.17.2.
7. "This option controls which `currentConfig` keys are considered secure and can only be changed via
   call to `mermaid.initialize`."
   [config schema, `secure`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/schemas/config.schema.yaml),
   11.17.2.
8. "Suppresses inserting 'Syntax error' diagram in the DOM."
   [config schema, `suppressErrorRendering`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/schemas/config.schema.yaml),
   11.17.2.
9. "A Document may deliver a policy via one or more HTML meta elements whose http-equiv attributes are
   an ASCII case-insensitive match for the string "Content-Security-Policy"." and "Neither are the
   report-uri, frame-ancestors, and sandbox directives."
   [CSP Level 3](https://www.w3.org/TR/CSP3/), Working Draft of 8 December 2026.
10. "The img-src directive restricts the URLs from which image resources may be loaded."
    [CSP Level 3](https://www.w3.org/TR/CSP3/), same draft.
11. "The above copyright notice and this permission notice shall be included in all copies or
    substantial portions of the Software."
    [LICENSE](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/LICENSE), 11.17.2.
12. "@license DOMPurify 3.4.12 | (c) Cure53 and other contributors | Released under the Apache license
    2.0 and Mozilla Public License" `dist/mermaid.min.js` in the
    [11.17.2 tarball](https://registry.npmjs.org/mermaid/-/mermaid-11.17.2.tgz), whose integrity is
    `sha512-V6K3C8EBdEsPFZXSKMJe6ppQOENxuHARr9GvHX4hh47lAbhMRD9qf4oEK7LoaRQxULMa80/qt5gHO73aCleBBg==`.
13. The latest notices against Mermaid itself are fixed in 11.16.1: "Mermaid XY Charts are vulnerable to an infinite loop
    DoS", affected `introduced: 11.0.0-alpha.1`, `fixed: 11.16.1`.
    [GHSA-2v8p-3f2j-5mp7](https://osv.dev/vulnerability/GHSA-2v8p-3f2j-5mp7), August 2026.
14. "Print the serialized DOM (doctype + document.documentElement.outerHTML) to stdout." and, for the
    time budget, "Once all network fetches have completed, timers fire and if the system runs out of
    virtual time is fastforwarded so the next timer fires immediately, until the specified virtual
    time budget is exhausted."
    [`headless_command_switches.cc`](https://github.com/chromium/chromium/blob/159.0.8154.112/components/headless/command_handler/headless_command_switches.cc),
    159.0.8154.112.
15. "Google Chrome 158.0.8127.88" is on the `ubuntu-24.04` runner.
    [Ubuntu2404-Readme.md](https://github.com/actions/runner-images/blob/main/images/ubuntu/Ubuntu2404-Readme.md),
    image 20261129.29.1.
16. In 12: "**ELK is now bundled with mermaid and is the default layout algorithm.**"
    [12.0.0 changelog](https://github.com/mermaid-js/mermaid/blob/mermaid%4012.0.0/packages/mermaid/CHANGELOG.md).
    In 13, of `@mermaid-js/layout-elk`: "installing it changes no default. Without it, `mermaid` draws
    an ELK name or the `flowchart-elk` header with `layered`"
    [13.0.0 changelog](https://github.com/mermaid-js/mermaid/blob/mermaid%4013.0.0/packages/mermaid/CHANGELOG.md).
17. "Dependabot scans your repository's default branch and sends alerts when: A new vulnerability is
    added to the GitHub Advisory Database"
    [Dependabot alerts](https://docs.github.com/en/code-security/concepts/supply-chain-security/dependabot-alerts);
    the [supported ecosystems](https://docs.github.com/en/code-security/reference/supply-chain-security/dependency-graph-supported-package-ecosystems)
    table lists `package.json` for npm. Read 29 December 2026.
18. Against DOMPurify before 3.5.0, high: "DOMPurify SAFE_FOR_TEMPLATES bypass: nested \<form\> makes a
    template expression reassemble when sanitized output is reparsed".
    [GHSA-hrxw-jjj6-2g2j](https://osv.dev/vulnerability/GHSA-hrxw-jjj6-2g2j), 3 December 2026.
19. A diagram's own configuration loses each key for which this holds: `!configKeys.has(key)`.
    [`sanitizeDirective.ts`](https://github.com/mermaid-js/mermaid/blob/mermaid%4011.17.2/packages/mermaid/src/utils/sanitizeDirective.ts),
    11.17.2.

## Gaps

- **GitHub's version today** rests on one user's report of August 2026. An `info` diagram viewed on
  github.com settles it.
- **One Chrome build and one operating system.** No trial in Firefox or Safari, on a phone, with
  Windows or macOS fonts, or on paper. Byte stability across Chrome versions was not tested.
- **The site itself.** The policy and script were tried on locally served pages, not on this host.
- **Whether Dependabot alerts are switched on** for this repository, and whether a `package.json`
  without a lock file is matched against notices, was not checked.
- **13.0.0 was not examined in depth**: its appearance on a few diagrams only, not its browser
  support for the relative colour syntax its SVG uses, nor its open defects. One beta defect in a
  CDN build ([issue 9202](https://github.com/mermaid-js/mermaid/issues/9202), closed December 2026)
  was read.
- **Support policy for 11.x** was not found.
- **Other browserless renderers** (those written in Rust, for instance) were not tried.
