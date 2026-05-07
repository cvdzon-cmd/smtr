/* =============================================
   SMTR — main.js
   Laadt cursussen uit Excel Online CSV of demodata.
   Stel EXCEL_CSV_URL in zodra het Excel-bestand
   is gepubliceerd via "Publiceren op internet" in
   Excel Online (Bestand → Delen → Publiceren op internet
   → kies CSV → kopieer de URL).
   ============================================= */

const EXCEL_CSV_URL = ''; // ← hier de Excel Online CSV-URL invullen

/* --- DEMO DATA (actief zolang EXCEL_CSV_URL leeg is) --- */
const DEMO_CURSUSSEN = [
  {
    type: 'BHV Herhaling',
    datum: '2026-06-12',
    locatie: 'Spijkenisse',
    beschrijving: 'Jaarlijkse herhaling voor gecertificeerde BHV\'ers. Halve dag, incl. praktijkoefeningen.',
    prijs: '€ 195,-',
    plaatsen: 12,
    bezet: 7
  },
  {
    type: 'BHV Herhaling',
    datum: '2026-07-03',
    locatie: 'Rotterdam',
    beschrijving: 'Jaarlijkse herhaling voor gecertificeerde BHV\'ers. Halve dag, incl. praktijkoefeningen.',
    prijs: '€ 195,-',
    plaatsen: 12,
    bezet: 11
  },
  {
    type: 'BHV Basis',
    datum: '2026-06-20',
    locatie: 'Spijkenisse',
    beschrijving: 'Tweedaagse basisopleiding BHV. NIBHV-erkend diploma na afronding.',
    prijs: '€ 295,-',
    plaatsen: 10,
    bezet: 3
  },
  {
    type: 'BHV Ploegleider',
    datum: '2026-07-15',
    locatie: 'Spijkenisse',
    beschrijving: 'Herhaling voor BHV-ploegleiders. Leidinggevende vaardigheden en coördinatie.',
    prijs: '€ 245,-',
    plaatsen: 8,
    bezet: 2
  },
  {
    type: 'VCA Basis',
    datum: '2026-06-27',
    locatie: 'Rotterdam',
    beschrijving: 'B-VCA voor uitvoerende medewerkers. Eén dag, direct examen mogelijk.',
    prijs: '€ 175,-',
    plaatsen: 15,
    bezet: 15
  },
  {
    type: 'VCA VOL',
    datum: '2026-07-10',
    locatie: 'Spijkenisse',
    beschrijving: 'VOL-VCA voor leidinggevenden en ZZP\'ers. Examen via gecertificeerd instituut.',
    prijs: '€ 225,-',
    plaatsen: 12,
    bezet: 4
  }
];

