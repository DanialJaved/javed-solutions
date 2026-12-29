/* V7 site interactions: local gallery focus, controllable tool strip, email-only navigation. */
(() => {
  'use strict';
  const gallery = document.getElementById('project-gallery');
  if (gallery) {
    const cards = [...gallery.querySelectorAll('article')];
    let pinned = -1, pointer = -1, focused = -1;
    const render = () => {
      const active = focused >= 0 ? focused : pointer >= 0 ? pointer : pinned;
      gallery.dataset.active = active < 0 ? '' : String(active);
      cards.forEach((card, index) => {
        const button = card.querySelector('.gallery-focus');
        button.setAttribute('aria-pressed', String(index === pinned));
        button.textContent = index === pinned ? 'Release focus' : 'Focus project';
      });
    };
    cards.forEach((card, index) => {
      const button = card.querySelector('.gallery-focus');
      button.hidden = false;
      card.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { pointer = index; render(); } });
      card.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { pointer = -1; render(); } });
      card.addEventListener('focusin', () => { focused = index; render(); });
      card.addEventListener('focusout', event => { if (!card.contains(event.relatedTarget)) { focused = -1; render(); } });
      button.addEventListener('click', () => { pinned = pinned === index ? -1 : index; focused = pinned; pointer = -1; render(); });
    });
    gallery.addEventListener('keydown', event => {
      if (event.key === 'Escape') { pinned = pointer = focused = -1; render(); }
    });
    render();
  }

  const track = document.getElementById('tool-track');
  const viewport = document.getElementById('tool-viewport');
  const toggle = document.getElementById('tool-motion-toggle');
  if (track && viewport && toggle) {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const duplicate = track.firstElementChild.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.removeAttribute('aria-label');
    duplicate.classList.add('tool-duplicate');
    duplicate.hidden = true;
    track.append(duplicate);
    let paused = false;
    const sync = () => {
      const allowed = !motion.matches;
      viewport.classList.toggle('is-marquee', allowed);
      duplicate.hidden = !allowed;
      toggle.hidden = !allowed;
      viewport.dataset.paused = String(paused);
      toggle.textContent = paused ? 'Resume motion' : 'Pause motion';
    };
    toggle.addEventListener('click', () => { paused = !paused; sync(); });
    if (motion.addEventListener) motion.addEventListener('change', sync);
    viewport.dataset.inView = 'true';
    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(entries => {
        viewport.dataset.inView = String(entries[0].isIntersecting);
      }, { threshold: 0.01 });
      observer.observe(viewport);
    }
    sync();
  }

  const contactBrief = document.getElementById('contact-brief-link');
  const brief = document.getElementById('brief');
  if (contactBrief && brief && !brief.hidden) {
    contactBrief.href = '#brief';
    contactBrief.addEventListener('click', () => {
      requestAnimationFrame(() => brief.querySelector('.brief-step:not([hidden]) h3')?.focus({ preventScroll: true }));
    });
  }
})();
