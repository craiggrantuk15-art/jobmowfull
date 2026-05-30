## 2024-05-30 - Missing ARIA Labels on Icon Buttons Pattern
**Learning:** Omission of `aria-label` attributes on icon-only buttons (e.g., `ChevronLeft`, `ChevronRight`, `X` from lucide-react) is a prevalent pattern across multiple components (Schedule, Layout, Modals) in this application.
**Action:** Always verify icon-only buttons have explicitly defined `aria-label` attributes to ensure they are properly announced by screen readers.
