## 2024-05-24 - Optimize O(N*M) nested loops in useMemo
**Learning:** Nested array iterations (e.g. `jobs.filter` inside `customers.map`) within a `useMemo` block cause severe re-render delays as the datasets grow. This creates an O(N*M) operation that runs synchronously on the main thread during render.
**Action:** Always pre-index the inner array into a `Map` (HashMap) using a single O(M) pass before the O(N) `.map` iteration. This converts the overall time complexity to O(N+M) and avoids redundant allocations.
