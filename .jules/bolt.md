## 2024-06-25 - JobStats single pass optimization

**Learning:** When computing multiple derived metrics (e.g. `pending`, `scheduled`, `revenue`) from a single large array (e.g., `jobs`), using chained `.filter()` and `.reduce()` operations creates unnecessary intermediate arrays and forces multiple O(N) passes.
**Action:** Consolidate these operations into a single-pass `for...of` loop. This reduces time complexity from O(K*N) to O(N) and prevents garbage collection overhead, leading to faster React re-renders.
