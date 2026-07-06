## 2024-07-24 - Consolidate Multiple Array Passes
**Learning:** Chaining multiple `.filter()` and `.reduce()` operations inside `useMemo` blocks creates redundant O(N) recalculations on every render.
**Action:** Always look for opportunities to consolidate multiple array passes into a single `for...of` loop when calculating computed stats.
