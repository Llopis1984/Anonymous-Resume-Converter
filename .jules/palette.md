# Palette's Journal

## 2025-01-25 - Accessible Drag and Drop Zones

**Learning:** Custom drag-and-drop zones often rely on `div` elements that are inaccessible to keyboard users, or file inputs that are hidden without a proper focus strategy.
**Action:** Use a semantic `<label>` wrapping the hidden `<input type="file">`. Apply `:focus-within` styles to the label/container to ensure that when the hidden input receives focus via keyboard navigation, the container shows a visible focus ring. This makes the "Drop Zone" both clickable and keyboard-accessible.
