## 2024-06-14 - Context Array Aggregation Overhead
**Learning:** Chained `.filter()` and `.reduce()` operations within React Context `useMemo` hooks (like in `JobContext.tsx`) execute multiple O(N) iterations on every context update. When dataset sizes grow, this severely delays global state propagation, causing cascading render delays.
**Action:** Always consolidate array aggregations in Context providers into single-pass `for...of` loops to protect the critical render path.
