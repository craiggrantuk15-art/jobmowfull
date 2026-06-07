
## 2026-06-07 - Optimization of O(N) array functions in useMemo hooks
**Learning:** Chaining `.filter().reduce()` or nesting loops to calculate totals (e.g., in `revenueChartData` or `weeklyMetrics`) creates intermediate array allocations and causes excessive iteration during critical rendering contexts like React component dashboards.
**Action:** When aggregating multiple values from arrays within React `useMemo` hooks, always prefer single-pass `for...of` loops, or using a hash-based `Map` initialized beforehand (e.g., `new Map<string, number>()`), resolving calculations in `O(N)` time complexity to reduce computational overhead.
