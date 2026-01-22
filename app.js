document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("upload-form");
  const processBtn = document.getElementById("process-btn");
  const statusRegion = document.getElementById("status-region");

  if (!form || !processBtn || !statusRegion) return;

  // Store original text to restore later
  // We use textContent to avoid capturing any existing HTML
  const originalBtnText = processBtn.textContent;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Set loading state
    processBtn.disabled = true;
    processBtn.setAttribute("aria-busy", "true");
    processBtn.innerHTML = `
      <span class="spinner" aria-hidden="true"></span>
      Processing...
    `;
    statusRegion.textContent = "Processing your resume...";

    // Simulate processing
    setTimeout(() => {
      // Reset state
      processBtn.disabled = false;
      processBtn.setAttribute("aria-busy", "false");
      processBtn.textContent = originalBtnText;

      // Show success
      statusRegion.innerHTML = `
        <div class="success-message">
          Resume processed successfully! (Demo)
        </div>
      `;

      form.reset();

      // Clear status after delay
      setTimeout(() => {
        statusRegion.textContent = "";
      }, 5000);
    }, 2000);
  });
});
