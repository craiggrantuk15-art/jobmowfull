## 2026-07-08 - Add Confirmation Dialog for Destructive Action & Improve Accessibility
**Learning:** Destructive actions like removing members or canceling invitations lack confirmation steps, which can lead to accidental data loss. Furthermore, icon-only buttons need `aria-label` and `title` for better screen reader accessibility and user tooltips.
**Action:** Always wrap destructive actions in a confirmation dialog (e.g., `window.confirm`). When using icon-only buttons, ensure they have descriptive `aria-label` and `title` attributes.
