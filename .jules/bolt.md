## 2025-02-14 - Combine multiple array iterations into a single O(N) pass
**Learning:** When calculating metrics derived from large datasets (e.g., the `jobs` array), using multiple chained `.filter()` and `.reduce()` calls causes multiple iterations over the same array, leading to an O(8N) time complexity and possible UI lag/render bottlenecks.
**Action:** Consolidate these iterations into a single `for...of` loop to compute all metrics in one pass, thereby dropping processing overhead from O(8N) to O(N). This is critical for scaling performance.
