## 2026-05-16 - Widespread Missing ARIA Labels on Modals/Actions
**Learning:** A common recurring anti-pattern across the codebase is using icon-only buttons (`<X />`, `<Trash2 />`, `<Send />`, etc.) for closing modals, clearing history, and other secondary actions without providing an accessible name. This makes these actions invisible or confusing to screen reader users.
**Action:** Always verify that `aria-label` is present on any `<button>` element where the content is exclusively an icon component from `lucide-react`.
