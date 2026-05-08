## 2024-05-08 - Icon-Only Button Accessibility Pattern
**Learning:** Found multiple instances across different components (`Copilot.tsx`, `TeamSettings.tsx`) where action-oriented buttons containing only Lucide icons (like `X`, `Send`, `Trash2`) lacked `aria-label` attributes, rendering them invisible to screen readers.
**Action:** Always ensure that `<button>` elements containing only an icon component have a descriptive `aria-label` attribute explaining their function (e.g., `aria-label="Close"`, `aria-label="Remove item"`).
