## 2024-05-24 - Add ARIA Labels to lucide-react icon-only buttons
**Learning:** A common accessibility anti-pattern in the codebase is the omission of `aria-label` attributes on icon-only buttons (e.g., modal close buttons using the `X` icon, or calendar navigation using `ChevronLeft`/`ChevronRight` from `lucide-react`). Screen readers announce these as blank or unlabelled buttons.
**Action:** Always explicitly define `aria-label` on elements that contain only icons and no textual content to ensure full screen reader support.
