## 2024-06-16 - O(N*M) Nested Array Loop Bottleneck in React Render
**Learning:** Using an array `.filter()` inside an array `.map()` in a `useMemo` block creates a severe O(N*M) time complexity bottleneck. In `pages/Customers.tsx`, calculating `customerJobs` for every customer by scanning the entire `jobs` array caused significant main-thread delays as datasets grew.
**Action:** Always pre-index the inner array (e.g., `jobs`) into a JavaScript `Map` before the mapping loop. This reduces the complexity to O(N+M) and protects the critical render path.
