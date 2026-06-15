
## 2024-06-15 - Consolidate loop passes in Invoices.tsx
**Learning:** Multiple array methods chained on list operations `.filter().reduce()` when combined with inline JSX filters `.filter().length` causes redundant passes over job entries.
**Action:** Consolidate array iterations to a single pass `for...of` loop inside a `useMemo` returning all counts and filtered values together.
