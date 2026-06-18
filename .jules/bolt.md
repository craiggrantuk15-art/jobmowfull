
## 2025-03-09 - Dashboard Daily Revenue Aggregation O(7N) to O(N+7)
**Learning:** Pre-aggregating data by date keys into a JavaScript `Map` inside a `useMemo` block is vastly more efficient than repeatedly filtering an array inside a date loop. The original code traversed the `jobs` array 7 separate times, creating intermediate arrays on each iteration.
**Action:** When rendering charts or statistics over a fixed date range (like 7 days), always look for inner `.filter()` array passes. Refactor these by building a `Map` of values keyed by date first in a single pass, then iterating over the days to pull values from the `Map`.
