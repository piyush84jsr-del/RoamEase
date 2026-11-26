
/* =========================================================
   RoamEase — SOS / Emergency Safety
========================================================= */
(function () {
  "use strict";

  const CONTACTS_KEY = "roameaseSOSContacts";
  const MAX_CONTACTS = 5;

  const AUTHORITIES = [
    { name: "Police / Emergency", phone: "112", icon: "🚔" },
    { name: "Ambulance / Medical", phone: "112", icon: "🚑" },
    { name: "NDRF Helpline", phone: "+919711077372", icon: "🛟" }
  ];

  const $ = id => document.getElementById(id);

  function getSession() {
    try {
      return JSON.parse(localStorage.getItem("sugamYatraSession") || "null") || {};
    } catch (_) {
      return {};
    }
  }

  function normalizePhone(value) {
    return String(value || "").replace(/[^\d+]/g, "").trim();
  }

  function contacts() {
    try {
      const list = JSON.parse(localStorage.getItem(CONTACTS_KEY) || "[]");
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveContacts(list) {
    localStorage.setItem(CONTACTS_KEY, JSON.stringify(list.slice(0, MAX_CONTACTS)));
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g,"&amp;").replace(/</g,"&lt;")
      .replace(/>/g,"&gt;").replace(/"/g,"&quot;")
      .replace(/'/g,"&#039;");
  }

  function status(text, error=false) {
    const el = $("sosStatus");
    if (!el) return;
    el.textContent = text;
    el.className = "sos-status" + (error ? " error" : "");
  }

  function renderContacts() {
    const list = $("sosContactsList");
    if (!list) return;

    const data = contacts();
    list.innerHTML = data.length
      ? data.map((c,i) => `
        <div class="sos-contact-row">
          <div><strong>${escapeHtml(c.name)}</strong><span>${escapeHtml(c.phone)}</span></div>
          <button type="button" class="sos-remove" data-index="${i}">Remove</button>
        </div>
      `).join("")
      : '<p class="sos-empty">No trusted contacts added yet.</p>';
  }

  function addContact(e) {
    e.preventDefault();

    const name = $("sosContactName")?.value.trim();
    const phone = normalizePhone($("sosContactPhone")?.value);

    if (!name || !phone) {
      status("Enter the contact name and phone number.", true);
      return;
    }

    if (phone.replace(/\D/g,"").length < 7) {
      status("Please enter a valid phone number.", true);
      return;
    }

    const list = contacts();

    if (list.length >= MAX_CONTACTS) {
      status(`You can save up to ${MAX_CONTACTS} trusted contacts.`, true);
      return;
    }

    if (list.some(c => normalizePhone(c.phone) === phone)) {
      status("That phone number is already saved.", true);
      return;
    }

    list.push({ name, phone });
    saveContacts(list);
    $("sosContactForm").reset();
    renderContacts();
    status("Trusted contact saved.", false);
  }

  function getGPS() {
    return new Promise((resolve,reject) => {
      if (!navigator.geolocation) {
        reject(new Error("GPS is not supported by this browser."));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        resolve,
        err => {
          const msg = {
            1: "Location permission was denied. Please allow location access.",
            2: "Your location could not be determined.",
            3: "Location request timed out. Please try again."
          };
          reject(new Error(msg[err.code] || "Could not get your location."));
        },
        { enableHighAccuracy:true, timeout:15000, maximumAge:0 }
      );
    });
  }

  function emergencyMessage(user, lat, lng) {
    const mapsUrl = `https://maps.google.com/?q=${encodeURIComponent(lat + "," + lng)}`;
    const name = user.name || "RoamEase user";
    return {
      mapsUrl,
      text:
        `🚨 EMERGENCY SOS from ${name}. ` +
        `I need urgent assistance. My current GPS location is: ${mapsUrl}. ` +
        `Please contact me and send help immediately.`
    };
  }

  async function logSOS(user, lat, lng, mapsUrl) {
    try {
      await fetch("/api/sos/log", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({
          user:{name:user.name || "", phone:user.phone || ""},
          location:{lat,lng},
          mapsUrl
        })
      });
    } catch (_) {}
  }

  async function serverSMS(to, body) {
    try {
      const r = await fetch("/api/sos/send-sms", {
        method:"POST",
        headers:{"Content-Type":"application/json"},
        body:JSON.stringify({to,body})
      });
      return await r.json();
    } catch (_) {
      return {success:false,configured:false};
    }
  }

  function openSmsComposer(phone, body) {
    // On phones this opens the SMS composer. On desktop browsers that do not
    // support sms: links, we keep the page open and show the message instead.
    const smsUrl = `sms:${encodeURIComponent(phone)}?body=${encodeURIComponent(body)}`;
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      window.location.href = smsUrl;
      return;
    }
    window.prompt(
      `SMS is not available directly in this desktop browser. Copy this emergency message and send it to ${phone}:`,
      body
    );
  }

  function call(phone) {
    window.location.href = `tel:${encodeURIComponent(phone)}`;
  }

  async function sendSOS() {
    const button = $("sosTrigger");
    const list = contacts();
    const user = getSession();

    if (!list.length) {
      status("Add at least one trusted contact before using SOS.", true);
      $("sosContactName")?.focus();
      return;
    }

    if (!window.confirm(
      "Send an emergency SOS with your GPS location to your trusted contacts and prepare emergency assistance?"
    )) return;

    button.disabled = true;
    button.textContent = "📍 Getting location…";
    status("Getting your precise GPS location…");

    try {
      const pos = await getGPS();
      const lat = Number(pos.coords.latitude.toFixed(6));
      const lng = Number(pos.coords.longitude.toFixed(6));
      const msg = emergencyMessage(user, lat, lng);

      await logSOS(user, lat, lng, msg.mapsUrl);

      let sent = 0;
      let fallback = 0;

      for (const contact of list) {
        const result = await serverSMS(contact.phone, msg.text);

        if (result.success) {
          sent++;
        } else {
          fallback++;
          openSmsComposer(contact.phone, msg.text);
          await new Promise(r => setTimeout(r, 500));
        }
      }

      status(
        `SOS prepared successfully. GPS: ${lat}, ${lng}. ` +
        `${sent} server SMS sent; ${fallback} contact message(s) prepared.`
      );

      // Open the exact GPS point for easy testing/demo verification.
      if (window.confirm("SOS location captured. Open your GPS location on Google Maps?")) {
        window.open(msg.mapsUrl, "_blank", "noopener,noreferrer");
      }

      if (window.confirm("Call India's emergency number 112 now?")) {
        call("112");
      }
    } catch (error) {
      status(error.message || "SOS could not be completed.", true);
      window.alert("If this is a real emergency, call 112 immediately.");
    } finally {
      button.disabled = false;
      button.textContent = "🚨 SEND SOS";
    }
  }

  function renderAuthorities() {
    const box = $("sosAuthorities");
    if (!box) return;

    box.innerHTML = AUTHORITIES.map(a => `
      <div class="sos-authority">
        <div class="sos-authority-main">
          <span class="sos-authority-icon">${a.icon}</span>
          <div><strong>${escapeHtml(a.name)}</strong><small>${escapeHtml(a.phone)}</small></div>
        </div>
        <button type="button" class="sos-call" data-phone="${escapeHtml(a.phone)}">Call</button>
      </div>
    `).join("");
  }

  function init() {
    if (!$("sos")) return;

    $("sosContactForm")?.addEventListener("submit", addContact);

    $("sosContactsList")?.addEventListener("click", e => {
      const btn = e.target.closest(".sos-remove");
      if (!btn) return;

      const list = contacts();
      const index = Number(btn.dataset.index);
      if (Number.isInteger(index)) {
        list.splice(index,1);
        saveContacts(list);
        renderContacts();
        status("Trusted contact removed.");
      }
    });

    $("sosTrigger")?.addEventListener("click", sendSOS);

    $("sosAuthorities")?.addEventListener("click", e => {
      const btn = e.target.closest(".sos-call");
      if (btn) call(btn.dataset.phone);
    });

    renderContacts();
    renderAuthorities();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, {once:true});
  } else {
    init();
  }
})();
