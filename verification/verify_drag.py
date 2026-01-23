from playwright.sync_api import sync_playwright
import os

def run():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Load local file
        cwd = os.getcwd()
        page.goto(f"file://{cwd}/index.html")

        # Trigger event via JS to simulate drag enter
        page.evaluate("""
            const input = document.getElementById('resume-upload');
            const event = new DragEvent('dragenter', {
                bubbles: true,
                cancelable: true,
            });
            input.dispatchEvent(event);
        """)

        # Wait a bit for styles to apply
        page.wait_for_timeout(100)

        # Take screenshot
        screenshot_path = "verification/drag_active.png"
        page.screenshot(path=screenshot_path)
        print(f"Screenshot saved to {screenshot_path}")

        browser.close()

if __name__ == "__main__":
    run()
