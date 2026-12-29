const issues = document.querySelector('.service-issues');
const ticker = issues.querySelector('.cfi-ticker');
const track = ticker.querySelector('.cfi-ticker-track');
const duplicate = track.firstElementChild.cloneNode(true);
duplicate.setAttribute('aria-hidden', 'true');
duplicate.removeAttribute('role');
for (const button of duplicate.querySelectorAll('button')) button.tabIndex = -1;
track.append(duplicate);
ticker.classList.add('is-looping');

const toggle = ticker.querySelector('.cfi-ticker-control');
toggle.hidden = false;
toggle.addEventListener('click', () => {
  const paused = ticker.classList.toggle('is-paused');
  toggle.setAttribute('aria-pressed', String(paused));
  toggle.setAttribute('aria-label', paused ? 'Resume issue marquee' : 'Pause issue marquee');
  toggle.firstElementChild.textContent = paused ? '▶' : 'Ⅱ';
});

const status = issues.querySelector('.service-issue-status');
const issueName = status.querySelector('strong');
const issueFix = status.querySelector('span');

function showIssue(event) {
  const pill = event.target.closest('button[data-fix]');
  if (!pill || issueFix.textContent === pill.dataset.fix) return;
  issueName.textContent = pill.lastChild.textContent.trim();
  issueFix.textContent = pill.dataset.fix;
  status.scrollLeft = 0;
}

for (const eventName of ['pointerover', 'focusin', 'click']) {
  track.addEventListener(eventName, showIssue);
}

for (const card of document.querySelectorAll('.service-spotlight :is(.cfi-case, .toolkit-card)')) {
  card.addEventListener('pointermove', event => {
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--spot-x', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--spot-y', `${event.clientY - bounds.top}px`);
  });
}
