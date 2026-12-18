/* Office location map view switcher for the consultation page */
export function initMapTabs() {
  const frame = document.querySelector('#office-map-frame');
  const tabs = document.querySelectorAll('.map-tab');
  if (!frame || !tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mapSrc = tab.dataset.mapSrc;
      const mapLabel = tab.dataset.mapLabel;
      if (!mapSrc) return;

      tabs.forEach((btn) => {
        const isCurrent = btn === tab;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', String(isCurrent));
      });

      if (frame.getAttribute('src') !== mapSrc) {
        frame.setAttribute('src', mapSrc);
      }
      if (mapLabel) {
        frame.setAttribute('title', mapLabel);
      }
    });
  });
}
