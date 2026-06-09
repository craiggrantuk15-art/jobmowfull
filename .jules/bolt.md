## 2026-06-09 - O(N*M) bottlenecks in React Context consumers
**Learning:** In `pages/Customers.tsx`, an O(N*M) nested loop calculating `allCustomers` (using `jobs.filter` inside `customers.map`) within a `useMemo` block caused severe main-thread delays during render.
**Action:** Use pre-indexed Maps to reduce complexity from O(N*M) to O(N+M) when combining data structures in render loops.
