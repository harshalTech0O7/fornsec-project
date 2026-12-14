/* ==========================================================================
   FORnSEC Solutions Pvt. Ltd. — Privacy & Cookie Consent Manager
   --------------------------------------------------------------------------
   - Shows a consent card on the first visit (Accept All / Reject Optional /
     Customize).
   - Stores the visitor's choice in localStorage so it persists across visits.
   - Re-asks after CONSENT_MAX_AGE_DAYS or when CONSENT_VERSION changes.
   - Any element with [data-cookie-settings] re-opens the preferences dialog.

   Adding a third-party script later (e.g. Google Analytics):
     <script type="text/plain" data-cookie-category="analytics"
             data-src="https://www.googletagmanager.com/gtag/js?id=G-XXXX"></script>
   It stays inert until the visitor allows that category. Remember to allow
   the script host in the Content-Security-Policy in _headers.
   Listen for changes with:
     document.addEventListener('fornsec:consent', (e) => e.detail.analytics)
   ========================================================================== */

const STORAGE_KEY = 'fornsec_cookie_consent';
const CONSENT_VERSION = 1;
const CONSENT_MAX_AGE_DAYS = 365;
const COOKIE_POLICY_URL = 'cookie-policy.html';

const CATEGORIES = [
  {
    id: 'necessary',
    title: 'Strictly Necessary',
    locked: true,
    description:
      'Essential for the basic functioning, security and accessibility of the website. These cannot be disabled.',
  },
  {
    id: 'functional',
    title: 'Functional',
    description:
      'Remember your preferences and settings to provide a more convenient and consistent browsing experience.',
  },
  {
    id: 'analytics',
    title: 'Performance & Analytics',
    description:
      'Help us understand how visitors use the website, such as pages visited and time spent, so we can improve it.',
  },
  {
    id: 'marketing',
    title: 'Marketing & Advertising',
    description:
      'Used to deliver relevant advertisements and measure their effectiveness, where such technologies are implemented.',
  },
];

const OPTIONAL_IDS = CATEGORIES.filter((c) => !c.locked).map((c) => c.id);

/* ---------- Storage (falls back to memory if storage is blocked) ---------- */
let memoryConsent = null;

function readConsent() {
  let raw = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return memoryConsent;
  }
  if (!raw) return null;
  try {
    const data = JSON.parse(raw);
    const ageDays = (Date.now() - new Date(data.timestamp).getTime()) / 86400000;
    if (data.version !== CONSENT_VERSION || !(ageDays < CONSENT_MAX_AGE_DAYS)) return null;
    return data;
  } catch {
    return null;
  }
}

function writeConsent(choices) {
  const data = {
    version: CONSENT_VERSION,
    timestamp: new Date().toISOString(),
    necessary: true,
  };
  OPTIONAL_IDS.forEach((id) => {
    data[id] = Boolean(choices[id]);
  });
  memoryConsent = data;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable: keep the in-memory choice for this page view */
  }
  return data;
}

/* ---------- Script gating ---------- */
function activateScripts(consent) {
  document.querySelectorAll('script[type="text/plain"][data-cookie-category]').forEach((placeholder) => {
    if (!consent[placeholder.dataset.cookieCategory]) return;
    const script = document.createElement('script');
    Array.from(placeholder.attributes).forEach((attr) => {
      if (!['type', 'data-src', 'data-cookie-category'].includes(attr.name)) {
        script.setAttribute(attr.name, attr.value);
      }
    });
    if (placeholder.dataset.src) script.src = placeholder.dataset.src;
    else script.textContent = placeholder.textContent;
    placeholder.replaceWith(script);
  });
}

function applyConsent(consent) {
  document.documentElement.dataset.cookieConsent = OPTIONAL_IDS.filter((id) => consent[id]).join(' ') || 'necessary';
  activateScripts(consent);
  document.dispatchEvent(new CustomEvent('fornsec:consent', { detail: { ...consent } }));
}

/* ---------- UI ---------- */
const SHIELD_ICON =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>';
const CLOSE_ICON =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

let banner = null;
let modal = null;
let lastFocus = null;

function buildBanner() {
  const el = document.createElement('section');
  el.className = 'cookie-banner';
  el.setAttribute('role', 'region');
  el.setAttribute('aria-label', 'Cookie consent');
  el.innerHTML = `
    <div class="cookie-banner-head">
      <span class="cookie-icon">${SHIELD_ICON}</span>
      <h2 class="cookie-title">We value your privacy</h2>
    </div>
    <p class="cookie-text">We use cookies to keep this website secure and working properly. With your permission,
      we may also use optional cookies to remember your preferences and understand how the site is used.
      Read our <a href="${COOKIE_POLICY_URL}">Cookie Policy</a>.</p>
    <div class="cookie-actions">
      <button type="button" class="btn btn-outline btn-sm" data-cookie-action="customize">Customize</button>
      <button type="button" class="btn btn-outline btn-sm" data-cookie-action="reject">Reject Optional</button>
      <button type="button" class="btn btn-primary btn-sm" data-cookie-action="accept">Accept All</button>
    </div>`;
  el.addEventListener('click', onActionClick);
  return el;
}

