
## 2024-05-18 - Avoid multi-pass aggregations in Context Providers
**Learning:** Multiple O(N) array passes (e.g., using chained `.filter()` and `.reduce()`) inside `useMemo` hooks within central React Context providers (like `JobContext.tsx`) block the main thread and severely delay global state propagation down to child components.
**Action:** Always consolidate array aggregations in Context providers into single-pass `for...of` loops to protect the critical render path.
