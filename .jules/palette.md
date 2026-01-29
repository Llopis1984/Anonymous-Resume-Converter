# Palette's Journal

## 2026-01-29 - Accessible Drag & Drop Zones
**Learning:** `dragleave` fires when entering child elements, causing flickering.
**Action:** Check `!element.contains(event.relatedTarget)` in `dragleave` handler before removing visual states.

## 2026-01-29 - File Input Accessibility
**Learning:** Visually hidden inputs make keyboard navigation invisible.
**Action:** Use `:focus-within` on the parent container (e.g., `.drop-zone:focus-within`) to replicate focus rings.
