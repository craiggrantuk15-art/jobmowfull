## 2026-05-24 - Single-Pass Loop Optimization
**Learning:** Chained array methods like \`.filter().reduce()\` or multiple \`.filter()\` operations on the same dataset create redundant O(N) passes, drastically slowing down rendering performance for larger datasets.
**Action:** When performing multiple aggregations or filters on the same dataset, consolidate them into a single-pass \`for...of\` loop wrapped in \`useMemo\` to compute all derived data simultaneously in O(N) time.
