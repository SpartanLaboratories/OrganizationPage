# Final implementation: the boards publish

What was built differently from [the plan](plan.md), and why.

## Deviations

- **The logging settings of `board-pages`** (plan 7.6, resources). `logback.xml` is the one of `server` without its
  line for `io.netty`. The module has no Netty, so the line would set the level of a logger that does not exist.
  Its time pattern has `yyyy` where that of `server` has `YYYY`, the week-based year, which is a year ahead in the
  last days of some Decembers.
- **A copy about to be removed does not count towards the size limit** (`limit.sh`; plan section 6, "The limit
  on size and the host's space", which counts "the recorded sizes of the others"). The total is the prepared copies
  plus the recorded sizes of the copies that stay. Removals go before uploads in a run, so the space of a removed
  copy is free by the time a new one is sent.
- **`limit.sh` also ends the run over a prepared copy it cannot vouch for** (`limit.sh`; plan section 7.5, which names
  a bad limit and a missing report as its failures). Nothing is sent when its second check finds a file that must not
  be published, when a prepared copy cannot be read, or when the page maker's report does not name a copy. A
  repository's own refused files are found before, by `fetch.sh`, and hold back that repository alone. What this
  check finds was therefore made by the preparation itself, and then no copy of that run is to be trusted.
- **A repository's message names up to five refused files and says how many there are** (`refuse` in `fetch.sh`; plan
  section 6, "Refused files", where the run names the file). One run then shows most or all of what has to be
  mended, and a folder full of such files does not fill the summary.
- **Two cases stand in another test class** (plan section 9, "Integration"). "An empty one" and "equal trees under a
  new head", listed under `FetchScriptTest`, are in `CompareScriptTest`, because `compare.sh` decides both: neither
  repository reaches `fetch.sh`.
- **A file is asked for whole where the site does not name its length** (`Site.notWhole` in `upload-folder.mjs`; plan
  section 6, "One upload", where each file answers `HEAD` with `200` and its size). An answer to `HEAD` may leave the
  length out. The file is then asked for by `GET` and its bytes are counted, so one that was cut short is not taken for
  whole.
- **The action that gives the site's folders has tests of its own** (`SiteFoldersTest` in `gating` and in
  `integration`; plan section 9, "`workflow-checks`", which names none for it). Three workflows take their folders from
  it, and two folders exchanged there would send a deployment to the wrong place.
- **A record that could not be checked ends the run** (`compare.sh`; plan section 6, "The records", and section 7.5,
  whose failures of `compare.sh` do not name it). A record cannot be used when `jq` says so of its content. When `jq`
  itself fails, the run ends before anything is changed, for the index's record, also with `first-publish`, and for a
  copy's. Beginning a good index's record anew would forget a copy whose repository has left the list, and that copy
  would stay public unnoticed. Over a good copy's record the run would advise to delete the copy's folder.
- **`BoardsRunTest` has a second case, of two starts** (plan section 9, "Whole runs", which has four starts). After a
  first publish of three repositories, one holds a refused file, one has become private, and one stops being public
  between the comparison and its upload. The run fails with all three messages, the private copy is gone, the other two
  stay as they were, and the index names those two. Without it no trouble is handed from one part of a run to the next.
