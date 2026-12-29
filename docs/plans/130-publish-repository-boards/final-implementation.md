# Final implementation: the boards publish

What was built differently from [the plan](plan.md), and why.

## Deviations

- **The logging settings of `board-pages`** (plan 7.6, resources). `logback.xml` is the one of `server` without its
  line for `io.netty`. The module has no Netty, so the line would set the level of a logger that does not exist.
