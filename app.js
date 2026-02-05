// Security: Use import.meta.env for secrets if needed in the future.

const uploadZone = document.querySelector(".upload-zone");
const fileInput = document.getElementById("resume-upload");
const statusRegion = document.getElementById("status-region");

function updateStatus(message) {
  statusRegion.textContent = message;
}

if (uploadZone && fileInput) {
  // Click on zone triggers input
  // Note: Since label wraps input, click is handled natively by browser,
  // but we might want to ensure the zone itself behaves correctly if clicked outside label.
  // Actually, label covers the content, but zone has padding.
  // However, linking label 'for' to input id makes clicking label work.
  // To make the whole zone clickable, we can ensure the label covers it or redirect click.
  // For now, let's rely on the label being inside.

  // Drag and Drop
  uploadZone.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadZone.classList.add("drag-active");
  });

  uploadZone.addEventListener("dragleave", (e) => {
    // Prevent flickering by checking if we left the zone entirely
    if (uploadZone.contains(e.relatedTarget)) {
      return;
    }
    uploadZone.classList.remove("drag-active");
  });

  uploadZone.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadZone.classList.remove("drag-active");

    const files = e.dataTransfer.files;
    handleFiles(files);
  });

  fileInput.addEventListener("change", (e) => {
    handleFiles(e.target.files);
  });
}

function handleFiles(files) {
  if (files.length > 0) {
    const file = files[0];
    updateStatus(`Selected file: ${file.name}`);
    // Future: Implement upload logic
    console.log("File selected:", file.name);
  }
}
