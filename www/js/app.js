// Romely: logica dell'app.
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const Cap = window.Capacitor;
const isNative = !!(Cap && Cap.isNativePlatform && Cap.isNativePlatform());
const Plugins = (Cap && Cap.Plugins) || {};

// Lingua: scelta salvata, altrimenti quella del telefono, altrimenti inglese.
function phoneLang() {
  const codes = LANGS.map(l => l.code);
  const list = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
  for (const raw of list) {
    const c = String(raw).toLowerCase().split(/[-_]/)[0];
    if (codes.includes(c)) return c;
  }
  return 'en';
}
const state = {
  lang: (LANGS.some(l => l.code === localStorage.getItem('lang')) && localStorage.getItem('lang')) || phoneLang(),
  tab: 'home',
  cat: 'all',
  q: '',
  favs: JSON.parse(localStorage.getItem('favs') || '[]'),
  me: null,
  update: null,
  factIdx: Math.floor(Math.random() * 1000),
};

const t = k => (UI[state.lang] && UI[state.lang][k]) || UI.en[k] || k;
const cl = () => (state.lang === 'it' ? 'it' : 'en'); // lingua di Wikipedia
const tx = o => (o ? (o[state.lang] || o.en || o.it || '') : '');
const P = id => PLACES.find(p => p.id === id);
const DAY_COLORS = ['#c0582e', '#2f7fb5', '#3c8d5a', '#7a4e9c', '#c08a1e', '#b0476f', '#2b8a8a'];
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20h5v-6h4v6h5V9.5"/>',
  explore: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  itin: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 14h3M8 17h6"/>',
  info: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M9 21l-2-3M15 21l2-3"/><circle cx="9" cy="14.5" r=".6"/><circle cx="15" cy="14.5" r=".6"/>',
  back: '<path d="m15 5-7 7 7 7"/>',
  heart: '<path d="M12 20s-7-4.4-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
  nav: '<path d="m3 11 18-8-8 18-2-8z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  locate: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  chev: '<path d="m9 5 7 7-7 7"/>',
  walk: '<circle cx="13" cy="4" r="2"/><path d="m9 21 3-7 3 3v5M8 11l3-4 3 2 3 1M12 14l-1-4"/>',
  metro: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M9 21l-2-3M15 21l2-3"/>',
  ticket: '<path d="M3 8a2 2 0 0 0 0 4v4a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-4a2 2 0 0 0 0-4V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2z"/><path d="M14 4v14" stroke-dasharray="2 2"/>',
  plane: '<path d="M10 14 3 12l1-2 7 1 4-6h2l-2 7 5 1 1-2h2l-1 4 1 4h-2l-1-2-5 1 2 7h-2l-4-6-7 1-1-2z"/>',
  food: '<path d="M7 3v8a2 2 0 0 0 4 0V3M9 3v18M17 3c-2 0-3 3-3 6s1 4 3 4v8"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  diary: '<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11"/><circle cx="12" cy="8.5" r="2.5"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.4M8.2 13.2l7.6 4.4"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  book: '<path d="M4 4h6a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h7z"/>',
};
const ic = (n, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24">${ICONS[n]}</svg>`;

/* ---------- Pila del tasto indietro ---------- */
const backStack = [];
function pushBack(fn) { backStack.push(fn); }
function popBack(fn) { const i = backStack.lastIndexOf(fn); if (i >= 0) backStack.splice(i, 1); }
function goBack() {
  if (backStack.length) { backStack.pop()(); return true; }
  if (state.tab !== 'home') { showTab('home'); return true; }
  return false;
}
if (isNative && Plugins.App) {
  Plugins.App.addListener('backButton', () => { if (!goBack()) Plugins.App.exitApp(); });
}
window.addEventListener('keydown', e => { if (e.key === 'Escape') goBack(); });

/* ---------- Foto da Wikipedia (con cache) ---------- */
const imgCache = JSON.parse(localStorage.getItem('imgCache') || '{}');
function saveImgCache() { try { localStorage.setItem('imgCache', JSON.stringify(imgCache)); } catch (e) {} }
async function wikiJson(lang, path) {
  const r = await fetch(`https://${lang}.wikipedia.org/api/rest_v1/${path}`);
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
async function placeImage(p) {
  const key = 'h2:' + p.id;
  if (imgCache[key]) return imgCache[key];
  for (const lang of ['en', 'it']) {
    try {
      const j = await wikiJson(lang, 'page/summary/' + encodeURIComponent(p.wiki[lang].replace(/ /g, '_')));
      const src = (j.thumbnail && j.thumbnail.source) || (j.originalimage && j.originalimage.source);
      if (src) { imgCache[key] = src.replace(/\/\d+px-/, '/960px-'); saveImgCache(); return imgCache[key]; }
    } catch (e) {}
  }
  return null;
}
const fileFromUrl = u => decodeURIComponent((u.match(/\/commons\/(?:thumb\/)?[0-9a-f]\/[0-9a-f]{2}\/([^/]+)/) || [])[1] || '');
async function placeGallery(p) {
  const key = 'g2:' + p.id;
  if (imgCache[key]) return imgCache[key];
  const out = [];
  try {
    const j = await wikiJson('en', 'page/media-list/' + encodeURIComponent(p.wiki.en.replace(/ /g, '_')));
    for (const it of j.items || []) {
      if (it.type !== 'image' || !it.srcset || !it.srcset.length) continue;
      const src = it.srcset[it.srcset.length - 1].src;
      if (/\.svg|logo|icon|map|plan|flag|coat_of_arms|locator/i.test(src)) continue;
      out.push({ src: (src.startsWith('//') ? 'https:' : '') + src.replace(/\/\d+px-/, '/960px-'), file: (it.title || '').replace(/^File:/, '') });
      if (out.length >= 7) break;
    }
  } catch (e) {}
  if (out.length) { imgCache[key] = out; saveImgCache(); }
  return out;
}
// Wikimedia serve solo misure standard: scelgo la più piccola che basta per il riquadro
// (le miniature pesano 5-10 volte meno della foto a 960px).
const IMG_STEPS = [250, 330, 500, 960];
function sizedSrc(src, el) {
  if (!/\/\d+px-/.test(src)) return src;
  const need = (el.clientWidth || 360) * Math.min(window.devicePixelRatio || 2, 2) * 0.8;
  const w = IMG_STEPS.find(x => x >= need) || 960;
  return src.replace(/\/\d+px-/, '/' + w + 'px-');
}
// Foto già scaricate in questa sessione: si mostrano subito, senza dissolvenza né lampeggio
const seenImg = new Set();
// Riempie i riquadri foto in modo pigro.
const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
  // Le schede non aperte non scaricano foto finché non le apri
  if (e.isIntersecting && !e.target.closest('.screen:not(.active)')) { io.unobserve(e.target); e.target.dataset.f = 1; fillPh(e.target); }
}), { rootMargin: '300px' }) : null;
function wakePh(root) { if (io) root.querySelectorAll('.ph[data-pid]:not([data-f])').forEach(el => { io.unobserve(el); io.observe(el); }); }
function fillPh(el) {
  const p = P(el.dataset.pid); if (!p) return;
  const k = 'h2:' + p.id;
  if (imgCache[k]) return setImg(el, imgCache[k]);
  placeImage(p).then(src => src && setImg(el, src));
}
function setImg(el, src) {
  const img = el.querySelector('img'); if (!img) return;
  src = sizedSrc(src, el);
  img.decoding = 'async';
  const show = () => { img.classList.add('ok'); el.classList.add('done'); seenImg.add(img.src); };
  if (seenImg.has(src)) img.classList.add('now');
  img.onload = () => { if (img.decode) img.decode().then(show, show); else show(); };
  // Se una misura manca riprovo con una più piccola, poi con la 960
  img.onerror = () => {
    const m = img.src.match(/\/(\d+)px-/); if (!m) return;
    const cur = +m[1], i = IMG_STEPS.indexOf(cur);
    const n = i > 0 ? IMG_STEPS[i - 1] : cur === 960 ? 0 : 960;
    if (n && !img.dataset['t' + n]) { img.dataset['t' + n] = 1; img.src = img.src.replace(/\/\d+px-/, '/' + n + 'px-'); }
  };
  img.src = src;
  if (img.complete && img.naturalWidth) { img.classList.add('now'); show(); }
}
function ph(p, extra = '') {
  const c = CATS[p.cat];
  return `<div class="ph" data-pid="${p.id}" style="--c:${c.color}" ${extra}><img alt=""><div class="ico">${c.icon}</div></div>`;
}
function hydrate(root) {
  root.querySelectorAll('.ph[data-pid]').forEach(el => {
    // Foto già viste: le rimetto subito, così rifacendo una lista (ricerca, preferiti) non lampeggia nulla
    const p = P(el.dataset.pid), c = p && imgCache['h2:' + p.id];
    if (c && seenImg.has(sizedSrc(c, el))) { el.dataset.f = 1; setImg(el, c); }
    else if (io) io.observe(el); else fillPh(el);
  });
}

/* ---------- Utilità ---------- */
function dist(a, b) {
  const R = 6371e3, r = x => x * Math.PI / 180;
  const dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
const fmtDist = m => m < 1000 ? Math.round(m / 10) * 10 + ' m' : (m / 1000).toFixed(1).replace('.', state.lang === 'en' ? '.' : ',') + ' km';
const walkMin = m => Math.max(1, Math.round(m * 1.3 / 80));
function openExternal(url) {
  if (isNative) window.location.href = url; else window.open(url, '_blank');
}
function directions(p) {
  openExternal(`https://www.google.com/maps/dir/?api=1&destination=${p.lat},${p.lng}&travelmode=transit`);
}
let toastT;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('show'), 2600);
}
function toggleFav(id) {
  const i = state.favs.indexOf(id);
  i >= 0 ? state.favs.splice(i, 1) : state.favs.push(id);
  localStorage.setItem('favs', JSON.stringify(state.favs));
}
const allFacts = PLACES.flatMap(p => p.facts.map(f => ({ p, f })));

