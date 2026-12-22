/* ==========================================================================
   FORnSEC — Client Card Hover Message
   Displays the organization name, City/Country, and Services Provided directly
   below the hovered or focused logo card without obscuring the logo itself.
   ========================================================================== */

let statusBar = null;
let activeCard = null;

function createMetaRow(className, labelText) {
  const rowEl = document.createElement('div');
  rowEl.className = `client-hover-meta-row ${className}`;

  const labelEl = document.createElement('span');
  labelEl.className = 'client-hover-label';
  labelEl.textContent = labelText;

  const valueEl = document.createElement('span');
  valueEl.className = 'client-hover-value';

  rowEl.append(labelEl, valueEl);
  return { rowEl, labelEl, valueEl };
}

function createStatusBar() {
  const bar = document.createElement('div');
  bar.className = 'client-hover-status';
  bar.setAttribute('role', 'status');
  bar.setAttribute('aria-live', 'polite');
  bar.setAttribute('aria-hidden', 'true');

  const companyEl = document.createElement('div');
  companyEl.className = 'client-hover-company';

  const location = createMetaRow('client-hover-location-row', 'City: ');
  const service = createMetaRow('client-hover-service-row', 'Services Provided: ');

  bar.append(companyEl, location.rowEl, service.rowEl);
  document.body.appendChild(bar);
  return { bar, companyEl, location, service };
}

function positionStatus(ui, card) {
  const rect = card.getBoundingClientRect();
  const margin = 12;
  const gap = 8;
  const tipWidth = ui.bar.offsetWidth;
  const tipHeight = ui.bar.offsetHeight;

  const centeredLeft = rect.left + (rect.width - tipWidth) / 2;
  const maxLeft = Math.max(margin, window.innerWidth - tipWidth - margin);
  const left = Math.min(Math.max(margin, centeredLeft), maxLeft);

  let top = rect.bottom + gap;
  if (top + tipHeight > window.innerHeight - margin && rect.top - tipHeight - gap >= margin) {
    top = rect.top - tipHeight - gap;
  }

  ui.bar.style.left = `${Math.round(left)}px`;
  ui.bar.style.top = `${Math.round(top)}px`;
}

function showStatus(ui, card) {
  const company = (card.dataset.company || '').trim();
  if (!company) return;

  const city = (card.dataset.city || '').trim();
  const country = (card.dataset.country || '').trim();
  const services = (card.dataset.services || '').trim();
  activeCard = card;

  ui.companyEl.textContent = company;

  const locationLabel = country ? 'Country: ' : 'City: ';
  const locationValue = country || city;
  ui.location.rowEl.hidden = !locationValue;
  ui.location.labelEl.textContent = locationLabel;
  ui.location.valueEl.textContent = locationValue;

  ui.service.rowEl.hidden = !services;
  ui.service.valueEl.textContent = services;

  positionStatus(ui, card);
  ui.bar.classList.add('is-visible');
  ui.bar.setAttribute('aria-hidden', 'false');
}

function hideStatus(ui, card) {
  if (card && activeCard !== card) return;
  activeCard = null;
  ui.bar.classList.remove('is-visible');
  ui.bar.setAttribute('aria-hidden', 'true');
}

const CLIENT_CARD_SELECTOR = '.sector-logo[data-company], .client-logo-card[data-company]';

export function initClientHoverStatus() {
  const cards = document.querySelectorAll(CLIENT_CARD_SELECTOR);
  if (!cards.length) return;

  if (!statusBar) statusBar = createStatusBar();
  const ui = statusBar;

  cards.forEach((card) => {
    card.addEventListener('mouseenter', () => showStatus(ui, card));
    card.addEventListener('mouseleave', () => hideStatus(ui, card));
    card.addEventListener('focusin', () => showStatus(ui, card));
    card.addEventListener('focusout', (event) => {
      if (!card.contains(event.relatedTarget)) hideStatus(ui, card);
    });
    card.addEventListener('click', () => showStatus(ui, card));
  });

  const reposition = () => {
    if (activeCard) positionStatus(ui, activeCard);
  };
  window.addEventListener('scroll', reposition, { passive: true });
  window.addEventListener('resize', reposition, { passive: true });

  document.addEventListener('click', (event) => {
    if (!event.target.closest(CLIENT_CARD_SELECTOR)) hideStatus(ui);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') hideStatus(ui);
  });
}
