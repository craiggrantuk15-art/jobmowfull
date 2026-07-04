## 2024-07-04 - Invoices Array Pass Consolidation
**Learning:** Multiple chained `.filter().reduce()` and inline `.filter().length` operations on arrays within component render logic cause unnecessary O(N) recalculations on every render.
**Action:** When calculating statistics or aggregations from arrays like `jobs` in React, always consolidate multiple array iteration passes into a single `for...of` loop wrapped in a `useMemo` block to eliminate redundant recalculations and ensure an O(N) time complexity execution.
