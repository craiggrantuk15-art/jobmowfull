## 2024-05-18 - Single-Pass O(N) Arrays inside React Context Providers
**Learning:** Multiple O(N) array passes (e.g., chained `.filter()`, `.reduce()`) within `useMemo` hooks inside React Context providers severely delay global state propagation and cause main-thread delays, as their O(N*M) calculation complexity gets duplicated on any relevant dependency change.
**Action:** Always consolidate array aggregations in Context providers into single-pass `for...of` loops to protect the critical render path.
