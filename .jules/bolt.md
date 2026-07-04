## 2024-05-18 - Dashboard Iteration Optimization
**Learning:** In `pages/Dashboard.tsx`, iterating over a date range (e.g., last 7 days) and repeatedly running `jobs.filter(...)` for each day creates an O(N*D) performance bottleneck as the dataset grows.
**Action:** When aggregating nested data over a timeframe in a `useMemo` block, pre-index the data into a `Map` (e.g., keyed by `.substring(0, 10)` date string) outside the time loop. This converts the repeated linear searches into O(1) Map lookups, optimizing the overall process to O(N + D).
