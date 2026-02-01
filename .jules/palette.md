## 2026-02-01 - Accessible Custom Drag & Drop Zones
**Learning:** Custom file inputs (hiding the native input) break keyboard accessibility unless the container uses `:focus-within` to show a focus ring when the hidden input is focused. Also, `dragleave` events bubble from child elements (like the label text), causing flickering of the "drag-over" state.
**Action:** Always add `.container:focus-within` styles matching the focus ring variable. In `dragleave` handlers, check `!element.contains(event.relatedTarget)` before removing visual feedback classes.
