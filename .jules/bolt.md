
## 2026-06-02 - Consolidating Global State Derivations in React Context
**Learning:** In React applications that rely heavily on a global Context provider (like `JobContext.tsx` in this app), performing multiple sequential array passes (e.g., using 8 separate `.filter()` and `.reduce()` operations) inside a `useMemo` block to derive application-wide statistics is a major performance bottleneck. Because Context state updates cause widespread re-renders, the O(KN) time complexity can severely degrade app performance as the main array (e.g., `jobs`) scales up.
**Action:** Always scan Context providers for chained array operations used to derive aggregated state, and refactor them into a single-pass `for...of` loop (O(N)).
