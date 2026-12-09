/* Lightweight entrance and visual motion hooks */
export function initAnimations() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('motion-ready');

  if (!reducedMotion) {
    document.documentElement.classList.add('motion-enabled');
  }
}
