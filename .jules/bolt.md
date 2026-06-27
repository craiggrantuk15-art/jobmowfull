
## 2024-06-27 - Consolidate useMemo filters and avoid inline sorting
**Learning:** In React, applying `.sort()` or multiple `.filter()` methods directly inside JSX or in multiple `useMemo` hooks over the same list degrades performance, creates intermediate arrays, and in the case of `.sort()`, mutates the array in-place triggering expensive operations and bugs.
**Action:** Always consolidate multiple array passes (O(3N)) into a single `for...of` loop within a `useMemo` hook (O(N)), and perform any sorting operations securely within the `useMemo` rather than directly in the render function.
