## 2025-05-03 - Avoid Array Method Chaining on Large Datasets
**Learning:** Chaining array methods like `.filter()` and `.reduce()` on large data arrays (like `jobs`) within React components causes unnecessary intermediate array allocations, resulting in memory bloat and O(n) rendering bottlenecks.
**Action:** When calculating derived metrics from large arrays, especially in `useMemo` hooks, use a single `for...of` loop to iterate through the data in one pass. This combines filtering and aggregation efficiently without creating intermediate arrays.
