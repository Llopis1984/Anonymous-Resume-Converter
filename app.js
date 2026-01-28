document.addEventListener('DOMContentLoaded', () => {
  const dropZone = document.querySelector('.drop-zone');
  const fileInput = document.querySelector('#file-upload');
  const fileInfo = document.querySelector('.file-info');

  if (!dropZone || !fileInput) return;

  // Prevent default drag behaviors
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
    document.body.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  // Highlight drop zone when item is dragged over it
  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, highlight, false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, unhighlight, false);
  });

  function highlight(e) {
    dropZone.classList.add('drag-over');
  }

  function unhighlight(e) {
    // Prevent flickering when dragging over child elements
    if (dropZone.contains(e.relatedTarget)) {
      return;
    }
    dropZone.classList.remove('drag-over');
  }

  // Handle dropped files
  dropZone.addEventListener('drop', handleDrop, false);

  function handleDrop(e) {
    const dt = e.dataTransfer;
    const files = dt.files;
    // Update the input files property so the form can be submitted normally
    if (files.length > 0) {
      fileInput.files = files;
      handleFiles(files);
    }
  }

  // Handle selected files via input
  fileInput.addEventListener('change', function() {
    handleFiles(this.files);
  });

  function handleFiles(files) {
    if (files.length > 0) {
      const file = files[0];
      validateAndPreview(file);
    }
  }

  function validateAndPreview(file) {
    // Valid MIME types for PDF and DOCX
    const validTypes = [
      'application/pdf',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'application/msword' // for older .doc
    ];

    // Check extension as fallback because some browsers/OSs might have weird MIME types
    const validExtensions = ['.pdf', '.docx', '.doc'];
    const fileExtension = '.' + file.name.split('.').pop().toLowerCase();

    if (validTypes.includes(file.type) || validExtensions.includes(fileExtension)) {
      fileInfo.textContent = `Selected: ${file.name}`;
      fileInfo.style.color = 'var(--text-color)';
      fileInfo.setAttribute('aria-invalid', 'false');
    } else {
      fileInfo.textContent = 'Error: Please upload a PDF or DOCX file.';
      fileInfo.style.color = 'var(--error-color)';
      fileInfo.setAttribute('aria-invalid', 'true');
      // Clear input
      fileInput.value = '';
    }
  }
});
