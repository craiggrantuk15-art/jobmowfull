## 2024-10-24 - Optimize multiple array iterations into single pass
**Learning:** Calculating metrics derived from large datasets (like `jobs` array) using chained or repeated `.filter()` and `.reduce()` calls causes O(n) rendering bottlenecks as each call iterations over the array independently.
**Action:** Combine multiple array iterations into a single pass using a `for` or `for...of` loop to reduce execution time and avoid N+1 array passes, improving React render performance.
