## 2024-05-07 - Hover-revealed Elements Need Focus States
**Learning:** Elements that are only visible on hover (e.g., `opacity-0 group-hover:opacity-100`) are invisible to keyboard users who navigate via Tab. If they receive focus, they remain transparent.
**Action:** Always pair `opacity-0 group-hover:opacity-100` with keyboard focus visibility classes like `focus:opacity-100 focus-visible:ring-2 focus-visible:ring-indigo-500 focus:outline-none` so they become visible when focused via keyboard navigation.
