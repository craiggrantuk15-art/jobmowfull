## 2024-05-19 - Dashboard Metrics Optimization
**Learning:** In `pages/Dashboard.tsx`, multiple metrics calculations like `revenueChartData`, `revenueTrend`, and `weeklyMetrics` were previously implemented using chained O(M*N) nested loops or multiple distinct array passes over the `jobs` array within separate `useMemo` blocks.
**Action:** Consolidate these operations into a single-pass O(N) `for...of` loop inside a single `useMemo` hook, and pre-index elements like dates using a Javascript `Map` to enable O(1) lookups during the iteration pass.
