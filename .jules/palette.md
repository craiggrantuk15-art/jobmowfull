## 2024-06-04 - Missing ARIA Labels on Icon Buttons
**Learning:** Across the JobMow application's components and pages, many interactive icon-only buttons (like `X` for closing modals or `ChevronLeft`/`ChevronRight` for navigation) omit the `aria-label` attribute. This makes them inaccessible to screen reader users, who will just hear "button" without context.
**Action:** Always verify that buttons containing only icons (`lucide-react` components) have descriptive, action-oriented `aria-label`s, such as "Close invoice" or "Next Month".
