document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('upload-form');
  const fileInput = document.getElementById('resume-upload');
  const submitBtn = document.getElementById('submit-btn');
  const statusRegion = document.getElementById('status-region');
  const spinner = submitBtn.querySelector('.btn__spinner');
  const btnText = submitBtn.querySelector('.btn__text');
  const dropZone = document.getElementById('drop-zone');
  const dropZoneText = dropZone.querySelector('.drop-zone__text');

  // Handle file selection display
  fileInput.addEventListener('change', () => {
    if (fileInput.files.length > 0) {
      dropZoneText.textContent = `Selected: ${fileInput.files[0].name}`;
      statusRegion.textContent = '';
      statusRegion.className = 'status-region';
    } else {
      dropZoneText.textContent = 'Drag & drop your PDF here or click to browse';
      statusRegion.textContent = '';
      statusRegion.className = 'status-region';
    }
  });

  // Drag and drop support
  ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, preventDefaults, false);
  });

  function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  ['dragenter', 'dragover'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.add('drop-zone--active'), false);
  });

  ['dragleave', 'drop'].forEach(eventName => {
    dropZone.addEventListener(eventName, () => dropZone.classList.remove('drop-zone--active'), false);
  });

  dropZone.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;

    if (files.length > 0) {
      fileInput.files = files;
      // Trigger change event to update UI
      fileInput.dispatchEvent(new Event('change'));
    }
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (fileInput.files.length === 0) {
        statusRegion.textContent = 'Please select a file to anonymize.';
        statusRegion.className = 'status-region text-error';
        return;
    }

    // UX Improvement: Loading State & Live Region Announcement
    submitBtn.disabled = true;
    spinner.hidden = false;
    btnText.textContent = 'Processing...';
    statusRegion.textContent = 'Processing resume...';
    statusRegion.className = 'status-region';

    // Simulate processing delay (would be API call or local processing)
    setTimeout(() => {
      // Success State
      submitBtn.disabled = false;
      spinner.hidden = true;
      btnText.textContent = 'Anonymize Resume';

      statusRegion.textContent = 'Resume anonymized successfully! (Demo)';

      // Reset form after a moment
      setTimeout(() => {
        form.reset();
        dropZoneText.textContent = 'Drag & drop your PDF here or click to browse';
      }, 3000);
    }, 2000);
  });
});