function buildModal() {
  const el = document.createElement('div');
  el.className = 'cookie-modal';
  el.hidden = true;
  const rows = CATEGORIES.map(
    (c) => `
      <div class="cookie-category">
        <div class="cookie-category-head">
          <label class="cookie-category-title" for="cookie-cat-${c.id}">${c.title}</label>
          ${c.locked ? '<span class="cookie-always">Always active</span>' : ''}
          <span class="cookie-switch">
            <input type="checkbox" id="cookie-cat-${c.id}" data-cookie-category-input="${c.id}"
              ${c.locked ? 'checked disabled' : ''} aria-describedby="cookie-desc-${c.id}">
            <span class="cookie-switch-track" aria-hidden="true"></span>
          </span>
        </div>
        <p class="cookie-category-desc" id="cookie-desc-${c.id}">${c.description}</p>
      </div>`
  ).join('');
  el.innerHTML = `
    <div class="cookie-modal-backdrop" data-cookie-action="close"></div>
    <div class="cookie-modal-panel" role="dialog" aria-modal="true" aria-labelledby="cookie-modal-title">
      <div class="cookie-modal-header">
        <div class="cookie-banner-head">
          <span class="cookie-icon">${SHIELD_ICON}</span>
          <h2 class="cookie-title" id="cookie-modal-title">Cookie Preferences</h2>
        </div>
        <button type="button" class="cookie-close" data-cookie-action="close" aria-label="Close cookie preferences">${CLOSE_ICON}</button>
      </div>
      <div class="cookie-modal-body">
        <p class="cookie-text">Choose which cookies FORnSEC may use. Strictly necessary cookies are always on because
          the website cannot work securely without them. You can change your choice at any time from
          <strong>Cookie Preferences</strong> in the website footer. Learn more in our
          <a href="${COOKIE_POLICY_URL}">Cookie Policy</a>.</p>
        ${rows}
      </div>
      <div class="cookie-modal-footer">
        <button type="button" class="btn btn-outline btn-sm" data-cookie-action="reject">Reject Optional</button>
        <button type="button" class="btn btn-outline btn-sm" data-cookie-action="save">Save Preferences</button>
        <button type="button" class="btn btn-primary btn-sm" data-cookie-action="accept">Accept All</button>
      </div>
    </div>`;
  el.addEventListener('click', onActionClick);
  el.addEventListener('keydown', onModalKeydown);
  return el;
}

function showBanner() {
  if (!banner) {
    banner = buildBanner();
    document.body.appendChild(banner);
  }
  banner.hidden = false;
  document.documentElement.classList.add('cookie-banner-open');
  requestAnimationFrame(() => banner.classList.add('is-visible'));
}

function hideBanner() {
  document.documentElement.classList.remove('cookie-banner-open');
  if (!banner) return;
  banner.classList.remove('is-visible');
  banner.hidden = true;
}

function openModal() {
  if (!modal) {
    modal = buildModal();
    document.body.appendChild(modal);
  }
  const consent = readConsent() || {};
  OPTIONAL_IDS.forEach((id) => {
    modal.querySelector(`[data-cookie-category-input="${id}"]`).checked = Boolean(consent[id]);
  });
  lastFocus = document.activeElement;
  modal.hidden = false;
  document.documentElement.classList.add('cookie-modal-open');
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    modal.querySelector('.cookie-close').focus();
  });
}

function closeModal() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  modal.hidden = true;
  document.documentElement.classList.remove('cookie-modal-open');
  if (!readConsent()) showBanner();
  const target = lastFocus && document.contains(lastFocus) ? lastFocus : null;
  if (target) target.focus();
}

function commit(choices) {
  const consent = writeConsent(choices);
  hideBanner();
  closeModal();
  applyConsent(consent);
  announce('Your cookie preferences have been saved.');
}

function onActionClick(event) {
  const button = event.target.closest('[data-cookie-action]');
  if (!button) return;
  const action = button.dataset.cookieAction;
  if (action === 'accept') {
    commit(Object.fromEntries(OPTIONAL_IDS.map((id) => [id, true])));
  } else if (action === 'reject') {
    commit({});
  } else if (action === 'save') {
    const choices = {};
    OPTIONAL_IDS.forEach((id) => {
      choices[id] = modal.querySelector(`[data-cookie-category-input="${id}"]`).checked;
    });
    commit(choices);
  } else if (action === 'customize') {
    hideBanner();
    openModal();
  } else if (action === 'close') {
    closeModal();
  }
}

function onModalKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    closeModal();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = Array.from(
    modal.querySelectorAll('button, a[href], input:not([disabled])')
  ).filter((el) => el.offsetParent !== null);
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
}

let liveRegion = null;
function announce(message) {
  if (!liveRegion) {
    liveRegion = document.createElement('div');
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    document.body.appendChild(liveRegion);
  }
  liveRegion.textContent = '';
  setTimeout(() => {
    liveRegion.textContent = message;
  }, 50);
}

/* ---------- Public entry point ---------- */
export function initCookieConsent() {
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-cookie-settings]');
    if (!trigger) return;
    event.preventDefault();
    hideBanner();
    openModal();
  });

  const consent = readConsent();
  if (consent) {
    applyConsent(consent);
  } else {
    showBanner();
  }

  window.FornsecConsent = {
    get: () => readConsent(),
    open: openModal,
    reset: () => {
      try {
        window.localStorage.removeItem(STORAGE_KEY);
      } catch {
        /* ignore */
      }
      memoryConsent = null;
      showBanner();
    },
  };
}
