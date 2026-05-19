## 2024-05-19 - Added ARIA labels to icon-only buttons
**Learning:** A common accessibility anti-pattern in the codebase is the omission of `aria-label` attributes on icon-only buttons (e.g., modal close buttons using the `X` icon, or calendar navigation using `ChevronLeft`/`ChevronRight` from `lucide-react`).
**Action:** Always explicitly define `aria-label` on these elements for screen reader support.
