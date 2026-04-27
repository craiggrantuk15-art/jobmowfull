## 2024-05-18 - Making hover-revealed actions accessible
**Learning:** Actions that are visually hidden until hovered (using classes like `opacity-0 group-hover:opacity-100`) are invisible to keyboard users who navigate via `Tab`.
**Action:** Always pair `opacity-0 group-hover:opacity-100` with `focus:opacity-100` and ensure proper focus rings (e.g., `focus-visible:ring-2 focus:outline-none`) are applied so the action becomes visible when it receives keyboard focus.
