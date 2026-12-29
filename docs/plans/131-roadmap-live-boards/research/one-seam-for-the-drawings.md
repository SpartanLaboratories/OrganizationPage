# One seam for the drawings of a live board

Read and tried on 29 December 2026, in headless Chrome 159, with the Kotlin 2.5.0 compiler and the library at
`.dashboards` commit `1d84956`.

## Question

Through what one seam can the website hold the drawings of a live board, so that one setting of the site changes the
drawing, on the same data and at the same addresses?

The seam **has to** hold three kinds of drawing: web pages by the library's Kotlin code (Kotlin/JS, HTML), the Compose
application (Kotlin/Wasm, canvas), and SpartanUI once it can run in a browser. It takes the two JavaScript drawings and
today's three pages **only where that does not make it more complicated**.

## Bottom line

1. **All three required kinds can stand behind one seam:** one page at `/view/`, and each drawing an ES module that
   mounts into an element the page gives it. Kotlin/JS and Kotlin/Wasm met one contract; a published Compose
   application ran in an element and in a frame; a Kotlin/JS WebGL2 program stood in for SpartanUI, which has no web code.
2. **HTML goes into the element. A canvas drawing gets an element inside a frame that the page makes**, with the same
   drawing code. In a bare element the Compose trial looked for its files beside the page, wrote the page's address
   and kept its graphics context after the end.
3. **Only texts, numbers, truth values and functions cross.** The page owns the address, data, live mark, history and
   hand-over. A drawing reads documents with `read(key)`, the shape of the library's Workspace source.
4. **The setting is an ordered list of drawings with versions**, changed by way of staging and approval. A drawing is
   a folder of built files, so the site compiles none.
5. **Today's pages and the plain JavaScript drawing stay outside the contract.** The JavaScript look fits for little.
6. **The contract belongs in the library's `contract/`, the page and setting in the website.** The first live pages
   write the address, following, live state and hand-over once; the rest waits for the first drawing.

## Findings

Marks: **tried** (run here), **documented** (vendor, standard or tagged source), **unknown**.

### The three options

A: one page, the drawing as a module in its element. B: the same page, each drawing as a page in a frame. C: each
drawing a page of its own, and the setting chooses which an address shows.

| What has to be established | A: module in an element | B: page in a frame | C: own page per drawing |
|---|---|---|---|
| Files find each other | Module-relative: WebAssembly found (tried). Compose resources looked beside the page (tried) | All beside the frame's page (tried) | All beside the page (documented) |
| Find text (HTML) | Works, in a shadow root too (tried with `window.find`) | A script in the page does not reach into it (tried); find bar unknown | Works (documented) |
| Copy | HTML: native; canvas: what the drawing builds | Same; clipboard unknown | Same as A |
| Links (HTML) | Real links; `#` links belong to the page (tried) | Real links; need a target outside the frame (unknown) | Real links |
| Print (HTML) | All pages: 91 for a whole board (tried) | **One page, the visible part** (tried) | All pages (documented) |
| Zoom | Native; Compose follows it (documented, source) | Same (unknown) | Same as A |
| Keyboard | HTML: native. Compose: focus stayed inside (tried) | Compose: the same (tried) | Same trap (unknown) |
| Screen reader | HTML: native tree (tried). Canvas: what the drawing mirrors | Frame needs a title (unknown) | Same as A |
| Back button, `#` | The page owns them (design) | Frame has its own `#` (tried) | Each drawing writes it again |
| Phone scrolling | HTML: native. Canvas: a drag did not move the page (tried on one screen, see F4) | Canvas: same (tried) | Canvas fills the page |
| Written once | Address, data, live mark, hand-over, choice | The same, and frame handling | Little: each drawing repeats all of it |
| Today's pages | Cannot: whole documents (tried) | Can; lose printing (tried) | Are this already |
| Browser cannot run it | The page tests first and takes the next | Same | Each page must send the reader on |
| Setting and staging | One file of the site | Same | A redirect or a server rule |
| A new drawing joins | A folder and a line | Same | A page that repeats the shared part |

C is not used: the address would change or need a server rule, and each drawing would repeat the data following, the
live mark and the hand-over. B for every drawing is not used: an HTML board in a frame printed one page.

### F1. One contract holds Kotlin/JS and Kotlin/Wasm (tried)

