## 2024-05-18 - Avoid O(N*M) nested loops with array filtering in useMemo
**Learning:** In React components like `Customers.tsx`, calculating aggregated stats with a nested `.filter()` loop inside a `.map()` (e.g., matching N jobs for M customers) blocks the main thread during render for large data sets because it creates O(N*M) complexity.
**Action:** Always pre-index the inner array (e.g., jobs) into a JavaScript `Map` before the mapping operation to reduce the complexity to O(N+M) and improve render performance.
