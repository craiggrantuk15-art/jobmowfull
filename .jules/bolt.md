## 2024-05-24 - Array Iteration Performance in React Contexts
**Learning:** The `jobStats` calculation in `JobContext.tsx` previously used multiple, chained array iterations (`.filter()`, `.reduce()`, `.length`) inside a `useMemo` hook. For derived metrics calculating across large global state datasets (like `jobs`), this causes significant O(N*M) bottlenecks during re-renders.
**Action:** When deriving multiple metrics from a large global array, combine the iterations into a single O(N) pass using a `for...of` loop to aggregate all counts and sums simultaneously.
