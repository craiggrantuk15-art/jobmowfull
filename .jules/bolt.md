## 2024-05-05 - Optimize O(N*M) nested loops in useMemo
**Learning:** Found a severe performance bottleneck where jobs were linearly filtered for every single customer inside a `useMemo` block, causing O(N*M) complexity on large datasets. This resulted in significant lag during rendering.
**Action:** When computing aggregations between multiple data lists in React, ALWAYS use pre-indexed hash maps (like `Map`) before looping. This transforms O(N*M) lookups into O(N+M) complexity, keeping component renders fast.
