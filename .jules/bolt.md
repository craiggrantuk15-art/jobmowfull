
## 2026-05-22 - O(N) consolidation of JobStats calculation
**Learning:** Multiple chained array passes (like `.filter().reduce()`) within `useMemo` can cause significant performance bottlenecks when calculating aggregations on large datasets.
**Action:** Always consolidate multiple array operations into a single-pass `for...of` loop when possible to reduce time complexity to O(N).
