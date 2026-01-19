document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("upload-form");
  const submitBtn = form.querySelector('button[type="submit"]');
  const btnText = submitBtn.querySelector(".btn-text");
  const statusRegion = document.getElementById("status-region");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    // Prevent double submission
    if (submitBtn.disabled) return;

    // Set loading state
    submitBtn.disabled = true;
    const originalText = btnText.textContent;
    btnText.textContent = "Processing...";

    // Create and prepend spinner
    const spinner = document.createElement("span");
    spinner.className = "spinner";
    spinner.setAttribute("aria-hidden", "true");
    submitBtn.prepend(spinner);

    // Announce to screen readers
    statusRegion.textContent = "Uploading and processing resume...";

    try {
      // Simulate API call (2 seconds)
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Success state
      statusRegion.textContent =
        "Resume anonymized successfully! Check your downloads.";

      // Reset form
      form.reset();
    } catch (error) {
      statusRegion.textContent = "Error processing resume. Please try again.";
      console.error(error);
    } finally {
      // Reset button state
      submitBtn.disabled = false;
      btnText.textContent = originalText;
      spinner.remove();

      // Clear status after a delay so it doesn't persist forever
      setTimeout(() => {
        if (statusRegion.textContent.includes("successfully")) {
          statusRegion.textContent = "";
        }
      }, 5000);
    }
  });
});
