
## 2024-05-09 - Pre-index data for O(1) lookups in React aggregations
**Learning:** Performing nested iterations (e.g. `jobs.filter()` inside `customers.map()`) within `useMemo` hooks is a common O(N*M) performance anti-pattern. This blocks the main thread during renders as data sets grow.
**Action:** Always pre-index the inner data array into a `Map` (e.g. keyed by `customer_id` or composite keys) before iterating over the outer array. This converts the complexity to O(N+M) and achieves drastically faster renders (e.g. ~93% improvement measured on 1000 customers / 5000 jobs). For date comparisons in loops, cache timestamps (`new Date().getTime()`) rather than re-instantiating `Date` objects repeatedly.
