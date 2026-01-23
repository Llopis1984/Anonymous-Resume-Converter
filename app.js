document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("converter-form");
  if (form) {
    form.addEventListener("submit", handleFormSubmit);
  }

  const fileInput = document.getElementById("resume-upload");
  if (fileInput) {
    ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
      fileInput.addEventListener(eventName, preventDefaults, false);
    });

    ["dragenter", "dragover"].forEach((eventName) => {
      fileInput.addEventListener(eventName, highlight, false);
    });

    ["dragleave", "drop"].forEach((eventName) => {
      fileInput.addEventListener(eventName, unhighlight, false);
    });
  }
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

function highlight() {
  this.classList.add("drag-active");
}

function unhighlight() {
  this.classList.remove("drag-active");
}

function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById("convert-btn");
  const status = document.getElementById("status-area");

  if (!btn || !status) return;

  const originalText = btn.innerHTML;

  // Simulate loading
  btn.disabled = true;
  btn.innerHTML = "Processing...";

  // UX: Announce status to screen readers
  status.textContent = "Processing resume...";

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    status.textContent = "Anonymization complete! (Demo only)";
  }, 2000);
}
