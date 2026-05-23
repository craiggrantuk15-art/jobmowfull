## 2024-05-23 - Consolidating Map/Reduce/Max operations
**Learning:** Chaining array methods like `.filter()`, `.reduce()`, `.map()`, and `.sort()` with a subsequent `Math.max(...array)` can lead to significant rendering bottlenecks. In `ProfitHeatmap.tsx`, this created multiple passes over the dataset and risked stack overflow on large datasets.
**Action:** Replace multiple chained array operations and inline iterative calculations with a single-pass `for...of` loop inside a `useMemo` hook to calculate aggregations, arrays, and max values simultaneously.
