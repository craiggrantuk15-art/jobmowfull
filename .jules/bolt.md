
## 2024-05-18 - Optimize chained array methods in React renders
**Learning:** Chaining `.filter().filter().reduce()` along with inline JSX `.filter().length` in React components creates O(k * N) complexity and forces redundant memory allocation on every render, which becomes a bottleneck on large datasets.
**Action:** Replace chained array operations over the same data source with a single `useMemo` block containing a `for...of` loop. Accumulate counts, totals, and filtered arrays in a single O(N) pass, and hoist string operations like `.toLowerCase()` outside the loop.