- Both compiled a top-level `@JsExport fun start(element, given)` returning `update`, `show` and `end`, or `null` for
  "cannot draw this board", over one common Kotlin file. Both read through `given.read`, saw changed data, called back
  and ended, in an element and in a frame.
- **No JavaScript file was needed between page and program** with the compiler's ES module output. One `js()` line in
  Kotlin makes the returned object. Kotlin/JS does not make ES modules unless told to: its default target is `es5`,
  with UMD modules (documented). Each drawing's build sets them.
- Both run `main` on import. Kotlin/Wasm finds its file with `new URL('./draw.wasm', import.meta.url)`. Two Kotlin/JS
  modules in one page worked, each with its own standard library; one address imported twice is one instance.
- A Kotlin exception reached the page as an `Error` with message and name. From Kotlin/Wasm that needs a browser with
  `WebAssembly.JSTag`: Chrome 115, Firefox 129, Safari 18.4 or newer (documented). So the page takes anything thrown
  as a failure and reads nothing from it. A failed import stayed failed until reload.
- `js("import(/* webpackIgnore: true */ url)")` compiled to `import(url)`. A Kotlin page bundled by webpack needs a
  hand-written JavaScript file for this call.

### F2. What the languages promise

- `@JsExport` is **experimental** on both targets, and Kotlin/Wasm exports functions only. Its JavaScript
  interoperability may still change, though Kotlin/Wasm is Stable (documented). So the contract is a plain JavaScript
  object, and no Kotlin export shape is part of it.
- **An array from another frame fails in Kotlin/Wasm** (tried): `update` with the outer page's array threw
  `ClassCastException`; one made inside the frame passed. Texts and functions crossed.

### F3. An HTML drawing in the page's element

- The library's plain drawing, put straight into the page, **restyled the whole page**, since its rules name `body`,
  `*` and elements. In a shadow root nothing outside changed, and find, print and the accessibility tree worked, but its
  791 `#…` links did not: a click wrote `#i1` into the page's address and did not scroll (tried).
- Compose HTML mounts in any element with `renderComposable(root)`, which returns a `Composition` and no handle on the
  recomposer it starts (documented, source at `v1.13.0`). Compose HTML itself was not tried.

### F4. A Compose application in an element of another page

Tried with the published [KotlinConf web application](https://jetbrains.github.io/kotlinconf-app/) (Compose 1.13.0
by the earlier findings). It takes `<body>`, so a trial line handed it the element as `document.body`.

| What | Result |
|---|---|
| `ComposeViewport()` with no element | **Wiped the whole site page**: header, board element and footer gone |
| Size | The canvas took the element's size (965 by 600). The element needs a definite height (source) |
| Paths | WebAssembly loaded from the drawing's folder. Fonts, images and texts were asked beside the page: `404` |
| Address | The application wrote `#privacy_notice` into the page's address |
| Keyboard | 30 presses of Tab or Shift+Tab never left the drawing (one screen with three controls) |
| Wheel | Scrolled the page when the application had nothing to scroll there |
| Touch drag on the canvas | Did not move the page, on this screen and with this way of dragging |
| End | Removing the element disposed it: listeners 36 to 4, no more frames asked for. The WebGL context stayed |
| Start again | Worked; this bundle ran again and the JavaScript heap grew from 49 to 95 MB |

- Source at `v1.13.0`: removal of Compose's own element disposes the composition. That element is registered as
  `compose-component` only if the name is free, so a second copy of Compose in one document would use the first copy's
  class, and its disposal would not fire (inferred, not tried). Without WebGL2, Compose writes a sentence and throws
  nothing, so the page cannot learn it. In 1.14.0-alpha01 that test is gone from `ComposeViewport(element, …)`. The
  page therefore tests for WebGL2 itself.
- **The drag may have been this trial's own.** The source at `v1.13.0` sets `touch-action: pan-y` on the canvas and
  stops a `touchmove` only when Compose scrolled or used it. By that a drag should reach the page.
- **Three defaults matter here.** Fonts for missing characters come from `fonts.gstatic.com` unless `fontFallbackUrl`
  is `null`; then such characters show as boxes, so the drawing brings the faces its trees need. The tree that a screen
  reader uses is built by default at 1.13.0, and only when the reader asks for it in 1.14.0-alpha01.
- Resources default to `./$path`, relative to the current page; `configureWebResources` can map them elsewhere.

