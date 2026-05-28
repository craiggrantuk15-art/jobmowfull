## 2024-05-28 - Icon-Only Button ARIA Labels
**Learning:** Icon-only buttons (like those with `ChevronLeft`, `ChevronRight`, `XCircle`, `X`, and `Send` icons) throughout the app frequently omit `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always verify that every icon-only button includes a descriptive `aria-label` attribute (e.g., `aria-label="Previous month"`, `aria-label="Send message"`) to ensure the action is announced correctly by assistive technologies.
