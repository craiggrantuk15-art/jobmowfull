## 2025-03-08 - Optimize `jobStats` multiple iteration bottlenecks
**Learning:** In heavily used contexts (like `JobContext` updating large derived datasets such as the `jobs` array), using multiple chained `.filter()`, `.reduce()`, or `.length` operations causes redundant O(n) passes over the data.
**Action:** Always combine metrics generation into a single-pass iteration (e.g. using a single `for...of` loop inside a `useMemo` block) to reduce bottlenecks when rendering and computing dashboards.
