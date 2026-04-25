
## 2024-05-19 - Duplicate Close/Destructive Icons
**Learning:** Using the same icon (like `X`) for different actions (e.g., "Clear History" vs "Close Modal") placed side-by-side creates a confusing user experience where it's ambiguous which button does what without reading hover titles.
**Action:** Always ensure distinct visual icons are used for different actions, especially destructive vs dismissal actions. For example, use `Trash` or `Trash2` for clearing/deleting, and reserve `X` strictly for closing or dismissing UI elements. Add `aria-label` to all icon-only buttons for accessibility.
