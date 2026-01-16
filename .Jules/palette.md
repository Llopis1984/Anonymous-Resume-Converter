## 2024-05-22 - Initial Setup

**Learning:** Starting from zero allows for perfect semantic HTML structure, avoiding the technical debt of fixing div-soups later.
**Action:** Always start with semantic landmarks (`<main>`, `<header>`, `<nav>`) before adding any content.

## 2026-01-16 - Spinner Animation & Reduced Motion
**Learning:** Completely removing animation for `prefers-reduced-motion` on a spinner can look broken (frozen).
**Action:** Slow down the animation duration (e.g., 1.5s) instead of setting it to `none` to maintain feedback while respecting user preference.
