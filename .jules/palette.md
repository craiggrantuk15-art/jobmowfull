## 2024-07-25 - Financial Record Safeguard & A11y
**Learning:** Destructive actions on financial data (such as expenses or job costs) require explicit confirmation to avoid accidental data loss. Furthermore, icon-only buttons for these actions must have both `aria-label` and `title` attributes for full screen reader and visual tooltip accessibility.
**Action:** When adding or modifying delete actions in financial/cost tracking modules, immediately wrap them in a `window.confirm` dialog and ensure the triggering element is fully accessible.
