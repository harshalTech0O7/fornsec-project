const impacts = [
  'ongoing attacker activity can put more systems at risk.',
  'encrypted files can interrupt operations and limit recovery options.',
  'stolen login details make it harder to distinguish authorised activity from misuse.',
  'movement between systems widens the set of devices and accounts to examine.',
  'suspected data theft requires tracing what left, when, and from which systems.',
  'prolonged undetected access gives the attacker more time to reach other systems.',
  'altered or missing logs make the incident timeline harder to reconstruct.',
  'the incident’s severity can trigger the response times and contacts agreed in the retainer.',
];

const ticker = document.querySelector('.ir-ticker');
const status = document.querySelector('.ir-impact');

if (ticker && status) {
  const pills = [...ticker.querySelectorAll('[data-incident]')];
  const descriptions = new Map(
    pills.filter(pill => pill.tagName === 'BUTTON').map(pill => [
      pill.dataset.incident,
      pill.dataset.impact ?? impacts[Number(pill.dataset.incident)],
    ]),
  );
  const title = status.querySelector('strong');
  const description = status.querySelector('.ir-impact-description');

  function showImpact(pill) {
    const selected = pill.dataset.incident;
    const impact = descriptions.get(selected);
    if (impact === undefined) return;

    title.textContent = pill.lastChild.textContent.trim();
    description.textContent = impact;
    for (const item of pills) item.toggleAttribute('data-active', item.dataset.incident === selected);
  }

  for (const eventName of ['pointerover', 'click', 'focusin']) {
    ticker.addEventListener(eventName, event => {
      const pill = event.target.closest('[data-incident]');
      if (!pill || (eventName === 'pointerover' && pill.contains(event.relatedTarget))) return;
      showImpact(pill);
    });
  }

  showImpact(pills[0]);
}
