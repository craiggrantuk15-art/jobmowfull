## 2024-07-03 - Optimize allCustomers useMemo O(N*M) bottleneck
**Learning:** In `pages/Customers.tsx`, an O(N*M) performance bottleneck existed in the `allCustomers` useMemo hook because it was filtering the `jobs` array inside a `.map()` loop over the `customers` array.
**Action:** Resolved by pre-indexing the `jobs` array into `Map`s (keyed by customer ID and a composite key) outside the `.map()` loop, then performing O(1) lookups inside the loop, effectively reducing the time complexity to O(N + M). This avoids nested array iterations and prevents expensive recalculations on every render.
