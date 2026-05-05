## 2024-XX-XX - Keyboard Accessibility for Hover-Revealed Buttons
**Learning:** Icon-only buttons revealed via hover (`opacity-0 group-hover:opacity-100`) are completely inaccessible to keyboard users unless explicitly paired with focus visibility classes.
**Action:** Always add focus visibility classes (`focus:opacity-100 focus-visible:ring-2 focus:outline-none`) to hover-revealed elements and ensure icon-only buttons have descriptive `aria-label` attributes.
