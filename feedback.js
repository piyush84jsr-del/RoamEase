/* =========================================================
   SUGAM YATRA — DATABASE FEEDBACK
   Destination selector + 1–5 star rating + photos + reviews
========================================================= */
(() => {
  'use strict';

  const API = '/api/reviews';
  const ADMIN_TOKEN_KEY = 'sugamYatraAdminToken';
  let adminToken = localStorage.getItem(ADMIN_TOKEN_KEY) || '';
  const isAdmin = () => !!adminToken;

  function updateAdminUI(){
    const btn=$('adminLoginBtn'), status=$('adminStatus');
    if(btn) btn.textContent=isAdmin()?'🔐 Admin Logout':'🔑 Admin Login';
    if(status){status.textContent=isAdmin()?'Admin mode: Delete enabled':'Admin mode: Delete disabled';status.classList.toggle('active',isAdmin());}
    document.querySelectorAll('[data-admin-delete]').forEach(el=>{el.hidden=!isAdmin();});
  }

  async function adminLogin(){
    if(isAdmin()){try{await fetch('/api/admin/logout',{method:'POST',headers:{'x-admin-token':adminToken}})}catch(e){} adminToken='';localStorage.removeItem(ADMIN_TOKEN_KEY);updateAdminUI();return;}
    const username=prompt('Admin username:'); if(username===null)return;
    const password=prompt('Admin password:'); if(password===null)return;
    try{const response=await fetch('/api/admin/login',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({username,password})});const data=await response.json();if(!response.ok)throw new Error(data.error||'Admin login failed.');adminToken=data.token;localStorage.setItem(ADMIN_TOKEN_KEY,adminToken);updateAdminUI();alert('Admin login successful. Delete controls are now enabled.');}catch(error){alert(error.message||'Admin login failed.');}
  }

  async function deleteReview(id){
    if(!isAdmin())return alert('Please login as admin first.');
    if(!confirm('Delete this review permanently?'))return;
    try{const response=await fetch(`${API}/${encodeURIComponent(id)}`,{method:'DELETE',headers:{'x-admin-token':adminToken}});const data=await response.json();if(response.status===401){adminToken='';localStorage.removeItem(ADMIN_TOKEN_KEY);updateAdminUI();throw new Error('Admin session expired. Please login again.');}if(!response.ok)throw new Error(data.error||'Could not delete review.');await loadReviews();alert('Review deleted successfully.');}catch(error){alert(error.message||'Could not delete review.');}
  }
  let selectedRating = 0;
  let pendingPhotos = [];
  const ratingLabels = {1:'Poor',2:'Needs improvement',3:'Good',4:'Very good',5:'Excellent'};
  const $ = id => document.getElementById(id);

  const escapeHtml = value => String(value ?? '')
    .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
    .replace(/"/g,'&quot;').replace(/'/g,'&#039;');

  function getDestinations(){
    const map = new Map();
    const add = p => {
      if (!p) return;
      const name = String(p.name || p.title || '').trim();
      if (name && !map.has(name)) map.set(name, p);
    };
    if (Array.isArray(window.SUGAM_MAP_DESTINATIONS)) window.SUGAM_MAP_DESTINATIONS.forEach(add);
    if (Array.isArray(window.SUGAM_PLACES)) window.SUGAM_PLACES.forEach(add);
    if (Array.isArray(window.PLACES)) window.PLACES.forEach(add);
    document.querySelectorAll('#placeCards h3').forEach(el => add({name: el.textContent.trim()}));
    return [...map.values()].sort((a,b) => String(a.name).localeCompare(String(b.name)));
  }

  function populateDestinationSelects(){
    const form = $('reviewDestination');
    const filter = $('reviewFilter');
    if (!form) return;
    const destinations = getDestinations();
    const current = form.value;
    form.innerHTML = '<option value="">Select a destination</option>' +
      destinations.map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join('');
    if (destinations.some(p => p.name === current)) form.value = current;
    if (filter){
      const currentFilter = filter.value || 'all';
      filter.innerHTML = '<option value="all">All destinations</option>' +
        destinations.map(p => `<option value="${escapeHtml(p.name)}">${escapeHtml(p.name)}</option>`).join('');
      if (currentFilter === 'all' || destinations.some(p => p.name === currentFilter)) filter.value = currentFilter;
    }
  }

  function updateStars(){
    document.querySelectorAll('.star-btn').forEach(btn => {
      const rating = Number(btn.dataset.rating);
      btn.classList.toggle('active', rating <= selectedRating);
      btn.setAttribute('aria-pressed', rating === selectedRating ? 'true' : 'false');
    });
    if ($('ratingText')) $('ratingText').textContent = selectedRating
      ? `${selectedRating}/5 — ${ratingLabels[selectedRating]}` : 'Choose a rating';
  }

  function setRating(rating){ selectedRating = Number(rating) || 0; updateStars(); }

  function renderPhotoPreview(){
    const wrap = $('photoPreview');
    if (!wrap) return;
    wrap.innerHTML = '';
    pendingPhotos.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = e => {
        const box = document.createElement('div');
        box.style.cssText = 'display:inline-flex;position:relative;margin:5px;';
        box.innerHTML = `<img src="${e.target.result}" alt="Photo ${index+1}" style="width:90px;height:70px;object-fit:cover;border-radius:8px">`;
        wrap.appendChild(box);
      };
      reader.readAsDataURL(file);
    });
  }

  function renderReviews(reviews){
    const list = $('reviewsList');
    if (!list) return;
    const filter = $('reviewFilter')?.value || 'all';
    const filtered = (reviews || []).filter(r => filter === 'all' || r.destination === filter);
    if (!filtered.length){
      list.innerHTML = '<p>No reviews yet.</p>';
      return;
    }
    list.innerHTML = filtered.map(r => {
      const stars = '★'.repeat(Number(r.rating)||0) + '☆'.repeat(5-(Number(r.rating)||0));
      const photos = Array.isArray(r.photos) && r.photos.length
        ? `<div class="review-photos">${r.photos.map(p => `<img src="${escapeHtml(p.url)}" alt="${escapeHtml(p.name || 'Review photo')}" style="width:100px;height:75px;object-fit:cover;border-radius:8px;margin:4px">`).join('')}</div>` : '';
      return `<article class="review-card" style="margin:12px 0;padding:14px;border:1px solid #e5e7eb;border-radius:12px">
        <h4 style="margin:0 0 5px">${escapeHtml(r.destination)}</h4>
        <div style="font-size:20px;letter-spacing:2px">${stars}</div>
        <strong>${escapeHtml(r.name)}</strong>
        <p>${escapeHtml(r.review_text || r.text)}</p>
        ${photos}
        <button type="button" class="admin-delete-review" data-admin-delete data-review-id="${escapeHtml(r.id)}" hidden>🗑️ Delete review</button>
      </article>`;
    }).join('');
    updateAdminUI();
  }

  async function loadReviews(){
    try{
      const response = await fetch(API);
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not load reviews.');
      renderReviews(data.reviews || []);
    }catch(error){
      console.error('Feedback load error:', error);
      if ($('reviewsList')) $('reviewsList').innerHTML = '<p>Could not load reviews. Make sure the backend is running.</p>';
    }
  }

  function showMessage(text, error=false){
    const el = $('reviewMessage');
    if (!el) return;
    el.textContent = text;
    el.style.color = error ? '#b42318' : '#16794c';
  }

  async function submitReview(event){
    event.preventDefault();
    const destination = $('reviewDestination')?.value.trim();
    const name = $('reviewName')?.value.trim();
    const text = $('reviewText')?.value.trim();
    if (!destination) return showMessage('Please select a destination.', true);
    if (!name) return showMessage('Please enter your name.', true);
    if (!selectedRating) return showMessage('Please choose a star rating.', true);
    if (!text) return showMessage('Please write your review.', true);

    const formData = new FormData();
    formData.append('destination', destination);
    formData.append('name', name);
    formData.append('rating', String(selectedRating));
    formData.append('text', text);
    pendingPhotos.slice(0,5).forEach(file => formData.append('photos', file));

    showMessage('Saving your feedback...');
    try{
      const response = await fetch(API, {method:'POST', body:formData});
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Could not save feedback.');
      $('reviewForm')?.reset();
      selectedRating = 0;
      pendingPhotos = [];
      updateStars();
      renderPhotoPreview();
      showMessage('Feedback saved successfully!');
      await loadReviews();
      populateDestinationSelects();
    }catch(error){
      console.error('Feedback database error:', error);
      showMessage(error.message || 'Could not connect to the feedback database.', true);
    }
  }

  function attachEvents(){
    $('adminLoginBtn')?.addEventListener('click', adminLogin);
    $('reviewsList')?.addEventListener('click', event=>{const btn=event.target.closest('[data-admin-delete]');if(btn)deleteReview(btn.dataset.reviewId);});
    $('reviewForm')?.addEventListener('submit', submitReview);
    $('reviewFilter')?.addEventListener('change', loadReviews);
    $('starPicker')?.addEventListener('click', event => {
      const btn = event.target.closest('.star-btn');
      if (btn) setRating(btn.dataset.rating);
    });
    $('reviewPhotos')?.addEventListener('change', event => {
      pendingPhotos = [...(event.target.files || [])].slice(0,5);
      renderPhotoPreview();
    });
  }

  function init(){
    attachEvents();
    populateDestinationSelects();
    updateStars();
    renderPhotoPreview();
    updateAdminUI();
    loadReviews();

    const cards = $('placeCards');
    if (cards) new MutationObserver(() => populateDestinationSelects()).observe(cards, {childList:true, subtree:true});

    let tries = 0;
    const timer = setInterval(() => {
      populateDestinationSelects();
      tries++;
      if (getDestinations().length || tries >= 20) clearInterval(timer);
    }, 500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
