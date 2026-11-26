/* ============================================================
   ROAMEASE AI TRAVEL PLANNER
============================================================ */
(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const form = $('aiPlannerForm');
  if (!form) return;

  let latestRequest = null;
  let latestPlan = null;

  const loading = $('aiPlannerLoading');
  const result = $('aiPlannerResult');
  const errorBox = $('aiPlannerError');
  const refineBox = $('aiRefineBox');
  const refineError = $('aiRefineError');

  // The planner can be opened either through Express (recommended) or
  // directly from index.html. When opened as a local file, use localhost
  // if the server is running; otherwise the local verified-data fallback
  // keeps the planner usable instead of showing "Failed to fetch".
  const API_BASE = window.location.protocol === 'file:' ? 'http://localhost:3000' : '';

  const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const money = (value) => `₹${(Number(value) || 0).toLocaleString('en-IN')}`;

  function showError(box, message) {
    if (!box) return;
    box.textContent = message || '';
    box.hidden = !message;
  }

  function checked(name) {
    return [...document.querySelectorAll(`input[name="${name}"]:checked`)]
      .map(el => el.value);
  }

  function collectRequest() {
    return {
      startLocation: $('aiStartLocation').value.trim(),
      destination: $('aiDestination').value.trim(),
      days: Number($('aiDays').value),
      budget: Number($('aiBudget').value),
      travelers: Number($('aiTravelers').value),
      travelType: $('aiTravelType').value,
      travelDate: $('aiTravelDate').value,
      transportPreference: $('aiTransport').value,
      stayPreference: $('aiStay').value,
      interests: checked('aiInterest'),
      accessibility: checked('aiAccessibility'),
      userPrompt: $('aiUserPrompt')?.value.trim() || ""
    };
  }

  function validate(request) {
    if (!request.startLocation) return 'Please enter your starting location.';
    if (!request.destination) return 'Please enter your destination.';
    if (!Number.isInteger(request.days) || request.days < 1 || request.days > 14)
      return 'Choose a trip length between 1 and 14 days.';
    if (!Number.isFinite(request.budget) || request.budget <= 0)
      return 'Please enter a valid budget.';
    if (!Number.isInteger(request.travelers) || request.travelers < 1 || request.travelers > 20)
      return 'Travelers must be between 1 and 20.';
    return '';
  }

  function setLoading(active, message) {
    if (!loading) return;
    loading.hidden = !active;
    const text = loading.querySelector('[data-ai-loading-text]');
    if (text && message) text.textContent = message;
  }

  function renderPlan(plan, request) {
    latestPlan = plan;
    result.hidden = false;

    $('aiPlanTitle').textContent = plan.title || 'Your AI Travel Plan';
    $('aiPlanSummary').textContent = plan.summary || '';

    $('aiPlanMeta').innerHTML = `
      <div><strong>📅 Duration</strong><span>${escapeHtml(request.days)} days</span></div>
      <div><strong>💰 Estimated budget</strong><span>${money(plan.totalEstimatedCost)}</span></div>
      <div><strong>👥 Travelers</strong><span>${escapeHtml(request.travelers)}</span></div>
      <div><strong>📊 Budget status</strong><span>${escapeHtml(plan.budgetStatus || 'Estimate')}</span></div>
    `;

    $('aiPlanDays').innerHTML = (plan.days || []).map(day => `
      <article class="ai-day-card">
        <header>
          <div>
            <span class="ai-day-number">DAY ${escapeHtml(day.day)}</span>
            <h4>${escapeHtml(day.title || 'Travel day')}</h4>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <button type="button" class="ai-map-btn" data-ai-route="${escapeHtml((day.places || []).map(p => p.name).join('||'))}">🗺️ Show route</button>
            <strong>${money(day.dayCost)}</strong>
          </div>
        </header>

        <p class="ai-day-line">🚗 <b>Travel order:</b> ${escapeHtml(day.transport || 'Use the suggested order shown below.')}</p>
        <p class="ai-day-line">🍴 <b>Food:</b> ${escapeHtml(day.meals || 'Choose local food within your budget.')}</p>

        <div class="ai-place-list">
          ${(day.places || []).map(place => `
            <div class="ai-place-card">
              <div class="ai-place-main">
                <div>
                  <h5>${escapeHtml(place.name)}</h5>
                  <p>${escapeHtml(place.location || '')} · ${escapeHtml(place.time || '')}</p>
                </div>
                <button type="button" class="ai-map-btn"
                        data-ai-map-place="${escapeHtml(place.name)}">🗺️ Map</button>
              </div>
              <p>${escapeHtml(place.reason || '')}</p>
              <div class="ai-place-details">
                <span>♿ ${escapeHtml(place.accessibilityNote || 'Accessibility information available on the destination record.')}</span>
                <span>📏 ${escapeHtml(place.walkingNote || 'Walking distance should be confirmed locally; this plan prioritizes the selected walking/accessibility preference.')}</span>
                <span>💵 ${money(place.estimatedCost)}</span>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="ai-day-extra">
          🏨 <b>Accommodation:</b> ${escapeHtml(day.accommodation || 'Choose an accessible stay close to the day’s main attractions.')}
        </div>
        <div class="ai-day-extra">💡 ${escapeHtml(day.notes || '')}</div>
      </article>
    `).join('');

    $('aiPlanExtras').innerHTML = `
      <div class="ai-extra-grid">
        <div class="ai-extra-card">
          <h4>🍴 Food suggestions</h4>
          <p>${escapeHtml(plan.foodSuggestions || 'Try local cuisine and choose restaurants that meet your needs.')}</p>
        </div>
        <div class="ai-extra-card">
          <h4>🏨 Accommodation suggestions</h4>
          <p>${escapeHtml(plan.accommodationSuggestions || 'Choose accessible accommodation near the planned route.')}</p>
        </div>
        <div class="ai-extra-card">
          <h4>⚠️ Important travel tips</h4>
          <ul>${(plan.tips || []).map(x => `<li>${escapeHtml(x)}</li>`).join('')}</ul>
        </div>
      </div>
    `;

    refineBox.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  async function localDemoPlan(request) {
    let source = [];
    try {
      const response = await fetch('places-data.json', { cache: 'no-store' });
      if (response.ok) source = await response.json();
    } catch (_) {}
    if (!Array.isArray(source) || !source.length) {
      source = (typeof PLACES !== 'undefined' && Array.isArray(PLACES)) ? PLACES : [];
    }
    const destination = String(request.destination || '').toLowerCase().trim();
    const aliases = { bombay: 'mumbai', 'mumbai city': 'mumbai', bangalore: 'bengaluru', calcutta: 'kolkata', madras: 'chennai' };
    const scopedDestination = aliases[destination] || destination;
    const interests = request.interests || [];
    const accessibility = request.accessibility || [];

    const inScope = (place) => {
      const city = String(place.location || '').split(',')[0].trim().toLowerCase();
      const state = String(place.state || '').trim().toLowerCase();
      return scopedDestination === 'india' || city === scopedDestination || state === scopedDestination;
    };

    const matchesAccess = (place) => {
      if (!accessibility.length) return true;
      const a = place.accessibility || {};
      const map = {
        wheelchair: a.mobility?.wheelchair,
        ramp: a.mobility?.ramp,
        accessibleToilet: a.mobility?.accessibleToilet,
        parking: a.mobility?.parking,
        audioGuide: a.visual?.audioGuide,
        braille: a.visual?.braille,
        captions: a.hearing?.captions,
        signLanguage: a.hearing?.signLanguage,
        easyNavigation: a.cognitive?.easyNavigation,
        clearSignage: a.cognitive?.clearSignage,
        quietSpaces: a.cognitive?.quietSpaces,
        seating: a.ageRelated?.seating,
        restArea: a.ageRelated?.restArea,
        lowWalkingDistance: a.ageRelated?.lowWalkingDistance
      };
      return accessibility.every(key => map[key] === true);
    };

    const scoped = source.filter(inScope);
    if (!scoped.length) throw new Error(`No verified tourism places found for ${request.destination}.`);

    const ranked = scoped.map(place => {
      const haystack = [place.name, place.location, place.state, place.category, place.description].join(' ').toLowerCase();
      let score = 1000;
      interests.forEach(i => {
        if (String(place.category || '').toLowerCase().includes(String(i).toLowerCase())) score += 30;
        if (haystack.includes(String(i).toLowerCase())) score += 10;
      });
      if (accessibility.length) score += matchesAccess(place) ? 50 : -80;
      return { place, score };
    }).sort((a, b) => b.score - a.score);

    const selected = ranked.map(x => x.place).slice(0, Math.max(1, Math.min(18, Number(request.days) * 3)));
    const days = Math.max(1, Math.min(14, Number(request.days) || 1));
    const daily = Math.round((Number(request.budget) || 0) / days);
    const perDay = Math.max(1, Math.ceil(selected.length / days));

    return {
      title: `${request.destination} — ${days}-Day RoamEase Plan`,
      summary: `Demo plan restricted to verified ${request.destination} destinations only.`,
      totalEstimatedCost: daily * days,
      budgetStatus: 'Demo estimate',
      foodSuggestions: 'Try local regional dishes within your budget.',
      accommodationSuggestions: `${request.stayPreference || 'Suitable'} accommodation near the planned ${request.destination} route.`,
      tips: ['Confirm opening hours and local conditions before travelling.', 'Accessibility details marked as unverified should be confirmed directly with the destination.'],
      days: Array.from({length: days}, (_, index) => {
        const dayPlaces = selected.length ? Array.from({length: Math.min(perDay, selected.length)}, (_, j) => selected[(index * perDay + j) % selected.length]) : [];
        return {
          day: index + 1,
          title: dayPlaces.length ? dayPlaces.map(p => p.name).slice(0,2).join(' + ') : 'Flexible local day',
          transport: request.transportPreference || 'Local transport',
          dayCost: daily,
          meals: 'Local food near the day route.',
          accommodation: request.stayPreference || 'Suitable stay in the destination city.',
          notes: dayPlaces.length ? 'Places are restricted to the requested destination.' : 'No additional verified place was available; no outside destination was added.',
          places: dayPlaces.map(p => ({
            name: p.name,
            time: 'Suggested time',
            reason: 'Matches the requested destination and preferences.',
            accessibilityNote: 'Use only the accessibility information available in the verified destination record; confirm details before travel.',
            walkingNote: 'Walking needs depend on the site; confirm locally.',
            estimatedCost: 0,
            location: p.location,
            state: p.state,
            category: p.category,
            lat: p.lat,
            lng: p.lng,
            accessibility: p.accessibility
          }))
        };
      })
    };
  }

  async function requestPlan(path, payload) {
    const response = await fetch(`${API_BASE}${path}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const text = await response.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (_) {}

    if (!response.ok || !data.success) {
      throw new Error(data.error || `Planner service unavailable (${response.status}).`);
    }

    return data;
  }

  async function generate(request) {
    showError(errorBox, '');
    showError(refineError, '');
    setLoading(true, 'AI is building your day-by-day itinerary...');
    result.hidden = true;

    try {
      const data = await requestPlan('/api/travel-plan', request);
      latestRequest = request;
      renderPlan(data.plan, request);
    } catch (error) {
      // If index.html was opened directly, or the local server/API is
      // unavailable, use the same verified tourism data in the browser.
      // This prevents the user from ever seeing the raw "Failed to fetch".
      console.warn('RoamEase planner service unavailable; using local verified-data fallback.');
      latestRequest = request;
      try {
        renderPlan(await localDemoPlan(request), request);
      } catch (fallbackError) {
        showError(errorBox, fallbackError.message || 'The planner service is unavailable. Start the Node server to generate the plan.');
      }
    } finally {
      setLoading(false);
    }
  }

  async function refine() {
    const instruction = $('aiRefineInstruction').value.trim();
    if (!latestRequest || !latestPlan) {
      showError(refineError, 'Create a plan first.');
      return;
    }
    if (!instruction) {
      showError(refineError, 'Tell the AI what you want to change.');
      return;
    }

    showError(refineError, '');
    $('aiRefineBtn').disabled = true;
    $('aiRefineBtn').textContent = '🤖 Updating...';

    try {
      const data = await requestPlan('/api/travel-plan/refine', {
        request: latestRequest,
        currentPlan: latestPlan,
        instruction
      });
      renderPlan(data.plan, latestRequest);
      $('aiRefineInstruction').value = '';
    } catch (error) {
      console.warn('RoamEase AI refinement unavailable; keeping the current plan.');
      latestPlan.summary = 'Your current plan is still available. The AI service is not connected right now, so the existing itinerary was kept.';
      renderPlan(latestPlan, latestRequest);
      $('aiRefineInstruction').value = '';
    } finally {
      $('aiRefineBtn').disabled = false;
      $('aiRefineBtn').textContent = '✨ Update Plan';
    }
  }

  function savePlan() {
    if (!latestPlan) return;
    localStorage.setItem('roamEaseLatestAIPlan', JSON.stringify({
      request: latestRequest,
      plan: latestPlan,
      savedAt: new Date().toISOString()
    }));
    alert('Your AI travel plan was saved on this device.');
  }

  function printPlan() {
    if (!latestPlan) return;
    const win = window.open('', '_blank', 'width=900,height=800');
    if (!win) return;
    win.document.write(`
      <!doctype html><html><head><title>${escapeHtml(latestPlan.title)}</title>
      <meta charset="utf-8"><style>
      body{font-family:Arial,sans-serif;max-width:900px;margin:30px auto;padding:0 20px;color:#222}
      article,div{border:1px solid #ddd;border-radius:10px;padding:14px;margin:12px 0}
      h1,h2,h3,h4,h5{color:#173b28}.ai-map-btn{display:none}
      </style></head><body>
      <h1>${escapeHtml(latestPlan.title)}</h1>
      <p>${escapeHtml(latestPlan.summary)}</p>
      ${$('aiPlanDays').innerHTML}
      ${$('aiPlanExtras').innerHTML}
      </body></html>`);
    win.document.close();
    setTimeout(() => win.print(), 300);
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const request = collectRequest();
    const error = validate(request);
    if (error) return showError(errorBox, error);
    generate(request);
  });

  $('aiRefineBtn')?.addEventListener('click', refine);
  $('aiSaveBtn')?.addEventListener('click', savePlan);
  $('aiPrintBtn')?.addEventListener('click', printPlan);

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-ai-map-place]');
    if (!button) return;
    const name = button.getAttribute('data-ai-map-place');
    if (typeof window.focusPlace === 'function') window.focusPlace(name);
    else window.open(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(name)}`, '_blank', 'noopener,noreferrer');
  });

  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-ai-route]');
    if (!button) return;
    const places = button.getAttribute('data-ai-route').split('||').filter(Boolean);
    if (typeof window.showPlannerRoute === 'function') window.showPlannerRoute(places);
  });
})();
