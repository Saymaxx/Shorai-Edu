## 2025-02-18 - Skip to Main Content Link Pattern
**Learning:** In Next.js App Router applications with fixed navigation headers, adding a skip link at the top of `RootLayout` (`layout.tsx`) targeting `<main id="main-content">` ensures full keyboard and screen reader accessibility across all pages. Ensure child pages use `<div>` instead of nested `<main>` tags.
**Action:** Always wrap `children` in `layout.tsx` with `<main id="main-content">` and include a focusable `sr-only focus:not-sr-only` link pointing to `#main-content`.
