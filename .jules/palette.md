## 2024-05-24 - Missing ARIA Labels on Icon-only Buttons
**Learning:** Found multiple icon-only buttons (using ArrowRight, ChevronLeft, ArrowUpRight) without accessible names across the application. This makes them invisible/unusable for screen readers. The issue is widespread across pages like Jobs, Schedule, Dashboard, Customers, and ClientPortal.
**Action:** Always add descriptive `aria-label` attributes to button elements that only contain icons (like X, Chevron, Arrow) to ensure full accessibility and clear communication of the action to assistive technologies.
