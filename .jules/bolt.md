## 2025-03-08 - Optimize `jobStats` `useMemo` in `JobContext`
**Learning:** The `jobStats` useMemo hook computed several business metrics by chaining multiple `.filter()` and `.reduce()` operations over the `jobs`, `expenses`, and `jobCosts` arrays, resulting in 8 separate passes through the array per re-render.
**Action:** Replaced the chained operations with a single `for...of` loop over `jobs` (and simple loops for the other arrays) to calculate all metrics in a single O(n) pass, preventing rendering bottlenecks as the data grows.
