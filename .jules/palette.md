## 2025-01-31 - Accessible Drag-and-Drop Zones

**Learning:** To create a truly accessible drag-and-drop zone that works for both mouse (click anywhere) and keyboard (focus states), the `<label>` element must fully cover the drop area. Simply placing a label inside a container leaves dead zones.
**Action:** Always structure drop zones so the `<label>` is the flex container or absolute overlay, ensuring the entire visual area is interactive and triggers the file picker.
