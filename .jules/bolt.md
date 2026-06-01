## 2024-05-24 - Calendar Rendering O(N*M) Bottleneck

**Learning:** In the calendar components (`pages/Jobs.tsx`, `pages/Schedule.tsx`), the application was rendering cells by iterating over days, and inside that loop, executing `.filter()` on the entire global `jobs` array to find matches. This creates an O(Days * N) operation that blocks the main thread on every render or month change, severely degrading UI responsiveness when the `jobs` array grows large.

**Action:** Consolidate array scans by pre-indexing the data into an O(1) JavaScript `Map` inside a `useMemo` block *before* the rendering loop. Lookups during the calendar grid render are then instantaneous.
