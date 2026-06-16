## 2023-10-27 - O(N) Array Pass Optimization in JobContext

**Learning:** Multiple array pass methods (`.filter()`, `.reduce()`) when chained inside a `useMemo` block acting on global state arrays (like `jobs`, `expenses`) can cause severe O(k*N) time complexity and memory allocations on every re-render.
**Action:** When computing multi-metric state inside React contexts, consolidate all `.filter()` and `.reduce()` calls into a single `for...of` loop to traverse the arrays exactly once.
