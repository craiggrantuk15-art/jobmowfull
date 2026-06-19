## 2026-06-19 - O(N*M) lookup optimized to O(N+M) with pre-indexed Maps
**Learning:** Nested loops across large arrays during renders (like filtering all jobs for each customer inside useMemo) scale poorly (O(N*M)) and block the main thread.
**Action:** Use pre-indexed Maps to group or associate related data prior to the nested map/filter logic. When multiple Maps match properties, always use a `Set` to explicitly deduplicate the combined results before processing further to prevent data duplication and loss.
