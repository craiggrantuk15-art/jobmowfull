## 2026-06-09 - Context Array Chaining Anti-pattern
**Learning:** Multiple O(N) array passes (like `.filter()` and `.reduce()`) within a `useMemo` block inside a global React Context provider (e.g., `JobContext.tsx`) can severely degrade performance by amplifying render times across the application.
**Action:** Consolidate multiple chained array iterations into a single O(N) `for...of` loop to calculate all required statistics in one pass, protecting the critical render path.

## 2026-06-09 - String Filtering Micro-optimization Trap
**Learning:** Replacing a declarative `.filter()` array method containing multiple chained `.toLowerCase().includes()` checks with an imperative `for` loop (in an attempt to short-circuit earlier) provides zero measurable performance gain and violates the readable code constraint. The string allocation in `.toLowerCase()` is the actual bottleneck, not the iteration method.
**Action:** Avoid replacing readable `.filter()` statements with imperative loops solely for string matching short-circuits. Focus on structural optimizations like reducing the number of passes over the dataset.
