
## 2024-06-21 - Map Aggregation Pattern for Timeseries Data
**Learning:** Nested array operations like `.filter(...).reduce(...)` within a time-based loop (e.g. iterating over 7 days) result in O(D*N) performance, unnecessarily iterating over the full dataset repeatedly.
**Action:** Replace nested loops by pre-indexing or aggregating data into a `Map` in a single O(N) pass, then generate the timeseries data in an O(D) loop querying the Map. This reduces the time complexity from O(D*N) to O(D+N).
