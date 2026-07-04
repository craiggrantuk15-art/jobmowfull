## 2024-07-04 - Prevent Accidental Financial Data Loss
**Learning:** Destructive actions on financial records (like expenses or job costs) need explicit confirmation to prevent accidental data loss. Missing `aria-label` and `title` on icon-only buttons (like Trash or Copy) impairs accessibility for screen readers and mouse users.
**Action:** Always include a confirmation step (e.g., `window.confirm`) for deleting critical data like expenses or costs. Always add both `aria-label` and `title` to icon-only buttons for full accessibility.
