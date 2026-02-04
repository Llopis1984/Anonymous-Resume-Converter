document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const statusArea = document.getElementById("status-area");

  // Prevent default drag behaviors
  ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  // Highlight drop zone when item is dragged over it
  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, highlight, false);
  });

  // Remove highlight when item leaves drop zone or is dropped
  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, unhighlight, false);
  });

  function highlight(e) {
    dropZone.classList.add("drag-over");
  }

  function unhighlight(e) {
    // Prevent flickering: only unhighlight if leaving the element entirely
    if (e.type === "dragleave") {
      if (dropZone.contains(e.relatedTarget)) {
        return;
      }
    }
    dropZone.classList.remove("drag-over");
  }

  // Handle dropped files
  dropZone.addEventListener("drop", handleDrop, false);

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    handleFiles(files);
  }

  // Handle selected files via input
  fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
  });

  function handleFiles(files) {
    if (files.length === 0) return;

    const file = files[0];
    validateAndProcess(file);
  }

  function validateAndProcess(file) {
    // Reset status
    statusArea.textContent = "";
    statusArea.className = "";

    // Validate extension
    const allowedExtensions = ["pdf", "doc", "docx"];
    const extension = file.name.split(".").pop().toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      showError(
        `Invalid file type: .${extension}. Please upload a PDF, DOC, or DOCX.`,
      );
      return;
    }

    // Validate MIME type (basic check, relying mainly on extension for this demo)
    // Note: MIME types can be unreliable, but good to check if possible.
    // For this micro-UX, we'll stick to extension and basic check.

    showSuccess(`Selected: ${file.name}`);

    // Here we would trigger the upload process
    // For now, just a visual feedback
  }

  function showError(message) {
    statusArea.textContent = ""; // Clear previous

    const errorIcon = document.createElement("span");
    errorIcon.textContent = "⚠️ ";
    errorIcon.ariaHidden = "true";

    const textNode = document.createTextNode(message);

    const container = document.createElement("span");
    container.className = "error-message";
    container.appendChild(errorIcon);
    container.appendChild(textNode);

    statusArea.appendChild(container);
  }

  function showSuccess(message) {
    statusArea.textContent = "";
    statusArea.className = "success-message";
    statusArea.textContent = message;
  }
});
