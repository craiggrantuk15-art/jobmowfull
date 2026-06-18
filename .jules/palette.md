## $(date +%Y-%m-%d) - Prevent Accidental Financial Record Deletion
**Learning:** Destructive actions like deleting financial records (expenses, job costs) on icon-only buttons need a confirmation step to prevent accidental data loss. Furthermore, such icon-only buttons require \`aria-label\` and \`title\` attributes to be accessible to screen readers and mouse users.
**Action:** When implementing delete buttons for critical data, always ensure a \`window.confirm\` (or custom modal) is present, and add appropriate \`aria-label\` and \`title\` attributes.
