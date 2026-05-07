
## 2024-05-18 - Single-Pass Job Context Aggregation
**Learning:** Combining multiple `useMemo` array iterations (`filter`, `reduce`, `length`) across the entire `jobs` array into a single `for...of` loop is an extremely effective optimization pattern for global React contexts.
**Action:** When computing aggregations between large data arrays in React contexts like `jobStats`, always pre-index or compute them together in one pass to achieve O(N) complexity instead of O(xN).
