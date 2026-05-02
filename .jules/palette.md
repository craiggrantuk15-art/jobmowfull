## 2026-05-02 - Adding accessibility to hover-revealed icon buttons
**Learning:** Hover-revealed icon-only buttons (like delete icons in lists using `opacity-0 group-hover:opacity-100`) become invisible and unusable for keyboard navigators if focus states and `aria-label`s aren't applied.
**Action:** Always pair hover opacity utility classes with `focus:opacity-100 focus-visible:ring-2 focus:outline-none` and ensure an `aria-label` is present.
