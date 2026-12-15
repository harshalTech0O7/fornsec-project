/* ==========================================================================
   FORnSEC Solutions Pvt. Ltd. — Application Bootstrap (main.js)
   ========================================================================== */

import { initNavigation } from './navigation.js?v=20261215g';
import { initAnimations } from './animations.js?v=20261215g';
import { initScrollEffects } from './scroll-effects.js?v=20261215g';
import { initForms } from './forms.js?v=20261215g';
import { initCookieConsent } from './cookie-consent.js?v=20261215g';
import { initCertificateViewer } from './certificate-viewer.js?v=20261215g';
import { initLogoContrast } from './logo-contrast.js?v=20261215g';
import { initDetailsModal } from './details-modal.js?v=20261215g';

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
