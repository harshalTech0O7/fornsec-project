/* ==========================================================================
   FORnSEC Solutions Pvt. Ltd. — Application Bootstrap (main.js)
   ========================================================================== */

import { initNavigation } from './navigation.js';
import { initAnimations } from './animations.js';
import { initScrollEffects } from './scroll-effects.js';
import { initForms } from './forms.js';

function initClientLogoFallbacks() {
  document.querySelectorAll('.client-logo-card img').forEach((img) => {
    img.addEventListener('error', () => {
      const card = img.closest('.client-logo-card');
      if (card) card.style.display = 'none';
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initScrollEffects();
  initNavigation();
  initClientLogoFallbacks();
  initForms();
});
