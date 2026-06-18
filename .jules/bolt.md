
## 2026-06-18 - Invoices Calculation Optimization
**Learning:** In React components that derive multiple aggregate stats (e.g. totals, counts, and filtered lists) from a single dataset like `jobs`, chaining multiple `.filter()`, `.reduce()`, and `.length` calls leads to repeated array traversals and intermediate allocations on every render.
**Action:** Always consolidate such operations into a single `for...of` loop inside a `useMemo` block to compute all derived stats in one pass (O(N)), avoiding redundant iterations and memory overhead.
