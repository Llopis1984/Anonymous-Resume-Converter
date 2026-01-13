# Palette's Journal - Critical UX/A11y Learnings

Format: `## YYYY-MM-DD - [Title]`
**Learning:** [UX/a11y insight]
**Action:** [How to apply next time]

## 2024-05-22 - Inline Status Feedback
**Learning:** Using `role="status"` with `aria-live="polite"` provides immediate, accessible feedback for async operations without interrupting the user flow like alerts do.
**Action:** Always prefer inline status containers over `window.alert()` for form submission feedback.
