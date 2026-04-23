## 2024-05-14 - Replace .filter().reduce() chains with single-pass loops
**Learning:** Chaining array methods like `.filter().reduce()` on large collections (like `jobs` or `expenses`) inside React component hooks creates unnecessary intermediate array allocations and causes redundant iterations. In cases like `revenueChartData` where this was done inside a loop of days, it resulted in O(N*M) time complexity.
**Action:** Always prefer a single `for...of` loop or a single `.reduce()` pass when aggregating data from arrays to avoid intermediate allocations and reduce rendering bottlenecks.
