(() => {
  document.documentElement.classList.add('js-enabled');
  const config = window.SITE_CONFIG || {};
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  const toast = document.querySelector('#toast');
  const note = document.querySelector('#checkout-note');
  let toastTimer;

  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('show'), 5200);
  };

  if (menuButton && nav) {
    menuButton.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
    });
    nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Otwórz menu');
    }));
  }

  const price = document.querySelector('#price-label');
  if (price && typeof config.priceLabel === 'string' && config.priceLabel.trim()) {
    price.textContent = config.priceLabel.trim();
  }

  const sellerName = document.querySelector('#seller-name');
  if (sellerName && typeof config.sellerName === 'string' && config.sellerName.trim()) {
    sellerName.textContent = config.sellerName.trim();
  }
  const sellerEmail = document.querySelector('#seller-email');
  if (sellerEmail && typeof config.sellerEmail === 'string' && config.sellerEmail.trim()) {
    const email = config.sellerEmail.trim();
    sellerEmail.textContent = email;
    sellerEmail.href = `mailto:${email}`;
  }

  document.querySelectorAll('[data-buy]').forEach((button) => {
    button.addEventListener('click', () => {
      const checkoutUrl = typeof config.checkoutUrl === 'string' ? config.checkoutUrl.trim() : '';
      if (checkoutUrl) {
        try {
          const parsed = new URL(checkoutUrl, window.location.href);
          if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') throw new Error('Nieobsługiwany protokół');
          window.location.assign(parsed.href);
        } catch (_error) {
          showToast('Adres płatności w site-config.js jest nieprawidłowy. Wklej pełny adres https:// do koszyka.');
        }
      } else {
        const message = 'To wersja demonstracyjna — zakup nie jest jeszcze aktywny. Wklej link do koszyka w pliku site-config.js i skonfiguruj automatyczną dostawę PDF na platformie płatniczej.';
        if (note) note.textContent = message;
        showToast(message);
      }
    });
  });

  document.querySelectorAll('.faq-list details').forEach((detail) => {
    detail.addEventListener('toggle', () => {
      if (!detail.open) return;
      document.querySelectorAll('.faq-list details').forEach((other) => {
        if (other !== detail) other.open = false;
      });
    });
  });

  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }
})();