## 2024-07-01 - Consolidate chained array operations in rendering
**Learning:** Chaining `.filter().reduce()` or `.filter().length` on arrays within the main component body recalculates aggregated stats on every render, often leading to O(N) performance regressions.
**Action:** When aggregating multiple metrics from a single array, use a `useMemo` block with a single iteration (e.g. a `for...of` loop) to calculate all metrics at once and avoid redundant filtering/mapping overhead.
