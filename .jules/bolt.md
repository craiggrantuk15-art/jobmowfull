## 2024-05-23 - Optimize job stats computation
**Learning:** Chaining multiple array iterations (`.filter`, `.reduce`) over large datasets (like `jobs` arrays) creates an O(n * k) rendering bottleneck where `n` is array length and `k` is the number of chained operations.
**Action:** Combine multiple iteration chains computing derived state into a single pass (`for...of` loop) to reduce latency and block the main thread for less time.
