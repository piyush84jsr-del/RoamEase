/* RoamEase 360° Virtual Tours — shared Google Street View viewer.
   Uses each destination's existing coordinates; leaves map/chatbot/planner untouched. */
(function () {
  'use strict';
  const byId = id => document.getElementById(id);
  const search = byId('virtualSearch'), stateFilter = byId('virtualStateFilter');
  const statusFilter = byId('virtualStatusFilter'), grid = byId('virtualTourGrid');
  const resultCount = byId('virtualResultCount'), totalCount = byId('virtualTotalCount');
  const readyCount = byId('virtualReadyCount'), modal = byId('virtualTourModal');
  const viewer = byId('virtualStreetView'), viewerTitle = byId('virtualViewerTitle');
  const viewerStatus = byId('virtualViewerStatus'), externalLink = byId('virtualGoogleMapsLink');
  const closeButton = byId('virtualViewerClose');
  if (!grid) return;

  let destinations = [], streetViewService;
  const coverage = new Map();
  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const hasCoordinates = place => Number.isFinite(Number(place.lat)) && Number.isFinite(Number(place.lng));

  function render() {
    const q = (search?.value || '').trim().toLowerCase();
    const state = stateFilter?.value || '', status = statusFilter?.value || 'all';
    const filtered = destinations.filter(place => {
      const haystack = [place.name, place.location, place.state, place.category].join(' ').toLowerCase();
      const found = coverage.get(place.id) === true;
      return (!q || haystack.includes(q)) && (!state || place.state === state) &&
        (status === 'all' || (status === 'available' ? found : !found));
    });
    resultCount.textContent = `${filtered.length} destination${filtered.length === 1 ? '' : 's'}`;
    if (!filtered.length) {
      grid.innerHTML = '<div class="virtual-empty">No destinations match your search. Try another monument or state.</div>';
      return;
    }
    grid.innerHTML = filtered.map(place => {
      const found = coverage.get(place.id) === true;
      const notFound = coverage.get(place.id) === false;
      const label = found ? '360° found' : notFound ? 'No nearby Street View' : 'Check 360° coverage';
      return `<article class="virtual-tour-card">
        <div class="virtual-card-art" aria-hidden="true"><span>360°</span><small>VIRTUAL INDIA</small></div>
        <div class="virtual-card-content">
          <div class="virtual-card-meta"><span>${escapeHtml(place.state || 'India')}</span><span class="virtual-status ${found ? 'is-ready' : notFound ? 'is-unavailable' : ''}">${label}</span></div>
          <h4>${escapeHtml(place.name)}</h4>
          <p class="virtual-card-location">${escapeHtml(place.location || place.state || 'India')}</p>
          <p class="virtual-card-description">${escapeHtml(place.description || 'Explore this destination in an immersive street-level view, where coverage is available.')}</p>
          <button type="button" class="virtual-card-action" data-open-panorama="${escapeHtml(place.id)}">${notFound ? 'Try Google Maps anyway' : 'Open 360° view'} <span aria-hidden="true">↗</span></button>
        </div>
      </article>`;
    }).join('');
  }

  function waitForGoogleMaps(timeout = 12000) {
    return new Promise((resolve, reject) => {
      const start = Date.now();
      (function check() {
        if (window.google?.maps?.StreetViewService && window.google?.maps?.StreetViewPanorama) resolve(window.google.maps);
        else if (Date.now() - start > timeout) reject(new Error('Google Maps did not load. Check the Maps JavaScript API key, API restrictions, billing and internet connection.'));
        else window.setTimeout(check, 250);
      })();
    });
  }

  function openModal(place) {
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('virtual-viewer-open');
    viewerTitle.textContent = place.name;
    viewerStatus.textContent = 'Checking for nearby 360° Street View imagery…';
    viewer.innerHTML = '<div class="virtual-viewer-message">Connecting to Google Street View…</div>';
    externalLink.href = `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${encodeURIComponent(place.lat + ',' + place.lng)}`;
    closeButton?.focus();
    if (!hasCoordinates(place)) {
      viewerStatus.textContent = 'Coordinates are not available for this destination.';
      viewer.innerHTML = '<div class="virtual-viewer-message">This destination has no coordinates for a Street View lookup.</div>';
      return;
    }
    waitForGoogleMaps().then(maps => {
      if (modal.hidden) return;
      if (!streetViewService) streetViewService = new maps.StreetViewService();
      streetViewService.getPanorama({
        location: new maps.LatLng(Number(place.lat), Number(place.lng)),
        radius: 5000,
        preference: maps.StreetViewPreference.BEST
      }, (data, result) => {
        if (modal.hidden) return;
        if (result !== maps.StreetViewStatus.OK || !data?.location?.pano) {
          coverage.set(place.id, false);
          viewerStatus.textContent = 'No Google Street View panorama was found within 5 km.';
          viewer.innerHTML = '<div class="virtual-viewer-message"><strong>No 360° Street View coverage found nearby.</strong><br>Try the Google Maps link below to check other nearby viewpoints. This destination remains in your catalogue.</div>';
          render();
          return;
        }
        coverage.set(place.id, true);
        viewer.innerHTML = '';
        new maps.StreetViewPanorama(viewer, {
          pano: data.location.pano, pov: { heading: 34, pitch: 0 }, zoom: 0,
          addressControl: true, fullscreenControl: true, motionTracking: false,
          linksControl: true, panControl: true, enableCloseButton: false
        });
        viewerStatus.textContent = '360° Street View loaded. Drag to look around; use controls to zoom.';
        render();
      });
    }).catch(error => {
      console.error('RoamEase Street View:', error);
      viewerStatus.textContent = 'Google Street View could not be loaded.';
      viewer.innerHTML = `<div class="virtual-viewer-message"><strong>Unable to connect to Google Street View.</strong><br>${escapeHtml(error.message)}<br>Use the Google Maps link below as an alternative.</div>`;
    });
  }

  function closeModal() {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('virtual-viewer-open');
  }

  grid.addEventListener('click', event => {
    const button = event.target.closest('[data-open-panorama]');
    if (!button) return;
    const place = destinations.find(item => item.id === button.dataset.openPanorama);
    if (place) openModal(place);
  });
  closeButton?.addEventListener('click', closeModal);
  modal?.addEventListener('click', event => { if (event.target === modal) closeModal(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && modal && !modal.hidden) closeModal(); });
  [search, stateFilter, statusFilter].forEach(control => control?.addEventListener('input', render));
  stateFilter?.addEventListener('change', render);

  async function init() {
    try {
      const response = await fetch('places-data.json', { cache: 'no-cache' });
      if (!response.ok) throw new Error(`Could not load places-data.json (${response.status})`);
      const data = await response.json();
      if (!Array.isArray(data)) throw new Error('The destination data format is not an array.');
      destinations = data.map((place, index) => ({
        id: String(place.name || `destination-${index + 1}`).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || `destination-${index + 1}`,
        name: place.name || `Destination ${index + 1}`, location: place.location || '',
        state: place.state || '', category: place.category || '', description: place.description || '',
        lat: place.lat, lng: place.lng
      }));
      totalCount.textContent = String(destinations.length);
      readyCount.textContent = 'On demand';
      [...new Set(destinations.map(place => place.state).filter(Boolean))].sort((a,b) => a.localeCompare(b)).forEach(state => {
        const option = document.createElement('option'); option.value = state; option.textContent = state;
        stateFilter.appendChild(option);
      });
      render();
    } catch (error) {
      console.error('RoamEase Virtual Tours catalogue:', error);
      grid.innerHTML = '<div class="virtual-empty">The destination catalogue could not be loaded. Please check that the server is running and places-data.json is available.</div>';
      resultCount.textContent = 'Catalogue unavailable';
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
