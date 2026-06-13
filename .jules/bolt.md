## 2024-05-18 - Single-Pass Aggregation in Context Consumers
**Learning:** Multiple O(N) array methods (`.filter()`, `.reduce()`) combined with inline `.length` computations within React components cause severe main-thread delays and excessive re-renders, especially when state (like `selectedJob` for modals) changes frequently.
**Action:** Consolidate array aggregations and filtering into single-pass `for...of` loops within `useMemo` hooks to protect the critical render path and eliminate intermediate array allocations.
