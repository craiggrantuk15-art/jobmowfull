
## 2025-06-14 - Optimize Job Stats Calculation in Context Provider
**Learning:** Multiple O(N) array passes (e.g., chained `.filter()` and `.reduce()`) within `useMemo` hooks inside React Context providers severely delay global state propagation and negatively impact the critical render path.
**Action:** Always consolidate array aggregations in Context providers into single-pass `for...of` loops. This eliminates large intermediate array allocations and improves computational efficiency.
