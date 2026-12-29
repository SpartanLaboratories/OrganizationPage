# A Kotlin application that draws the live boards

Read and measured on 29 December 2026. "The design" means the design of `.dashboards`,
`docs/plans/1-contract-and-dashboards-js/architecture.md` at `b65e83a`.

## Question

What does a reader gain and lose when Kotlin draws the live boards, and what must the website provide? An answer has
to cover what a reader can do, what the first visit loads, what the web server sends, which versions each side
needs, and what must be true before Kotlin takes over from the JavaScript drawing. The Compose application and the
SpartanUI application must still be able to draw the same boards from the same data at the same addresses.

## Bottom line

1. **On the website, read the boards as HTML drawn by Kotlin/JS, not on a canvas.** HTML keeps find in page, copy,
   real links, translation, printing and the browser's text size. A Compose canvas loses them or offers a substitute.
2. **The canvas costs much more to load.** A published Compose 1.13.0 application sent about 5.4 MB from its own
   host on a first visit, 5.2 MB of it code. This site's Compose HTML page sends 221 KB of code.
3. **`.dashboards` then needs part of its follow-up F11:** a `js` target on `dashboards-core`, a shared store
   behind a web address, and a new HTML drawing module. It does not need a published Compose drawing library.
4. **The Compose web application can stay, as an extra and not as the website's way to read.** It needs no version
   change on the website, only files served with the right headers. It loses its local server.
5. **The website moves first on versions:** Kotlin 2.5.0, before it takes a Kotlin/JS library built with 2.5.0.
   Kotlin does not promise that an older compiler reads a newer library.
6. **The takeover waits for checks, not for a date:** the same element trees, the same look, the same behaviour on
   live data, the reader abilities below, and a browser floor and load no worse than the JavaScript drawing's.

## Findings

### What a reader can do

A is the Compose web application (canvas). B is the library's Kotlin code drawing HTML in a page of this site.
C is the JavaScript drawing for reading, with A beside it. C reads as B does, and offers A at a second address.

| | A: canvas | B: Kotlin/JS HTML | C: JavaScript HTML, plus A |
|---|---|---|---|
| Find in page | Poor. Only a hidden copy of what is on screen can match | Works | Works |
| Copy | Only where the code adds a selection container | Works | Works |
| Link in a new tab (middle click, menu) | No. In-app targets are not links | Works, with `<a href>` | Works |
| Translate | The drawn text does not change | Works; see the live-update risk | Same as B |
| Screen reader | A hidden mirror tree, with gaps | Native elements | Native |
| Phone | The canvas scrolls itself; about 5 MB first | Native scroll and zoom | Native |
| Older browser | Chrome 119, Firefox 120, Safari 18.2, WebGL2 | Kotlin/JS compiles to ES5 by default; the page's CSS sets the floor | The page's CSS and script set it |
| Print | The content did not print | Prints | Prints |
| Browser's text-size setting | Ignored in the trial | Followed, with relative units | Same |
| Back button, shareable address | Works with fragment routing | Works, to be written | Same |
| First visit, on the wire | About 5.4 MB from its host | 221 KB today, plus the board code | The JavaScript page; A only when opened |

How each cell of A was established:

- **Measured** on the [KotlinConf web application](https://jetbrains.github.io/kotlinconf-app/) (Kotlin 2.5.0,
  Compose 1.13.0 per its version catalog), in headless Chrome 159. It is one application, not a board.
  - The page held one `canvas` and no `<a>`. `document.body.innerText` was empty.
  - `window.find` found a session title. The match can only be in the accessibility mirror: a tree of `div`s in a
    shadow root at `opacity: 0`. So a browser's find bar may count a match and highlight nothing visible. The find
    bar itself was not tried.
  - A drag across the schedule selected nothing. The application evidently uses no selection container.
  - Middle click on a session card did nothing. Ctrl+click opened the session in the same tab.
  - The address was `#schedule`, then `#session?sessionId=…`, and `history.back()` returned.
  - Print to PDF gave one page with the loading background only, not the schedule.
  - With the browser's default font size doubled, the drawing did not change.
