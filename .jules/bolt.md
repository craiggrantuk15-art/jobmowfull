## 2024-05-18 - Single Pass Refactor for Multiple Array Iterations
**Learning:** In `context/JobContext.tsx`, multiple chained operations (`.filter()`, `.reduce()`) to compute summary statistics inside `useMemo` resulted in redundant, full O(N) traversals of the `jobs` array.
**Action:** Consolidate multiple aggregate calculations into a single `for...of` loop to achieve an overall O(N) complexity instead of O(M*N), saving substantial CPU and memory during rendering, especially as the `jobs` array grows.