/* ---------- Tab ---------- */
const TABS = ['home', 'explore', 'map', 'itin', 'diary', 'info'];
function renderTabs() {
  $('#tabs').innerHTML = '<div class="ind"></div>' + TABS.map(k => `<button data-t="${k}" class="${state.tab === k ? 'on' : ''}">${ic(k)}${t(k)}</button>`).join('');
  $('#tabs').querySelectorAll('button').forEach(b => b.onclick = () => showTab(b.dataset.t));
  moveInd();
}
function moveInd() {
  const nav = $('#tabs'), ind = nav.querySelector('.ind'), b = nav.querySelector(`[data-t="${state.tab}"]`);
  if (!ind || !b) return;
  ind.style.width = (b.offsetWidth - 12) + 'px';
  ind.style.transform = `translateX(${b.offsetLeft + 6}px)`;
}
window.addEventListener('resize', moveInd);
function showTab(k) {
  state.tab = k;
  document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 's-' + k));
  $('#tabs').querySelectorAll('button').forEach(b => b.classList.toggle('on', b.dataset.t === k));
  moveInd();
  const sc = $('#s-' + k); if (sc) wakePh(sc);
  if (k === 'map') initMap();
}

/* ---------- Home ---------- */
const HERO_IDS = ['colosseo', 'trevi', 'sanpietro', 'pantheon', 'navona'];
let heroTimer = null;
function greeting() { const h = new Date().getHours(); return h < 13 ? t('morning') : h < 18 ? t('afternoon') : t('evening'); }
function renderHome() {
  const must = ['colosseo', 'trevi', 'pantheon', 'sanpietro', 'navona', 'spagna', 'trastevere', 'aventino'].map(P);
  const lang = LANGS.find(l => l.code === state.lang);
  const el = $('#s-home');
  el.innerHTML = `
    <div class="hero">
      ${HERO_IDS.map((id, i) => `<div class="slide ${i ? '' : 'on'}">${ph(P(id))}</div>`).join('')}
      <div class="top"><div class="brand"><img src="img/icon.webp" alt=""><b>Romely</b></div>
        <button class="glass-btn press" id="h-lang">${lang.flag} ${state.lang.toUpperCase()}</button></div>
      <div class="txt">
        <div class="greet">${greeting()}</div>
        <h1>${t('heroA')} <em>${t('heroB')}</em></h1>
        <div class="cap"><div class="bars">${HERO_IDS.map((_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('')}</div><span id="h-cap">${esc(tx(P(HERO_IDS[0]).name))}</span></div>
        <div style="margin-top:12px">${verPill()}</div>
      </div>
    </div>
    <div class="quick stagger">
      ${[['map', '#2f7fb5', 'map'], ['itin', '#c0582e', 'itin'], ['info', '#3c8d5a', 'metro'], ['food', '#c08a1e', 'food']].map(([k, c, i]) =>
        `<button class="press" data-q="${k}"><span class="qi" style="background:linear-gradient(135deg,${c},color-mix(in srgb,${c} 70%,#000))">${ic(i)}</span>${k === 'info' ? t('transport') : t(k)}</button>`).join('')}
    </div>
    <div id="h-near"></div>
    <div class="stagger">
      <div class="section-title"><h3><small>${t('itin')}</small>${t('howLong')}</h3></div>
      <div class="days">${ITINERARIES.map(it => `<button class="day-chip press ${it.night ? 'night' : ''}" data-d="${it.days}"><b>${it.night ? '🌙' : it.days}</b><span>${it.night ? t('byNight') : it.days === 1 ? t('day') : t('days')}</span></button>`).join('')}</div>
      <div class="section-title"><h3><small>${t('guides')}</small>${t('guidesTitle')}</h3></div>
      <div class="guides">${[['eat', '🍝', '#b5562f', t('eat')], ['night', '🌙', '#2b2d5c', tx(ITINERARIES.find(i => i.night).title)]].concat(Object.entries(GUIDES).map(([k, g]) => [k, g.icon, g.color, tx(g.title)])).map(([k, i, c, n]) =>
        `<button class="guide press" data-g="${k}" style="--c:${c}"><span>${i}</span><b>${esc(n)}</b></button>`).join('')}</div>
      <div class="section-title"><h3><small>${t('discover')}</small>${t('mustSee')}</h3><button id="h-all">${t('seeAll')}</button></div>
      <div class="hscroll">${must.map(p => `<button class="bigcard press" data-p="${p.id}">${ph(p)}<div class="b"><span class="tag">${CATS[p.cat].icon} ${esc(tx(CATS[p.cat]))}</span><h4>${esc(tx(p.name))}</h4><p>${esc(tx(p.short))}</p></div></button>`).join('')}</div>
      <div class="section-title"><h3>${t('categories')}</h3></div>
      <div class="cats">${Object.entries(CATS).map(([k, c]) => `<button class="cat press" data-c="${k}"><span class="ci" style="--c:${c.color}">${c.icon}</span>${esc(tx(c))}</button>`).join('')}</div>
      <div class="section-title"><h3>${t('factOfDay')}</h3></div>
      <div class="fact" id="h-factbox">${factHtml()}</div>
    </div>`;
  el.querySelectorAll('.hero .ph').forEach((x, i) => { x.removeAttribute('data-pid'); fillPhStatic(x, P(HERO_IDS[i])); });
  el.querySelectorAll('.day-chip').forEach(b => b.onclick = () => openItin(+b.dataset.d));
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPlace(b.dataset.p));
  el.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { state.cat = b.dataset.c; renderChips(); renderList(); showTab('explore'); });
  el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => b.dataset.g === 'night' ? openItin(0) : openGuide(b.dataset.g));
  el.querySelectorAll('[data-q]').forEach(b => b.onclick = () => {
    const q = b.dataset.q;
    if (q === 'food') { showTab('info'); setTimeout(() => { const f = $('#info-food'); f && $('#s-info').scrollTo({ top: f.offsetTop - 20, behavior: 'smooth' }); }, 200); }
    else showTab(q);
  });
  $('#h-all').onclick = () => { state.cat = 'all'; renderChips(); renderList(); showTab('explore'); };
  $('#h-lang').onclick = openLang;
  bindFact();
  bindVer(el);
  hydrate(el);
  startHero();
  renderNear();
}
function factHtml() {
  const f = allFacts[state.factIdx % allFacts.length];
  return `<div class="fx"><small>${esc(tx(f.p.name))}</small><p>${esc(tx(f.f))}</p></div>
    <div class="row2"><button data-fp="${f.p.id}">${t('open')} ${esc(tx(f.p.name))} ›</button><button id="h-fact">${t('another')}</button></div>`;
}
function bindFact() {
  const box = $('#h-factbox'); if (!box) return;
  box.querySelector('#h-fact').onclick = () => { state.factIdx++; box.innerHTML = factHtml(); bindFact(); };
  box.querySelector('[data-fp]').onclick = e => openPlace(e.target.dataset.fp);
}
function startHero() {
  clearInterval(heroTimer);
  let i = 0;
  heroTimer = setInterval(() => {
    const slides = document.querySelectorAll('#s-home .hero .slide'); if (!slides.length) return;
    if (state.tab !== 'home' || document.hidden) return;
    i = (i + 1) % slides.length;
    slides.forEach((s, j) => s.classList.toggle('on', j === i));
    document.querySelectorAll('#s-home .hero .bars i').forEach((b, j) => { b.classList.remove('on'); if (j === i) { void b.offsetWidth; b.classList.add('on'); } });
    const cap = $('#h-cap'); if (cap) cap.textContent = tx(P(HERO_IDS[i]).name);
  }, 6000);
}
function fillPhStatic(el, p) {
  const k = 'h2:' + p.id;
  if (imgCache[k]) return setImg(el, imgCache[k]);
  placeImage(p).then(src => src && setImg(el, src));
}

/* ---------- Esplora ---------- */
function renderExplore() {
  const el = $('#s-explore');
  el.innerHTML = `
    <div class="topbar"><div><small>${PLACES.length} ${t('stops')}</small><h2>${t('explore')}</h2></div></div>
    <div class="search">${ic('search')}<input id="q" placeholder="${t('search')}" value="${esc(state.q)}"></div>
    <div class="chips" id="chips"></div>
    <div class="list" id="plist"></div>`;
  $('#q').oninput = e => { state.q = e.target.value; renderList(); };
  renderChips(); renderList();
}
function renderChips() {
  const chips = [['all', t('all')], ['fav', '♥ ' + t('favs')], ['near', '📍 ' + t('nearMe')],
    ...Object.entries(CATS).map(([k, c]) => [k, c.icon + ' ' + tx(c)])];
  $('#chips').innerHTML = chips.map(([k, l]) => `<button class="chip ${state.cat === k ? 'on' : ''}" data-c="${k}">${esc(l)}</button>`).join('');
  $('#chips').querySelectorAll('.chip').forEach(b => b.onclick = async () => {
    state.cat = b.dataset.c;
    if (state.cat === 'near' && !state.me) await locate();
    renderChips(); renderList();
  });
  const on = $('#chips .chip.on'); if (on) on.scrollIntoView({ inline: 'center', block: 'nearest' });
}
function renderList() {
  let list = PLACES.slice();
  const q = state.q.trim().toLowerCase();
  if (q) list = list.filter(p => (tx(p.name) + ' ' + tx(p.short) + ' ' + p.name.it).toLowerCase().includes(q));
  if (state.cat === 'fav') list = list.filter(p => state.favs.includes(p.id));
  else if (state.cat === 'near' && state.me) list.sort((a, b) => dist(state.me, a) - dist(state.me, b));
  else if (CATS[state.cat]) list = list.filter(p => p.cat === state.cat);
  const el = $('#plist');
  if (!list.length) { el.innerHTML = `<div class="empty"><span class="em">${state.cat === 'fav' ? '♡' : '🔎'}</span>${state.cat === 'fav' ? t('noFav') : t('noRes')}</div>`; return; }
  el.className = 'list stagger';
  el.innerHTML = list.map(p => {
    const meta = `${CATS[p.cat].icon} ${tx(CATS[p.cat])} · ${p.mins} ${t('min')}` + (state.me ? ` · 📍 ${fmtDist(dist(state.me, p))}` : '') + (getStamps()[p.id] ? ' · ✓' : '');
    return `<button class="row press" data-p="${p.id}">${ph(p)}<div class="tx"><h4>${state.favs.includes(p.id) ? '<span style="color:var(--terra)">♥</span> ' : ''}${esc(tx(p.name))}</h4><p>${esc(tx(p.short))}</p><div class="meta">${esc(meta)}</div></div>${ic('chev', 'ic chev')}</button>`;
  }).join('');
  el.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPlace(b.dataset.p));
  hydrate(el);
}
function locate() {
  return new Promise(res => {
    if (!navigator.geolocation) { toast(t('locErr')); return res(null); }
    navigator.geolocation.getCurrentPosition(
      pos => { state.me = { lat: pos.coords.latitude, lng: pos.coords.longitude }; res(state.me); },
      () => { toast(t('locErr')); res(null); }, { enableHighAccuracy: true, timeout: 10000 });
  });
}


