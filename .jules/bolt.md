## 2025-03-01 - Chained Array Operations Causing Keystroke Lag

**Learning:** Chaining multiple `.filter()` and `.reduce()` operations on a large context array (like `jobs`) without memoization recalculates on every render. If an input component (like a search bar) triggers state updates, this chaining forces O(N*M) iterations per keystroke, causing noticeable UI lag.

**Action:** Replace chained `.filter()` and `.reduce()` array calls with a single `for...of` loop wrapped in a `useMemo` block to compute multiple metrics simultaneously in a single O(N) pass.
