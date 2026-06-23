## 2024-05-18 - Single Pass Array Iteration for Performance
**Learning:** Multiple chained `.filter()` and `.reduce()` operations, especially those calculating lengths directly inside the render block (e.g., `{completedJobs.filter(...).length}`), create significant overhead (O(kN) complexity + continuous recalculation on render).
**Action:** Always consolidate complex array aggregations and filtering into a single `for...of` loop encapsulated within a `useMemo` hook to achieve O(N) performance and prevent unnecessary React re-renders.