/* ---------- Geolocalizzazione continua (solo con app aperta) ---------- */
let watchId = null;
function startWatch() {
  if (!navigator.geolocation || watchId !== null) return;
  watchId = navigator.geolocation.watchPosition(pos => {
    const first = !state.me;
    state.me = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
    renderNear();
    if (typeof renderDiaryNear === 'function') renderDiaryNear();
    if (map) updateMeMarker();
    if (first && state.tab === 'explore') renderList();
  }, () => {}, { enableHighAccuracy: true, maximumAge: 15000, timeout: 30000 });
}
function updateMeMarker() {
  if (!state.me) return;
  if (!meMarker) meMarker = L.marker([state.me.lat, state.me.lng], { icon: L.divIcon({ className: '', html: '<div class="me-dot"></div>', iconSize: [20, 20] }), zIndexOffset: 1000 }).addTo(map);
  else meMarker.setLatLng([state.me.lat, state.me.lng]);
}
const CHECK_RADIUS = 200; // metri
function nearestPlace() {
  if (!state.me) return null;
  let best = null;
  PLACES.forEach(p => { const d = dist(state.me, p); if (!best || d < best.d) best = { p, d }; });
  return best;
}
const activeItin = () => { try { return JSON.parse(localStorage.getItem('activeItin') || 'null'); } catch (e) { return null; } };
function nextStopInfo() {
  const a = activeItin(); if (!a) return null;
  const it = ITINERARIES.find(x => x.days === a.days); if (!it) return null;
  const st = getStamps();
  for (let di = 0; di < it.plan.length; di++) for (let si = 0; si < it.plan[di].stops.length; si++) {
    const id = it.plan[di].stops[si];
    if (!st[id]) return { it, di, si, p: P(id), total: it.plan[di].stops.length };
  }
  return { it, done: true };
}
function renderNear() {
  const box = $('#h-near'); if (!box) return;
  const nx = nextStopInfo();
  // Stessa scheda di prima: aggiorno solo distanza e stato, senza ridisegnare (niente lampeggio)
  const np = !nx ? nearestPlace() : null;
  const kp = nx && !nx.done ? nx.p : np && np.d <= 3000 ? np.p : null;
  const kd = kp && state.me ? dist(state.me, kp) : null;
  const key = !nx && !kp ? 'none' : (nx ? (nx.done ? 'done' : 'it' + nx.di + '-' + nx.si) : 'near') + ':' + (kp ? kp.id : '') + ':' + (kd !== null) + ':' + (kd !== null && kd < CHECK_RADIUS) + ':' + state.lang;
  if (box.dataset.key === key && box.firstElementChild) {
    const sp = box.querySelector('.nc-tx span');
    if (sp && kd !== null) sp.textContent = fmtDist(kd) + (kd < CHECK_RADIUS ? '' : ' · 🚶 ' + walkMin(kd) + ' ' + t('min'));
    return;
  }
  box.dataset.key = key;
  if (nx && !nx.done) {
    const d = state.me ? dist(state.me, nx.p) : null;
    const here = d !== null && d < CHECK_RADIUS;
    box.innerHTML = `<div class="near-card ${here ? 'here' : ''}"><div class="nc-ph">${ph(nx.p)}</div>
      <div class="nc-tx"><small>${here ? t('arrivedAt') : t('nextStop')} · ${t('dayN')} ${nx.di + 1} · ${nx.si + 1}/${nx.total}</small><b>${esc(tx(nx.p.name))}</b>${d !== null ? `<span>${fmtDist(d)}${here ? '' : ' · 🚶 ' + walkMin(d) + ' ' + t('min')}</span>` : ''}</div>
      <button class="nc-btn press" data-nc="${here ? 'check' : 'go'}">${here ? ic('camera') : ic('nav')}</button></div>`;
  } else if (nx && nx.done) {
    box.innerHTML = `<div class="near-card here"><div class="nc-tx" style="padding-left:6px"><small>${esc(tx(nx.it.title))}</small><b>🎉 ${t('itinDone')}</b></div><button class="nc-btn press" data-nc="end">${ic('check')}</button></div>`;
  } else {
    const n = nearestPlace();
    if (!n || n.d > 3000) { box.innerHTML = ''; return; }
    const here = n.d < CHECK_RADIUS;
    box.innerHTML = `<div class="near-card ${here ? 'here' : ''}"><div class="nc-ph">${ph(n.p)}</div>
      <div class="nc-tx"><small>${here ? t('arrivedAt') : t('nearYou')}</small><b>${esc(tx(n.p.name))}</b><span>${fmtDist(n.d)}${here ? '' : ' · 🚶 ' + walkMin(n.d) + ' ' + t('min')}</span></div>
      <button class="nc-btn press" data-nc="${here ? 'check' : 'go'}">${here ? ic('camera') : ic('nav')}</button></div>`;
    box.dataset.pid = n.p.id;
  }
  const target = nx && !nx.done ? nx.p : (nx ? null : nearestPlace() && nearestPlace().p);
  const btn = box.querySelector('[data-nc]');
  if (btn) btn.onclick = e => {
    e.stopPropagation();
    const k = btn.dataset.nc;
    if (k === 'go') directions(target);
    else if (k === 'check') checkIn(target);
    else if (k === 'end') { localStorage.removeItem('activeItin'); renderNear(); }
  };
  const card = box.querySelector('.near-card');
  if (card && target) card.onclick = () => openPlace(target.id);
  hydrate(box);
}

/* ---------- Overlay generico con tasto indietro ---------- */
function overlay(html) {
  const ov = document.createElement('div');
  ov.className = 'overlay';
  ov.innerHTML = html;
  document.body.appendChild(ov);
  requestAnimationFrame(() => requestAnimationFrame(() => ov.classList.add('open')));
  const close = () => { popBack(close); ov.classList.remove('open'); setTimeout(() => ov.remove(), 550); };
  pushBack(close);
  ov.querySelectorAll('[data-back]').forEach(b => b.onclick = close);
  return { ov, close };
}
const backBtn = () => `<button class="backbtn press" data-back>${ic('back')}${t('back')}</button>`;

