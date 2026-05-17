## 2024-05-17 - Missing ARIA labels on Icon-only Modals and Calendar Navigations
**Learning:** In the `pages/Jobs.tsx` and `pages/Schedule.tsx` components, icon-only buttons used for navigation (`ChevronLeft`, `ChevronRight`) and modal closing (`X`, `XCircle`) consistently lacked `aria-label` attributes, making them inaccessible to screen readers.
**Action:** Always add descriptive `aria-label`s to interactive elements that lack visible text, particularly when using generic `lucide-react` icons for critical interactions.
