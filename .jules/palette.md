## 2024-05-18 - Accessibility on Interactive Cards
**Learning:** Interactive cards or components representing records (e.g. `pages/Customers.tsx`, `pages/Jobs.tsx`, `pages/Schedule.tsx`) are often rendered as `<div>` elements with an `onClick` handler. This makes them inaccessible via keyboard navigation.
**Action:** Always add `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (that fires on Enter and Space keys via `e.preventDefault()`), and appropriate focus-visible styles when implementing clickable `<div>` components.
