## 2025-01-22 - Loading State Verification
**Learning:** When verifying dynamic loading states with Playwright, avoid using `get_by_role(name=...)` if the button text changes (e.g., "Submit" -> "Processing..."). This causes stale element or locator mismatch errors.
**Action:** Use stable attributes like ID or class for elements with dynamic content during state transitions.
