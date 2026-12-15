/* Intersection-based reveal and lightweight sticky-header state */
export function initScrollEffects() {
  const revealElements = document.querySelectorAll('.reveal');
  const nav = document.querySelector('.site-nav');
  const backToTopButton = document.querySelector('.back-to-top');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealGroups = new Map();
  revealElements.forEach((element) => {
    const siblings = revealGroups.get(element.parentElement) || [];
    siblings.push(element);
    revealGroups.set(element.parentElement, siblings);
  });
  revealGroups.forEach((siblings) => {
    siblings.forEach((element, index) => {
      element.style.setProperty('--reveal-delay', `${Math.min(index, 4) * 45}ms`);
    });
  });

  if (reducedMotion || !('IntersectionObserver' in window)) {
    revealElements.forEach((element) => element.classList.add('visible'));
  } else if (revealElements.length) {
    let observer;
    try {
      observer = new IntersectionObserver((entries, activeObserver) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('visible');
          activeObserver.unobserve(entry.target);
        });
      }, {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px'
      });

      revealElements.forEach((element) => observer.observe(element));
      document.documentElement.classList.add('reveal-ready');
    } catch (error) {
      observer?.disconnect();
      console.error('Scroll reveal could not initialize; showing content without animation.', error);
      revealElements.forEach((element) => element.classList.add('visible'));
    }
  }

  if (backToTopButton) {
    let backToTopQueued = false;
    const updateBackToTop = () => {
      backToTopButton.classList.toggle('is-visible', window.scrollY > 300);
      backToTopQueued = false;
    };
    const onBackToTopScroll = () => {
      if (backToTopQueued) return;
      backToTopQueued = true;
      window.requestAnimationFrame(updateBackToTop);
    };

    backToTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    updateBackToTop();
    window.addEventListener('scroll', onBackToTopScroll, { passive: true });
  }

  if (!nav) return;

  let queued = false;
  const updateHeader = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
    queued = false;
  };
  const onScroll = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(updateHeader);
  };

  updateHeader();
  window.addEventListener('scroll', onScroll, { passive: true });
}
