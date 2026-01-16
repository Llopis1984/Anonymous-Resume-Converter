document.getElementById('converter-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = document.getElementById('convert-btn');
  const status = document.getElementById('status-area');
  const originalText = btn.innerHTML;

  // Simulate loading
  btn.disabled = true;
  btn.innerHTML =
    '<span class="spinner" aria-hidden="true"></span>Processing...';

  // UX: Announce status to screen readers
  status.textContent = 'Processing resume...';

  setTimeout(() => {
    btn.disabled = false;
    btn.innerHTML = originalText;
    status.textContent = 'Anonymization complete! (Demo only)';
    // In a real app, this would trigger download
  }, 2000);
});
