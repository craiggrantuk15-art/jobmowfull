## 2025-03-05 - Combine Array Iterations in React useMemo

**Learning:** When calculating complex derived state or metrics from large data sets inside `useMemo`, chaining multiple array prototype methods like `.filter()`, `.map()`, or `.reduce()` creates O(N) operations *for each chain step*. In a data-heavy application, reducing an 8-chain array traversal into a single-pass `for...of` loop significantly reduces execution time and garbage collection overhead during renders.

**Action:** Whenever generating aggregate stats or transforming datasets involving > 2 passes over the exact same array, refactor into a single `for...of` or `reduce` loop to gather all necessary data points at once.