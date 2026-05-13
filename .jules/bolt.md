## 2026-05-13 - Date Mapping in Calendars
**Learning:** When pre-indexing jobs by dates (scheduled and completed) into a Map for O(1) calendar lookups, using `if...else if` hides jobs that were completed on a different date than they were scheduled. They must be added to all applicable dates using a Set of unique date strings.
**Action:** Always extract and add all relevant dates to a Set first, then iterate over the Set to populate the Map, ensuring jobs appear on all correct calendar days.
