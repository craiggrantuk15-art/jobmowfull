## 2024-05-27 - Icon-only buttons consistently lack ARIA labels
**Learning:** Across the entire application (modals, pagination, widgets, copilot), icon-only `<button>` elements (using Lucide icons like `X`, `ChevronLeft`, `Printer`) consistently lack `aria-label` attributes, relying on visual context or sometimes `title` attributes, which are insufficient for screen readers.
**Action:** Always proactively scan for `<button><Icon /></button>` patterns without accompanying text when making UX improvements, and explicitly define `aria-label`s to ensure robust accessibility.