/* --- ICONEN per cursustype --- */
const ICONS = {
  'BHV Herhaling': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
  'BHV Basis': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  'BHV Ploegleider': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  'VCA Basis': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20M4 20V10l8-6 8 6v10"/><path d="M10 20v-6h4v6"/></svg>`,
  'VCA VOL': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>`,
  'Reanimatie': `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`
};

const ICON_CLASS = {
  'BHV Herhaling':   'bhv-herhaling',
  'BHV Basis':       'bhv-basis',
  'BHV Ploegleider': 'bhv-ploegleider',
  'VCA Basis':       'vca-basis',
  'VCA VOL':         'vca-vol',
  'Reanimatie':      'reanimatie'
};

/* --- DATUM FORMATTEREN --- */
function formatDatum(str) {
  const d = new Date(str);
  if (isNaN(d)) return str;
  return d.toLocaleDateString('nl-NL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

/* --- STATUS BEPALEN --- */
function getStatus(bezet, plaatsen) {
  if (bezet >= plaatsen) return 'vol';
  if (plaatsen - bezet <= 2) return 'bijna-vol';
  return 'beschikbaar';
}

function statusLabel(status) {
  if (status === 'vol') return 'Vol';
  if (status === 'bijna-vol') return 'Bijna vol';
  return 'Beschikbaar';
}

/* --- CARD RENDEREN --- */
function renderCard(c) {
  const vrij = Number(c.plaatsen) - Number(c.bezet);
  const status = getStatus(Number(c.bezet), Number(c.plaatsen));
  const icon = ICONS[c.type] || ICONS['BHV Basis'];
  const iconClass = ICON_CLASS[c.type] || 'bhv-basis';
  const plaatsenTekst = status === 'vol'
    ? 'Volgeboekt'
    : vrij === 1 ? '1 plek vrij' : `${vrij} plekken vrij`;
  const plaatsenKlasse = vrij <= 2 && status !== 'vol' ? 'card-plaatsen weinig' : 'card-plaatsen';

  return `
    <div class="cursus-card${status === 'vol' ? ' vol' : ''}">
      <div class="card-top">
        <div class="card-icon ${iconClass}">${icon}</div>
        <span class="card-badge ${status}">${statusLabel(status)}</span>
      </div>
      <div>
        <div class="card-title">${c.type}</div>
        <div class="card-desc">${c.beschrijving || ''}</div>
      </div>
      <div class="card-meta">
        <div class="card-meta-row">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span><strong>${formatDatum(c.datum)}</strong></span>
        </div>
        <div class="card-meta-row">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <span>${c.locatie}</span>
        </div>
      </div>
      <div class="card-footer">
        <div>
          <div class="card-prijs">${c.prijs} <span>p.p.</span></div>
          <div class="${plaatsenKlasse}">${plaatsenTekst}</div>
        </div>
        ${status !== 'vol'
          ? `<button class="btn btn-primary btn-sm" onclick='openModal(${JSON.stringify(c)})'>Aanmelden</button>`
          : `<button class="btn btn-outline btn-sm" disabled>Volgeboekt</button>`
        }
      </div>
    </div>
  `;
}

/* --- GRID VULLEN --- */
function renderGrid(cursussen) {
  const grid = document.getElementById('cursus-grid');
  if (!grid) return;

  const sorted = cursussen.slice().sort((a, b) => new Date(a.datum) - new Date(b.datum));

  if (sorted.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>Geen trainingen gevonden</h3>
        <p>Neem <a href="contact.html">contact</a> op voor de eerstvolgende data.</p>
      </div>`;
    return;
  }

  grid.innerHTML = sorted.map(renderCard).join('');
}

/* --- CSV PARSEN (Excel Online formaat) --- */
function parseCSV(tekst) {
  const regels = tekst.trim().split('\n');
  if (regels.length < 2) return [];
  const headers = regels[0].split(',').map(h => h.trim().toLowerCase().replace(/\r/g, ''));
  return regels.slice(1).map(r => {
    const kolommen = r.split(',').map(k => k.trim().replace(/\r/g, ''));
    const obj = {};
    headers.forEach((h, i) => obj[h] = kolommen[i] || '');
    return obj;
  });
}

/* --- LADEN --- */
async function laadCursussen() {
  if (EXCEL_CSV_URL) {
    try {
      const res = await fetch(EXCEL_CSV_URL);
      const tekst = await res.text();
      renderGrid(parseCSV(tekst));
      return;
    } catch (e) {
      console.warn('Excel CSV laden mislukt, demodata gebruiken:', e);
    }
  }
  renderGrid(DEMO_CURSUSSEN);
}

/* --- MODAL --- */
function openModal(cursus) {
  document.getElementById('form-cursus').value = cursus.type;
  document.getElementById('form-datum').value = cursus.datum;
  document.getElementById('form-locatie').value = cursus.locatie;
  document.getElementById('modal-cursus-info').innerHTML = `
    <strong>${cursus.type}</strong>
    ${formatDatum(cursus.datum)} · ${cursus.locatie} · ${cursus.prijs}
  `;
  document.getElementById('modal').removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modal').setAttribute('hidden', '');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

/* --- FORM SUBMIT (booking) --- */
async function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      form.hidden = true;
      document.getElementById('form-success').removeAttribute('hidden');
    } else {
      alert('Er ging iets mis. Probeer het opnieuw of bel ons.');
    }
  } catch {
    alert('Geen internetverbinding. Probeer het later opnieuw.');
  }
}

/* --- FORM SUBMIT (contact) --- */
async function handleContactSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const data = new FormData(form);
  try {
    const res = await fetch(form.action, {
      method: 'POST',
      body: data,
      headers: { 'Accept': 'application/json' }
    });
    if (res.ok) {
      form.hidden = true;
      document.getElementById('contact-success').removeAttribute('hidden');
    } else {
      alert('Er ging iets mis. Probeer het opnieuw of bel ons.');
    }
  } catch {
    alert('Geen internetverbinding. Probeer het later opnieuw.');
  }
}

/* --- START --- */
if (document.getElementById('cursus-grid')) {
  laadCursussen();
}
