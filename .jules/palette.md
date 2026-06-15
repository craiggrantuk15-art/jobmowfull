## 2024-06-15 - Interactive Card Accessibility Pattern
**Learning:** Interactive card components in this application frequently use `onClick` handlers directly on `div` elements without proper semantic roles, making them inaccessible via keyboard. This prevents screen reader users and keyboard-only users from accessing details.
**Action:** Always add `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (listening for 'Enter' and 'Space'), and `focus-visible` styles when attaching `onClick` behavior to non-interactive elements like `div` cards.
