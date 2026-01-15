
from playwright.sync_api import sync_playwright, expect

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        # Grant clipboard permissions
        context = browser.new_context(permissions=["clipboard-read", "clipboard-write"])
        page = context.new_page()

        # Navigate to the app
        page.goto("http://localhost:3000")

        # Interact: Fill input
        input_area = page.get_by_label("Paste Resume Text")
        input_area.fill("John Doe (john.doe@example.com) - 555-123-4567")

        # Interact: Click Anonymize
        anonymize_btn = page.get_by_role("button", name="Anonymize Resume")
        anonymize_btn.click()

        # Interact: Click Copy
        copy_btn = page.locator("#copy-btn")
        expect(copy_btn).to_be_enabled()
        copy_btn.click()

        # Verify Feedback (Status Notification)
        toast = page.locator(".toast.success").filter(has_text="Copied to clipboard!")

        expect(toast).to_be_visible()

        # Verify Button Feedback
        expect(copy_btn).to_contain_text("Copied!")

        # Screenshot
        page.screenshot(path="verification/test_result.png")

        browser.close()

if __name__ == "__main__":
    run()
