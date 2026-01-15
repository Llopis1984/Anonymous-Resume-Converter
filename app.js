document.addEventListener("DOMContentLoaded", () => {
  const inputEl = document.getElementById("resume-input");
  const outputEl = document.getElementById("resume-output");
  const anonymizeBtn = document.getElementById("anonymize-btn");
  const copyBtn = document.getElementById("copy-btn");
  const statusRegion = document.getElementById("status-region");

  // Basic anonymization logic (placeholder)
  anonymizeBtn.addEventListener("click", () => {
    const text = inputEl.value;
    if (!text.trim()) {
      showToast("Please enter text to anonymize.", "error");
      return;
    }

    // Simple replacement for demonstration
    const anonymized = text
      .replace(
        /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g,
        "[EMAIL REDACTED]",
      )
      .replace(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/g, "[PHONE REDACTED]");

    outputEl.value = anonymized;
    copyBtn.disabled = false;
    showToast("Resume anonymized successfully!", "success");
  });

  // Copy to Clipboard logic
  // Store original content to prevent race conditions on rapid clicks
  const originalCopyBtnContent = copyBtn.innerHTML;
  let copyTimeout;

  copyBtn.addEventListener("click", async () => {
    if (!outputEl.value) return;

    try {
      await navigator.clipboard.writeText(outputEl.value);
      showToast("Copied to clipboard!", "success");

      // Visual feedback on button
      copyBtn.innerHTML = '<span aria-hidden="true">✅</span> Copied!';

      // Clear existing timeout if user clicks again rapidly
      if (copyTimeout) clearTimeout(copyTimeout);

      copyTimeout = setTimeout(() => {
        copyBtn.innerHTML = originalCopyBtnContent;
        copyTimeout = null;
      }, 2000);
    } catch (err) {
      showToast("Failed to copy text.", "error");
      console.error("Failed to copy:", err);
    }
  });

  // Toast Notification System
  function showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    // Auto remove after 3 seconds
    statusRegion.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transition = "opacity 0.5s";
      setTimeout(() => {
        if (toast.parentElement) {
          statusRegion.removeChild(toast);
        }
      }, 500);
    }, 3000);
  }
});
