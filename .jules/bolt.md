## 2024-05-14 - Optimize redundant array filtering in React Components
**Learning:** Found an instance in `pages/HelpArticle.tsx` where `.filter()` was being called multiple times inline within the JSX render block on an unbounded array (`allArticles`). This forces O(N) recalculations of identical arrays every time the component re-renders.
**Action:** Always extract invariant array filtering operations into `useMemo` hooks before the return statement, and use the memoized arrays within the JSX to prevent unnecessary processing cycles during rendering.
