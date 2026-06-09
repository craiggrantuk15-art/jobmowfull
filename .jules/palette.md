## 2024-05-15 - Interactive Card Accessibility Pattern
**Learning:** Common pattern in this application is using `div` elements with `onClick` handlers for interactive cards (e.g., job items, customer cards). These lack keyboard accessibility by default.
**Action:** When creating or updating interactive cards, always ensure they are fully accessible by adding `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (supporting 'Enter' and 'Space' keys using `e.preventDefault()`), and `focus-visible` utility classes for proper focus states.
