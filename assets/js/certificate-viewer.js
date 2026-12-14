/* ==========================================================================
   FORnSEC — Certificate viewer popup
   Any element with [data-certificate="<id>"] opens the matching certificate.
   ========================================================================== */

const CERTIFICATES = {
  gdpr: {
    label: 'Regulatory compliance',
    title: 'GDPR',
    subtitle: 'General Data Protection Regulation',
    issuer: 'SQC Certification Services Pvt. Ltd.',
    number: 'GD1451277582026',
    issued: '9 December 2026',
    expires: '8 December 2029',
    image: 'assets/certificates/gdpr-certificate.jpg',
    pdf: 'assets/certificates/gdpr-certificate.pdf',
  },
  iso27001: {
    label: 'ISO certification',
    title: 'ISO/IEC 27001:2022',
    subtitle: 'Information Security Management System',
    issuer: 'QRO Certification LLP',
    number: '3050251112126IS',
    issued: '12 November 2025',
    expires: '11 November 2028',
    image: 'assets/certificates/iso27001-certificate.jpg',
    pdf: 'assets/certificates/iso27001-certificate.pdf',
  },
  iso22301: {
    label: 'ISO certification',
    title: 'ISO 22301:2019',
    subtitle: 'Business Continuity Management Systems',
    issuer: 'SQC Certification Services Pvt. Ltd.',
    number: 'BC1441246012026',
    issued: '9 December 2026',
    expires: '8 December 2029',
    image: 'assets/certificates/iso22301-certificate.jpg',
    pdf: 'assets/certificates/iso22301-certificate.pdf',
  },
};

const ICON_CLOSE =
  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
const ICON_PREV =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="15 18 9 12 15 6"></polyline></svg>';
const ICON_NEXT =
  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="9 18 15 12 9 6"></polyline></svg>';
const ICON_DOWNLOAD =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>';
const ICON_ZOOM =
  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line><line x1="11" y1="8" x2="11" y2="14"></line><line x1="8" y1="11" x2="14" y2="11"></line></svg>';

let modal = null;
let order = [];
let currentId = null;
let lastFocus = null;

function el(selector) {
  return modal.querySelector(selector);
}

function build() {
  const root = document.createElement('div');
  root.className = 'cert-modal';
  root.hidden = true;
  root.innerHTML = `
    <div class="cert-modal-backdrop" data-cert-action="close"></div>
    <div class="cert-modal-panel" role="dialog" aria-modal="true" aria-labelledby="cert-modal-title" aria-describedby="cert-modal-meta">
      <header class="cert-modal-header">
        <div class="cert-modal-heading">
          <span class="cert-modal-label"></span>
          <h2 class="cert-modal-title" id="cert-modal-title"></h2>
          <p class="cert-modal-subtitle"></p>
        </div>
        <button type="button" class="cert-icon-btn cert-close" data-cert-action="close" aria-label="Close certificate">${ICON_CLOSE}</button>
      </header>
      <div class="cert-modal-body">
        <button type="button" class="cert-icon-btn cert-nav cert-prev" data-cert-action="prev" aria-label="Previous certificate">${ICON_PREV}</button>
        <div class="cert-stage">
          <div class="cert-loader" aria-hidden="true"></div>
          <img class="cert-image" alt="" decoding="async">
        </div>
        <button type="button" class="cert-icon-btn cert-nav cert-next" data-cert-action="next" aria-label="Next certificate">${ICON_NEXT}</button>
      </div>
      <footer class="cert-modal-footer">
        <dl class="cert-meta" id="cert-modal-meta">
          <div><dt>Certificate no.</dt><dd data-cert-field="number"></dd></div>
          <div><dt>Issued by</dt><dd data-cert-field="issuer"></dd></div>
          <div><dt>Certified on</dt><dd data-cert-field="issued"></dd></div>
          <div><dt>Valid until</dt><dd data-cert-field="expires"></dd></div>
        </dl>
        <div class="cert-actions">
          <a class="btn btn-outline btn-sm cert-open" target="_blank" rel="noopener">${ICON_ZOOM}<span>Full size</span></a>
          <a class="btn btn-primary btn-sm cert-download" download>${ICON_DOWNLOAD}<span>Download PDF</span></a>
        </div>
      </footer>
    </div>`;
  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-cert-action]');
    if (!button) return;
    const action = button.dataset.certAction;
    if (action === 'close') close();
    if (action === 'prev') step(-1);
    if (action === 'next') step(1);
  });
  root.addEventListener('keydown', onKeydown);
  document.body.appendChild(root);
  return root;
}

function show(id) {
  const cert = CERTIFICATES[id];
  if (!cert) return;
  currentId = id;
  el('.cert-modal-label').textContent = cert.label;
  el('.cert-modal-title').textContent = cert.title;
  el('.cert-modal-subtitle').textContent = cert.subtitle;
  Object.entries({ number: cert.number, issuer: cert.issuer, issued: cert.issued, expires: cert.expires }).forEach(
    ([field, value]) => {
      el(`[data-cert-field="${field}"]`).textContent = value;
    }
  );

  const stage = el('.cert-stage');
  const img = el('.cert-image');
  stage.classList.add('is-loading');
  img.onload = () => stage.classList.remove('is-loading');
  img.onerror = () => stage.classList.remove('is-loading');
  img.alt = `${cert.title} certificate issued to FORnSEC Solutions Private Limited by ${cert.issuer}`;
  img.src = cert.image;

  el('.cert-open').href = cert.image;
  const download = el('.cert-download');
  download.href = cert.pdf;
  download.setAttribute('download', `FORnSEC-${cert.title.replace(/[^A-Za-z0-9]+/g, '-')}-Certificate.pdf`);

  const multiple = order.length > 1;
  el('.cert-prev').hidden = !multiple;
  el('.cert-next').hidden = !multiple;
}

function step(delta) {
  if (order.length < 2) return;
  const index = order.indexOf(currentId);
  show(order[(index + delta + order.length) % order.length]);
}

function open(id, trigger) {
  if (!modal) modal = build();
  lastFocus = trigger || document.activeElement;
  show(id);
  modal.hidden = false;
  document.documentElement.classList.add('cert-modal-open');
  requestAnimationFrame(() => {
    modal.classList.add('is-open');
    el('.cert-close').focus();
  });
}

function close() {
  if (!modal || modal.hidden) return;
  modal.classList.remove('is-open');
  modal.hidden = true;
  document.documentElement.classList.remove('cert-modal-open');
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    event.preventDefault();
    close();
    return;
  }
  if (event.key === 'ArrowLeft') step(-1);
  if (event.key === 'ArrowRight') step(1);
  if (event.key !== 'Tab') return;
  const focusable = Array.from(modal.querySelectorAll('button:not([hidden]), a[href]')).filter(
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

export function initCertificateViewer() {
  const triggers = Array.from(document.querySelectorAll('[data-certificate]'));
  if (!triggers.length) return;
  order = [...new Set(triggers.map((t) => t.dataset.certificate))].filter((id) => CERTIFICATES[id]);
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-certificate]');
    if (!trigger || !CERTIFICATES[trigger.dataset.certificate]) return;
    event.preventDefault();
    open(trigger.dataset.certificate, trigger);
  });
}
