## 2025-03-05 - Optimize Schedule View Filtering
**Learning:** In `pages/Schedule.tsx`, calculating the daily scheduled jobs via `getJobsForDate` was an O(N*D) bottleneck, as it iterated over all scheduled jobs for every single cell rendered in the month/week view (e.g., 35 times for a monthly view).
**Action:** Always pre-index temporal data into a Map keyed by date (e.g., `YYYY-M-D`) using `useMemo` before rendering calendar grids, reducing daily lookups from O(N) to O(1) and overall complexity from O(N*D) to O(N+D).