/* ---------- Dettaglio luogo ---------- */
async function openPlace(id) {
  const p = P(id), c = CATS[p.cat];
  const isFav = () => state.favs.includes(p.id);
  const near = PLACES.filter(x => x.id !== p.id && x.cat !== 'trip').map(x => [x, dist(p, x)]).sort((a, b) => a[1] - b[1])[0];
  const { ov } = overlay(`
    <div class="minibar" id="mb">${backBtn()}<h2>${esc(tx(p.name))}</h2></div>
    <div class="scroll" id="sc">
      <div class="d-hero">
        <div class="par" id="par"><div class="gallery" id="gal">${ph(p)}</div></div>
        <div class="dots" id="dots"></div>
        <button class="round back press" data-back>${ic('back')}${t('back')}</button>
        <button class="round fav press ${isFav() ? 'on' : ''}" id="fav">${ic('heart')}</button>
        <div class="txt"><span class="badge">${c.icon} ${esc(tx(c))}</span><h1>${esc(tx(p.name))}</h1></div>
      </div>
      <div class="d-body stagger">
        <div class="stats">
          <div><b>~${p.mins >= 60 ? (p.mins / 60).toFixed(p.mins % 60 ? 1 : 0).replace('.', ',') + ' h' : p.mins + "'"}</b><span>${t('visit')}</span></div>
          <div><b>${p.facts.length}</b><span>${t('curiosities')}</span></div>
          <div><b>${near && p.cat !== 'trip' ? walkMin(near[1]) + "'" : '🚆'}</b><span style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${near && p.cat !== 'trip' ? '🚶 ' + esc(tx(near[0].name)) : t('transport')}</span></div>
        </div>
        <p class="lead">${esc(tx(p.short))}</p>
        <p class="story">${esc(tx(p.story))}</p>
        <div class="info-row"><span class="iw">${ic('metro')}</span><div><b>${t('howToGet')}</b>${esc(tx(p.info))}</div></div>
        <div class="section-title"><h3><small>${t('fact')}</small>${t('curiosities')}</h3></div>
        <ul class="facts">${p.facts.map((f, i) => `<li><b>${i + 1}</b>${esc(tx(f))}</li>`).join('')}</ul>
        <div class="info-row"><span class="iw" style="background:var(--gold)">${ic('bulb')}</span><div><b>${t('tips')}</b>${esc(tx(p.tips))}</div></div>
        ${(() => { const ne = p.cat === 'trip' ? [] : EATS.map(e => [e, dist(p, e)]).filter(x => x[1] < 1300).sort((a, b) => a[1] - b[1]).slice(0, 3); return ne.length ? `<div class="section-title"><h3><small>${t('eat')}</small>${t('eatNear')}</h3></div><div id="eat-near">${ne.map(([e, d]) => eatRow(e, d)).join('')}</div>` : ''; })()}
        <a class="wiki-link" href="#" id="wk">${ic('book')} ${t('wiki')}</a>
        <div class="credit">${t('photoCredit')}</div>
      </div>
    </div>
    <div class="cta"><button class="btn alt press" id="ck" style="flex:0 0 56px;padding:0">${ic('camera')}</button><button class="btn alt press" id="onmap">${ic('map')} ${t('onMap')}</button><button class="btn press" id="go">${ic('nav')} ${t('go')}</button></div>`);
  ov.querySelector('#ck').onclick = () => checkIn(p);
  bindEats(ov);
  ov.querySelector('#fav').onclick = e => { toggleFav(p.id); e.currentTarget.classList.toggle('on', isFav()); if (navigator.vibrate) navigator.vibrate(15); renderList(); };
  ov.querySelector('#go').onclick = () => directions(p);
  ov.querySelector('#onmap').onclick = () => { closeAllOverlays(); showTab('map'); setTimeout(() => focusPlace(p), 450); };
  ov.querySelector('#wk').onclick = e => { e.preventDefault(); openExternal(`https://${cl()}.wikipedia.org/wiki/${encodeURIComponent(p.wiki[cl()].replace(/ /g, '_'))}`); };
  const sc = ov.querySelector('#sc'), par = ov.querySelector('#par'), mb = ov.querySelector('#mb');
  sc.addEventListener('scroll', () => {
    const y = sc.scrollTop;
    if (y < 600) par.style.transform = `translateY(${y * 0.45}px) scale(${1 + Math.max(0, -y) / 600})`;
    mb.classList.toggle('show', y > 280);
  }, { passive: true });
  const gal = ov.querySelector('#gal');
  const first = await placeImage(p);
  if (first) { setImg(gal.firstElementChild, first); gal.firstElementChild.dataset.file = fileFromUrl(first); }
  const imgs = await placeGallery(p);
  const firstFile = first ? fileFromUrl(first) : '';
  imgs.filter(x => x.file !== firstFile).slice(0, 6).forEach(x => {
    const d = document.createElement('div'); d.className = 'ph'; d.style.setProperty('--c', c.color); d.dataset.file = x.file;
    d.innerHTML = `<img alt="" loading="lazy"><div class="ico">${c.icon}</div>`;
    setImg(d, x.src); gal.appendChild(d);
  });
  gal.querySelectorAll('[data-file]').forEach(d => d.onclick = () => d.dataset.file && openExternal('https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(d.dataset.file)));
  const n = gal.children.length, dots = ov.querySelector('#dots');
  if (n > 1) {
    dots.innerHTML = Array.from({ length: n }, (_, i) => `<i class="${i ? '' : 'on'}"></i>`).join('');
    gal.onscroll = () => { const i = Math.round(gal.scrollLeft / gal.clientWidth); dots.querySelectorAll('i').forEach((d, j) => d.classList.toggle('on', i === j)); };
  }
}
function closeAllOverlays() { while (backStack.length) backStack.pop()(); }

/* ---------- Itinerari ---------- */
function renderItinList() {
  const el = $('#s-itin');
  const covers = { 1: 'colosseo', 2: 'sanpietro', 3: 'trevi', 4: 'aventino', 5: 'appia', 6: 'tivoli', 7: 'ostia', 0: 'navona' };
  el.innerHTML = `<div class="topbar"><div><small>1 – 7 ${t('days')} · ${t('byNight')}</small><h2>${t('itin')}</h2></div></div>
    <div class="stagger">${ITINERARIES.map(it => {
      const n = it.plan.reduce((a, d) => a + d.stops.length, 0);
      return `<button class="itin press ${it.night ? 'night' : ''}" data-d="${it.days}">${ph(P(covers[it.days]))}
        <div class="ov"><div class="num">${it.night ? '🌙' : it.days}</div><div><h4>${esc(tx(it.title))}</h4><p>${esc(tx(it.intro))}</p>
        <div class="tagrow"><span>📍 ${n} ${t('stops')}</span><span>${it.night ? '🌙 ' + t('byNight') : '📅 ' + it.days + ' ' + (it.days === 1 ? t('day') : t('days'))}</span></div></div></div></button>`;
    }).join('')}</div>`;
  el.querySelectorAll('[data-d]').forEach(b => b.onclick = () => openItin(+b.dataset.d));
  hydrate(el);
}
function openItin(days) {
  const it = ITINERARIES.find(x => x.days === days);
  const html = it.plan.map((d, di) => {
    const col = DAY_COLORS[di % DAY_COLORS.length];
    return `<div class="day-block"><h3><i style="background:${col}">${di + 1}</i>${esc(tx(d.title))}</h3><div class="timeline">` +
      d.stops.map((id, si) => {
        const p = P(id), prev = si ? P(d.stops[si - 1]) : null;
        const w = prev && p.cat !== 'trip' && prev.cat !== 'trip' ? `<div class="walk">${ic('walk')} ~${walkMin(dist(prev, p))} ${t('min')} ${t('walk')} · ${fmtDist(dist(prev, p))}</div>` : '';
        return `${w}<button class="row stop press" data-n="${si + 1}" style="--dc:${col}" data-p="${id}">${ph(p)}<div class="tx"><h4>${esc(tx(p.name))}</h4><p>${esc(tx(p.short))}</p><div class="meta">${ic('clock', 'ic')} ${p.mins} ${t('min')}</div></div>${ic('chev', 'ic chev')}</button>`;
      }).join('') + `</div></div>`;
  }).join('');
  const { ov } = overlay(`<div class="scroll">
      <div class="bar">${backBtn()}<h2>${esc(tx(it.title))}</h2></div>
      <div style="padding:8px 18px 0"><p class="serif" style="font-size:19px;line-height:1.4;font-style:italic;font-weight:400;margin:10px 0 0">${esc(tx(it.intro))}</p>${html}
      ${it.night ? `<div class="card" style="margin-top:18px"><h3><span class="iw" style="background:#2b2d5c">🌙</span>${t('nightTips')}</h3>${NIGHT_TIPS.map(x => `<div class="tip"><span class="e">${x.emoji}</span><div>${esc(tx(x))}</div></div>`).join('')}</div>` : ''}</div>
    </div>
    <div class="cta"><button class="btn alt press" id="route">${ic('map')} ${t('onMap')}</button><button class="btn press" id="startit">${activeItin() && activeItin().days === days ? ic('check') + ' ' + t('endItin') : ic('nav') + ' ' + t('startItin')}</button></div>`);
  ov.querySelector('#startit').onclick = () => {
    const a = activeItin();
    if (a && a.days === days) localStorage.removeItem('activeItin'); else { localStorage.setItem('activeItin', JSON.stringify({ days })); startWatch(); }
    closeAllOverlays(); showTab('home'); renderNear();
  };
  ov.querySelectorAll('.meta .ic').forEach(x => { x.style.width = '14px'; x.style.height = '14px'; x.style.verticalAlign = '-2px'; });
  ov.querySelectorAll('[data-p]').forEach(b => b.onclick = () => openPlace(b.dataset.p));
  ov.querySelector('#route').onclick = () => { closeAllOverlays(); showTab('map'); setTimeout(() => showRoute(it), 450); };
  hydrate(ov);
}

/* ---------- Mappa ---------- */
let map, markersLayer, routeLayer, meMarker, tiles;
function pinIcon(p, n, color) {
  const c = color || CATS[p.cat].color;
  return L.divIcon({ className: '', iconSize: [36, 36], iconAnchor: [18, 36], popupAnchor: [0, -34],
    html: `<div class="pin ${n ? 'n' : ''}" style="--c:${c}"><span>${n || CATS[p.cat].icon}</span></div>` });
}
function popupHtml(p) {
  return `<div class="popup">${ph(p).replace('data-pid', 'data-pp')}<h4>${esc(tx(p.name))}</h4><div style="font-size:12.5px;color:var(--muted);line-height:1.4">${esc(tx(p.short))}</div><button data-open="${p.id}">${t('open')} ›</button></div>`;
}
const isDark = () => window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches;
// Stile mappa: chiara (predefinita, come Maps), automatica (segue il telefono) o scura
const mapStyle = () => localStorage.getItem('mapStyle') || 'light';
const mapIsDark = () => mapStyle() === 'dark' || (mapStyle() === 'auto' && isDark());
// Mappa di base: OpenFreeMap (vettoriale, gratuita, senza chiave). Se WebGL manca, tile raster OpenStreetMap.
function hasWebGL() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } }
function baseLayer() {
  const attribution = '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>';
  $('#s-map').classList.toggle('map-dark', mapIsDark());
  if (hasWebGL()) {
    const name = mapIsDark() ? 'dark' : 'liberty', gen = ++baseGen;
    loadMapLibre().then(() => {
      if (!window.maplibregl || !L.maplibreGL) return osmLayer();
      return mapStyleFor(name).then(style => {
        if (gen !== baseGen || !map) return;
        // Sui telefoni con schermo molto denso (es. 3,5x) disegno la mappa a 2x: identica a vista, molto più fluida
        tiles = L.maplibreGL({ style, attribution, maxZoom: 19, pixelRatio: Math.min(window.devicePixelRatio || 1, 2), fadeDuration: 150 }).addTo(map);
      });
    }).catch(() => { if (gen === baseGen) osmLayer(); });
    return null;
  }
  return osmLayer();
}
let baseGen = 0;
function osmLayer() {
  tiles = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '© OpenStreetMap' }).addTo(map);
  return tiles;
}
// La libreria della mappa (oltre 1 MB) si carica solo quando apri la Mappa, non all'avvio
let mlLoad = null;
function loadScript(src) { return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); }); }
function loadMapLibre() {
  if (window.maplibregl && L.maplibreGL) return Promise.resolve();
  if (!mlLoad) {
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'lib/maplibre-gl.css'; document.head.appendChild(css);
    mlLoad = loadScript('lib/maplibre-gl.js').then(() => loadScript('lib/leaflet-maplibre-gl.js')).then(() => { if (window.offRegisterProtocol) offRegisterProtocol(); });
    mlLoad.catch(() => { mlLoad = null; });
  }
  return mlLoad;
}
// Dopo un download o una cancellazione della mappa offline ricarico lo stile
function reloadBaseLayer() { if (!map) return; if (tiles) { map.removeLayer(tiles); tiles = null; } const l = baseLayer(); if (l) tiles = l; }

