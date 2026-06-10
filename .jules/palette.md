## 2024-03-24 - Interactive Customer Card Accessibility
**Learning:** The customer card in `pages/Customers.tsx` is completely interactive via `onClick`, but lacks semantic meaning and keyboard accessibility natively.
**Action:** Always add `role="button"`, `tabIndex={0}`, `onKeyDown` handlers mapping to 'Enter' and 'Space' with `e.preventDefault()`, and `focus-visible` utility classes for any div used as an interactive card element.
