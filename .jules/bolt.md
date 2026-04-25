## 2024-05-14 - Optimize multiple array iterations into single pass

**Learning:** It's a common anti-pattern in React context derivations (e.g., `jobStats` in `JobContext.tsx`) to iterate over large arrays multiple times via chained `.filter()` and `.reduce()` calls to compute different metrics. This can lead to O(n * k) performance, where k is the number of distinct metrics being derived.
**Action:** When computing multiple derived statistics from a single array in `useMemo`, replace individual `.filter()`/`.reduce()` calls with a single `for...of` loop to compute all metrics in one O(n) pass, substantially reducing main thread blocking time.
