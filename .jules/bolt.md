## 2024-04-26 - O(N) optimizations in charting metrics
**Learning:** Found a pattern where charting metrics were aggregating over a date range (e.g., 7 days) by running `.filter()` and `.reduce()` inside the loop for each day, turning an O(N) array traversal into O(D * N * 2), where D is the number of days.
**Action:** When calculating grouped UI metrics from large datasets (like `jobs`), initialize buckets first, then iterate over the dataset once using a `for...of` loop to bucket data appropriately, reducing operations to O(N).
