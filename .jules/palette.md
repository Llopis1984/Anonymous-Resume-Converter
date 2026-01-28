## 2026-01-28 - Drag & Drop Flicker Fix
**Learning:** Naive `dragleave` handlers cause flickering when hovering over child elements because events bubble.
**Action:** Use `element.contains(event.relatedTarget)` in the `dragleave` handler to ignore events when entering a child element.
