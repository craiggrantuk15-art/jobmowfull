## 2024-03-24 - Accessibility on Icon Buttons
**Learning:** React icon-only buttons (like modals closures, next/previous handlers) are frequently implemented without `aria-label` attributes across this project's component set, hindering screen reader users. The browser fallbacks are insufficient when there is no text content.
**Action:** Always add descriptive `aria-label` tags to elements like `<button><X /></button>`, `<button><ChevronLeft /></button>`, or `<button><Trash2 /></button>` where no textual children are provided.
