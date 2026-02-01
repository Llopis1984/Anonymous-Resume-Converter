const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-upload');
const fileInfo = document.getElementById('file-info');
const statusMessage = document.getElementById('status-message');

function updateStatus(message, type = 'neutral') {
  statusMessage.textContent = message;
  if (type === 'error') {
      statusMessage.style.color = 'var(--error-color)';
  } else if (type === 'success') {
      statusMessage.style.color = 'var(--success-color)';
  } else {
      statusMessage.style.color = 'var(--text-color)';
  }
}

function handleFile(file) {
  if (!file) return;

  const validTypes = [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
  ];

  // Also check extension as fallback or user-friendly check
  const validExtensions = ['.pdf', '.doc', '.docx'];
  const extension = '.' + file.name.split('.').pop().toLowerCase();

  // Basic validation
  // Note: specific mime types can vary, checking extension is often more reliable for simple client-side checks
  const isTypeValid = validTypes.includes(file.type);
  const isExtValid = validExtensions.some(ext => file.name.toLowerCase().endsWith(ext));

  if (!isTypeValid && !isExtValid) {
    updateStatus(`Error: Invalid file type. Please upload a PDF or DOCX file.`, 'error');
    fileInfo.textContent = '';
    return;
  }

  fileInfo.textContent = `Selected: ${file.name}`;
  updateStatus('File ready for upload.', 'success');
}

dropZone.addEventListener('dragover', (e) => {
  e.preventDefault();
  dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragenter', (e) => {
  e.preventDefault();
  dropZone.classList.add('drag-over');
});

dropZone.addEventListener('dragleave', (e) => {
  e.preventDefault();
  // Prevent flickering: only remove class if leaving the drop zone entirely
  if (dropZone.contains(e.relatedTarget)) {
    return;
  }
  dropZone.classList.remove('drag-over');
});

dropZone.addEventListener('drop', (e) => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');

  if (e.dataTransfer.files.length > 0) {
    fileInput.files = e.dataTransfer.files; // Update the input
    handleFile(e.dataTransfer.files[0]);
  }
});

fileInput.addEventListener('change', () => {
  if (fileInput.files.length > 0) {
    handleFile(fileInput.files[0]);
  }
});
