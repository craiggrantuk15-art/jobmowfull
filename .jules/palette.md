## 2024-05-30 - Keyboard Navigation for Hover-Revealed Actions
**Learning:** Icon-only buttons revealed only on hover (`opacity-0 group-hover:opacity-100`) become functionally invisible and unusable for keyboard-only or screen-reader users, creating a critical accessibility gap.
**Action:** Always pair `opacity-0 group-hover:opacity-100` with `focus:opacity-100 focus-visible:ring-2 focus:outline-none` so that the interactive element is correctly revealed and focused when navigated via keyboard. Additionally, ensure `aria-label` is present for screen readers.
