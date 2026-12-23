/* Interactive Leaflet + OpenStreetMap controller for FORnSEC office locations */
const OFFICES = {
  nagpur: {
    coords: [21.1165, 79.0432],
    title: 'FORnSEC Head Office — Nagpur',
    address: 'Indraprasth Society, Poonam Vihar, Plot No.117, Part-1, Swavalambi Nagar, Nagpur, Maharashtra 440022'
  },
  mumbai: {
    coords: [19.2314, 72.9718],
    title: 'FORnSEC Corporate Office — Mumbai',
    address: 'Happy Valley, Manpada, Thane West Mumbai, Maharashtra, 400607'
  }
};

function buildPopupContent(office) {
  const wrap = document.createElement('div');
  wrap.className = 'office-popup';
  const heading = document.createElement('strong');
  heading.textContent = office.title;
  const text = document.createElement('p');
  text.textContent = office.address;
  wrap.append(heading, text);
  return wrap;
}

export function initOfficeMap() {
  const container = document.querySelector('#office-map');
  if (!container || typeof window.L === 'undefined') return;

  const L = window.L;
  const map = L.map(container, { scrollWheelZoom: false });

  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  const makePinIcon = (label) =>
    L.divIcon({
      className: 'fornsec-map-pin',
      html: `<span class="pin-marker-dot"></span><span class="pin-marker-label">${label}</span>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

  const nagpurMarker = L.marker(OFFICES.nagpur.coords, { icon: makePinIcon('Nagpur') })
    .addTo(map)
    .bindPopup(buildPopupContent(OFFICES.nagpur));

  const mumbaiMarker = L.marker(OFFICES.mumbai.coords, { icon: makePinIcon('Mumbai') })
    .addTo(map)
    .bindPopup(buildPopupContent(OFFICES.mumbai));

  const bounds = L.latLngBounds([OFFICES.nagpur.coords, OFFICES.mumbai.coords]);
  map.fitBounds(bounds, { padding: [48, 48] });

  const tabs = document.querySelectorAll('.map-tab[data-office]');
  const setActiveTab = (officeKey) => {
    tabs.forEach((btn) => {
      const isCurrent = btn.dataset.office === officeKey;
      btn.classList.toggle('is-active', isCurrent);
      btn.setAttribute('aria-selected', String(isCurrent));
    });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.dataset.office;
      setActiveTab(key);

      if (key === 'both') {
        map.closePopup();
        map.flyToBounds(bounds, { padding: [48, 48], duration: 0.7 });
      } else if (key === 'nagpur') {
        map.flyTo(OFFICES.nagpur.coords, 15, { duration: 0.7 });
        nagpurMarker.openPopup();
      } else if (key === 'mumbai') {
        map.flyTo(OFFICES.mumbai.coords, 15, { duration: 0.7 });
        mumbaiMarker.openPopup();
      }
    });
  });

  nagpurMarker.on('click', () => setActiveTab('nagpur'));
  mumbaiMarker.on('click', () => setActiveTab('mumbai'));
}
