## 2024-06-28 - Optimizing O(C*J) nested loop by pre-indexing
**Learning:** When aggregating nested one-to-many relationships in React `useMemo` hooks (like calculating customer total spent from a massive jobs array), placing a `.filter()` loop inside a `.map()` loop creates an O(N*M) bottleneck that blocks the main thread during render.
**Action:** Pre-index the many-side array into a `Map` keyed by relationship ID outside the `.map()` loop, turning nested O(N) operations into O(1) lookups.
