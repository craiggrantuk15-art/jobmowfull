## 2024-05-18 - Missing ARIA Labels on Icon-only Buttons
**Learning:** A common pattern across the codebase is using Lucide icons (like `X`, `ChevronLeft`, `ChevronRight`) inside `<button>` elements without explicit text or `aria-label` attributes. This breaks accessibility for screen-reader users, who rely on `aria-label` to interpret the action of visually-inferred buttons.
**Action:** When working on UI enhancements, strictly verify that any icon-only button contains an `aria-label` describing the action explicitly. Ensure we don't accidentally leave these out on new components.
