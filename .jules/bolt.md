
## 2026-06-26 - Pre-index calendar arrays into maps for O(N*D) reduction
**Learning:** In calendar views, filtering arrays on every iteration (`getJobsForDate` returning `jobs.filter(...)`) executes in O(N*D) time (N items * D days). It's significantly more efficient to pre-index the array into a `Map` in an outer `useMemo` block.
**Action:** Always refactor filtering within calendar loops by establishing an O(1) Map lookup keyed by date string (constructed safely using local `Date` values) beforehand.
