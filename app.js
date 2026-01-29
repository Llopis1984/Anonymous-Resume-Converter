const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('resume-upload');
const feedback = document.getElementById('file-feedback');

// Prevent default drag behaviors
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
  dropZone.addEventListener(eventName, preventDefaults, false);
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
  // If moving into a child element, don't unhighlight
  if (e.type === 'dragleave' && dropZone.contains(e.relatedTarget)) {
    return;
  }
  dropZone.classList.remove('drag-over');
}

// Handle dropped files
dropZone.addEventListener('drop', handleDrop, false);

function handleDrop(e) {
  const dt = e.dataTransfer;
  const files = dt.files;
  handleFiles(files);
}

// Handle selected files via input
fileInput.addEventListener('change', function() {
  handleFiles(this.files);
});

function handleFiles(files) {
  if (files.length === 0) return;

  const file = files[0];
  if (validateFile(file)) {
    showFile(file);
    // In a real app, you would upload here
    // uploadFile(file);
  } else {
    showError('Invalid file type. Please upload a PDF or DOCX file.');
  }
}

function validateFile(file) {
  const validTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword' // for .doc just in case, though we said .docx
  ];
  const validExtensions = ['.pdf', '.docx'];

  // Check MIME type or extension as fallback
  const extension = '.' + file.name.split('.').pop().toLowerCase();

  return validTypes.includes(file.type) || validExtensions.includes(extension);
}

function showFile(file) {
  feedback.textContent = `Selected: ${file.name}`;
  feedback.style.color = 'var(--primary-color)';
}

function showError(message) {
  feedback.textContent = message;
  feedback.style.color = '#ef4444'; // Red-500
}