### F5. The same application in a frame (tried)

With a page of its own in a frame, and no trial line: every file came from the drawing's folder, the site page and its
address stayed, and removing the frame lost the WebGL context. Keyboard, wheel and touch behaved as in F4. The frame's
`load` came before a Kotlin/Wasm module had loaded, so the frame's page offers a promise to wait on.

### F6. What SpartanUI's web route needs

- **Planned (documented):** SpartanGraphics' `graphics-web`, its fourth phase: a canvas, WebGL2, its own frame driver,
  context loss handling, pointer and key events, and a `fetch` asset source with a configurable base address. It is
  Kotlin/JS, with `wasmJs` only compiled, because the roadmap still takes Kotlin/Wasm for Beta. It has been Stable
  since Kotlin 2.5.0. So the seam has to give it an element, a base address and an end.
- **As planned, they are two web builds:** the library's Compose application is `wasmJs`, and SpartanUI's web code is
  `js`. They meet only in the page. Compose itself builds for Kotlin/JS as well.
- **Stand-in (tried):** a Kotlin/JS program with its own canvas, frame loop and resize observer started, updated,
  loaded a file from its folder, called back and ended. **An end must release the context:** of 30 starts and ends
  without release Chrome took away 14 contexts itself; with `WEBGL_lose_context` all 30 were released.
- It will lack much of a web page: the library's design (section 8.4) puts keyboard reach outside SpartanUI's plan.

### F7. Today's three pages at another address

| Way (tried on an issue's, a repository's and the organization's board) | Scripts, Tabs | Address | Find, print | Cost |
|---|---|---|---|---|
| Frame filling the window | No error; Tabs work | Stays; the Tab's `#` stays in the frame | Script find only inside; **1 page** | Printing |
| `document.open`, `write`, `close` | No error; Tabs work | Stays, with the `#` | Work; 6, 6 and 18 pages | The site page is gone |
| Head and body replaced, scripts made again | The same | The same | The same | The same, and more code |
| Rewrite on the query in `.htaccess` | Unchanged pages (documented) | Stays | As a normal page | The server, not the data, chooses |

- The Tabs replace the address and add no history. The pages declare globals: the organization's page overwrote a
  name a trial script had set on `window`. A rewrite cannot choose by what the data says, such as "has this landed".

### F8. A browser that cannot run it, and the setting

- **Tried:** `canvas.getContext('webgl2')` answered false under `--disable-webgl2` while a Kotlin/Wasm program still
  loaded, so the needs are tested apart. A 13-byte module with one `struct` type, given to `WebAssembly.validate`,
  tests WasmGC; no Chrome flag tried turned WasmGC off, so the failing case was not seen.
- **This repository:** a file in the site's build is staged, approved and shipped as staged (`docs/DEPLOYMENT.md`,
  rules 1 to 3). The way back is a revert, or the `production` job of an earlier run while its artifact lasts (90 days).

## How comparable projects do it

