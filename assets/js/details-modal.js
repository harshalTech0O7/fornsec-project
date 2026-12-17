/* ==========================================================================
   FORnSEC — "View more" details popup
   A button with [data-details="<id>"] opens a popup showing a copy of the
   hidden element with that id (marked .details-source). The popup takes its
   label, title, accent colour and action buttons from the card the button
   sits in, so the same component serves product and service cards.
   ========================================================================== */

const ICON_CLOSE =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';

const SKIP_CLASSES = new Set(['card', 'card-accent-top', 'reveal', 'visible']);

let modal = null;
let lastFocus = null;

function el(selector) {
  return modal.querySelector(selector);
}

function build() {
  const root = document.createElement('div');
  root.className = 'cert-modal details-modal';
  root.hidden = true;
  root.innerHTML = `
    <div class="cert-modal-backdrop" data-details-action="close"></div>
    <div class="cert-modal-panel details-modal-panel" role="dialog" aria-modal="true" aria-labelledby="details-modal-title">
      <header class="cert-modal-header">
        <div class="cert-modal-heading">
          <span class="cert-modal-label details-modal-label"></span>
          <h2 class="cert-modal-title details-modal-title" id="details-modal-title"></h2>
          <p class="cert-modal-subtitle details-modal-subtitle"></p>
        </div>
        <button type="button" class="cert-icon-btn details-close" data-details-action="close" aria-label="Close details">${ICON_CLOSE}</button>
      </header>
      <div class="details-modal-body" tabindex="0"></div>
      <footer class="details-modal-footer"></footer>
    </div>`;
  root.addEventListener('click', (event) => {
    // Close on the close button or backdrop, and on a link to another part of
    // the page so the page can scroll to it.
    if (event.target.closest('[data-details-action="close"], .details-modal-body a[href^="#"]')) close();
  });
  root.addEventListener('keydown', onKeydown);
  document.body.appendChild(root);
  return root;
}

function cleanClone(node) {
  const copy = node.cloneNode(true);
  copy.removeAttribute('id');
  copy.removeAttribute('hidden');
  copy.querySelectorAll('[id]').forEach((child) => child.removeAttribute('id'));
  copy.querySelectorAll('.reveal').forEach((child) => child.classList.add('visible'));
  return copy;
}

function fill(trigger, source) {
  const card = trigger.closest('article') || source.parentElement;
  const panel = el('.details-modal-panel');
  const body = el('.details-modal-body');
  const footer = el('.details-modal-footer');

  // Accent colour and card styling context.
  const styles = getComputedStyle(card);
  ['--accent', '--accent-rgb'].forEach((prop) => {
    const value = styles.getPropertyValue(prop).trim();
    if (value) panel.style.setProperty(prop, value);
    else panel.style.removeProperty(prop);
  });
  const context = Array.from(card.classList).filter((name) => !SKIP_CLASSES.has(name));
  body.className = 'details-modal-body';
  footer.className = 'details-modal-footer';
  context.forEach((name) => {
    body.classList.add(name);
    footer.classList.add(name);
  });

  // Heading.
  const badge = card.querySelector('.badge');
  const heading = card.querySelector('.product-name, h3, h2');
  const tagline = card.querySelector('.product-tagline, .service-tagline');
  el('.details-modal-label').textContent = trigger.dataset.detailsLabel || (badge ? badge.textContent.trim() : '');
  el('.details-modal-title').textContent = trigger.dataset.detailsTitle || (heading ? heading.textContent.trim() : '');
  const subtitle = el('.details-modal-subtitle');
  subtitle.textContent = tagline ? tagline.textContent.trim() : '';
  subtitle.hidden = !tagline;

  // Content.
  body.replaceChildren(...Array.from(cleanClone(source).childNodes));
  body.scrollTop = 0;

  // Actions.
  const actions = card.querySelector('[data-details-actions]');
  footer.replaceChildren();
  if (actions) footer.appendChild(cleanClone(actions));
  footer.hidden = !actions;
}

function open(trigger) {
  const source = document.getElementById(trigger.dataset.details);
  if (!source) return;
  if (!modal) modal = build();
  lastFocus = trigger;
  fill(trigger, source);
  modal.hidden = false;
  document.documentElement.classList.add('cert-modal-open');
  trigger.setAttribute('aria-expanded', 'true');
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    el('.details-close').focus();
  });
}

function close() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  modal.hidden = true;
  document.documentElement.classList.remove('cert-modal-open');
  if (lastFocus) {
    lastFocus.setAttribute('aria-expanded', 'false');
    if (document.contains(lastFocus)) lastFocus.focus();
  }
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }
  if (event.key !== 'Tab') return;
  const focusable = Array.from(modal.querySelectorAll('button, a[href], [tabindex="0"]')).filter(
    (node) => node.offsetParent !== null
  );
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

export function initDetailsModal() {
  if (!document.querySelector('[data-details]')) return;
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-details]');
    if (!trigger) return;
    event.preventDefault();
    open(trigger);
  });
}
