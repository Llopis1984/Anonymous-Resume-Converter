const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-upload');
const fileInfo = document.getElementById('file-info');
const statusMessage = document.getElementById('status-message');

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
  // Fix for flickering: check if we are actually leaving the drop zone
  // relatedTarget is the element we are entering. If it's inside dropZone, ignore.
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

  if (files.length > 0) {
    fileInput.files = files; // Sync with input
    handleFiles(files);
  }
}

// Handle file input change
fileInput.addEventListener('change', function() {
  handleFiles(this.files);
});

function handleFiles(files) {
  if (files.length > 0) {
    const file = files[0];
    if (validateFile(file)) {
      displayFileInfo(file);
      statusMessage.textContent = `File selected: ${file.name}`;
    } else {
      statusMessage.textContent = "Invalid file format. Please upload a PDF or DOCX file.";
      fileInfo.classList.remove('active');
      fileInput.value = ''; // Clear invalid selection
    }
  }
}

function validateFile(file) {
  const validTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/msword'
  ];
  // Check extension as fallback or valid types
  const validExtensions = ['.pdf', '.docx', '.doc'];
  const extension = '.' + file.name.split('.').pop().toLowerCase();

  return validTypes.includes(file.type) || validExtensions.includes(extension);
}

function displayFileInfo(file) {
  // Clear previous content safely
  fileInfo.innerHTML = '';

  const icon = document.createElement('span');
  icon.textContent = '📄';
  icon.setAttribute('aria-hidden', 'true');

  const name = document.createElement('span');
  name.textContent = file.name;
  name.style.fontWeight = '500';

  const size = document.createElement('span');
  size.textContent = `(${formatBytes(file.size)})`;
  size.style.fontSize = '0.875rem';
  size.style.color = '#64748b';

  fileInfo.appendChild(icon);
  fileInfo.appendChild(name);
  fileInfo.appendChild(size);

  fileInfo.classList.add('active');
}

function formatBytes(bytes, decimals = 2) {
  if (!+bytes) return '0 Bytes';
  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(dm))} ${sizes[i]}`;
}
