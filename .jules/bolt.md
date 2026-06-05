
## 2024-06-05 - Refactored Context Array Passes
**Learning:** React Context providers frequently update, and multiple `.filter()` and `.reduce()` calls on large arrays inside `useMemo` blocks can severely impact the main render thread, creating significant input latency. In `context/JobContext.tsx`, 8 sequential O(N) array passes were taking place on every dependency change.
**Action:** Consolidate array aggregations and filtrations into single-pass `for...of` loops within `useMemo` blocks to protect the critical render path and reduce time complexity from O(M*N) to O(N).
