## 2025-02-28 - Optimize Invoices.tsx O(N) filtering

**Learning:** Multiple chained `.filter` and `.reduce` methods on large arrays can be significantly slower than a single pass `for...of` loop inside a `useMemo` block. Also found that `toLowerCase()` calculations on every loop are expensive and should be hoisted.
**Action:** Replaced chained array methods with a single-pass loop inside `useMemo` for O(N) time complexity, while computing aggregate statistics (e.g. `totalOutstanding`, `unpaidCount`) inside the same pass.
