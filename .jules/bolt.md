## 2024-05-14 - Optimize useMemo Array Iterations
**Learning:** In JobContext, calculating job stats required 8 distinct array iterations over `jobs` (using `.filter()`, `.reduce()`, etc). This causes significant performance issues on O(8N) time for large datasets, particularly on a frequently updating context.
**Action:** When calculating metrics derived from large datasets, combine multiple array iterations into a single pass using a `for...of` loop to compute all required metrics simultaneously.