- **Official, 26 November 2026:** "HTML-based solutions improve SEO and accessibility. They also provide better
  browser integration, including features such as find on page and page translation"
  ([web overview](https://kotlinlang.org/docs/web-overview.html)).
- **Source, v1.13.0:** an external link opened by Compose calls `window.open(uri, target = "_blank")`. That opens a
  new tab on a click, but there is no anchor to hover, copy or middle click
  ([`WebUriHandler`](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.13.0/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/platform/PlatformUriHandler.web.kt)).

The B and C cells rest on how HTML works. This site's page confirmed part of it: find matched, the accessibility
tree had 14 headings and 18 links, and print gave four pages of content.

### Screen readers (official and measured; one source for what a person hears)

- Compose 1.13.0 keeps a hidden DOM tree that mirrors its semantics, on by default (`isA11YEnabled`).
- In the sample it had `heading` roles with no level, `tab` with `aria-selected` and `switch` with `aria-checked`.
  Lazy lists hold only what is composed, so this is an inference for the rest of a long board.
- **Changes in 1.14.0-alpha01 (December 2026):** the tree is built only after a person activates a hidden button.
  `accessibilityActivation` can set it to eager. The design does not know this yet.
- One developer found that with Compose 1.12.1 the browser's focus stayed on the canvas, and that checked states
  and live regions were missing ([Retar, 18 November 2026](https://www.retar.app/blog/compose-multiplatform-web-screen-reader)).
  Part of that has changed since, as the sample's states show.
- A live board needs changes announced. That is not automatic in any of the three options and has to be built.

### What the first visit loads (measured)

| What | Raw bytes | On the wire |
|---|---:|---:|
| A: `skiko.wasm` (the drawing engine) | 7,414,882 | 3,070,854 gzip |
| A: the sample's own `.wasm` | 6,178,758 | 1,952,947 gzip |
| A: its JavaScript loader | 1,669,589 | 198,103 gzip |
| A: everything from the sample's own host, fonts and images included | | 5,404,994 |
| This site's `web.js` (Compose HTML, Kotlin/JS) | 971,846 | 220,973 Brotli |
| The library's 127 source modules without the command line | 1,304,002 | 248,714 Brotli |
| The same with comments cut, not minified | 732,001 | 143,823 Brotli |
| Today's board page of issue 33, data inside | 1,340,701 | 253,905 Brotli |

- At Brotli's highest level, the sample's two `.wasm` files and loader come to 3.96 MB. The sample's host sends
  gzip. So about 4 to 5 MB is the range for code. The drawing engine alone is 2.4 to 3.1 MB.
- A board application would have a smaller `.wasm` of its own than the sample. No board-sized figure exists.
- The library rows are the source. Its one built file does not exist yet.
- This site's page asked no other host. Its 727 KB logo outweighs its code; that is outside this question.

### What the web server must send

- **`.wasm` as `application/wasm`** (specified). Otherwise streaming instantiation fails with a `TypeError`.
  `.mjs` and `.js` as JavaScript.
- **The live host holds no `.wasm` file**, so what it sends for one is unknown. It sends `text/javascript` with
  Brotli for `web.js`. It sends no `Cache-Control`, no `Content-Security-Policy` and no isolation header.
- **LiteSpeed:** the open-source edition's default type list has no `wasm` entry. The host runs another edition
  behind cPanel, so this proves nothing for it. Set the type in an `.htaccess` in the application's own folder, and
  check it.
- **Compression:** LiteSpeed compresses only types on its list. Without it, the two `.wasm` files are 13.6 MB.
- **No isolation headers** are needed. The sample runs on GitHub Pages, which sent none.
- **A content security policy**, if one is ever added, needs `'wasm-unsafe-eval'` in `script-src`.
- **Caching:** the sample's `.wasm` names carry a hash of their content, so they can be cached for long. The entry
  script cannot.
- **Other sites:** Compose downloads missing glyphs from Google Fonts by default. Ship the faces and set
  `fontFallbackUrl = null`. Options B and C fetch nothing from elsewhere unless a page is written to.

### The design's outside facts, brought up to date (section 2.7)

| Fact | Now |
|---|---|
| Kotlin 2.5.0 is the latest stable; Wasm is Stable without JavaScript interoperability | Holds. 2.5.20-Beta1 is out; 2.5.20 is planned for March 2027, 2.6.0 for June 2027 |
| Compose 1.13.0 is current; 1.14.0-alpha01 newest | Holds. The alpha changes web accessibility (above) |
| Web target Beta, by a document of 10 September 2025 | Holds, and the README at tag v1.13.0 says Beta too |
| `skiko.wasm` 7.4 MB | Holds: 7,414,882 bytes measured |
| Browser floor Chrome 119, Firefox 120, Safari 18.2 | Holds. WebGL2 is also required |
| Fallback font from Google unless turned off | Holds |
| Find in page and translation do not reach the canvas | Holds, with the hidden-mirror detail above |
| A `js` build is possible beside `wasmJs` | Holds. It serves older browsers but still draws to a canvas |

### Compose HTML's standing (official; no promise found)

- It is still released with Compose: `html-core` 1.13.0, and 1.14.0-alpha01 on 17 December 2026. 1.13.0 added one
  function to it. The README lists it as a Kotlin/JS library that is not multiplatform.
- Kotlin's roadmap (August 2026) does not name it. The platform stability table does not list it. The web overview points
  people who want HTML to Kobweb and Kilua, and recommends HTML for an interface that is not shared.
- So: maintained, at low activity, with no stated future. No deprecation was found.

### Kotlin/JS and Kotlin/Wasm from one code base

- Common code compiles to both. Only platform code differs, and what both browser targets share can stand in one
  `webMain` source set.
- A third target means a third compile and test run, a browser for the tests, and a published `js` artifact.
- The design takes its build from the organization's build framework and allows no build logic of its own (sections
  1 and 8.7). The framework is asked for `wasmJs`. A `js` target is a further request to it.
- The design's modules `dashboards-core` and the web shell are not built yet, so a `js` target costs least now.

## How comparable projects do it

- **Flutter for the web** draws to a canvas. Its documentation says it "is not suitable for static websites with
  text-rich flow-based content", and tells such sites to use HTML
  ([FAQ](https://docs.flutter.dev/platform-integration/web/faq), Flutter 3.50, 30 November 2026). Its accessibility
  tree is off until a person presses a hidden button
  ([web accessibility](https://docs.flutter.dev/ui/accessibility/web-accessibility), 23 October 2026). Compose
  1.14 moves the same way. A board is text-rich flowing content.
- **KotlinConf's web application** is Compose on `wasmJs`. It shows an application that fits the canvas: tabs, a
  schedule, a map. It routes by the address fragment. Its script looks for a `warning` element to show an old
  browser, and the page has none, so such a visitor would see the loading picture only.
- **Kotlin's own guidance** splits the same way: Wasm and Compose to share an interface with other platforms,
  HTML for better control when it is not shared.

## Pitfalls and regrets

- **A blank page in an old browser.** A Wasm application must detect the failure itself and say so, with a link to
  the HTML board.
- **Translation and live updates.** Translators rewrite text nodes. A page that later updates nodes in place can
  then show old text or fail. React has a long record of this
  ([issue 11538](https://github.com/facebook/react/issues/11538)). That Compose HTML behaves so is an inference.
  A live board with a stale number looks right and is not. Try it with every HTML option.
- **`window.find` or a mirror test passing** does not mean a reader can find or hear the text.
- **Relying on a hidden mirror.** Its defaults changed between 1.13 and 1.14. Set them explicitly.
- **One stylesheet, two renderers.** If the Kotlin markup differs from the JavaScript markup, every change to the
  look is made twice. Hold both to one markup from the start.
- **Version lockstep.** A Kotlin library on a web target ties its readers to its compiler. The JavaScript file does
  not. Each new library release on a newer Kotlin moves the website first.
- **A download in the build.** A Maven dependency adds one more. A trial build here was refused by Maven Central
  (HTTP 429). The repository's research on registry outages applies.

## Recommendation for this repository

**B for reading, reached by way of C.** The JavaScript drawing is read until Kotlin passes the checks below. Then
the library's Kotlin code draws the same HTML in this site's page. The Compose web application may stand at its own
address.

The canvas is rejected as the reading form because a board is mostly text and links, and those are what a canvas
does worst. It also costs roughly twenty times the code on a first visit. Its one strong point, one interface for
web and desktop, does not help a reader of the website.

**Shape.**

- `dashboards-core` gains `js`. Trees are a sealed family, read with a `Result`, so a `when` over the element kinds
  fails to compile when a kind is added. One subtype stands for an unknown kind and draws the fallback.
- A store behind a web address, in `webMain`, serves both `wasmJs` and `js`. Changes arrive as a `Flow`.
- A small HTML drawing module (`js`), with the contract's element keys as Compose keys, so that open parts and focus
  survive an update. It uses the same class names and the same stylesheet as the JavaScript drawing. A suitable
  draft name is `dashboards-html`. It belongs in the library, not in `web/`, so that a board's drawing version is
  one library version.
- Compose HTML is the first choice, since the site already uses it. Keep its use inside that module, so that plain
  DOM code can replace it if Compose HTML stops.

**The three rejections in the design's section 10.**

| Rejected, and "would win if" | Met? |
|---|---|
| Compose HTML for module 3: "the web were the only target" | **Not met.** Desktop applications remain. The HTML module is an addition for the website, not a change of module 3 |
| One Kotlin source compiled to JavaScript: "the JavaScript module were to be retired" | **Partly met.** Kotlin everywhere is the end, but the JavaScript library stays until Kotlin does all it does, and the boards' own scripts move into it first |
| A `js` target on `dashboards-core`: "such a reader wants a board" (F11) | **Met** as to wanting: this website is that reader. It can be built once `dashboards-core` exists |

**Follow-ups and units.**

- **F11:** take the `js` target and `dashboards-web`, and add the HTML module. Leave `dashboards-compose`
  unpublished.
- **F12:** its condition, a rule for which repositories may be shown, is now met: all repositories on the
  organization's work board may be. The website itself shows them from its own store, so neither the web application
  nor a workflow that makes a store is needed for it.
- **Units 21 to 25** stay as planned: they serve the desktop, and the web compile shares their code.
- **Unit 26** stays if the web application is wanted. It is no longer the website's path. For the website it brings:
  the store read from the same addresses as every other reader; no fallback font; fragment addresses that agree with
  the HTML page's links; a selection container; an explicit accessibility setting; a message for a browser that
  cannot run it; and a base path, so that it can stand in a subfolder. A `js` compatibility build is not needed
  while HTML serves older browsers.
- **Unit 27**, the local server (issue 30), is dropped.

**Versions.**

| Side | Has now or plans | Needs for B | Needs for A or C |
|---|---|---|---|
| Website | Kotlin 2.4.20, Compose 1.12.1 | Kotlin 2.5.0 or the library's later one; Compose 1.13.0 with the HTML module | No change; it serves files |
| Library | Kotlin 2.5.0, Compose 1.13.0 | The same, plus `js` | As planned |

The website moves first, as its own change. Its Gradle 9.8.0 is inside Kotlin 2.5.0's supported range. Compose
1.13.0 asks for Kotlin 2.4.20 or later on the web.

**The web server and the deployment.** For B and C: nothing new beyond the live boards themselves. For A:

- the application's files in the site's build output, in a folder of their own, so that they pass staging and a
  person's approval (not under `docs/`, which goes live at once);
- `application/wasm`, Brotli or gzip for `.wasm`, and long caching for hashed names, by an `.htaccess` in that
  folder;
- a check on staging that the upload carries that `.htaccess` and that the host obeys it.

**Conditions for the Kotlin drawing to take over.** Each can be checked.

1. The Kotlin definitions make the golden trees on the `js` target, for every kind of board the site shows.
2. For every golden tree the Kotlin page and the JavaScript page show the same content and look, light and dark, at
   desktop and phone width, with no element on the fallback.
3. On live data: an update appears as fast; open parts, focus and scroll stay; the live and stale marks and the
   held-back parts read the same.
4. A reader can find, copy, open every link in a new tab, print, reach every control by keyboard, and translate a
   page that goes on updating. A screen-reader pass finds no loss against the JavaScript page.
5. Every address and link into a board still works.
6. The oldest browsers served are not newer than the JavaScript page's.
7. Bytes on the wire and the time to draw the largest board stay under limits stated before the comparison.
8. It does everything the JavaScript drawing does then, including how a closed board keeps its look.
9. It has stood on staging, a person has approved it, and going back to the JavaScript page is one deployment.

**What it takes, by repository.**

| Piece | Repository | Needs first |
|---|---|---|
| Move to Kotlin 2.5.0 and Compose 1.13.0 | OrganizationPage | nothing |
| Ask for a `js` target in the multiplatform library plugin | SpartanLabsBuildFramework | that plugin (its issue 15) |
| Change the design: no-Kotlin/JS rules, F11, F12, units 26 and 27, the 1.14 accessibility change | `.dashboards` | nothing |
| `dashboards-core` with `js`; `dashboards-web` | `.dashboards` | units 11 to 18; the framework's `js` target |
| `dashboards-html`, held to the JavaScript markup and stylesheet | `.dashboards` | the JavaScript look; the line above |
| The Kotlin board page beside the JavaScript one, then the takeover | OrganizationPage | a release of the lines above; the Kotlin move; the live boards' addresses |
| Optional: the Compose web application on the site | `.dashboards`, then OrganizationPage | unit 26; the server rules above, tried on staging |

## Load-bearing claims

Read on 29 December 2026.

1. Kotlin 2.5.0: "Starting with Kotlin 2.5.0, Kotlin/Wasm is Stable and ready for production use." and "The
   stabilization doesn't cover interoperability with JavaScript".
   [What's new in 2.5.0](https://kotlinlang.org/docs/whatsnew25.html).
2. "Forward compatibility is not guaranteed. For example, the 2.0.x compiler is not guaranteed to read binaries
   produced by the 2.1.x compiler." [Evolution principles](https://kotlinlang.org/docs/kotlin-evolution-principles.html),
   25 November 2026.
3. Compose 1.13.0: "The minimal supported Kotlin version for k/native is 2.4.0, for k/js and k/wasm is 2.4.20".
   [Changelog](https://github.com/JetBrains/compose-multiplatform/blob/master/CHANGELOG.md), branch `master`, section 1.13.0.
4. "The latest Compose Multiplatform is always compatible with the latest version of Kotlin."
   [Compatibility and versioning](https://kotlinlang.org/docs/multiplatform/compose-compatibility-and-versioning.html),
   17 December 2026.
5. "Kotlin 2.5.0 is fully compatible with Gradle 8.14 through 9.8.1."
   [What's new in 2.5.0](https://kotlinlang.org/docs/whatsnew25.html).
6. "Web support is in Beta, making it a great time to give it a try."
   [README at v1.13.0](https://github.com/JetBrains/compose-multiplatform/blob/v1.13.0/README.md).
7. "Compose HTML is a library targeting Kotlin/JS that provides Composable building blocks for creating web user
   interfaces with HTML and CSS." and "It can be used only with Kotlin/JS." The same README.
8. "HTML-based solutions improve SEO and accessibility. They also provide better browser integration, including
   features such as find on page and page translation." [Web overview](https://kotlinlang.org/docs/web-overview.html),
   26 November 2026.
9. "Applications work without additional browser configuration in the following versions:" Chrome 119, Firefox 120,
   Safari 18.2. [Wasm FAQ](https://kotlinlang.org/docs/wasm-faq.html), 26 November 2026.
10. "Show a meaningful message instead of an obscure app crash when the browser or device doesn't support WebGL2".
    The changelog, 1.13.0 line.
11. "When it's enabled, the Compose Viewport will maintain a DOM tree mirroring the Compose semantics nodes. That
    DOM tree is visibly hidden, but reachable by the accessibility tools."
    [`ComposeViewportConfiguration` at v1.13.0](https://github.com/JetBrains/compose-multiplatform-core/blob/v1.13.0/compose/ui/ui/src/webMain/kotlin/androidx/compose/ui/window/ComposeViewportConfiguration.web.kt).
12. "Previously, the accessibility (a11y) tree was enabled eagerly. With this update, it is enabled only upon
    explicit user activation via a visually hidden button exposed to screen readers". The changelog, 1.14.0-alpha01.
13. "By default, Compose Multiplatform downloads fallback fonts from Google Fonts."
    [What's new in 1.13](https://kotlinlang.org/docs/multiplatform/whats-new-compose-113.html).
14. `window.open(uri, target = "_blank")`. `WebUriHandler.openUri`, linked above, v1.13.0.
15. "If the response has an incorrect MIME type (instead of application/wasm), the promise rejects with a
    TypeError." [MDN `instantiateStreaming`](https://developer.mozilla.org/en-US/docs/WebAssembly/Reference/JavaScript_interface/instantiateStreaming_static),
    22 September 2026.
16. "If a page has a CSP header and 'wasm-unsafe-eval' isn't specified in the script-src directive, WebAssembly is
    blocked from loading and executing on the page."
    [MDN `script-src`](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/script-src),
    12 August 2026.
17. "The MIME type is set in Compressible Types" and "verify that you are using a pre-defined MIME type".
    [LiteSpeed compression](https://docs.litespeedtech.com/cp/cpanel/compression/).
18. `mjs, js = text/javascript`, and no line with `wasm`.
    [OpenLiteSpeed `mime.properties`](https://github.com/litespeedtech/openlitespeed/blob/master/dist/conf/mime.properties),
    branch `master`.
19. `compose-multiplatform = "1.13.0"`, `kotlin = "2.5.0"`.
    [KotlinConf application's version catalog](https://github.com/JetBrains/kotlinconf-app/blob/main/gradle/libs.versions.toml),
    branch `main`. The measured files are served from
    [its web site](https://jetbrains.github.io/kotlinconf-app/).
20. "`es5` provides compatibility with older JavaScript environments and is the default target."
    [Kotlin/JS project setup](https://kotlinlang.org/docs/js-project-setup.html), 8 December 2026.
21. "The URL displayed in the browser reflects the current route (in the URL fragment, after the `#` character)."
    [Navigation in Compose](https://kotlinlang.org/docs/multiplatform/compose-navigation-routing.html).
22. "In this mode, you can build the UI with Wasm for modern browsers, while older ones fall back to JS."
    [Web overview](https://kotlinlang.org/docs/web-overview.html), 26 November 2026.
23. "At this time, Flutter is not suitable for static websites with text-rich flow-based content."
    [Flutter web FAQ](https://docs.flutter.dev/platform-integration/web/faq), 30 November 2026.

## Gaps

- **No trial build.** Maven Central refused the Kotlin 2.5.0 plugin (HTTP 429, then a failed resolve). So these are
  untried: whether Kotlin 2.4.20 happens to read a 2.5.0 `js` library; the size of a board-sized Compose
  application; the size of `dashboards-core` and an HTML drawing compiled to JavaScript; copy with a selection
  container; links made with `LinkAnnotation`. The second and third set the load limits of condition 7.
- **Not tried:** Chrome's find bar and translator, any screen reader, a real phone, Safari, Firefox, and Compose
  HTML under translation during updates.
- **The host:** its type and compression for `.wasm`, and `.htaccess` through the upload, need a trial on staging.
- **Compose HTML's future:** no statement by its owners was found. A JetBrains article of August 2026 on server-side
  rendering with Compose HTML came up in a search; its server refused the page, so it was not read.
- **Share of visitors without WasmGC:** no figure is used. The public support table read lists Safari as without
  WasmGC, against [WebKit's note for 18.2](https://webkit.org/blog/16301/webkit-features-in-safari-18-2/).
- **The build framework** was not read, so what a `js` target asks of it is taken from the design's section 8.7.
