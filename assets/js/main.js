/* ==========================================================================
   FORnSEC Solutions Pvt. Ltd. — Application Bootstrap (main.js)
   ========================================================================== */

import { initNavigation } from './navigation.js?v=20261216c';
import { initAnimations } from './animations.js?v=20261216c';
import { initScrollEffects } from './scroll-effects.js?v=20261216c';
import { initForms } from './forms.js?v=20261222b';
import { initCookieConsent } from './cookie-consent.js?v=20261216c';
import { initCertificateViewer } from './certificate-viewer.js?v=20261217a';
import { initLogoContrast } from './logo-contrast.js?v=20261222c';
import { initClientHoverStatus } from './client-hover.js?v=20261219b';
import { initDetailsModal } from './details-modal.js?v=20261216c';
import { initMapTabs } from './map-tabs.js?v=20261218b';
import { initOfficeMap } from './office-map.js?v=20261219a';
import { initGlobalMap } from './global-map.js?v=20261219a';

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
  initClientHoverStatus();
  initForms();
  initCookieConsent();
  initCertificateViewer();
  initDetailsModal();
  initMapTabs();
  initOfficeMap();
  initGlobalMap();
});
