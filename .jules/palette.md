## 2024-05-21 - Icon-Only Button ARIA Labels
**Learning:** A common anti-pattern in the codebase is using `lucide-react` icons inside `<button>` elements without providing an `aria-label`. This makes these actions (like next/prev calendar navigation, or removing a team member) invisible or confusing to screen reader users.
**Action:** When adding new interactive icons or modifying existing components with icon-only buttons, always check for and include a descriptive `aria-label` attribute on the wrapping `<button>` element.
