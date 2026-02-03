document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-upload');
  const statusContainer = document.getElementById('file-selection-status');
  const errorContainer = document.getElementById('error-container');

  // Prevent default drag behaviors
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach((eventName) => {
    dropZone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });

  // Highlight drop zone when item is dragged over it
  ['dragenter', 'dragover'].forEach((eventName) => {
    dropZone.addEventListener(eventName, highlight, false);
  });

  ['dragleave', 'drop'].forEach((eventName) => {
    dropZone.addEventListener(eventName, unhighlight, false);
  });

  // Handle dropped files
  dropZone.addEventListener('drop', handleDrop, false);

  // Handle selected files via click
  fileInput.addEventListener('change', handleFiles, false);

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  function highlight(e) {
    dropZone.classList.add('drag-over');
  }

  function unhighlight(e) {
    // For dragleave, ensure we are actually leaving the dropZone, not just entering a child
    if (e.type === 'dragleave' && dropZone.contains(e.relatedTarget)) {
      return;
    }
    dropZone.classList.remove('drag-over');
  }

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;

    if (files.length) {
      fileInput.files = files; // Sync with input
      handleFiles();
    }
  }

  function handleFiles() {
    const files = fileInput.files;
    if (files.length > 0) {
      const file = files[0];
      validateAndDisplay(file);
    }
  }

  function validateAndDisplay(file) {
    errorContainer.style.display = 'none';
    errorContainer.textContent = '';

    const validTypes = [
      'application/pdf',
      'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    ];

    if (
      !validTypes.includes(file.type) &&
      !/\.(pdf|doc|docx)$/i.test(file.name)
    ) {
      showError('Invalid file type. Please upload a PDF or Word document.');
      fileInput.value = ''; // Reset
      statusContainer.textContent = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      // 5MB
      showError('File is too large. Max size is 5MB.');
      fileInput.value = '';
      statusContainer.textContent = '';
      return;
    }

    // Success
    statusContainer.innerHTML = '';
    const successMsg = document.createElement('div');
    successMsg.className = 'file-info';
    successMsg.textContent = `Selected: ${file.name}`;
    statusContainer.appendChild(successMsg);
  }

  function showError(msg) {
    errorContainer.textContent = msg;
    errorContainer.style.display = 'block';
  }
});
