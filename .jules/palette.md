# Palette's Journal

## 2026-02-03 - Accessible Drag-and-Drop
**Learning:** Preventing flickering in drag-and-drop zones requires checking `event.relatedTarget` in the `dragleave` handler to ensure the event isn't bubbling from a child element.
**Action:** Always wrap `classList.remove` in a check: `if (!container.contains(e.relatedTarget))`.
