document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('upload-form');
  const submitBtn = document.getElementById('submit-btn');
  const statusMessage = document.getElementById('status-message');
  const btnText = submitBtn.querySelector('.btn-text');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Clear previous status
    statusMessage.textContent = '';
    statusMessage.className = '';
    statusMessage.hidden = true;

    // UX: Loading State
    const originalText = btnText.textContent;
    setLoading(true);

    try {
      // Simulate asynchronous processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Simulate success
      showStatus('Resume successfully anonymized! Downloading...', 'success');

      // In a real app, this would trigger a download

    } catch (error) {
      showStatus('An error occurred. Please try again.', 'error');
    } finally {
      setLoading(false, originalText);
    }
  });

  function setLoading(isLoading, textToRestore) {
    if (isLoading) {
      submitBtn.disabled = true;
      // Add spinner
      const spinner = document.createElement('span');
      spinner.className = 'spinner';
      spinner.setAttribute('aria-hidden', 'true');
      submitBtn.insertBefore(spinner, btnText);
      btnText.textContent = 'Processing...';
    } else {
      submitBtn.disabled = false;
      const spinner = submitBtn.querySelector('.spinner');
      if (spinner) {
        spinner.remove();
      }
      if (textToRestore) {
        btnText.textContent = textToRestore;
      }
    }
  }

  function showStatus(message, type) {
    statusMessage.textContent = message;
    statusMessage.className = type; // 'success' or 'error'
    statusMessage.hidden = false;
  }
});
