## 2024-05-03 - Accessible Hover Actions in Team Settings
**Learning:** Hover-revealed elements (like `opacity-0 group-hover:opacity-100`) become undiscoverable and unusable for keyboard-only or screen reader users if they don't receive focus styles and ARIA labels.
**Action:** Always pair `opacity-0 group-hover:opacity-100` classes with keyboard focus visibility classes (`focus:opacity-100 focus-visible:ring-2 focus:outline-none`) and provide an `aria-label` when the action is an icon-only button to ensure full accessibility.
