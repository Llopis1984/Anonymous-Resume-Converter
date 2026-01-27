## 2025-02-20 - Accessible Custom File Inputs
**Learning:** Custom file inputs (hiding the native input) often break keyboard accessibility because the visible label doesn't receive focus styles by default.
**Action:** Always use the `:focus-within` pseudo-class on the container wrapping the label and hidden input to ensure the focus state is clearly visible when navigating via keyboard.
