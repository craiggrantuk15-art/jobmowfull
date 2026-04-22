## 2024-05-14 - Performance Bottlenecks found
**Learning:** Found several places where the full `jobs` array was being mapped or filtered without `useMemo`, causing unnecessary re-renders when other state changes.
**Action:** Always check React Developer Tools or review code to ensure large array processing, especially filters and maps, use `useMemo`.
