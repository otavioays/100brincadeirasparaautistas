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
        if (url) {
          const destination = new URL(url);
          if (destination.protocol === 'https:') {
            // Preserve only whitelisted campaign attribution; never append personal
            // identifiers, free-text terms, health details, or click identifiers.
            if (destination.hostname === 'pay.kiwify.com.br') {
              const incoming = new URLSearchParams(window.location.search);
              const source = incoming.get('utm_source');
              const medium = incoming.get('utm_medium');
              if (source && /^(facebook|instagram|meta|fb|ig)$/i.test(source)) {
                destination.searchParams.set('utm_source', source.toLowerCase());
                if (medium && /^(paid_social|cpc|paid)$/i.test(medium)) {
                  destination.searchParams.set('utm_medium', medium.toLowerCase());
                }
                for (const key of ['utm_campaign', 'utm_content', 'utm_term']) {
                  const value = incoming.get(key);
                  // Accept only numeric campaign/ad/ad-set IDs, not arbitrary text.
                  if (value && /^\d{1,24}$/.test(value)) destination.searchParams.set(key, value);
                }
              }
            }
            const goToCheckout = () => window.location.assign(destination.href);
            if (typeof window.fbq === 'function') {
              try {
                // Minimal checkout-start event: value/currency only, no user or health data.
                window.fbq('track', 'InitiateCheckout', {value: 19.90, currency: 'BRL'});
                window.setTimeout(goToCheckout, 300);
              } catch (_) {
                goToCheckout();
              }
            } else {
              goToCheckout();
            }
            return;
          }
        }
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
