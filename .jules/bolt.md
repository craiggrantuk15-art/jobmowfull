
## 2026-05-15 - Optimize data aggregation in Invoices.tsx
**Learning:** Replaced multiple O(N) chained array methods (.filter and .reduce) with a single-pass O(N) loop to compute metrics for invoices simultaneously.
**Action:** When aggregating multiple metrics or calculating several states from the same large dataset in React, use a single pass for-loop inside a useMemo block instead of chaining multiple array functions to reduce iteration overhead and memory allocations.
