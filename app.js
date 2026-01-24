const form = document.getElementById("converter-form");
const dropZone = document.getElementById("drop-zone");
const fileInput = document.getElementById("resume-upload");
const fileNameDisplay = document.getElementById("file-name");
const statusArea = document.getElementById("status-area");

// Drag and Drop Events
["dragenter", "dragover", "dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
  e.preventDefault();
  e.stopPropagation();
}

["dragenter", "dragover"].forEach((eventName) => {
  dropZone.addEventListener(eventName, highlight, false);
});

["dragleave", "drop"].forEach((eventName) => {
  dropZone.addEventListener(eventName, unhighlight, false);
});

function highlight(e) {
  dropZone.classList.add("drag-over");
}

function unhighlight(e) {
  dropZone.classList.remove("drag-over");
}

dropZone.addEventListener("drop", handleDrop, false);

function handleDrop(e) {
  const dt = e.dataTransfer;
  const files = dt.files;

  if (files.length > 0) {
    fileInput.files = files;
    updateFileName(files[0].name);
  }
}

// Handle standard input change
fileInput.addEventListener("change", function () {
  if (this.files.length > 0) {
    updateFileName(this.files[0].name);
  }
});

function updateFileName(name) {
  fileNameDisplay.textContent = `Selected: ${name}`;
  statusArea.textContent = ""; // Clear any previous status
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (fileInput.files.length > 0) {
    const name = fileInput.files[0].name;
    console.log("File selected:", name);
    statusArea.textContent = "Processing " + name + "...";
    // Simulate processing
    setTimeout(() => {
      statusArea.textContent = "Resume anonymized successfully! (Simulated)";
    }, 1500);
  } else {
    statusArea.textContent = "Please select a file first.";
  }
});