| Project | What it passes and requires | What it shows |
|---|---|---|
| Flutter 3.50, [embedding](https://docs.flutter.dev/platform-integration/web/embedding-flutter-web) | A `hostElement` with a definite size, `initialData`; `addView`, `removeView`. A frame is offered beside it | Both ways are supported. A frame isolates and costs its own engine and memory |
| [single-spa](https://single-spa.js.org/docs/building-applications) | Named exports `bootstrap`, `mount`, `unmount` returning promises; `unload` optional | A small life cycle by name, with time limits for a part that hangs |
| Compose 1.13.0 itself | A custom element whose `disconnectedCallback` disposes | Removal as the end signal; a fixed element name is shared by every copy |
| Grafana 12.3.0 panels, [`PanelProps`](https://github.com/grafana/grafana/blob/v12.3.0/packages/grafana-data/src/types/panel.ts) | Data, time range and zone, options, width, height, callbacks | A wide set tied to the host's framework. Grafana had to deprecate its [Angular plugins](https://grafana.com/docs/grafana/v12.1/developers/angular_deprecation/) when it moved on |

## Pitfalls and regrets

- **One document is shared:** styles, ids, `#`, globals, custom element names and `<body>` collide.
- **An end that only empties the element** leaves listeners, frame loops and a WebGL context behind.
- **A drawing that writes the address itself** breaks links that every application shares.
- **A contract made of one language's types** breaks with the next compiler.
- **A canvas** can trap the keyboard, and filling a phone's screen inside a scrolling page can put the rest out of reach.
- **Committed Wasm files:** a Compose version is about 15 MB (sample), and each kept version adds to git history.

## Recommendation for this repository

One page at `/view/`. A drawing is a folder of built files, at `drawings/<name>/<version>/`, with `drawing.json` and
one ES module entry. The page calls `start(element, given)`. For a canvas drawing, the element is the body of a frame
that shows the folder's `frame.html`, so the same entry works in both cases and Compose needs no path mapping. The page
reaches that body only while the frame has the page's own origin. So the folders stand on the site's own host name, and
the frame has no `sandbox` that leaves out `allow-same-origin`.

### What a drawing is given

| Member of `given` | Form | Meaning |
|---|---|---|
| `contract` | number | The contract's major version |
| `assets` | text | The address of the drawing's folder |
| `repository`, `issue` | text, empty if none | Which board |
| `read(key)` | text or `null` | `index.json`, or a document it names, as the page last read it |
| `address(what, value)` | text, empty if nowhere | Where an `openBoard`, `openFile` or `openLink` leads, for a real link |
| `follow(what, value)` | call | The same for a drawing with no links: the page goes there |
| `open` | text | What stands behind the `#` at the start |
| `opened(open, newEntry)` | call | The reader opened something; the page writes the address |
| `failed(reason)` | call | It cannot go on |

The colour theme, time zone and reduced motion come from the browser. Each can be added later as a member.

### What a drawing has to provide

| It provides | Form |
|---|---|
| `drawing.json` | `drawing`, `version`, `contract`, `entry`, `frame` (yes or no), `height` (`content` or `window`), `needs`, `reads` (schemas), `boards` (kinds), `lacks` |
| `start(element, given)` | A running handle, or `null` when it cannot draw this board whole. It may return a promise |
| `update()` | Read again. `false` when the board can no longer be drawn whole, for example at landing |
| `show(open)` | The address changed, by the back button or a link |
| `end()` | Leave nothing behind |

An entry that loads a large program does so inside `start`, so that importing the entry costs little.

### How a drawing is chosen

| Step | Rule | What stands in |
|---|---|---|
| The list | `order`: drawings with versions; `replaced`: a version now drawn by another | |
| A closed board | The drawing and version it closed with goes before the list | The list |
| Filter | The kind is in `boards`, the data's schemas in `reads`, and each of `needs` passes a test | The next one |
| Start | `start` answers a handle | On `null`, a throw or `failed`: the next one |
| None left, work running | Today's page while it exists; else an older committed copy; else a sentence | |
| None left, work landed | The committed copy's page; until that is there, today's page | |

The setting is read with `cache: "no-cache"` and takes effect at the next load. A control for visitors could later put
one drawing before the list, with no change to the contract.

### What a drawing has to meet before it can be chosen

**Every drawing must:**

| Condition | Checked by |
|---|---|
| Answer the calls above, and `null` instead of a part of a board | The contract's harness page over the fixture store |
| Draw every golden tree of the kinds it names, with no fallback, light and dark, and say what is held back | The same, and pictures |
| Change nothing outside its element: styles, ids, title, address, history | Styles and address compared before and after |
| Take all data from `given`; fetch only from its own folder, and nothing from another host | Request log |
| Follow `update()` and keep what the reader opened and the place | Changed fixture data |
| On `end()`, remove listeners, frames and observers and release graphics contexts | Start and end thirty times |
| Let focus leave by keyboard, and have the page say how if Tab does not | By hand |
| Name its needs and what it lacks truthfully | A test per need; review |
| Stand on staging and be approved | The deployment |

**A drawing may lack these, and the setting then names each:** `find`, `copy`, `link-in-new-tab`, `print`,
`translate`, `text-size`, `screen-reader`, `keyboard` (operating the board), `phone` (a narrow screen). A list entry
repeats them as `without`, and a repository check fails when it differs from the manifest. A change that adds a loss is
then visible in the pull request. Compose and SpartanUI can be chosen this way.

### How each of the six drawings fits

| Drawing | Fit | Written for it | In between |
|---|---|---|---|
| 1. Today's three pages | **Outside the contract.** The page's last choice writes the document over itself | The throwaway script | Nothing |
| 2. Plain JavaScript drawing | **Outside.** It stays at `/try/dashboards-js/` | Its own page | Would need a wrapper, a shadow root and new `#` links |
| 3. The JavaScript look | Inside, in the element: convenient | `start` over its `mount(element, tree)` | Nothing |
| 4. Kotlin HTML (required) | In the element | A web shell: `start`, the Workspace source over `read`, `dispose` at the end | One `js()` line for the handle |
| 5. Compose (required) | In a frame | The Web shell exports `start`; `ComposeViewport(element)`; no routing of its own; `fontFallbackUrl` set to `null`, with its own faces; accessibility set by name, since the default changes in 1.14; keyboard exit | `frame.html`; a few lines if the build gives a classic bundle |
| 6. SpartanUI (required, later) | In a frame | A web shell on `graphics-web`; `read` as its store; context released at end | The same as 5 |

Written once, in the page: the address, the index and documents, their pace, the live mark, the history, the links,
the choice, the frame, the sentence for no drawing, and the hand-over.

**In Kotlin terms.** `given` is an external interface, wrapped at once as the library's store interface. The running
drawing is an interface, "cannot draw" a sealed answer, a load failure a `Result`, and changes a `Flow` fed by
`update()`. No `suspend` function, class or value class crosses the seam.

### Where the contract stands

In `.dashboards`, under `contract/`: a short host contract, a schema `board-drawing/1` for the manifest, and a harness
page over the fixture store. Drawings are built and tested there, and the library must not depend on the website. The
website holds the setting and the page. The contract is Experimental until two drawings have used it.

In the design (`docs/plans/1-contract-and-dashboards-js/architecture.md`):

| Section | Change |
|---|---|
| 1 | "No JavaScript in or behind the Kotlin modules … no Kotlin/JS target" gives way: a `js` target and a few hand-written lines per drawing. Acceptance 4 moves from the local server to the harness |
| 6.1 | Gains the host contract and the manifest |
| 6.3 | `dashboards-core` gains `js`. The Workspace source's interface stays: `read` reads the index and a document, `update()` says when to look again |
| 6.4, unit 26 | The Web shell exports `start`, takes its store from `given`, and is released as a folder. The project site gets a small host page over the fixtures. Unit 27 goes |
| new | A drawing module for HTML with its shell, released the same way |
| 6.5, 8.4 | The SpartanUI application's Layout, Realisation and look stand in common code, so that a browser shell can use them. Cheapest before module 4 is written |
| 11 | F11: the `js` target is taken; the site's drawings need no store behind a web address |

### What the first live pages have to be

- `/view/` is from the first day the page of the seam: it reads the address, follows the index and documents, decides
  the live state and the hand-over, and chooses what draws. At first its one choice is today's page.
- Those four parts know nothing of today's pages, whose script imports them. Only the code that reaches into their
  inner names is thrown away. Write the parts in Kotlin/JS, apart from the site's `web.js`.
- Manifests, the list, `start`, `read` and the harness can wait for the JavaScript look; frames and needs tests for the
  first canvas drawing.

### Where this differs from the other findings

| Sentence | What holds behind this seam |
|---|---|
| `kotlin-in-the-browser.md`: "The website moves first on versions: Kotlin 2.5.0, before it takes a Kotlin/JS library built with 2.5.0" | The site takes built folders and links no drawing, so no compiler move is needed for them |
| `kotlin-in-the-browser.md`: "A store behind a web address, in `webMain`, serves both `wasmJs` and `js`" | The page reads the store; drawings get documents from `read` |
| `todays-pages-live.md`: "The script is plain JavaScript … code that will be thrown away" | True of the part that reaches into today's pages, not of the following and the hand-over |
| `library-releases.md`: `lib/dashboards-js/<version>/` and `versions.json` | One layout `drawings/<name>/<version>/` and one setting. A closed board's stamp names the drawing too |

### What it takes, by repository

| Piece | Repository | Needs first |
|---|---|---|
| Change the design as above | `.dashboards` | nothing |
| Host contract, manifest schema, harness page | `.dashboards`, `contract/` | that change |
| `/view/` with address, following, live state, hand-over, today's page as its choice | OrganizationPage | the service's addresses |
| `drawings/`, the setting, its repository check, the choosing | OrganizationPage | the contract; the first drawing |
| `start` for the JavaScript look, in a release | `.dashboards` | the look; the contract |
| The framework's multiplatform library plugin, with a `js` target | SpartanLabsBuildFramework | its issue 15, which is the whole plugin: none exists yet |
| `dashboards-core` with `js`; the HTML drawing and its shell | `.dashboards` | that target; units 11 to 18; the look's markup |
| The Compose Web shell as a drawing | `.dashboards` | unit 26 |
| Frames and needs tests in `/view/` | OrganizationPage | the first canvas drawing |
| SpartanUI in a browser | SpartanGraphics, SpartanUI, then `.dashboards` | `graphics-web`; the elements; common layout code |

## Load-bearing claims

Read on 29 December 2026.

1. "Kotlin/Wasm is Stable, but the design of its JavaScript interoperability is still evolving and may change in future
   releases." [Interoperability with JavaScript](https://kotlinlang.org/docs/wasm-js-interop.html), 3 December 2026.
2. "The stabilization doesn't cover interoperability with JavaScript".
   [What's new in 2.5.0](https://kotlinlang.org/docs/whatsnew25.html), released 2 December 2026.
3. "This annotation is experimental, meaning that restrictions mentioned above are subject to change." (`JsExport`,
   marked `@ExperimentalJsExport`).
   [`annotationsJs.kt` at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/js/src/kotlin/annotationsJs.kt).
4. "for K/Wasm so far you can export only functions".
   [`annotations.kt` (wasm) at v2.5.0](https://github.com/JetBrains/kotlin/blob/v2.5.0/libraries/stdlib/wasm/js/src/kotlin/js/annotations.kt).
5. "Exceptions thrown from Kotlin: they can be caught on JavaScript's side as regular JS errors."
   [Interoperability with JavaScript](https://kotlinlang.org/docs/wasm-js-interop.html), 3 December 2026.
6. "JavaScript execution environments (windows, frames, etc.) are each in their own realm. This means that they have
   different built-ins (different global object, different constructors, etc.)."
   [MDN `instanceof`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/instanceof),
   23 November 2026.
7. "Note: The viewportContainer will be cleared on composition creation." and "This size of canvas is adjusted with the
   size of the container which must have definite dimensions."
   [`ComposeWindow.web.kt` at v1.13.0](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.13.0/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/window/ComposeWindow.web.kt).
8. `if (customElements.get("compose-component") == null) {` and "dispose() can be called both explicitly and via the DOM
   disconnectedCallback when the container element is removed from the document."
   [`ComposeWindowInternal.web.kt` at v1.13.0](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.13.0/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/window/ComposeWindowInternal.web.kt).
9. "The default mapping is path -> "./$path"." and "Any other value (for example, ./my-resources/) is resolved relative
   to the directory of the current page."
   [Resources setup](https://kotlinlang.org/docs/multiplatform/compose-multiplatform-resources-setup.html),
   8 December 2026.
10. "Use this method to mount the composition at the certain [root]"; it returns "the instance of the [Composition]".
    [`renderComposable.kt` at v1.13.0](https://github.com/JetBrains/compose-multiplatform/blob/v1.13.0/html/internal-html-core-runtime/src/jsMain/kotlin/org/jetbrains/compose/web/renderComposable.kt).
11. "A canvas surface; the WebGL2 `GlApi` as about forty hand-written `internal external` declarations" and "A
    `fetch`-based `AssetSource` in `graphics-web`, with a configurable base URL".
    [SpartanGraphics roadmap at e8b11c3](https://github.com/SpartanLaboratories/SpartanGraphics/blob/e8b11c37c23c18b13a5b1e8774077fa3888d91b4/docs/roadmap/vision-and-roadmap.md),
    Phase 4, 25 December 2026.
12. "The web code lives in `webMain` with a compile-only `wasmJs` tripwire. Publishing `wasmJs` later is an additive
    variant." The same roadmap, section 4.3.
13. "If keyboard focus can be moved to a component of the page using a keyboard interface, then focus can be moved away
    from that component using only a keyboard interface, and, if it requires more than unmodified arrow or tab keys or
    other standard exit methods, the user is advised of the method for moving focus away."
    [WCAG 2.2, Understanding 2.1.2](https://www.w3.org/WAI/WCAG22/Understanding/no-keyboard-trap.html).
14. "ES Modules, the standard way to declare a module in JavaScript (with the import/export JavaScript syntax). It's
    used by default if the target is set to es2015."
    [Kotlin/JS modules](https://kotlinlang.org/docs/js-modules.html), 17 September 2026.
15. "The WebAssembly.validate() static method validates a given typed array of WebAssembly binary code, returning
    whether the bytes form a valid Wasm module (true) or not (false)."
    [MDN](https://developer.mozilla.org/en-US/docs/WebAssembly/Reference/JavaScript_interface/validate_static).
16. "Full page mode is recommended when embedding a Flutter web application through an iframe."
    [Flutter 3.50, embedding](https://docs.flutter.dev/platform-integration/web/embedding-flutter-web),
    16 December 2026.
17. "Implementing bootstrap, mount, and unmount is required. But implementing unload is optional. Each lifecycle
    function must either return a Promise or be an async function."
    [single-spa](https://single-spa.js.org/docs/building-applications).
18. "AngularJS is an old frontend framework whose active development stopped many years ago. Therefore, it poses a
    security risk."
    [Grafana 12.1, Angular deprecation](https://grafana.com/docs/grafana/v12.1/developers/angular_deprecation/).
19. "we don't want the address to change in their browser. Solution: We rewrite the old URL to the new one internally"
    [Apache mod_rewrite](https://httpd.apache.org/docs/2.4/rewrite/remapping.html). LiteSpeed "can be used as a drop-in
    replacement for an Apache web server" ([LiteSpeed](https://docs.litespeedtech.com/lsws/)).
20. "Set this to `null` to disable automatic fallback font downloads." and "By default, fonts are downloaded from
    `fonts.gstatic.com/s/`".
    [`ComposeViewportConfiguration.web.kt` at v1.13.0](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.13.0/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/window/ComposeViewportConfiguration.web.kt).
    Characters that no loaded font covers then show as boxes
    ([web resources](https://kotlinlang.org/docs/multiplatform/compose-web-resources.html), 23 October 2026).
21. Accessibility at 1.13.0: "By default, it is set to `true`." (`isA11YEnabled`, the file of claim 20). In
    1.14.0-alpha01: "Configures when the viewport builds its accessibility tree. Defaults to
    [WebAccessibilityActivation.OnUserRequest]."
    [The same file at v1.14.0-alpha01](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.14.0-alpha01/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/window/ComposeViewportConfiguration.web.kt).
22. `cache: "no-cache"`: "The browser looks for a matching request in its HTTP cache. If there is a match, fresh or
    stale, the browser will make a conditional request to the remote server."
    [MDN `Request.cache`](https://developer.mozilla.org/en-US/docs/Web/API/Request/cache), 23 June 2025.
23. `contentDocument` gives the frame's document "if the iframe and the iframe's parent document are Same Origin, else
    returns null".
    [MDN](https://developer.mozilla.org/en-US/docs/Web/API/HTMLIFrameElement/contentDocument), 13 November 2026.
24. The build framework has no multiplatform plugin yet. Its issue 15, "The multiplatform library plugin", is open.
    [SpartanLabsBuildFramework issue 15](https://github.com/SpartanLaboratories/SpartanLabsBuildFramework/issues/15),
    opened 7 December 2026.

## Gaps

**Could change the design:**

- **No Compose application built for this seam was run.** Maven Central answered one request with `200` and the next
  three with `429`, so no build was made. The library's Web shell must be tried in a frame and in an element.
- **Keyboard focus did not leave the Compose application**, in either place. Whether it can let go, or an exit key of
  the page's own works (a listener in the same-origin frame), was not tried.
- **SpartanUI in a browser does not exist.** Whether its web backend takes an element or a ready canvas is not planned.
- **Two rules this file does not set:** whether a drawing with no keyboard operation may serve a public page, and
  whether a closed board drawn in HTML stays on HTML when the list turns to Compose. The
  [summary](README.md#one-seam-for-the-drawings) says what holds.

**Not tried or weakly established:** Compose HTML; what the Gradle builds emit for `js` and `wasmJs` (only the compiler
ran); history owned by the page; `follow`, `failed` and `assets` in that form; the find bar, clipboard, screen readers,
zoom, a real phone and a finger's drag on it, Firefox, Safari; a browser without WasmGC; memory given back at the end; `.htaccess` rewrites on
this host; whether committed Compose folders stay bearable in git, or need the download-and-verify route that
`library-releases.md` names as the fallback.
