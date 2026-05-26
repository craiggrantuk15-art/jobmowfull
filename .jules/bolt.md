## 2024-05-26 - Performance Bottleneck Identified
**Learning:** In `pages/Jobs.tsx` and `pages/Schedule.tsx`, calendar rendering uses O(Days * N) nested `.filter()` loops. This can be optimized by replacing them with an O(N) pre-indexed `Map` using `useMemo` to allow O(1) day lookups.
**Action:** When pre-indexing jobs by date into a Map for O(1) calendar lookups, avoid mutually exclusive if/else if conditions and map over the array directly.
