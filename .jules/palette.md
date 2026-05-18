## 2024-05-18 - Added ARIA labels to icon-only buttons
**Learning:** Found several icon-only buttons throughout the app missing `aria-label`s, which is an accessibility issue for screen readers. It's a common pattern in this design system to use buttons with only an icon from `lucide-react` (like `X`, `ChevronLeft`, `ChevronRight`).
**Action:** Always verify that buttons containing only an icon have an explicit `aria-label` attribute describing their action (e.g., "Close modal", "Next month").
