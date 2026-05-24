## 2024-05-23 - Missing Aria Labels on Icon Buttons
**Learning:** The application heavily relies on `lucide-react` icons inside button elements without text for UI actions (close modals, navigate calendars, view details). This is an accessibility anti-pattern that makes navigation very difficult for screen readers.
**Action:** Add explicit `aria-label` attributes to these icon-only buttons (`<X>`, `<ChevronLeft>`, `<ChevronRight>`, `<ArrowUpRight>`) to ensure semantic meaning is conveyed to assistive technologies.
