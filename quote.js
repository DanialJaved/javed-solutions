(() => {
  'use strict';
  const button = document.getElementById('copy-email');
  const address = document.getElementById('email-address');
  const status = document.getElementById('copy-status');
  if (!button || !address || !status) return;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const email = address.textContent.trim();
    let copied = false;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
        copied = true;
      }
    } catch (_) { /* Try local selection fallback below. */ }
    if (!copied) {
      const selection = window.getSelection();
      if (selection) {
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
        try { copied = document.execCommand('copy'); } catch (_) { copied = false; }
        if (copied) selection.removeAllRanges();
      }
    }
    status.textContent = copied ? 'Email address copied.' : 'Copy unavailable. Select the email address and copy it manually.';
  });
})();
