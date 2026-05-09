## 2025-03-08 - Combine multiple array iterations in React useMemo

**Learning:** When dealing with large state arrays in React (like `jobs`), chaining multiple `.filter().length` and `.reduce()` calls inside a `useMemo` block introduces O(k*N) iteration overhead (where k is the number of passes).
**Action:** Always combine these multiple passes into a single `for...of` loop O(N). This computes all needed metrics (e.g. pending, scheduled, completed counts, plus aggregates like revenue and unpaid amounts) simultaneously, reducing render bottlenecks.
