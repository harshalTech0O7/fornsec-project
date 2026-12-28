/* ==========================================================================
   FORNSEC Solutions Pvt. Ltd. — Navigation Controller (navigation.js)
   ========================================================================== */

export function initNavigation() {
  const menuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const siteNav = document.querySelector('.site-nav');

  // Highlight active navigation link based on current page filename
  const isServiceSubpage = window.location.pathname.includes('/services/');
  const isProductSubpage = window.location.pathname.includes('/products/');
  const currentFile = window.location.pathname.split('/').pop() || 'index.html';
  const normalizedCurrent = currentFile === 'main.html' ? 'index.html' : currentFile;

  document.querySelectorAll('.nav-link, .nav-cta-desktop, .mobile-nav a').forEach((link) => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('http')) return;
    const linkFile = href.split('#')[0].split('/').pop() || 'index.html';
    if (
      linkFile === normalizedCurrent ||
      (isServiceSubpage && linkFile === 'service.html' && link.classList.contains('nav-link')) ||
      (isProductSubpage && linkFile === 'product.html' && link.classList.contains('nav-link'))
    ) {
      link.classList.add('active');
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('.mobile-sub-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const list = targetId ? document.getElementById(targetId) : btn.nextElementSibling;
      if (!list) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      list.classList.toggle('is-open', !expanded);
    });
  });

  if (!menuBtn || !mobileNav || !siteNav) return;

  let previouslyFocused = null;

  const openDrawer = () => {
    if (mobileNav.classList.contains('open')) return;
    previouslyFocused = document.activeElement;
    mobileNav.classList.add('open');
    mobileNav.setAttribute('aria-hidden', 'false');
    siteNav.classList.add('menu-open');
    menuBtn.setAttribute('aria-label', 'Close navigation menu');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('nav-menu-open');

    window.requestAnimationFrame(() => {
      if (mobileNav.classList.contains('open')) {
        mobileNav.querySelector('a[href]')?.focus();
      }
    });
  };

  const closeDrawer = () => {
    if (!mobileNav.classList.contains('open')) return;
    mobileNav.classList.remove('open');
    mobileNav.setAttribute('aria-hidden', 'true');
    siteNav.classList.remove('menu-open');
    menuBtn.setAttribute('aria-label', 'Open navigation menu');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('nav-menu-open');
    if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
  };

  menuBtn.addEventListener('click', () => {
    if (mobileNav.classList.contains('open')) closeDrawer();
    else openDrawer();
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  mobileNav.addEventListener('click', (event) => {
    if (event.target === mobileNav) closeDrawer();
  });

  document.addEventListener('keydown', (event) => {
    if (!mobileNav.classList.contains('open')) return;

    if (event.key === 'Escape') {
      closeDrawer();
      return;
    }

    if (event.key === 'Tab') {
      const focusable = [menuBtn, ...mobileNav.querySelectorAll('a[href]')];
      const currentIndex = focusable.indexOf(document.activeElement);
      if (currentIndex === -1) {
        event.preventDefault();
        focusable[0].focus();
      } else if (event.shiftKey && currentIndex === 0) {
        event.preventDefault();
        focusable[focusable.length - 1].focus();
      } else if (!event.shiftKey && currentIndex === focusable.length - 1) {
        event.preventDefault();
        focusable[0].focus();
      }
    }
  });
}
