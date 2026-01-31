const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("resume-upload");
const statusDiv = document.getElementById("status");

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

function highlight() {
  dropZone.classList.add("drag-active");
}

function unhighlight(e) {
  // Prevent flickering: check if we are leaving to a child element (the relatedTarget)
  // If relatedTarget is null (dragging out of window) or not contained in dropZone, we remove the class.
  if (e.relatedTarget && dropZone.contains(e.relatedTarget)) {
    return;
  }
  dropZone.classList.remove("drag-active");
}

function handleDrop(e) {
  // When dropping, we definitely want to remove the highlight
  dropZone.classList.remove("drag-active");
  const dt = e.dataTransfer;
  const files = dt.files;
  handleFiles(files);
}

function handleFiles(files) {
  if (files.length > 0) {
    const file = files[0];
    validateAndProcess(file);
  }
}

function validateAndProcess(file) {
  // Basic client-side validation
  const validExtensions = [".pdf", ".docx"];
  const fileName = file.name.toLowerCase();
  const isValidExtension = validExtensions.some((ext) =>
    fileName.endsWith(ext),
  );

  if (!isValidExtension) {
    updateStatus(
      `Error: Invalid file type. Please upload a PDF or DOCX.`,
      "error",
    );
    return;
  }

  updateStatus(`Processing ${file.name}...`, "info");

  // Simulate processing time for better UX
  setTimeout(() => {
    updateStatus(`Success: ${file.name} ready for anonymization.`, "success");
  }, 1000);
}

function updateStatus(message, type) {
  statusDiv.textContent = message;
  // Clear previous classes
  statusDiv.className = "";
  if (type) {
    statusDiv.classList.add(type);
  }
}

// Events
["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, preventDefaults, false);
});

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, highlight, false);
});

dropZone.addEventListener("dragleave", unhighlight, false);
dropZone.addEventListener("drop", handleDrop, false);

fileInput.addEventListener("change", (e) => {
  // Convert FileList to array-like for consistency if needed, but handleFiles accepts FileList
  handleFiles(e.target.files);
});
