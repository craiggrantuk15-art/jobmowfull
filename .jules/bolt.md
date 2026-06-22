## 2024-06-22 - Consolidate chained array passes in Invoices component
**Learning:** Multiple `.filter().reduce()` and `.filter().length` passes on the same array inside a React render loop create severe performance overhead and memory churn, even if the array is small.
**Action:** When deriving multiple metrics from the same array, always consolidate them into a single `for...of` loop inside a `useMemo` block.
