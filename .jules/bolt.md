## 2024-05-24 - Single Pass Job Stats Optimization
**Learning:** Found an anti-pattern in `JobContext.tsx` where an array (`jobs`) was iterated 7-8 separate times via chained `.filter()` and `.reduce()` inside a single `useMemo` calculation (`jobStats`). This led to an O(n*8) performance issue when rendering.
**Action:** Always combine multiple array passes into a single pass (`for...of`) when aggregating metrics for a dataset that could grow large over time.
