from playwright.sync_api import sync_playwright, expect
import time
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.goto("http://localhost:3000")

        # Verify initial state
        expect(page).to_have_title("Anonymous Resume Converter")
        expect(page.get_by_role("heading", name="Anonymous Resume Converter", level=1)).to_be_visible()

        # Create dummy pdf if not exists (absolute path needed for set_input_files usually?)
        # Playwright resolves relative to cwd.

        # Upload file
        page.set_input_files("#resume-file", "verification/dummy.pdf")

        # Click button
        btn = page.get_by_role("button", name="Anonymize Resume")
        btn.click()

        # Check loading state
        # The button text changes to "Converting..."
        btn_loading = page.locator("#convert-btn")
        expect(btn_loading).to_contain_text("Converting...")
        expect(btn_loading).to_be_disabled()

        # Screenshot the loading state
        page.screenshot(path="verification/loading_state.png")
        print("Captured loading state")

        # Wait for success (2 seconds)
        status = page.locator("#status-message")
        expect(status).to_have_text("Resume successfully anonymized! Downloading...", timeout=5000)
        expect(status).to_have_class("text-success")

        # Check button reset
        expect(btn).to_contain_text("Anonymize Resume")
        expect(btn).to_be_enabled()

        # Screenshot success state
        page.screenshot(path="verification/success_state.png")
        print("Captured success state")

        browser.close()

if __name__ == "__main__":
    run()
