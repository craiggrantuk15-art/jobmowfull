## 2024-05-25 - Accessibility: Icon-only Buttons
**Learning:** Omission of `aria-label` attributes on icon-only buttons (e.g., calendar navigation using `ChevronLeft`/`ChevronRight`, or modal close buttons using `X`) is a common pattern across this codebase.
**Action:** Always explicitly define `aria-label` on icon-only buttons for screen reader support to ensure interactive elements are properly announced by assistive technologies.
