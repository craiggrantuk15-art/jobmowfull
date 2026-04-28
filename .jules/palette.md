## 2026-04-28 - Focus states on hover-revealed elements
**Learning:** When using hover-revealed elements (e.g., `opacity-0 group-hover:opacity-100`), they can become inaccessible to keyboard users because they remain invisible during tab navigation.
**Action:** Always pair hover-revealed utility classes with focus visibility classes (e.g., `focus:opacity-100 focus-visible:ring-2 focus:outline-none`) to ensure they are discoverable and usable via keyboard.
