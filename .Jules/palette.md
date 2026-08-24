## 2025-05-18 - Skip Link & Mobile Nav Keyboard Accessibility
**Learning:** In Next.js App Router applications with fixed navigation headers, keyboard users require a visible focusable Skip to Content anchor targeting `<main id="main-content">` and mobile drawer escape key listener to navigate pages efficiently without tabbing through 9+ header links.
**Action:** Ensure every page `<main>` tag includes `id="main-content"` and mobile navigation overlays implement Escape key listeners and ARIA expanded/controls attributes.
