## 2026-06-13 - Add keyboard support to interactive cards in Schedule
**Learning:** Interactive job card `div` elements in `pages/Schedule.tsx` used `onClick` without semantic roles or keyboard events, preventing keyboard and screen reader access.
**Action:** Replaced `onClick`-only `div`s with accessible elements by adding `role="button"`, `tabIndex={0}`, `onKeyDown` handlers mapping 'Enter' and 'Space' to the click action via `e.preventDefault()`, and `focus-visible` utility classes for visual focus indication.