// Livelli della mappa: categorie dei luoghi + servizi dalle guide
const ROME = { lat: 41.8955, lng: 12.4823 };
const MAP_MUST = ['colosseo', 'foro', 'trevi', 'pantheon', 'sanpietro', 'musei-vaticani', 'navona', 'spagna', 'castel', 'trastevere', 'villaborghese', 'ostia', 'tivoli'];
const EXTRA = { eat: { icon: '🍝', color: '#8a5a2b', n: 'lEat' }, shop: { icon: '🛍️', color: '#b0476f', n: 'lShop' }, fun: { icon: '🎢', color: '#e0702e', n: 'lFun' } };
const LGROUPS = [['grpCity', ['ancient', 'church', 'square', 'museum', 'hood', 'view']], ['grpNature', ['park', 'trip']], ['grpServices', ['eat', 'shop', 'fun']]];
const LKEYS = LGROUPS.flatMap(g => g[1]);
const DEF_ON = ['ancient', 'church', 'square', 'museum', 'view', 'park'];
const lMeta = k => CATS[k] ? { icon: CATS[k].icon, color: CATS[k].color, name: tx(CATS[k]) } : { icon: EXTRA[k].icon, color: EXTRA[k].color, name: t(EXTRA[k].n) };
let mapOn = new Set((() => { try { return JSON.parse(localStorage.getItem('mapOn')) || DEF_ON; } catch (e) { return DEF_ON; } })());
let mustOnly = false, selKey = null, routeMode = false, mapQ = '';
const saveOn = () => localStorage.setItem('mapOn', JSON.stringify([...mapOn]));
const optOn = k => localStorage.getItem(k) !== '0';
let MPTS = null;
function mapPoints() {
  if (MPTS) return MPTS;
  const pts = PLACES.map(p => ({ key: p.id, k: p.cat, lat: p.lat, lng: p.lng, p }));
  const near = it => PLACES.some(p => dist(p, it) < 150);
  EATS.forEach(e => pts.push({ key: 'e:' + e.id, k: 'eat', lat: e.lat, lng: e.lng, e }));
  [['shop', GUIDES.shop.items], ['fun', GUIDES.fun.items], ['museum', GUIDES.history.items.filter(i => i.type === 'museum')]].forEach(([k, arr]) =>
    arr.forEach((it, i) => { if (it.lat && !near(it)) pts.push({ key: 'g:' + k + i, k, lat: it.lat, lng: it.lng, g: it, gk: k === 'museum' ? 'history' : k }); }));
  return (MPTS = pts);
}
const ptName = x => x.p ? tx(x.p.name) : x.e ? x.e.name : x.g.name;
const ptIcon = x => x.e ? EAT_TYPES[x.e.type].icon : lMeta(x.k).icon;
const ptSub = x => x.p ? tx(x.p.short) : x.e ? tx(EAT_TYPES[x.e.type]) + ' · ' + x.e.price + ' · ' + t('tryDish') + ': ' + x.e.try : tx(x.g.d);
const fmtMin = m => m < 60 ? m + ' min' : Math.floor(m / 60) + ' h' + (m % 60 ? ' ' + (m % 60) : '');
const goTxt = p => p && p.go ? p.go[0] + ' ' + fmtMin(p.go[1]) : '';
function ptMaps(x) {
  if (x.p) return directions(x.p);
  if (x.e) return eatMaps(x.e);
  openExternal('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(x.g.name + ', Roma') + '&center=' + x.lat + ',' + x.lng);
}
const ptVisible = x => mapOn.has(x.k) && (!mustOnly || (x.p && MAP_MUST.includes(x.p.id)));
const visiblePts = () => mapPoints().filter(ptVisible);
const isMust = x => x.p && MAP_MUST.includes(x.p.id);
function pnIcon(x, sel, lab) {
  const m = lMeta(x.k), z = map.getZoom();
  const size = sel ? 'sel' : isMust(x) ? 'big' : (x.p && x.k !== 'trip') || z >= 15 ? '' : 'sm';
  const sub = x.k === 'trip' ? goTxt(x.p) : '';
  return `<div class="pn ${size}" style="--c:${m.color}"><div class="d">${ptIcon(x)}</div>${lab ? `<div class="n">${esc(ptName(x))}${sub ? `<small>${esc(sub)}</small>` : ''}</div>` : ''}</div>`;
}
// Pin già sulla mappa, per chiave: ad ogni zoom o spostamento cambio solo quelli diversi
// (prima li ricreavo tutti, ed era la causa del lag con tanti filtri accesi)
const pinCache = new Map();
let groupPin = null;
function clearPins() { markersLayer.clearLayers(); pinCache.clear(); groupPin = null; }
function renderPins() {
  if (!map || routeMode) return;
  const z = map.getZoom(), pts = visiblePts();
  // Disegno solo i pin nella zona visibile (più un margine)
  const vb = map.getBounds().pad(0.4);
  // Da lontano i luoghi di Roma diventano un gruppo con il numero
  const grouped = z < 11.5 ? pts.filter(x => dist(ROME, x) < 9000) : [];
  const shown = pts.filter(x => !grouped.includes(x) && (x.key === selKey || vb.contains([x.lat, x.lng])));
  // Nomi accanto ai pin senza sovrapposizioni: prima il selezionato, poi i più importanti
  const want = x => x.key === selKey || isMust(x) || x.k === 'trip' || z >= 16;
  const rank = x => x.key === selKey ? 0 : isMust(x) ? 1 : x.k === 'trip' ? 2 : 3;
  const boxes = [], labelled = new Set();
  if (optOn('mapLabels')) shown.filter(want).sort((a, c) => rank(a) - rank(c)).forEach(x => {
    const pt = map.latLngToContainerPoint([x.lat, x.lng]), w = ptName(x).length * 6.6 + 10;
    const bx = [pt.x + 14, pt.y - 40, pt.x + 22 + w, pt.y - 8];
    if (boxes.some(o => bx[0] < o[2] && bx[2] > o[0] && bx[1] < o[3] && bx[3] > o[1])) return;
    boxes.push(bx); labelled.add(x.key);
  });
  const keep = new Set();
  shown.forEach(x => {
    const sel = x.key === selKey, html = pnIcon(x, sel, labelled.has(x.key)), old = pinCache.get(x.key);
    keep.add(x.key);
    if (old && old.html === html) return;
    if (old) markersLayer.removeLayer(old.m);
    // Un pin che cambia solo aspetto non rifà l'animazione di entrata
    const icon = L.divIcon({ className: old ? 'pn-still' : '', iconSize: [0, 0], iconAnchor: [0, 0], html });
    const m = L.marker([x.lat, x.lng], { icon, zIndexOffset: sel ? 2000 : isMust(x) ? 500 : 0 }).on('click', () => selectPt(x)).addTo(markersLayer);
    pinCache.set(x.key, { m, html });
  });
  pinCache.forEach((o, k) => { if (!keep.has(k)) { markersLayer.removeLayer(o.m); pinCache.delete(k); } });
  if (groupPin) { markersLayer.removeLayer(groupPin); groupPin = null; }
  if (grouped.length) groupPin = L.marker([ROME.lat, ROME.lng], { zIndexOffset: 1500, icon: L.divIcon({ className: '', iconSize: [0, 0], iconAnchor: [0, 0], html: `<div class="mcl">${grouped.length}</div>` }) })
    .on('click', () => map.flyTo([ROME.lat, ROME.lng], 14, { duration: 1 })).addTo(markersLayer);
}
function fitTrips() {
  const tr = PLACES.filter(p => p.cat === 'trip' && dist(ROME, p) < 45000);
  map.flyToBounds(tr.map(p => [p.lat, p.lng]).concat([[ROME.lat, ROME.lng]]), { paddingTopLeft: [10, 130], paddingBottomRight: [70, 170], duration: 1.1 });
}
function mapChipsHtml() {
  const om = offMeta();
  return `<button class="mchip ${mustOnly ? 'on' : ''}" style="--c:#c0582e" data-mc="must"><span class="e">⭐</span>${t('mustSee')}</button>` +
    LKEYS.map(k => { const m = lMeta(k), n = mapPoints().filter(x => x.k === k).length; return `<button class="mchip ${mapOn.has(k) ? 'on' : ''}" style="--c:${m.color}" data-mc="${k}"><span class="e">${m.icon}</span>${esc(m.name)} <b>${n}</b></button>`; }).join('') +
    `<button class="mchip offpill ${om && om.done ? 'ok' : ''}" data-offgo>${om && om.done ? '✅ ' + t('offMap') : '⬇ ' + t('offMap')}</button>`;
}
function renderMapUI() {
  const ui = $('#map-ui');
  ui.innerHTML = `<div class="msearch">${ic('search')}<input id="mq" placeholder="${esc(t('search'))}" value="${esc(mapQ)}" autocomplete="off"><button class="mfb press" id="mfilt">${ic('filter')} ${t('filters')} <i>${mapOn.size}</i></button></div><div id="mres"></div><div class="mchips">${mapChipsHtml()}</div>`;
  bindMapChips();
  $('#mfilt').onclick = openMapFilters;
  const q = $('#mq');
  q.oninput = () => { mapQ = q.value; renderSearch(); };
  renderSearch();
}
function bindMapChips() {
  const ui = $('#map-ui');
  ui.querySelector('[data-offgo]').onclick = () => { showTab('info'); setTimeout(() => { const f = $('#off-card'); if (f) { $('#s-info').scrollTo({ top: f.offsetTop - 20, behavior: 'smooth' }); f.classList.add('flash'); setTimeout(() => f.classList.remove('flash'), 1600); } }, 250); };
  ui.querySelectorAll('[data-mc]').forEach(b => b.onclick = () => {
    const k = b.dataset.mc;
    if (k === 'must') { mustOnly = !mustOnly; if (mustOnly) DEF_ON.concat(['trip']).forEach(c => mapOn.add(c)); }
    else if (mapOn.has(k)) mapOn.delete(k);
    else { mapOn.add(k); if (k === 'trip') fitTrips(); }
    saveOn(); refreshMap(true);
  });
}
function refreshMap(keepScroll) {
  const box = $('#map-ui .mchips'), sx = box ? box.scrollLeft : 0;
  if (selKey && !visiblePts().some(x => x.key === selKey)) selKey = null;
  $('#map-ui .mchips').innerHTML = mapChipsHtml(); bindMapChips();
  if (keepScroll) $('#map-ui .mchips').scrollLeft = sx;
  else { const on = $('#map-ui .mchip.on'); $('#map-ui .mchips').scrollLeft = on ? on.offsetLeft - 12 : 0; }
  const f = $('#mfilt i'); if (f) f.textContent = mapOn.size;
  renderPins(); renderBottom();
}
function renderSearch() {
  const el = $('#mres'); if (!el) return;
  const q = mapQ.trim().toLowerCase();
  if (q.length < 2) { el.innerHTML = ''; return; }
  const res = mapPoints().filter(x => (ptName(x) + ' ' + (x.p ? x.p.name.it : '')).toLowerCase().includes(q)).slice(0, 6);
  el.innerHTML = `<div class="mres">${res.length ? res.map(x => `<button class="press" data-mr="${x.key}"><span class="e" style="--c:${lMeta(x.k).color}">${ptIcon(x)}</span><span><b>${esc(ptName(x))}</b><small>${esc(lMeta(x.k).name)}</small></span></button>`).join('') : `<div class="none">${t('noRes')}</div>`}</div>`;
  el.querySelectorAll('[data-mr]').forEach(b => b.onclick = () => {
    const x = mapPoints().find(y => y.key === b.dataset.mr);
    mapQ = ''; $('#mq').value = ''; $('#mq').blur(); el.innerHTML = '';
    if (!mapOn.has(x.k)) { mapOn.add(x.k); saveOn(); }
    mustOnly = false; refreshMap(true);
    map.flyTo([x.lat, x.lng], x.k === 'trip' ? 13 : 17, { duration: 1 });
    selectPt(x);
  });
}
// Scheda in basso: luoghi più vicini, oppure il luogo toccato
function nearOrigin() { return state.me && dist(ROME, state.me) < 25000 ? state.me : map.getCenter(); }
function cardBtns(x) {
  return x.p ? `<span data-cs="${x.key}">${t('card')}</span><span class="p" data-cg="${x.key}">${x.k === 'trip' ? t('route') : t('go')}</span>` : `<span class="p" data-cg="${x.key}">${t('openMaps')}</span>`;
}
function renderBottom() {
  const el = $('#map-bottom'); if (!el) return;
  $('#s-map').classList.toggle('has-sel', !!selKey);
  $('#s-map').classList.toggle('has-cards', !selKey && optOn('mapCards'));
  if (routeMode) { el.innerHTML = ''; return; }
  if (selKey) return renderSel(el);
  if (!optOn('mapCards')) { el.innerHTML = ''; return; }
  const b = map.getBounds().pad(-0.08), o = nearOrigin();
  const list = visiblePts().filter(x => b.contains([x.lat, x.lng])).map(x => [x, dist(o, x)]).sort((a, c) => a[1] - c[1]);
  if (!list.length) { el.innerHTML = `<div class="mhd">${t('mNone')}</div>`; return; }
  el.innerHTML = `<div class="mhd">${t('mOnMap')}: ${list.length} · ${t('mNearest')}</div><div class="mcards">${list.slice(0, 10).map(([x, d]) => { const m = lMeta(x.k); return `<div class="mcard press" style="--c:${m.color}" data-mk="${x.key}">${x.p ? ph(x.p) : `<div class="ph"><div class="ico">${ptIcon(x)}</div></div>`}<div class="tx"><span class="k">${m.icon} ${esc(m.name)}</span><h4>${esc(ptName(x))}</h4><span class="m">${x.k === 'trip' ? esc(goTxt(x.p)) + ' · ' + fmtDist(dist(ROME, x)) : '🚶 ' + fmtDist(d) + ' · ' + walkMin(d) + ' ' + t('min')}</span><div class="go">${cardBtns(x)}</div></div></div>`; }).join('')}</div>`;
  hydrate(el); bindCardBtns(el);
  el.querySelectorAll('[data-mk]').forEach(c => c.onclick = () => { const x = mapPoints().find(y => y.key === c.dataset.mk); map.panTo([x.lat, x.lng]); selectPt(x); });
}
function bindCardBtns(el) {
  const find = k => mapPoints().find(y => y.key === k);
  el.querySelectorAll('[data-cs]').forEach(b => b.onclick = e => { e.stopPropagation(); openPlace(b.dataset.cs); });
  el.querySelectorAll('[data-cg]').forEach(b => b.onclick = e => { e.stopPropagation(); ptMaps(find(b.dataset.cg)); });
}
function renderSel(el) {
  const x = mapPoints().find(y => y.key === selKey), m = lMeta(x.k), p = x.p;
  const d = state.me ? dist(state.me, x) : null;
  const chips = [];
  if (x.k === 'trip') chips.push(esc(goTxt(p)), fmtDist(dist(ROME, x)));
  else if (d != null) chips.push('🚶 ' + fmtDist(d) + ' · ' + walkMin(d) + ' ' + t('min'));
  if (p && p.info) chips.push('🕘 ' + esc(tx(p.info)));
  if (p) chips.push('⏱ ' + fmtMin(p.mins));
  el.innerHTML = `<div class="msel" style="--c:${m.color}">
    <div class="im">${p ? ph(p) : `<div class="ph"><div class="ico">${ptIcon(x)}</div></div>`}<button class="x press" data-x>✕</button></div>
    <div class="tx"><div class="k">${m.icon} ${esc(m.name)}</div><h3>${esc(ptName(x))}</h3><p>${esc(ptSub(x))}</p>
    ${chips.length ? `<div class="r3">${chips.map(c => `<span>${c}</span>`).join('')}</div>` : ''}
    <div class="bt">${p ? `<button class="press" data-fav>${state.favs.includes(p.id) ? '♥' : '♡'} ${t('save')}</button><button class="press" data-cs="${x.key}">${t('card')} ›</button><button class="p press" data-cg="${x.key}">${x.k === 'trip' ? t('route') : t('go')}</button>` : `<button class="p press" data-cg="${x.key}">${t('openMaps')}</button>`}</div></div></div>`;
  hydrate(el); bindCardBtns(el);
  el.querySelector('[data-x]').onclick = () => { const f = selBack; popBack(f); f(); };
  const fv = el.querySelector('[data-fav]');
  if (fv) fv.onclick = () => { toggleFav(p.id); fv.innerHTML = (state.favs.includes(p.id) ? '♥ ' : '♡ ') + t('save'); };
}
let selBack = null;
function selectPt(x) {
  if (selBack) popBack(selBack);
  selKey = x.key;
  selBack = () => { selBack = null; selKey = null; renderPins(); renderBottom(); };
  pushBack(selBack);
  renderPins(); renderBottom();
  // Il pin resta visibile sopra la scheda
  const sz = map.getSize(), pt = map.latLngToContainerPoint([x.lat, x.lng]), top = sz.y * 0.3;
  if (pt.y > sz.y * 0.45 || pt.y < 120 || pt.x < 30 || pt.x > sz.x - 30) map.panBy([pt.x - sz.x / 2, pt.y - top], { duration: 0.5 });
}
function clearSel() { if (selBack) { const f = selBack; popBack(f); f(); } }

// Pannello "Cosa vuoi vedere?"
function openMapFilters() {
  const sh = $('#sheet');
  const draw = () => {
    const tile = k => { const m = lMeta(k), n = mapPoints().filter(x => x.k === k).length, wide = k === 'park' || k === 'trip';
      return `<button class="mtile ${mapOn.has(k) ? 'on' : ''} ${wide ? 'wide' : ''}" style="--c:${m.color}" data-tk="${k}"><span class="ck">${mapOn.has(k) ? '✓' : ''}</span><span class="e">${m.icon}</span>${wide ? `<span class="w"><b>${esc(m.name)}</b><small>${n} ${t('places')} · ${t(k === 'park' ? 'parkSub' : 'tripSub')}</small></span>` : `<b>${esc(m.name)}</b><small>${n} ${t('places')}</small>`}</button>`; };
    const presets = [['must', '⭐ ' + t('mustSee')], ['all', '🏛️ ' + t('pAll')], ['green', '🌳 ' + t('pGreen')], ['trips', '🚆 ' + t('pTrips')], ['none', '✕ ' + t('none')]];
    sh.querySelector('.box').innerHTML = `<div class="mfhead">${backBtn()}</div><h3>${t('whatToSee')}</h3><p class="msub">${t('tapTiles')}</p>
      <div class="mpre">${presets.map(([k, n]) => `<button class="press" data-pr="${k}">${esc(n)}</button>`).join('')}</div>
      ${LGROUPS.map(([g, ks]) => `<div class="mgt">${t(g)}</div><div class="mgrid">${ks.map(tile).join('')}</div>`).join('')}
      <button class="btn press mshow" data-done>${t('showN').replace('{n}', visiblePts().length)}</button>`;
    sh.querySelector('[data-back]').onclick = close;
    sh.querySelector('[data-done]').onclick = close;
    sh.querySelectorAll('[data-tk]').forEach(b => b.onclick = () => { const k = b.dataset.tk; mapOn.has(k) ? mapOn.delete(k) : mapOn.add(k); saveOn(); refreshMap(); draw(); });
    sh.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => {
      const k = b.dataset.pr; mustOnly = k === 'must';
      mapOn = new Set(k === 'must' ? DEF_ON.concat(['trip']) : k === 'all' ? ['ancient', 'church', 'square', 'museum', 'hood', 'view', 'park'] : k === 'green' ? ['park'] : k === 'trips' ? ['trip'] : []);
      saveOn(); refreshMap(); draw();
      if (k === 'trips') fitTrips(); else if (k === 'green' || k === 'all') map.flyTo([ROME.lat, ROME.lng], 13, { duration: 1 });
    });
  };
  const close = () => { popBack(close); sh.classList.remove('open'); };
  pushBack(close);
  draw();
  sh.classList.add('open');
  sh.onclick = e => { if (e.target === sh) close(); };
}
// Stile della mappa e opzioni
function openMapStyle() {
  const sh = $('#sheet');
  const draw = () => {
    const s = mapStyle();
    sh.querySelector('.box').innerHTML = `<div class="mfhead">${backBtn()}</div><h3>${t('mapStyle')}</h3>
      <div class="msty">${[['light', 'styleLight', 'styleLightS'], ['auto', 'styleAuto', 'styleAutoS'], ['dark', 'styleDark', 'styleDarkS']].map(([k, n, d]) => `<button class="press ${s === k ? 'on' : ''}" data-st="${k}"><i class="th-${k}"></i>${t(n)}<small>${t(d)}</small></button>`).join('')}</div>
      <div class="mgt">${t('showAlso')}</div>
      <div class="mpre">${[['mapLabels', 'labels'], ['mapCards', 'nearCards']].map(([k, n]) => `<button class="press ${optOn(k) ? 'on' : ''}" data-op="${k}">${optOn(k) ? '✓ ' : ''}${t(n)}</button>`).join('')}</div>`;
    sh.querySelector('[data-back]').onclick = close;
    sh.querySelectorAll('[data-st]').forEach(b => b.onclick = () => { localStorage.setItem('mapStyle', b.dataset.st); reloadBaseLayer(); draw(); });
    sh.querySelectorAll('[data-op]').forEach(b => b.onclick = () => { const k = b.dataset.op; localStorage.setItem(k, optOn(k) ? '0' : '1'); renderPins(); renderBottom(); draw(); });
  };
  const close = () => { popBack(close); sh.classList.remove('open'); };
  pushBack(close);
  draw();
  sh.classList.add('open');
  sh.onclick = e => { if (e.target === sh) close(); };
}
function initMap() {
  if (map) { setTimeout(() => map.invalidateSize(), 60); return; }
  map = L.map('map', { zoomControl: false, attributionControl: true }).setView([41.8986, 12.4823], 14);
  tiles = baseLayer();
  markersLayer = L.layerGroup().addTo(map);
  routeLayer = L.layerGroup().addTo(map);
  map.on('popupopen', e => {
    const el = e.popup.getElement();
    const b = el.querySelector('[data-open]'); if (b) b.onclick = () => openPlace(b.dataset.open);
    const pp = el.querySelector('[data-pp]'); if (pp) fillPhStatic(pp, P(pp.dataset.pp));
  });
  const sm = $('#s-map');
  sm.insertAdjacentHTML('beforeend', '<button class="map-fab mstyle" id="mstyle"></button><div class="map-bottom" id="map-bottom"></div>');
  $('#mstyle').innerHTML = ic('layers'); $('#mstyle').onclick = openMapStyle;
  $('#locate').innerHTML = ic('locate');
  $('#locate').onclick = async () => {
    const me = state.me || await locate(); if (!me) return;
    startWatch(); updateMeMarker();
    map.flyTo([me.lat, me.lng], 16);
  };
  let mt = null;
  map.on('zoomend', () => { renderPins(); });
  map.on('moveend', () => { clearTimeout(mt); mt = setTimeout(() => { renderPins(); if (!selKey) renderBottom(); }, 200); });
  map.on('click', () => { if (selKey) clearSel(); const r = $('#mres'); if (r) { r.innerHTML = ''; mapQ = ''; const q = $('#mq'); if (q) { q.value = ''; q.blur(); } } });
  showAllPins();
  updateMeMarker();
  setTimeout(() => map.invalidateSize(), 120);
}
let routeBackFn = null;
function showAllPins() {
  if (!map) return;
  routeMode = false; MPTS = null;
  routeLayer.clearLayers(); clearPins();
  renderMapUI(); renderPins(); renderBottom();
}
function focusPlace(p) {
  initMap();
  if (!mapOn.has(p.cat)) { mapOn.add(p.cat); saveOn(); }
  if (mustOnly && !MAP_MUST.includes(p.id)) mustOnly = false;
  showAllPins();
  const x = mapPoints().find(y => y.key === p.id);
  map.once('moveend', () => selectPt(x));
  map.flyTo([p.lat, p.lng], p.cat === 'trip' ? 13 : 16, { duration: 1.2 });
}
function showRoute(it) {
  initMap();
  clearSel(); routeMode = true; renderBottom();
  routeLayer.clearLayers(); clearPins();
  const all = [];
  it.plan.forEach((d, di) => {
    const col = DAY_COLORS[di % DAY_COLORS.length];
    const pts = d.stops.map(P);
    const city = pts.filter(p => p.cat !== 'trip');
    if (city.length > 1) {
      L.polyline(city.map(p => [p.lat, p.lng]), { color: '#fff', weight: 9, opacity: .8, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
      L.polyline(city.map(p => [p.lat, p.lng]), { color: col, weight: 5, opacity: .95, lineCap: 'round', lineJoin: 'round' }).addTo(routeLayer);
    }
    pts.forEach((p, i) => { all.push([p.lat, p.lng]); L.marker([p.lat, p.lng], { icon: pinIcon(p, i + 1, col) }).bindPopup(popupHtml(p)).addTo(markersLayer); });
  });
  map.flyToBounds(all, { padding: [70, 70], duration: 1.2 });
  $('#map-ui').innerHTML = `<div class="map-search">${backBtn()}<b>${esc(tx(it.title))}</b></div>
    <div class="legend">${it.plan.map((d, i) => `<span><i style="background:${DAY_COLORS[i]}"></i>${t('dayN')} ${i + 1}</span>`).join('')}</div>`;
  routeBackFn = () => { routeBackFn = null; showAllPins(); map.flyTo([41.8986, 12.4823], 14); showTab('itin'); openItin(it.days); };
  pushBack(routeBackFn);
  $('#map-ui [data-back]').onclick = () => { const f = routeBackFn; popBack(f); f(); };
}

/* ---------- Info: trasporti, cucina, consigli, impostazioni ---------- */
function renderInfo() {
  const el = $('#s-info');
  const lang = LANGS.find(l => l.code === state.lang);
  const head = (icon, color, title, id = '') => `<h3 ${id ? `id="${id}"` : ''}><span class="iw" style="background:${color}">${ic(icon)}</span>${title}</h3>`;
  el.innerHTML = `<div class="topbar"><div><small>${t('transport')} · ${t('food')}</small><h2>${t('info')}</h2></div></div>
  <div class="stagger">
    <div class="card" id="off-card"></div>
    <div class="card">${head('metro', '#c0582e', t('metro'))}${METRO.map(m => `<button class="metro press" data-ml="${m.line}"><div class="l" style="background:${m.color}">${m.line}</div><div><b>${esc(tx(m.route))}</b><small>${esc(tx(m.key))}</small><span class="mtap" style="--c:${m.color}">${t('tapStops')} ›</span></div></button>`).join('')}</div>
    <div class="card">${head('ticket', '#2f7fb5', t('tickets'))}
      <div class="tickets">${TRANSPORT.tickets.map(k => `<div class="ticket"><div class="pr">${k.price}</div><div class="nm">${k.name}</div><small>${esc(tx(k))}</small></div>`).join('')}</div>
      <div style="margin-top:14px">${TRANSPORT.tips.map(x => `<div class="tip"><span class="e">›</span><div>${esc(tx(x))}</div></div>`).join('')}</div>
      <div class="note">${t('pricesNote')} ${TRANSPORT.links.map(l => `<a href="#" data-url="${l.url}">${l.label}</a>`).join(' · ')}</div></div>
    <div class="card">${head('plane', '#5b6b7c', t('airports'))}${TRANSPORT.airports.map(a => `<div class="tip"><span class="e">🛬</span><div><b>${a.name}</b><br>${esc(tx(a))}</div></div>`).join('')}</div>
    <div class="card">${head('nav', '#d4a020', t('taxi'))}${TAXI.map(x => `<div class="tip"><span class="e">${x.emoji}</span><div>${esc(tx(x))}</div></div>`).join('')}</div>
    <div class="card" id="info-eat">${head('food', '#b5562f', t('eat'))}<div class="chips" id="eat-f"></div><div id="eat-l"></div></div>
    <div class="card">${head('food', '#c08a1e', t('food'), 'info-food')}<div class="food">${FOOD.map(f => `<div><span class="em">${f.emoji}</span><b>${f.name}</b>${esc(tx(f))}</div>`).join('')}</div></div>
    <div class="card">${head('star', '#7a4e9c', t('live'))}${TIPS.map(x => `<div class="tip"><span class="e">${x.emoji}</span><div>${esc(tx(x))}</div></div>`).join('')}</div>
    <div class="card">${head('gear', '#3c8d5a', t('settings'))}
      <div class="set-row"><span>${t('language')}</span><button class="vbtn press" id="i-lang">${lang.flag} ${lang.name}</button></div>
      <div class="set-row"><span>${t('version')} ${APP_VERSION}</span><button class="vbtn press ${state.update ? 'upd' : ''}" data-ver>${state.update ? t('updAvail') : t('checkUpd')}</button></div>
      <div class="set-row"><span>Romely</span><button class="vbtn press" id="i-dl">⬇ ${t('download')}</button></div>
    </div>
    <div class="appfoot"><img src="img/icon.webp" alt=""><b>Romely</b>v${APP_VERSION} · ${t('madeWith')}</div>
  </div>`;
  el.querySelectorAll('[data-url]').forEach(a => a.onclick = e => { e.preventDefault(); openExternal(a.dataset.url); });
  $('#i-lang').onclick = openLang;
  $('#i-dl').onclick = downloadApp;
  bindVer(el);
  el.querySelectorAll('[data-ml]').forEach(b => b.onclick = () => openMetro(b.dataset.ml));
  renderEats(); renderOffCard();
}

/* ---------- Dove mangiare ---------- */
let eatFilter = 'all';
const eatMaps = e => openExternal('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(e.name + ', ' + e.addr + ', Roma'));
const eatRow = (e, d) => `<button class="eat press" data-eat="${e.id}"><span class="ei">${EAT_TYPES[e.type].icon}</span><div><b>${esc(e.name)}</b><small>${esc(tx(EAT_TYPES[e.type]))} · ${e.price}${d != null ? ' · ' + fmtDist(d) : ''}</small><small>${t('tryDish')}: <i>${esc(e.try)}</i> · ${esc(e.addr)}</small></div>${ic('chev', 'ic chev')}</button>`;
const bindEats = root => root.querySelectorAll('[data-eat]').forEach(b => b.onclick = () => eatMaps(EATS.find(e => e.id === b.dataset.eat)));
function renderEats() {
  const f = $('#eat-f'), l = $('#eat-l'); if (!f) return;
  f.innerHTML = [['all', t('all')]].concat(Object.entries(EAT_TYPES).map(([k, v]) => [k, v.icon + ' ' + tx(v)])).map(([k, n]) => `<button class="chip ${eatFilter === k ? 'on' : ''}" data-ef="${k}">${esc(n)}</button>`).join('');
  f.querySelectorAll('[data-ef]').forEach(b => b.onclick = () => { eatFilter = b.dataset.ef; renderEats(); });
  const list = EATS.filter(e => eatFilter === 'all' || e.type === eatFilter).map(e => [e, state.me ? dist(state.me, e) : null]);
  if (state.me) list.sort((a, b) => a[1] - b[1]);
  l.innerHTML = list.map(([e, d]) => eatRow(e, d)).join('') + `<div class="note">${t('eatNote')}</div>`;
  bindEats(l);
}

/* ---------- Guide tematiche ---------- */
function openGuide(key) {
  const isEat = key === 'eat', g = isEat ? null : GUIDES[key];
  const types = isEat ? EAT_TYPES : g.types;
  const items = isEat ? EATS.map(e => ({ name: e.name, type: e.type, lat: e.lat, lng: e.lng, addr: e.addr, sub: e.price + ' · ' + t('tryDish') + ': ' + e.try }))
    : g.items.map(it => Object.assign({}, it, { sub: tx(it.d) }));
  let f = 'all';
  const { ov } = overlay(`<div class="scroll">
      <div class="bar">${backBtn()}<h2>${esc(isEat ? t('eat') : tx(g.title))}</h2></div>
      <div style="padding:8px 18px 30px"><p class="serif" style="font-size:19px;line-height:1.4;font-style:italic;margin:10px 0 14px">${esc(isEat ? t('eatNote') : tx(g.intro))}</p>
      <div class="chips" id="g-f"></div><div class="card" style="padding:6px 16px" id="g-l"></div>
      <div class="note">${t('guideNote')}</div></div></div>`);
  const draw = () => {
    ov.querySelector('#g-f').innerHTML = [['all', t('all')]].concat(Object.entries(types).map(([k, v]) => [k, v.icon + ' ' + tx(v)])).map(([k, n]) => `<button class="chip ${f === k ? 'on' : ''}" data-gf="${k}">${esc(n)}</button>`).join('');
    ov.querySelectorAll('[data-gf]').forEach(b => b.onclick = () => { f = b.dataset.gf; draw(); });
    const list = items.filter(it => f === 'all' || it.type === f).map(it => [it, state.me && it.lat ? dist(state.me, it) : null]);
    ov.querySelector('#g-l').innerHTML = list.map(([it, d], i) => `<button class="eat press" data-gi="${items.indexOf(it)}"><span class="ei">${types[it.type].icon}</span><div><b>${esc(it.name)}</b><small>${esc(tx(types[it.type]))}${d != null ? ' · ' + fmtDist(d) : ''}</small><small>${esc(it.sub)}</small></div>${ic('chev', 'ic chev')}</button>`).join('');
    ov.querySelectorAll('[data-gi]').forEach(b => b.onclick = () => {
      const it = items[+b.dataset.gi];
      openExternal(it.q ? 'https://www.google.com/search?q=' + encodeURIComponent(it.q) : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(it.name + (it.addr ? ', ' + it.addr : '') + ', Roma') + (it.lat ? '&center=' + it.lat + ',' + it.lng : ''));
    });
  };
  draw();
}

/* ---------- Fermate metro ---------- */
function openMetro(line) {
  const m = METRO.find(x => x.line === line), segs = METRO_STOPS[line]; if (!m || !segs) return;
  const col = l => (METRO.find(x => x.line === l) || {}).color;
  const stop = ([name, ps, x], i, arr) => `<button class="mstop press ${ps && ps.length ? 'big' : ''}" data-ms="${esc(name)}">
      <span class="dot ${i === 0 || i === arr.length - 1 ? 'end' : ''}"></span>
      <div><b>${esc(name)}${x ? ` <span class="mx" style="background:${col(x)}">${x}</span>` : ''}</b>
      ${ps && ps.length ? `<small>${ps.map(id => P(id)).filter(Boolean).map(p => `<span class="mp" data-mp="${p.id}">${CATS[p.cat].icon} ${esc(tx(p.name))}</span>`).join('')}</small>` : ''}</div>
      ${ic('nav', 'ic')}</button>`;
  const main = segs[0], branches = segs.slice(1);
  const { ov } = overlay(`<div class="scroll">
      <div class="bar">${backBtn()}<h2>${t('metro')} ${line} · ${t('stopsT')}</h2></div>
      <div style="padding:8px 18px 30px">
        <p class="serif" style="font-size:19px;line-height:1.4;font-style:italic;margin:10px 0 14px">${esc(tx(m.route))}</p>
        <div class="note" style="margin:0 0 14px">${t('metroHelp')}</div>
        <div class="card mline" style="--c:${m.color};padding:8px 14px">${main.map(stop).join('')}</div>
        ${branches.map(([to, st]) => `<div class="section-title"><h3><small>${t('branch')}</small>→ ${esc(to)}</h3></div><div class="card mline" style="--c:${m.color};padding:8px 14px">${st.map(stop).join('')}</div>`).join('')}
      </div></div>`);
  ov.querySelectorAll('[data-mp]').forEach(b => b.onclick = e => { e.stopPropagation(); openPlace(b.dataset.mp); });
  ov.querySelectorAll('[data-ms]').forEach(b => b.onclick = () => openExternal('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Metro ' + b.dataset.ms + ' Roma')));
}

/* ---------- Mappa offline ---------- */
function renderOffCard() {
  const el = $('#off-card'); if (!el) return;
  const m = offMeta();
  const mb = b => Math.round(b / 1048576) + ' MB';
  el.innerHTML = `<h3><span class="iw" style="background:#2f7fb5">${ic('map')}</span>${t('offMap')}</h3>
    <div style="font-size:15px;line-height:1.5;margin-bottom:10px">${t('offDesc')}</div>
    <ul class="offsteps">
      <li>📶 ${t('offS1')}</li>
      <li>🗺️ ${t('offS2')}</li>
      <li>✈️ ${t('offS3')}</li>
    </ul>
    <div class="note" style="margin:6px 0 0">${t('offNote')}</div>
    <div id="off-st" style="margin-top:12px">${m && m.done
      ? `<div class="offok">✅ <div><b>${t('offReady')}</b><small>${t('offActive')} · ${mb(m.bytes)}</small></div><button class="vbtn press" id="off-del">${t('offDel')}</button></div>`
      : `<button class="btn press" id="off-dl" style="width:100%">⬇ ${t('offDl')}</button>`}</div>`;
  const dl = el.querySelector('#off-dl');
  if (dl) dl.onclick = async () => {
    const st = el.querySelector('#off-st');
    st.innerHTML = `<div class="prog"><i></i></div><small id="off-p">0%</small>`;
    try {
      await offDownload((f, b) => { const i = st.querySelector('.prog i'), p = st.querySelector('#off-p'); if (i) i.style.width = (f * 100).toFixed(1) + '%'; if (p) p.textContent = Math.round(f * 100) + '% · ' + mb(b); });
      toast(t('offReady')); reloadBaseLayer();
    } catch (e) { toast(t('offErr')); }
    renderOffCard();
  };
  const pill = $('#map-ui .offpill');
  if (pill) { pill.classList.toggle('ok', !!(m && m.done)); pill.textContent = (m && m.done ? '✅ ' : '⬇ ') + t('offMap'); }
  const del = el.querySelector('#off-del');
  if (del) del.onclick = async () => { await offDelete(); reloadBaseLayer(); renderOffCard(); };
}

/* ---------- Lingua ---------- */
function openLang() {
  const sh = $('#sheet');
  sh.querySelector('.box').innerHTML = `<div style="display:flex;align-items:center;gap:12px;margin-bottom:10px">${backBtn()}<h3>${t('language')}</h3></div>` +
    LANGS.map(l => `<button class="l ${l.code === state.lang ? 'on' : ''}" data-l="${l.code}"><span style="font-size:26px">${l.flag}</span>${l.name}${l.code === state.lang ? '<span class="ck">✓</span>' : ''}</button>`).join('');
  const close = () => { popBack(close); sh.classList.remove('open'); };
  pushBack(close);
  sh.classList.add('open');
  sh.onclick = e => { if (e.target === sh) close(); };
  sh.querySelector('[data-back]').onclick = close;
  sh.querySelectorAll('[data-l]').forEach(b => b.onclick = async () => { state.lang = b.dataset.l; localStorage.setItem('lang', state.lang); close(); await loadLang(state.lang); renderAll(); });
}

/* ---------- Versione e aggiornamenti ---------- */
function verPill() {
  return `<button class="ver press ${state.update ? 'upd' : ''}" data-ver>v${APP_VERSION} · ${state.update ? t('updAvail') : '⟳ ' + t('checkUpd')}</button>`;
}
function bindVer(root) { root.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => checkUpdate(true)); }
const cmpVer = (a, b) => { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < 3; i++) { if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) - (y[i] || 0); } return 0; };
async function fetchLatest() {
  const url = UPDATE_URL + (UPDATE_URL.includes('?') ? '&' : '?') + 't=' + Date.now();
  // Nell'app uso la richiesta nativa (niente blocchi CORS dai server di GitHub)
  if (isNative && Plugins.CapacitorHttp) {
    const r = await Plugins.CapacitorHttp.get({ url, responseType: 'json' });
    if (r.status >= 400) throw new Error(r.status);
    return typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
  }
  const r = await fetch(url, { cache: 'no-store' });
  if (!r.ok) throw new Error(r.status);
  return r.json();
}
function refreshVer() {
  document.querySelectorAll('[data-ver]').forEach(b => {
    const u = !!state.update;
    b.classList.toggle('upd', u);
    b.textContent = b.classList.contains('vbtn') ? (u ? t('updAvail') : t('checkUpd')) : `v${APP_VERSION} · ${u ? t('updAvail') : '⟳ ' + t('checkUpd')}`;
  });
}
async function checkUpdate(manual) {
  if (!UPDATE_URL) { if (manual) toast(t('updNotCfg')); return; }
  try {
    const j = await fetchLatest();
    state.latest = j;
    state.update = j.version && cmpVer(j.version, APP_VERSION) > 0 ? j : null;
    refreshVer();
    if (state.update) showUpdateDialog(j); else if (manual) toast(t('updNone'));
  } catch (e) { if (manual) toast(t('updErr')); }
}
function dialog(html) {
  const d = $('#dlg'); d.querySelector('.box').innerHTML = html; d.classList.add('open');
  const close = () => { popBack(close); d.classList.remove('open'); };
  pushBack(close);
  d.querySelectorAll('[data-back]').forEach(b => b.onclick = close);
  return { d, close };
}
function showUpdateDialog(j) {
  const { d, close } = dialog(`<h3>${t('updAvail')}: v${esc(j.version)}</h3>
    <p>${esc(j.notes || '')}</p>
    <div id="pg" style="display:none"><div class="prog"><i id="pgb"></i></div><small id="pgt">${t('downloading')}</small></div>
    <div class="acts" id="acts"><button class="btn alt" data-back>${t('later')}</button><button class="btn" id="upd">${t('updNow')}</button></div>`);
  d.querySelector('#upd').onclick = async () => {
    const U = Plugins.ApkUpdater;
    if (!isNative || !U) { openExternal(j.apk); close(); return; }
    d.querySelector('#acts').style.display = 'none'; d.querySelector('#pg').style.display = '';
    const h = await U.addListener('progress', e => {
      const pct = Math.round((e.percent || 0)); d.querySelector('#pgb').style.width = pct + '%';
      d.querySelector('#pgt').textContent = `${t('downloading')} ${pct}%`;
    });
    try { await U.downloadAndInstall({ url: j.apk }); close(); }
    catch (e) { toast(String(e && e.message).includes('permesso') ? t('updPerm') : t('updErr')); d.querySelector('#acts').style.display = ''; d.querySelector('#pg').style.display = 'none'; }
    finally { h.remove(); }
  };
}
async function downloadApp() {
  if (!UPDATE_URL) { toast(t('updNotCfg')); return; }
  try { const j = state.latest || await fetchLatest(); state.latest = j; if (j.apk) openExternal(j.apk); }
  catch (e) { toast(t('updErr')); }
}

/* ---------- Avvio ---------- */
function renderAll() {
  document.documentElement.lang = state.lang;
  renderTabs(); renderExplore(); renderHome(); renderItinList(); renderDiary(); renderInfo();
  if (map) showAllPins();
}
loadLang(state.lang).then(() => {
  renderAll();
  showTab('home');
  setTimeout(startWatch, 1800);
});
setTimeout(() => $('#splash').classList.add('hide'), 1400);
setTimeout(() => checkUpdate(false), 2500);
