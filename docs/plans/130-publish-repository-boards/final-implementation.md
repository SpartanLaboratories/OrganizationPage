# Final implementation: the boards publish

What was built differently from [the plan](plan.md), and why.

## Deviations

- **The logging settings of `board-pages`** (plan 7.6, resources). `logback.xml` is the one of `server` without its
  line for `io.netty`. The module has no Netty, so the line would set the level of a logger that does not exist.
- **A copy about to be removed does not count towards the size limit** (`limit.sh`; plan section 6, "The limit
  on size and the host's space", which counts "the recorded sizes of the others"). The total is the prepared copies
  plus the recorded sizes of the copies that stay. Removals go before uploads in a run, so the space of a removed
  copy is free by the time a new one is sent.
