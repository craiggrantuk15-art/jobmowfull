
## 2024-04-26 - Single-Pass Job Context Calculation
**Learning:** React Context functions that derive multiple aggregate stats from large context arrays (like jobs, expenses, etc.) can become huge performance bottlenecks if relying on standard chained array operations like `.filter().reduce()`. In `JobContext.tsx`, `getJobStats()` iterated over the large `jobs` array 8 times causing main-thread stuttering during updates.
**Action:** Always combine array operations into a single-pass loop (like a `for...of` loop) when creating multiple summary metrics from identical large datasets, especially within useMemo or context providers where the updates can affect the entire component tree.
