## 2024-05-18 - Single-Pass Invoice Aggregation
**Learning:** In `pages/Invoices.tsx`, multiple chained `.filter()` and `.reduce()` calls were repeatedly recalculating unpaid/paid totals and item counts on every render.
**Action:** Consolidate list filtering and aggregations into a single O(N) `for...of` loop within a `useMemo` block, simultaneously calculating `filteredJobs`, `totalOutstanding`, `totalCollected`, `unpaidCount`, and `paidCount`.
