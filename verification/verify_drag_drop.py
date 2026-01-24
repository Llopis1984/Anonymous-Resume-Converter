import time
from playwright.sync_api import sync_playwright

def verify_drag_drop():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()

        # Load via localhost
        page.goto("http://localhost:8000/index.html")

        # Wait for script to potentially attach listeners
        page.wait_for_timeout(1000)

        # Verify initial state
        assert page.is_visible("#drop-zone")
        print("Drop zone is visible.")

        # Simulate Drag Enter and Over
        page.evaluate("""
            const dropZone = document.getElementById('drop-zone');
            const dataTransfer = new DataTransfer();
            const file = new File(['dummy content'], 'test-resume.pdf', { type: 'application/pdf' });
            dataTransfer.items.add(file);

            const eventEnter = new DragEvent('dragenter', {
                bubbles: true,
                cancelable: true,
                dataTransfer: dataTransfer
            });
            dropZone.dispatchEvent(eventEnter);

            const eventOver = new DragEvent('dragover', {
                bubbles: true,
                cancelable: true,
                dataTransfer: dataTransfer
            });
            dropZone.dispatchEvent(eventOver);
        """)

        # Check for drag-over class
        is_drag_over = page.evaluate("document.getElementById('drop-zone').classList.contains('drag-over')")
        if is_drag_over:
            print("Visual feedback (drag-over class) confirmed.")
        else:
            print("Visual feedback FAILED. Class list: " + page.evaluate("document.getElementById('drop-zone').className"))

        # Simulate Drop
        page.evaluate("""
            const dropZone = document.getElementById('drop-zone');
            const dataTransfer = new DataTransfer();
            const file = new File(['dummy content'], 'test-resume.pdf', { type: 'application/pdf' });
            dataTransfer.items.add(file);

            const event = new DragEvent('drop', {
                bubbles: true,
                cancelable: true,
                dataTransfer: dataTransfer
            });
            dropZone.dispatchEvent(event);
        """)

        # Check UI result
        file_name_text = page.locator("#file-name").text_content()
        if "test-resume.pdf" in file_name_text:
             print(f"UI shows filename: {file_name_text}")
        else:
             print(f"UI NOT updated. Text content: '{file_name_text}'")
             # Check if file input has files
             file_count = page.evaluate("document.getElementById('resume-upload').files.length")
             print(f"Input file count: {file_count}")

        page.screenshot(path="verification/drag_drop_result.png")
        print("Screenshot saved.")

        browser.close()

if __name__ == "__main__":
    verify_drag_drop()
