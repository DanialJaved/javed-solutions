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
(() => {
  'use strict';
  const panel = document.getElementById('custom-builder');
  const toggle = document.getElementById('builder-toggle');
  if (!panel || !toggle) return;
  const close = document.getElementById('builder-close');
  const clear = document.getElementById('builder-clear');
  const goal = document.getElementById('builder-goal');
  const info = document.getElementById('builder-info');
  const timing = document.getElementById('builder-timing');
  const draft = document.getElementById('builder-draft');
  const email = document.getElementById('builder-email');
  const checks = [...panel.querySelectorAll('input[type="checkbox"]')];
  const update = () => {
    const tasks = checks.filter(c => c.checked).map(c => '- ' + c.value);
    const body = ['Hello Javed Solutions,', '', 'I would like to discuss a custom engineering project.', '', 'Selected tasks:', ...(tasks.length ? tasks : ['To discuss']), '', 'Project goal: ' + (goal.value.trim() || 'To discuss'), 'Available information: ' + (info.value || 'To discuss'), 'Target timing: ' + (timing.value.trim() || 'Flexible / to discuss'), '', 'Regards,'].join('\r\n');
    draft.value = body;
    email.href = 'mailto:muhammaddanialjaved@gmail.com?subject=' + encodeURIComponent('Javed Solutions custom request') + '&body=' + encodeURIComponent(body);
  };
  const show = opened => {
    panel.hidden = !opened;
    toggle.setAttribute('aria-expanded', String(opened));
    toggle.querySelector('span').textContent = opened ? '\u2212' : '+';
    if (opened) { update(); checks[0].focus(); } else toggle.focus();
  };
  toggle.hidden = false;
  toggle.addEventListener('click', () => show(panel.hidden));
  close.addEventListener('click', () => show(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.preventDefault(); show(false); } });
  panel.addEventListener('input', update);
  panel.addEventListener('change', update);
  clear.addEventListener('click', () => {
    checks.forEach(c => { c.checked = false; });
    goal.value = ''; info.value = ''; timing.value = ''; update(); checks[0].focus();
  });
  update();
})();
