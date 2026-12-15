/* ==========================================================================
   FORnSEC Solutions Pvt. Ltd. — Application Bootstrap (main.js)
   ========================================================================== */

import { initNavigation } from './navigation.js?v=20261215f';
import { initAnimations } from './animations.js?v=20261215f';
import { initScrollEffects } from './scroll-effects.js?v=20261215f';
import { initForms } from './forms.js?v=20261215f';
import { initCookieConsent } from './cookie-consent.js?v=20261215f';
import { initCertificateViewer } from './certificate-viewer.js?v=20261215f';
import { initLogoContrast } from './logo-contrast.js?v=20261215f';
import { initDetailsModal } from './details-modal.js?v=20261215f';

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
  initLogoContrast();
  initForms();
  initCookieConsent();
  initCertificateViewer();
  initDetailsModal();
});
