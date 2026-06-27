## 2024-06-27 - Accessibility Enhancement for Icon Buttons
**Learning:** Destructive actions and icon-only buttons across multiple components (e.g., TeamSettings, AdminServices, AdminHelpCenter) lacked `aria-label` and `title` attributes, severely impacting screen reader usability and mouse hover context.
**Action:** Always verify that every icon-only `<button>` includes both `aria-label` (for screen readers) and `title` (for tooltips) attributes, especially for destructive actions like delete or remove.
