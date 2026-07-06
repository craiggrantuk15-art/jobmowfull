## 2025-02-27 - Pre-index Daily Jobs Array into Map for Chart Rendering
**Learning:** In React components rendering charts (like `pages/Dashboard.tsx`'s `revenueChartData`), iterating over a date range (e.g., 7 days) and running a `.filter().reduce()` on the entire dataset inside each iteration results in an O(D * N) time complexity bottleneck.
**Action:** When a component maps a large dataset against an array of dates, pre-index the dataset into a Map keyed by date string (O(N) operation) outside of the loop, reducing the complexity to O(N + D) and saving redundant dataset traversals.
