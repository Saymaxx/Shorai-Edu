## 2025-05-18 - Accessibility on Interactive Range Inputs in Dark Theme UI
**Learning:** Native `<input type="range">` elements styled with custom Tailwind background and accent colors often lack keyboard focus indicators and ARIA value descriptions, making them difficult to navigate for keyboard and screen reader users in dark mode interfaces.
**Action:** Always provide explicit `aria-label`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, `aria-valuetext`, and `focus-visible:ring-2` focus indicator styles when implementing custom HTML range inputs.
