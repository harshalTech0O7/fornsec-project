/* Interactive global presence map highlight controller for client.html */
const LOCATION_LABELS = {
  nagpur: 'Nagpur Office — India Head Office',
  mumbai: 'Mumbai Office — India Corporate Office',
  canada: 'Canada — International Client Region',
  usa: 'USA — International Client Region',
  nigeria: 'Nigeria — International Client Region',
  dubai: 'Dubai (UAE) — International Client Region',
  turkey: 'Turkey — International Client Region',
  japan: 'Japan — International Client Region',
  luxembourg: 'Luxembourg — International Client Region',
  malaysia: 'Malaysia — International Client Region'
};

export function initGlobalMap() {
  const card = document.querySelector('.global-map-card');
  if (!card) return;

  const statusEl = card.querySelector('#global-map-status');
  const pins = card.querySelectorAll('.map-pin[data-location]');
  const chips = card.querySelectorAll('.map-chip[data-location]');

  const activateLocation = (location) => {
    if (!location || !LOCATION_LABELS[location]) return;

    pins.forEach((pin) => {
      pin.classList.toggle('is-focused', pin.dataset.location === location);
    });
    chips.forEach((chip) => {
      chip.classList.toggle('is-focused', chip.dataset.location === location);
    });
    if (statusEl) {
      statusEl.textContent = LOCATION_LABELS[location];
    }
  };

  [...pins, ...chips].forEach((el) => {
    const location = el.dataset.location;
    el.addEventListener('mouseenter', () => activateLocation(location));
    el.addEventListener('click', () => activateLocation(location));
    el.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        activateLocation(location);
      }
    });
  });
}
