document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("file-input");
  const fileInfo = document.getElementById("file-info");

  // Prevent default drag behaviors
  ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });

  // Highlight drop zone when item is dragged over it
  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(eventName, highlight, false);
  });

  // Remove highlight when item leaves
  dropZone.addEventListener("dragleave", unhighlight, false);
  dropZone.addEventListener("drop", handleDrop, false);

  // Handle click selection
  fileInput.addEventListener("change", handleFiles, false);

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  function highlight(e) {
    dropZone.classList.add("drag-active");
  }

  function unhighlight(e) {
    // Flicker fix: check if the related target (where mouse went) is still inside the drop zone
    if (dropZone.contains(e.relatedTarget)) {
      return;
    }
    dropZone.classList.remove("drag-active");
  }

  function handleDrop(e) {
    unhighlight(e); // Ensure visual state is reset
    const dt = e.dataTransfer;
    const files = dt.files;
    validateAndProcess(files);
  }

  function handleFiles() {
    validateAndProcess(this.files);
  }

  function validateAndProcess(files) {
    if (files.length === 0) return;

    const file = files[0];
    const validTypes = [
      "application/pdf",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];
    const validExtensions = [".pdf", ".docx"];

    // Check extension as fallback or primary check
    const extension = "." + file.name.split(".").pop().toLowerCase();
    const isValidType = validTypes.includes(file.type);
    const isValidExt = validExtensions.includes(extension);

    if (isValidType || isValidExt) {
      showSuccess(file.name);
    } else {
      showError("Invalid file type. Please upload a PDF or DOCX file.");
    }
  }

  function showSuccess(fileName) {
    fileInfo.textContent = `Selected: ${fileName}`;
    fileInfo.className = "file-info success";
    fileInfo.classList.remove("visually-hidden");
    // In a real app, this would trigger the upload/process
  }

  function showError(message) {
    fileInfo.textContent = message;
    fileInfo.className = "file-info error";
    fileInfo.classList.remove("visually-hidden");
  }
});
