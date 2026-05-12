
## 2025-05-15 - Optimize Jobs Calendar Rendering
**Learning:** Found O(M*N) nested loop bottleneck in `pages/Jobs.tsx` where it called `.filter()` on the entire `jobs` array for each day in a month loop. React components that iterate over calendar days should never repeatedly filter a large global state array inside the iteration. Combining `useMemo` with Javascript Maps provides massive performance boosts to rendering paths where O(N) arrays are searched inside O(M) component logic.
**Action:** When rendering calendars or timeseries components, always pre-index events/jobs by date into a Javascript `Map` in a single `useMemo` pass to enable O(1) rendering lookups per cell.
