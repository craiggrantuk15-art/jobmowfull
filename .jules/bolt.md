## 2024-06-15 - Dashboard Metric Loop Optimizations
**Learning:** Found a specific pattern where derived dashboard metrics are computing O(N*M) nested iterations inside useMemo across a large React context dataset (`jobs` array). Doing multiple `.filter().reduce()` passes block the main thread more than expected on large accounts.
**Action:** Always pre-index React context datasets with hash maps (like `Map`) and use single-pass `for...of` loops rather than repeated array iterations or nested loops when computing complex metrics from large, central state.
