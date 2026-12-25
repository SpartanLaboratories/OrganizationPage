# As built: a Java floor apart from the toolchain

## Deviations

- **The site is compared with a copy of the change that matches the baseline's copy, not with the working tree's build.**
  Differs from the plan's [section 12](plan.md#12-stages), S3, `output`, which compares the baseline's site with `build`'s
  and expects `web.js` alone to differ. Compared that way, `web.js.map` differs too: it records each source's path relative
  to the folder it was built in, and the text of each source with its line endings, and the baseline's copy has another
  folder depth and, in `Layout.kt`, other line endings than the working tree. Built from a copy at the same depth with the
  same line endings, the change gives the same 209 files but for `web.js`, which has the same size and the same characters,
  some interface lists in another order. The class files are compared as the plan says, with `build`'s.
