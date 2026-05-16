## 2024-05-18 - Single Pass Stats Calculation in JobContext
**Learning:** Re-iterating over large arrays multiple times with `.filter()` and `.reduce()` inside `useMemo` hooks can cause significant CPU overhead, especially as datasets grow.
**Action:** When computing multiple derived statistics from a single array of objects, replace chained higher-order array functions with a single `for...of` loop to calculate all metrics in one O(n) pass.
