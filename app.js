document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-upload');
  const fileInfo = document.getElementById('file-info');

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
    dropZone.classList.add('drop-zone--active');
  }

  function unhighlight(e) {
    // Prevent flickering when dragging over child elements
    if (e.type === 'dragleave' && dropZone.contains(e.relatedTarget)) {
      return;
    }
    dropZone.classList.remove('drop-zone--active');
  }

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;

    // Update input files to match dropped files (for form submission compatibility)
    if (files.length > 0) {
      fileInput.files = files;
      handleFiles({ target: { files: files } });
    }
  }

  function handleFiles(e) {
    const files = [...e.target.files];
    if (files.length === 0) return;

    // Validate
    const validExtensions = ['.pdf', '.docx'];
    const file = files[0]; // Process only the first file for now
    const extension = '.' + file.name.split('.').pop().toLowerCase();

    if (!validExtensions.includes(extension)) {
      showError(
        `Invalid file type. Please upload ${validExtensions.join(' or ')}.`
      );
      // Reset input
      fileInput.value = '';
      return;
    }

    showSuccess(`Selected: ${file.name}`);
  }

  function showError(message) {
    fileInfo.textContent = message;
    fileInfo.style.color = '#ef4444';
  }

  function showSuccess(message) {
    fileInfo.textContent = message;
    fileInfo.style.color = '#10b981';
  }
});
