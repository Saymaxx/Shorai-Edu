## 2026-09-19 - Interactive Range Sliders & Toggle Buttons Accessibility
**Learning:** Custom range sliders and mobile toggle buttons without ARIA attributes (`aria-label`, `aria-valuetext`, `aria-expanded`) and focus indicators are inaccessible to screen readers and keyboard navigation users.
**Action:** Always include explicit `aria-label`, dynamic `aria-valuetext`, `aria-expanded`, and Tailwind `focus-visible:ring-2` on custom sliders and menu triggers.
