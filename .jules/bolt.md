## 2026-05-21 - Optimize Calendar Rendering Loops
**Learning:** In `pages/Jobs.tsx` and `pages/Schedule.tsx`, calendar rendering bottlenecks exist due to O(Days * N) nested `.filter()` loops.
**Action:** These should be optimized by replacing them with an O(N) pre-indexed `Map` using `useMemo`, allowing O(1) day lookups. Ensure keys map correctly to local dates when replicating `isSameDay` logic.
