## 2024-12-15 - Consolidate Multiple Array Passes into O(N) Single Pass
**Learning:** In `pages/Invoices.tsx`, relying on chained array methods (`.filter`, `.reduce`) and inline `.length` evaluations on arrays causes redundant O(N) operations, which slows down rendering.
**Action:** Replace chained methods with a consolidated single-pass `for...of` loop inside a `useMemo` block. Hoist invariant calculations like `searchTerm.toLowerCase()` outside the loop. Calculate all required derived state (e.g. filtered arrays and aggregated counts/totals) simultaneously in the same pass.
