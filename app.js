document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const statusRegion = document.getElementById("status-region");

  // Prevent default drag behaviors
  ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });

  // Highlight drop zone when item is dragged over it
  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, highlight, false);
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, unhighlight, false);
  });

  // Handle dropped files
  dropZone.addEventListener("drop", handleDrop, false);

  // Handle selected files via input
  fileInput.addEventListener("change", handleFiles, false);

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  function highlight(e) {
    dropZone.classList.add("drag-over");
  }

  function unhighlight(e) {
    // Prevent flickering when dragging over children
    if (e.relatedTarget && dropZone.contains(e.relatedTarget)) {
      return;
    }
    dropZone.classList.remove("drag-over");
  }

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    if (files.length) {
      handleFiles({ target: { files: files } });
    }
  }

  function handleFiles(e) {
    const files = e.target.files;
    if (files.length > 0) {
      validateAndUpload(files[0]);
    }
  }

  function validateAndUpload(file) {
    statusRegion.className = "status-message";
    statusRegion.textContent = ""; // Clear previous message

    // Validate file type
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    // Also check extension as fallback
    const validExtensions = [".pdf", ".docx"];
    const extension = "." + file.name.split(".").pop().toLowerCase();

    if (
      !validTypes.includes(file.type) &&
      !validExtensions.includes(extension)
    ) {
      showError(
        `Invalid file type: ${file.name}. Please upload a PDF or DOCX.`,
      );
      return;
    }

    // Validate size (e.g., max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      showError(
        `File is too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Max size is 5MB.`,
      );
      return;
    }

    uploadFile(file);
  }

  function uploadFile(file) {
    statusRegion.textContent = `Uploading ${file.name}...`;
    statusRegion.className = "status-message"; // Reset classes

    // Simulate upload process
    setTimeout(() => {
      // Simulate success
      statusRegion.textContent = `Success! ${file.name} has been anonymized.`;
      statusRegion.classList.add("success");

      // Reset input so the same file can be selected again if needed
      fileInput.value = "";
    }, 1500);
  }

  function showError(message) {
    statusRegion.textContent = message;
    statusRegion.classList.add("error");
    fileInput.value = ""; // Reset on error
  }
});
