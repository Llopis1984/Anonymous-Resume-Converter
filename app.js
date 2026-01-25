document.addEventListener("DOMContentLoaded", () => {
  const dropZone = document.getElementById("drop-zone");
  const fileInput = document.getElementById("resume-upload");
  const labelText = dropZone.querySelector(".text");

  // Drag and Drop Events
  ["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  ["dragenter", "dragover"].forEach((eventName) => {
    dropZone.addEventListener(
      eventName,
      () => {
        dropZone.classList.add("drag-active");
      },
      false,
    );
  });

  ["dragleave", "drop"].forEach((eventName) => {
    dropZone.addEventListener(
      eventName,
      () => {
        dropZone.classList.remove("drag-active");
      },
      false,
    );
  });

  dropZone.addEventListener("drop", handleDrop, false);
  fileInput.addEventListener("change", handleFiles, false);

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    fileInput.files = files; // Update input files
    handleFiles();
  }

  function handleFiles() {
    const files = fileInput.files;
    if (files.length > 0) {
      labelText.textContent = "";
      const strong = document.createElement("strong");
      strong.textContent = files[0].name;
      labelText.appendChild(strong);
      labelText.appendChild(document.createTextNode(" ready to upload"));
      // In a real app, we would trigger upload or show preview here
    }
  }
});
