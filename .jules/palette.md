## 2024-06-29 - Initial palette memory creation
**Learning:** Document critical UX/a11y learnings here.
**Action:** Apply these next time when dealing with UX issues.
## 2024-06-29 - Interactive Cards Accessibility
**Learning:** Interactive card elements used as buttons (e.g., using `onClick` on a `div`) need full keyboard support. Without `role="button"`, `tabIndex={0}`, and `onKeyDown` handlers for Enter/Space, these cards are completely inaccessible to keyboard users and screen readers.
**Action:** When finding `onClick` handlers on non-semantic interactive elements like cards or rows, ensure they have `role="button"`, `tabIndex={0}`, an `onKeyDown` handler (with `e.preventDefault()` to prevent scrolling on Space), and `focus-visible` styling for keyboard focus visibility.
