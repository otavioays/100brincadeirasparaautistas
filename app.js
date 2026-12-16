(() => {
  'use strict';
  const preview = document.querySelector('#preview-dialog');
  const checkout = document.querySelector('#checkout-dialog');
  let lastTrigger = null;
  const showDialog = (dialog, trigger) => {
    lastTrigger = trigger;
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
  };
  document.querySelectorAll('[data-preview]').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelector('#preview-title').textContent = button.dataset.title;
      const img = document.querySelector('#preview-img');
      img.src = button.dataset.preview;
      img.alt = button.dataset.title + ' (página do e-book)';
      showDialog(preview, button);
    });
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelectorAll('[data-close]').forEach(btn => btn.addEventListener('click', () => dialog.close()));
    dialog.addEventListener('click', e => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    });
    dialog.addEventListener('close', () => lastTrigger?.focus());
  });
  document.querySelectorAll('[data-buy]').forEach(button => {
    button.addEventListener('click', () => {
      const url = window.BRINCAR_CHECKOUT_URL;
      try {
        if (url && new URL(url).protocol === 'https:') { window.location.assign(url); return; }
      } catch (_) { /* not configured */ }
      showDialog(checkout, button);
    });
  });
  const sticky = document.querySelector('.sticky-buy');
  const heroCta = document.querySelector('.hero-order');
  const finalCta = document.querySelector('.final-copy .cta');
  let pastHero = false, finalVisible = false;
  const updateSticky = () => { sticky.hidden = !(pastHero && !finalVisible); };
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.bottom < 0;
      updateSticky();
    }, {threshold: 0}).observe(heroCta);
    new IntersectionObserver(([entry]) => {
      finalVisible = entry.isIntersecting;
      updateSticky();
    }, {threshold: .5}).observe(finalCta);
  }
})();
