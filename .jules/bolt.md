## 2024-07-05 - Consolidate UseMemo Array Mapping Loops
**Learning:** Three separate `useMemo` hooks running array `.filter` over a dataset (O(3N) time complexity) coupled with an expensive inline `.sort` inside a JSX render loop trigger expensive recalculations on every render.
**Action:** Consolidate array pass filtering into a single `useMemo` block with a single O(N) `for...of` loop and execute the sorting operation within the `useMemo` hook to ensure the cost is only incurred when data actually changes.
