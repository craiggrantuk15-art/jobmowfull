## 2025-03-05 - Optimize Calendar Rendering with Hash Maps
**Learning:** Rendering calendar components by filtering an array of jobs for every day (O(Days * N) complexity) causes unnecessary layout shifts and thread blocking on the frontend when dataset sizes increase.
**Action:** Use a pre-indexed JavaScript `Map` inside a `useMemo` block to store arrays of jobs clustered by date string. This reduces rendering lookups from O(Days * N) to O(1) per day lookup, significantly decreasing UI lockup during large state changes.
