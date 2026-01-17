document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('upload-form');
  const convertBtn = document.getElementById('convert-btn');
  const statusMessage = document.getElementById('status-message');
  const fileInput = document.getElementById('resume-file');

  if (!form || !convertBtn || !statusMessage || !fileInput) {
    console.error('Required elements not found');
    return;
  }

  let isConverting = false;
  let resetTimeout = null;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (isConverting) return;

    // Validate file presence
    if (!fileInput.files.length) {
      updateStatus('Please select a file.', 'error');
      return;
    }

    startLoading();

    // Simulate conversion process
    setTimeout(() => {
      finishLoading();
      updateStatus('Resume successfully anonymized! Downloading...', 'success');
      form.reset();
    }, 2000);
  });

  function startLoading() {
    isConverting = true;
    convertBtn.disabled = true;
    // Save original text if needed, or just hardcode for this simple app
    // Using innerHTML to add the spinner
    convertBtn.innerHTML = `
      <span class="spinner" aria-hidden="true"></span>
      <span>Converting...</span>
    `;
    updateStatus('', 'info'); // Clear previous status
  }

  function finishLoading() {
    isConverting = false;
    convertBtn.disabled = false;
    convertBtn.innerHTML = `<span>Anonymize Resume</span>`;

    // Focus back on the button or the status message for accessibility?
    // Usually focus stays on button, screen reader announces status via aria-live.
  }

  function updateStatus(message, type) {
    // manage timeouts for temporary messages if needed
    if (resetTimeout) {
      clearTimeout(resetTimeout);
      resetTimeout = null;
    }

    statusMessage.textContent = message;
    statusMessage.className = type === 'error' ? 'text-error' : 'text-success';

    // Optional: clear message after some time if it's success
    if (type === 'success') {
      resetTimeout = setTimeout(() => {
        statusMessage.textContent = '';
      }, 5000);
    }
  }
});
