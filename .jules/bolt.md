## 2024-05-18 - Optimized pages/Invoices.tsx
**Learning:** Multiple array methods (`.filter()`, `.reduce()`) chained together or executed multiple times inside a render body create performance bottlenecks due to repeated O(N) operations, especially when recalculating statistics like counts and totals simultaneously.
**Action:** Consolidate these operations into a single O(N) pass utilizing a traditional `for...of` loop inside a `useMemo` block. Compute filtered outputs and aggregate metrics concurrently to optimize render speed and reduce overall computational overhead.
