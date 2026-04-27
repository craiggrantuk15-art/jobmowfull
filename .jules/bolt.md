## 2026-04-27 - Combine multiple array iterations into a single pass
**Learning:** When calculating metrics derived from large datasets (like the `jobs` array), chaining multiple `.filter()` and `.reduce()` calls creates an O(N) bottleneck per call. Combining them into a single pass `for...of` loop reduces iterations and significantly improves rendering performance.
**Action:** Prioritize single-pass loop structures over chained array methods for deriving complex stats from large datasets in React context providers.
