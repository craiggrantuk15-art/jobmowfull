## 2026-06-02 - Missing aria-labels on Modal close buttons
**Learning:** Found a recurring pattern in the app's components (`components/InvoiceModal.tsx` and `components/UserProfileModal.tsx`) where `X` icon buttons used for closing modals were missing `aria-label` attributes, making them inaccessible to screen readers. Similarly, icon-only buttons for actions like printing lacked labels.
**Action:** Always explicitly define `aria-label` on icon-only buttons like `<X />` or `<Printer />` across all modal and dialog components.
