## 2025-03-05 - Consolidating multiple array iterations inside useMemo
**Learning:** In contexts calculating derived metrics over large arrays (like `jobs` in `JobContext`), having multiple `.filter()`, `.reduce()`, or `.length` operations creates an O(N * M) bottleneck, where M is the number of operations. Even inside a `useMemo`, this can be expensive on render.
**Action:** Always combine multiple separate array passes into a single `for...of` loop when calculating multiple derived statistics or aggregations over the same dataset.
