## 2024-05-15 - Consolidate Multiple Array Iterations within useMemo
**Learning:** Chaining multiple `.filter()` and `.reduce()` operations within a React `useMemo` hook causes unnecessary O(N) recalculations on every render.
**Action:** When deriving multiple stats or subsets from a single large array (e.g., `jobs`), consolidate the operations into a single-pass `for...of` loop to drastically reduce CPU overhead.
