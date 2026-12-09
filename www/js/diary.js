// Diario di viaggio: timbri, foto, collage e video ricordo. Tutto resta sul telefono.

/* ---------- Timbri ---------- */
function getStamps() { try { return JSON.parse(localStorage.getItem('stamps') || '{}'); } catch (e) { return {}; } }
function setStamp(id) { const s = getStamps(); if (!s[id]) { s[id] = Date.now(); localStorage.setItem('stamps', JSON.stringify(s)); return true; } return false; }
function stampOrder() { const s = getStamps(); return Object.keys(s).sort((a, b) => s[a] - s[b]).map(P).filter(Boolean); }
function kmBetweenStamps() { const o = stampOrder(); let m = 0; for (let i = 1; i < o.length; i++) if (o[i].cat !== 'trip' && o[i - 1].cat !== 'trip') m += dist(o[i - 1], o[i]); return m / 1000; }

/* ---------- Archivio foto (IndexedDB) ---------- */
const PhotoDB = {
  db: null,
  open() {
    if (this.db) return Promise.resolve(this.db);
    return new Promise((res, rej) => {
      const r = indexedDB.open('romely', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('photos', { keyPath: 'id' });
      r.onsuccess = () => { this.db = r.result; res(this.db); };
      r.onerror = () => rej(r.error);
    });
  },
  async tx(mode, fn) { const db = await this.open(); return new Promise((res, rej) => { const t = db.transaction('photos', mode); const st = t.objectStore('photos'); const out = fn(st); t.oncomplete = () => res(out && out.result !== undefined ? out.result : out); t.onerror = () => rej(t.error); }); },
  add(rec) { return this.tx('readwrite', st => st.put(rec)); },
  del(id) { return this.tx('readwrite', st => st.delete(id)); },
  clear() { return this.tx('readwrite', st => st.clear()); },
  async all() { const r = await this.tx('readonly', st => st.getAll()); return (r || []).sort((a, b) => a.t - b.t); },
};
const urlCache = new Map();
const photoUrl = rec => { if (!urlCache.has(rec.id)) urlCache.set(rec.id, URL.createObjectURL(rec.blob)); return urlCache.get(rec.id); };
let photosCache = [];
async function refreshPhotos() { try { photosCache = await PhotoDB.all(); } catch (e) { photosCache = []; } return photosCache; }

// Riduce la foto a max 1600 px e la salva come JPEG.
async function processImage(file) {
  let bmp;
  try { bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }); }
  catch (e) { bmp = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = URL.createObjectURL(file); }); }
  const max = 1600, k = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
  c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  return new Promise(res => c.toBlob(b => res(b), 'image/jpeg', 0.86));
}
function pickImages(capture, multiple) {
  return new Promise(res => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    if (capture) inp.setAttribute('capture', 'environment');
    if (multiple) inp.multiple = true;
    inp.onchange = () => res(Array.from(inp.files || []));
    inp.click();
  });
}
async function savePhotos(files, placeId) {
  for (const f of files) {
    const blob = await processImage(f);
    await PhotoDB.add({ id: Date.now() + '-' + Math.random().toString(36).slice(2, 7), t: Date.now(), placeId: placeId || null, blob,
      lat: state.me ? state.me.lat : null, lng: state.me ? state.me.lng : null });
  }
  await refreshPhotos();
}

/* ---------- Check-in ---------- */
let lastStamped = null;
async function checkIn(p) {
  const files = await pickImages(true, false);
  if (!files.length) return;
  const near = state.me && dist(state.me, p) < CHECK_RADIUS;
  await savePhotos(files, p.id);
  if (near && setStamp(p.id)) { lastStamped = p.id; toast('🏅 ' + t('stampGot')); if (navigator.vibrate) navigator.vibrate([20, 40, 20]); }
  else if (!near) toast(t('tooFar'));
  renderDiary(); renderNear();
}

/* ---------- Schermata Diario ---------- */
async function renderDiary() {
  const el = $('#s-diary'); if (!el) return;
  await refreshPhotos();
  const st = getStamps(), got = stampOrder();
  const others = PLACES.filter(p => !st[p.id]);
  const fmtD = ts => new Date(ts).toLocaleDateString(state.lang, { day: 'numeric', month: 'short' }) + ' · ' + new Date(ts).toLocaleTimeString(state.lang, { hour: '2-digit', minute: '2-digit' });
  const rot = id => ((id.charCodeAt(0) * 7 + id.length * 13) % 21) - 10;
  el.innerHTML = `
    <div class="topbar"><div><small>${t('myTrip')}</small><h2>${t('diary')}</h2></div><span class="pill">${ic('camera', 'ic')} ${photosCache.length}</span></div>
    <div id="d-near"></div>
    <div class="stagger">
      <div style="display:flex;justify-content:space-between;font-weight:600;font-size:14px;margin-top:16px"><span>${t('passport')}</span><span style="color:var(--terra)">${got.length} / ${PLACES.length} ${t('stamps')}</span></div>
      <div class="pbar"><i style="width:${got.length / PLACES.length * 100}%"></i></div>
      <div class="pass">
        ${got.map(p => `<button class="stamp press ${p.id === lastStamped ? 'new' : ''}" data-p="${p.id}" style="--c:${CATS[p.cat].color};--r:${rot(p.id)}deg">${CATS[p.cat].icon}<b>${esc(tx(p.name))}</b>${fmtD(st[p.id])}</button>`).join('')}
        ${others.map(p => `<button class="stamp off press" data-p="${p.id}" style="--c:${CATS[p.cat].color};--r:${rot(p.id)}deg">${CATS[p.cat].icon}<b>${esc(tx(p.name))}</b></button>`).join('')}
      </div>
      <div class="dstats"><div><b>${got.length}</b><span>${t('stops')}</span></div><div><b>${kmBetweenStamps().toFixed(1).replace('.', state.lang === 'en' ? '.' : ',')}</b><span>${t('kmWalked')}</span></div><div><b>${photosCache.length}</b><span>${t('photos')}</span></div></div>
      <div class="dactions"><button class="btn alt press" id="d-col">${ic('image')} ${t('makeCollage')}</button><button class="btn press" id="d-vid">${ic('film')} ${t('makeVideo')}</button></div>
      <div class="section-title"><h3>${t('photos')}</h3>${photosCache.length ? `<button id="d-clear" style="color:var(--muted)">${t('clearDiary')}</button>` : ''}</div>
      <div class="addrow"><button class="btn alt press" id="d-cam">${ic('camera')} ${t('camera')}</button><button class="btn alt press" id="d-gal">${ic('image')} ${t('gallery')}</button></div>
      ${photosCache.length ? `<div class="photos" id="d-photos">${photosCache.slice().reverse().map(r => `<button class="pi press" data-id="${r.id}"><img src="${photoUrl(r)}" alt="" loading="lazy">${r.placeId ? `<span>${esc(tx(P(r.placeId).name))}</span>` : ''}</button>`).join('')}</div>`
        : `<div class="empty"><span class="em">📔</span>${t('noPhotos')}</div>`}
    </div>`;
  lastStamped = null;
  el.querySelectorAll('.stamp[data-p]').forEach(b => b.onclick = () => openPlace(b.dataset.p));
  $('#d-cam').onclick = async () => { const f = await pickImages(true, false); if (f.length) { await savePhotos(f, nearbyId()); renderDiary(); } };
  $('#d-gal').onclick = async () => { const f = await pickImages(false, true); if (f.length) { await savePhotos(f, null); renderDiary(); } };
  $('#d-col').onclick = () => photosCache.length >= 2 ? openCollage() : toast(t('needPhotos'));
  $('#d-vid').onclick = () => photosCache.length >= 2 ? openVideo() : toast(t('needPhotos'));
  const cl = $('#d-clear'); if (cl) cl.onclick = confirmClear;
  el.querySelectorAll('.pi[data-id]').forEach(b => b.onclick = () => openPhoto(b.dataset.id));
  renderDiaryNear();
}
const nearbyId = () => { const n = nearestPlace(); return n && n.d < CHECK_RADIUS ? n.p.id : null; };
function renderDiaryNear() {
  const box = $('#d-near'); if (!box) return;
  const n = nearestPlace();
  if (!n || n.d > 3000) { box.innerHTML = ''; return; }
  const here = n.d < CHECK_RADIUS, done = getStamps()[n.p.id];
  box.innerHTML = `<div class="near-card ${here && !done ? 'here' : ''}" style="margin-top:4px"><div class="nc-ph">${ph(n.p)}</div>
    <div class="nc-tx"><small>${here ? t('arrivedAt') : t('nearYou')}</small><b>${esc(tx(n.p.name))}</b><span>${done ? '✓ ' + t('stampGot') : (here ? t('tapToCheck') : fmtDist(n.d))}</span></div>
    <button class="nc-btn press">${here ? ic('camera') : ic('nav')}</button></div>`;
  box.querySelector('.nc-btn').onclick = () => here ? checkIn(n.p) : directions(n.p);
  hydrate(box);
}
function confirmClear() {
  const { close } = dialog(`<h3>${t('clearDiary')}</h3><p>${t('confirmClear')}</p><div class="acts"><button class="btn alt" data-back>${t('no')}</button><button class="btn" id="dc-yes">${t('yes')}</button></div>`);
  $('#dc-yes').onclick = async () => { await PhotoDB.clear(); localStorage.removeItem('stamps'); urlCache.forEach(u => URL.revokeObjectURL(u)); urlCache.clear(); close(); renderDiary(); renderNear(); };
}
function openPhoto(id) {
  const r = photosCache.find(x => x.id === id); if (!r) return;
  const p = r.placeId ? P(r.placeId) : null;
  const { ov, close } = overlay(`<div class="scroll" style="background:#0d0806">
    <div class="bar">${backBtn()}<h2>${p ? esc(tx(p.name)) : t('photos')}</h2></div>
    <img src="${photoUrl(r)}" style="width:100%;margin-top:10px">
    <div style="padding:16px;color:#d8c9bb;font-size:14px">${new Date(r.t).toLocaleString(state.lang)}</div></div>
    <div class="cta"><button class="btn alt press" id="ph-del">${ic('trash')} ${t('delPhoto')}</button><button class="btn press" id="ph-sh">${ic('share')} ${t('share')}</button></div>`);
  ov.querySelector('#ph-del').onclick = async () => { await PhotoDB.del(id); urlCache.delete(id); close(); renderDiary(); };
  ov.querySelector('#ph-sh').onclick = () => shareBlob(r.blob, 'romely-' + id + '.jpg');
}

/* ---------- Salvataggio e condivisione ---------- */
const blobToB64 = b => new Promise(res => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1]); r.readAsDataURL(b); });
function download(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); a.remove(); }
async function shareBlob(blob, name) {
  const FS = Plugins.Filesystem, SH = Plugins.Share;
  if (isNative && FS && SH) {
    try {
      const w = await FS.writeFile({ path: name, data: await blobToB64(blob), directory: 'CACHE' });
      await SH.share({ title: 'Romely', files: [w.uri] });
    } catch (e) { if (!/cancel/i.test(String(e && e.message))) toast(String(e && e.message || e)); }
    return;
  }
  try { const f = new File([blob], name, { type: blob.type }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; } } catch (e) {}
  download(blob, name);
}
async function saveBlob(blob, name) {
  const FS = Plugins.Filesystem;
  if (isNative && FS) {
    try { await FS.writeFile({ path: 'Romely/' + name, data: await blobToB64(blob), directory: 'DOCUMENTS', recursive: true }); toast('✓ ' + t('saved') + ': Documents/Romely'); }
    catch (e) { toast(String(e && e.message || e)); }
    return;
  }
  download(blob, name);
}

/* ---------- Selezione foto ---------- */
function photoPicker(sel, onChange) {
  return `<div class="photos" id="pk">${photosCache.map(r => `<button class="pi ${sel.includes(r.id) ? 'sel' : ''}" data-id="${r.id}"><img src="${photoUrl(r)}" alt=""><span class="ck">${sel.includes(r.id) ? sel.indexOf(r.id) + 1 : ''}</span></button>`).join('')}</div>`;
}
function bindPicker(root, sel, onChange) {
  root.querySelectorAll('#pk .pi').forEach(b => b.onclick = () => {
    const id = b.dataset.id, i = sel.indexOf(id);
    i >= 0 ? sel.splice(i, 1) : sel.push(id);
    root.querySelectorAll('#pk .pi').forEach(x => { const j = sel.indexOf(x.dataset.id); x.classList.toggle('sel', j >= 0); x.querySelector('.ck').textContent = j >= 0 ? j + 1 : ''; });
    onChange();
  });
}
const loadBitmaps = async ids => Promise.all(ids.map(async id => { const r = photosCache.find(x => x.id === id); const bmp = await createImageBitmap(r.blob); return { r, bmp, p: r.placeId ? P(r.placeId) : null }; }));

/* ---------- Disegno comune ---------- */
function coverDraw(ctx, img, x, y, w, h, zoom = 1, px = 0.5, py = 0.5) {
  const s = Math.max(w / img.width, h / img.height) * zoom;
  const iw = img.width * s, ih = img.height * s;
  ctx.drawImage(img, x + (w - iw) * px, y + (h - ih) * py, iw, ih);
}
function rr(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
function drawStamp(ctx, x, y, r, label, sub, color, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = r * 0.06; ctx.setLineDash([r * 0.12, r * 0.08]);
  ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.lineWidth = r * 0.025; ctx.beginPath(); ctx.arc(0, 0, r * 0.82, 0, Math.PI * 2); ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = `700 ${r * 0.3}px Playfair, Georgia, serif`;
  let lab = label; while (ctx.measureText(lab).width > r * 1.5 && lab.length > 4) lab = lab.slice(0, -2) + '…';
  ctx.fillText(lab, 0, -r * 0.05);
  ctx.font = `700 ${r * 0.17}px Inter, sans-serif`; ctx.fillText(sub, 0, r * 0.33);
  ctx.restore();
}
const FILTERS = { none: 'none', warm: 'sepia(.25) saturate(1.25) contrast(1.05) brightness(1.03)', vintage: 'sepia(.55) contrast(.92) brightness(1.05) saturate(.85)', bw: 'grayscale(1) contrast(1.12)' };
const shortDate = ts => new Date(ts).toLocaleDateString(state.lang, { day: 'numeric', month: 'short' }).toUpperCase();

/* ---------- Editor collage ---------- */
const COLLAGE_FORMATS = { post: [1080, 1350], story: [1080, 1920], square: [1080, 1080] };
async function openCollage() {
  const o = { sel: photosCache.slice(-6).map(r => r.id), format: 'post', layout: 'polaroid', filter: 'warm', frame: 'paper', title: t('greetFrom'), stamps: true };
  const { ov } = overlay(`<div class="scroll">
    <div class="bar">${backBtn()}<h2>${t('collage')}</h2></div>
    <div class="editor">
      <div class="canvas-wrap"><canvas id="cv"></canvas></div>
      <div class="opt-label">${t('layout')}</div>
      <div class="seg" id="o-layout">${['polaroid', 'grid', 'hero', 'strip', 'mosaic'].map(k => `<button data-v="${k}">${{ polaroid: 'Polaroid', grid: '▦ Grid', hero: '◧ Hero', strip: '☰ Strip', mosaic: '▩ Mosaic' }[k]}</button>`).join('')}</div>
      <div class="seg" id="o-format">${[['post', t('post') + ' 4:5'], ['story', t('story') + ' 9:16'], ['square', t('square') + ' 1:1']].map(([k, l]) => `<button data-v="${k}">${l}</button>`).join('')}</div>
      <div class="opt-label">${t('filters')}</div>
      <div class="seg" id="o-filter">${[['none', t('none')], ['warm', t('warm')], ['vintage', t('vintage')], ['bw', t('bw')]].map(([k, l]) => `<button data-v="${k}">${l}</button>`).join('')}</div>
      <div class="opt-label">${t('frame')}</div>
      <div class="seg" id="o-frame">${[['paper', t('paper')], ['white', t('white')], ['dark', 'Notte'], ['none', t('none')]].map(([k, l]) => `<button data-v="${k}">${l}</button>`).join('')}<button data-st>🏅 ${t('stampsOpt')}</button></div>
      <div class="opt-label">${t('text')}</div>
      <input type="text" id="o-title" value="${esc(o.title)}" maxlength="40">
      <div class="opt-label">${t('choosePhotos')} · <span id="o-n">${o.sel.length}</span> ${t('selected')}</div>
      ${photoPicker(o.sel)}
    </div></div>
    <div class="cta"><button class="btn alt press" id="c-save">⬇ ${t('save')}</button><button class="btn press" id="c-share">${ic('share')} ${t('share')}</button></div>`);
  const cv = ov.querySelector('#cv');
  let bmps = [];
  const segs = { 'o-layout': 'layout', 'o-format': 'format', 'o-filter': 'filter', 'o-frame': 'frame' };
  const syncSegs = () => { for (const id in segs) ov.querySelectorAll(`#${id} [data-v]`).forEach(b => b.classList.toggle('on', o[segs[id]] === b.dataset.v)); ov.querySelector('[data-st]').classList.toggle('on', o.stamps); };
  for (const id in segs) ov.querySelectorAll(`#${id} [data-v]`).forEach(b => b.onclick = () => { o[segs[id]] = b.dataset.v; syncSegs(); draw(); });
  ov.querySelector('[data-st]').onclick = () => { o.stamps = !o.stamps; syncSegs(); draw(); };
  ov.querySelector('#o-title').oninput = e => { o.title = e.target.value; draw(); };
  bindPicker(ov, o.sel, async () => { ov.querySelector('#o-n').textContent = o.sel.length; bmps = await loadBitmaps(o.sel); draw(); });
  syncSegs();
  function draw() { renderCollage(cv, o, bmps); }
  bmps = await loadBitmaps(o.sel); draw();
  const out = () => new Promise(res => cv.toBlob(res, 'image/jpeg', 0.92));
  ov.querySelector('#c-save').onclick = async () => saveBlob(await out(), `romely-collage-${Date.now()}.jpg`);
  ov.querySelector('#c-share').onclick = async () => shareBlob(await out(), `romely-collage-${Date.now()}.jpg`);
}
function renderCollage(cv, o, items) {
  const [W, H] = COLLAGE_FORMATS[o.format];
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const bg = { paper: '#f4ead8', white: '#ffffff', dark: '#1c120c', none: '#1c120c' }[o.frame];
  const ink = o.frame === 'dark' || o.frame === 'none' ? '#f3dca8' : '#8f3a1b';
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  if (o.frame === 'paper') { // grana della carta
    for (let i = 0; i < 2500; i++) { ctx.fillStyle = `rgba(120,80,40,${Math.random() * 0.05})`; ctx.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
  }
  const pad = o.frame === 'none' ? 0 : 48;
  const titleH = o.title ? (o.layout === 'polaroid' ? 170 : 150) : pad;
  const area = { x: pad, y: titleH, w: W - pad * 2, h: H - titleH - pad - (o.frame === 'none' ? 0 : 40) };
  const imgs = items.slice(0, o.layout === 'strip' ? 4 : o.layout === 'hero' ? 4 : o.layout === 'grid' ? 6 : o.layout === 'mosaic' ? 7 : 5);
  const n = imgs.length; if (!n) return;
  ctx.filter = FILTERS[o.filter];
  const gap = o.frame === 'none' ? 6 : 16;
  const cell = (it, x, y, w, h, r = 18) => { ctx.save(); rr(ctx, x, y, w, h, o.frame === 'none' ? 0 : r); ctx.clip(); coverDraw(ctx, it.bmp, x, y, w, h); ctx.restore(); };
  if (o.layout === 'polaroid') {
    const pos = [[0.03, 0.02, -7], [0.48, 0.06, 6], [0.08, 0.5, 4], [0.5, 0.52, -5], [0.28, 0.27, -2]];
    const pw = area.w * 0.5, phh = pw * 1.12;
    imgs.forEach((it, i) => {
      const [fx, fy, rot] = pos[i % pos.length];
      const x = area.x + fx * area.w, y = area.y + fy * (area.h - phh * 0.4);
      ctx.save(); ctx.translate(x + pw / 2, y + phh / 2); ctx.rotate(rot * Math.PI / 180);
      ctx.filter = 'none'; ctx.shadowColor = 'rgba(0,0,0,.3)'; ctx.shadowBlur = 30; ctx.shadowOffsetY = 12;
      ctx.fillStyle = '#fff'; ctx.fillRect(-pw / 2, -phh / 2, pw, phh); ctx.shadowColor = 'transparent';
      ctx.filter = FILTERS[o.filter];
      ctx.save(); ctx.beginPath(); ctx.rect(-pw / 2 + 18, -phh / 2 + 18, pw - 36, pw - 36); ctx.clip(); coverDraw(ctx, it.bmp, -pw / 2 + 18, -phh / 2 + 18, pw - 36, pw - 36); ctx.restore();
      ctx.filter = 'none'; ctx.fillStyle = '#3a2a20'; ctx.font = `italic 400 ${pw * 0.075}px Playfair, Georgia, serif`; ctx.textAlign = 'center';
      ctx.fillText(it.p ? tx(it.p.name).slice(0, 22) : shortDate(it.r.t), 0, phh / 2 - pw * 0.06);
      ctx.restore();
    });
  } else if (o.layout === 'grid') {
    const cols = n <= 2 ? 1 : 2, rows = Math.ceil(n / cols);
    const cw = (area.w - gap * (cols - 1)) / cols, ch = (area.h - gap * (rows - 1)) / rows;
    imgs.forEach((it, i) => cell(it, area.x + (i % cols) * (cw + gap), area.y + Math.floor(i / cols) * (ch + gap), cw, ch));
  } else if (o.layout === 'hero') {
    const hh = area.h * 0.6; cell(imgs[0], area.x, area.y, area.w, hh);
    const rest = imgs.slice(1), k = rest.length || 1, cw = (area.w - gap * (k - 1)) / k;
    rest.forEach((it, i) => cell(it, area.x + i * (cw + gap), area.y + hh + gap, cw, area.h - hh - gap));
  } else if (o.layout === 'strip') {
    const ch = (area.h - gap * (n - 1)) / n;
    imgs.forEach((it, i) => cell(it, area.x, area.y + i * (ch + gap), area.w, ch));
  } else { // mosaic
    const spans = [[0, 0, 2, 2], [2, 0, 1, 1], [2, 1, 1, 1], [0, 2, 1, 1], [1, 2, 2, 1], [0, 3, 1, 1], [1, 3, 2, 1]];
    const cw = (area.w - gap * 2) / 3, ch = (area.h - gap * 3) / 4;
    imgs.forEach((it, i) => { const [cx, cy, sw, sh] = spans[i]; cell(it, area.x + cx * (cw + gap), area.y + cy * (ch + gap), cw * sw + gap * (sw - 1), ch * sh + gap * (sh - 1)); });
  }
  ctx.filter = 'none';
  if (o.title) {
    ctx.fillStyle = o.frame === 'none' ? 'rgba(0,0,0,.0)' : 'transparent';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = ink;
    ctx.font = `italic 400 ${o.format === 'square' ? 70 : 82}px Playfair, Georgia, serif`;
    if (o.frame === 'none') { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 20; ctx.fillStyle = '#fff'; }
    ctx.fillText(o.title, W / 2, titleH / 2 + 8); ctx.shadowColor = 'transparent';
  }
  if (o.stamps) {
    const st = getStamps(); const ps = imgs.map(i => i.p).filter((p, i, a) => p && st[p.id] && a.indexOf(p) === i).slice(0, 3);
    ps.forEach((p, i) => drawStamp(ctx, W - 110 - i * 60, (o.title ? titleH : 160) + 40 + i * 150, 82, tx(p.name), shortDate(st[p.id]), o.frame === 'dark' || o.frame === 'none' ? '#f3dca8' : CATS[p.cat].color, (-12 + i * 14) * Math.PI / 180));
  }
  if (o.frame !== 'none') { ctx.fillStyle = o.frame === 'dark' ? '#8a7766' : '#a08a74'; ctx.font = '600 24px Inter, sans-serif'; ctx.textAlign = 'right'; ctx.fillText('Romely · Roma', W - pad, H - 30); }
}

/* ---------- Video ricordo ---------- */
function pickMime() {
  const c = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4;codecs=avc1,mp4a', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm'];
  return c.find(m => window.MediaRecorder && MediaRecorder.isTypeSupported(m)) || '';
}
async function openVideo() {
  const o = { sel: photosCache.slice(-20).map(r => r.id), vertical: true, music: true };
  const { ov, close } = overlay(`<div class="scroll">
    <div class="bar">${backBtn()}<h2>${t('video')}</h2></div>
    <div class="editor">
      <div class="vprev" id="vp"><canvas id="vc"></canvas></div>
      <div class="pbar" id="vbar" style="display:none"><i style="width:0"></i></div>
      <div class="seg"><button data-o="v">${t('vertical')} 9:16</button><button data-o="h">${t('horizontal')} 16:9</button><button data-o="m">♪ ${t('music')}</button><button disabled id="vdur"></button></div>
      <div class="opt-label">${t('choosePhotos')} · <span id="o-n">${o.sel.length}</span> ${t('selected')}</div>
      ${photoPicker(o.sel)}
    </div></div>
    <div class="cta"><button class="btn press" id="v-go">${ic('film')} ${t('exportVideo')}</button></div>`);
  const cv = ov.querySelector('#vc');
  let bmps = await loadBitmaps(o.sel);
  const sync = () => {
    ov.querySelector('[data-o=v]').classList.toggle('on', o.vertical); ov.querySelector('[data-o=h]').classList.toggle('on', !o.vertical); ov.querySelector('[data-o=m]').classList.toggle('on', o.music);
    ov.querySelector('#vdur').textContent = `${t('duration')} ${Math.round(videoPlan(bmps).total)} s`;
    const v = makeVideoRenderer(cv, o, bmps); v.frame(2.2);
  };
  ov.querySelector('[data-o=v]').onclick = () => { o.vertical = true; sync(); };
  ov.querySelector('[data-o=h]').onclick = () => { o.vertical = false; sync(); };
  ov.querySelector('[data-o=m]').onclick = () => { o.music = !o.music; sync(); };
  bindPicker(ov, o.sel, async () => { ov.querySelector('#o-n').textContent = o.sel.length; bmps = await loadBitmaps(o.sel); sync(); });
  sync();
  let busy = false;
  ov.querySelector('#v-go').onclick = async () => {
    if (busy) return; if (bmps.length < 2) { toast(t('needPhotos')); return; }
    busy = true;
    const btn = ov.querySelector('#v-go'), bar = ov.querySelector('#vbar');
    btn.innerHTML = t('rendering'); bar.style.display = '';
    try {
      const blob = await recordVideo(cv, o, bmps, pct => bar.firstElementChild.style.width = pct + '%');
      const ext = blob.type.includes('mp4') ? 'mp4' : 'webm';
      const name = `romely-video-${Date.now()}.${ext}`;
      const vp = ov.querySelector('#vp');
      vp.innerHTML = `<video src="${URL.createObjectURL(blob)}" controls playsinline autoplay></video>`;
      ov.querySelector('.cta').innerHTML = `<button class="btn alt press" id="v-save">⬇ ${t('save')}</button><button class="btn press" id="v-share">${ic('share')} ${t('share')}</button>`;
      ov.querySelector('#v-save').onclick = () => saveBlob(blob, name);
      ov.querySelector('#v-share').onclick = () => shareBlob(blob, name);
    } catch (e) { toast(String(e && e.message || e)); btn.innerHTML = `${ic('film')} ${t('exportVideo')}`; }
    bar.style.display = 'none'; busy = false;
  };
}
function videoPlan(items) {
  const intro = 4, per = 2.8, outro = 3.5;
  return { intro, per, outro, total: intro + items.length * per + outro };
}
function makeVideoRenderer(cv, o, items) {
  const W = o.vertical ? 720 : 1280, H = o.vertical ? 1280 : 720;
  cv.width = W; cv.height = H;
  const ctx = cv.getContext('2d');
  const plan = videoPlan(items);
  const st = getStamps();
  const placesOrdered = stampOrder().filter(p => p.cat !== 'trip');
  const route = placesOrdered.length >= 2 ? placesOrdered : items.map(i => i.p).filter((p, i, a) => p && a.indexOf(p) === i && p.cat !== 'trip');
  const dates = items.map(i => i.r.t);
  const dateTxt = dates.length ? (shortDate(Math.min(...dates)) + (shortDate(Math.min(...dates)) !== shortDate(Math.max(...dates)) ? ' – ' + shortDate(Math.max(...dates)) : '')) : '';
  const firstDay = dates.length ? new Date(Math.min(...dates)).setHours(0, 0, 0, 0) : 0;
  const ease = x => x < 0 ? 0 : x > 1 ? 1 : 1 - Math.pow(1 - x, 3);
  const S = Math.min(W, H) / 720;
  function intro(tt) {
    ctx.fillStyle = '#1c120c'; ctx.fillRect(0, 0, W, H);
    const g = ctx.createRadialGradient(W / 2, H / 2, 10, W / 2, H / 2, Math.max(W, H) * 0.7); g.addColorStop(0, '#3a2418'); g.addColorStop(1, '#140c08'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = ease(tt / 0.8);
    ctx.textAlign = 'center'; ctx.fillStyle = '#d4a24c'; ctx.font = `700 ${20 * S}px Inter, sans-serif`;
    ctx.fillText(t('myTrip').toUpperCase().split('').join(' '), W / 2, H * (o.vertical ? 0.16 : 0.14));
    ctx.fillStyle = '#fff'; ctx.font = `italic 400 ${92 * S}px Playfair, Georgia, serif`; ctx.fillText(t('heroA'), W / 2, H * (o.vertical ? 0.24 : 0.28));
    ctx.fillStyle = 'rgba(255,255,255,.75)'; ctx.font = `500 ${24 * S}px Inter, sans-serif`; ctx.fillText(dateTxt, W / 2, H * (o.vertical ? 0.29 : 0.36));
    ctx.globalAlpha = 1;
    if (route.length >= 2) {
      const box = o.vertical ? { x: W * 0.1, y: H * 0.36, w: W * 0.8, h: H * 0.42 } : { x: W * 0.3, y: H * 0.42, w: W * 0.4, h: H * 0.5 };
      const lats = route.map(p => p.lat), lngs = route.map(p => p.lng);
      const minLa = Math.min(...lats), maxLa = Math.max(...lats), minLn = Math.min(...lngs), maxLn = Math.max(...lngs);
      const kx = box.w / Math.max(maxLn - minLn, 0.002), ky = box.h / Math.max(maxLa - minLa, 0.002), k = Math.min(kx, ky) * 0.85;
      const cx = box.x + box.w / 2, cy = box.y + box.h / 2, mx = (minLn + maxLn) / 2, my = (minLa + maxLa) / 2;
      const pt = p => [cx + (p.lng - mx) * k, cy - (p.lat - my) * k];
      ctx.strokeStyle = 'rgba(255,255,255,.06)'; ctx.lineWidth = 1;
      for (let i = 0; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(box.x, box.y + box.h * i / 6); ctx.lineTo(box.x + box.w, box.y + box.h * i / 6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(box.x + box.w * i / 6, box.y); ctx.lineTo(box.x + box.w * i / 6, box.y + box.h); ctx.stroke(); }
      const prog = ease((tt - 0.6) / (plan.intro - 1.2)) * (route.length - 1);
      ctx.strokeStyle = '#d4a24c'; ctx.lineWidth = 6 * S; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
      ctx.beginPath(); const p0 = pt(route[0]); ctx.moveTo(p0[0], p0[1]);
      for (let i = 1; i <= Math.ceil(prog); i++) { const a = pt(route[i - 1]), b = pt(route[i]); const f = Math.min(1, prog - (i - 1)); ctx.lineTo(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f); }
      ctx.stroke();
      route.forEach((p, i) => { if (i > prog + 0.01) return; const [x, y] = pt(p); ctx.fillStyle = '#c0582e'; ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 * S; ctx.beginPath(); ctx.arc(x, y, 10 * S, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    }
  }
  function photo(i, lt) {
    const it = items[i], d = plan.per;
    const z = 1.14 - 0.12 * (lt / d), px = i % 2 ? 0.35 + 0.3 * lt / d : 0.65 - 0.3 * lt / d;
    coverDraw(ctx, it.bmp, 0, 0, W, H, z, px, 0.5);
    const g = ctx.createLinearGradient(0, H * 0.5, 0, H); g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(10,5,2,.85)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    const a = ease(lt / 0.6);
    ctx.globalAlpha = a; ctx.textAlign = 'left';
    const day = Math.floor((new Date(it.r.t).setHours(0, 0, 0, 0) - firstDay) / 864e5) + 1;
    ctx.fillStyle = '#d4a24c'; ctx.font = `700 ${18 * S}px Inter, sans-serif`;
    ctx.fillText(`${t('dayN2').toUpperCase()} ${day} · ${(i + 1)}/${items.length}`, 40 * S, H - 150 * S + (1 - a) * 20);
    ctx.fillStyle = '#fff'; ctx.font = `700 ${50 * S}px Playfair, Georgia, serif`;
    ctx.fillText(it.p ? tx(it.p.name) : shortDate(it.r.t), 40 * S, H - 92 * S + (1 - a) * 20);
    ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = `500 ${20 * S}px Inter, sans-serif`;
    ctx.fillText(new Date(it.r.t).toLocaleString(state.lang, { weekday: 'long', hour: '2-digit', minute: '2-digit' }), 40 * S, H - 56 * S + (1 - a) * 20);
    ctx.globalAlpha = 1;
    if (it.p && st[it.p.id] && lt > 0.5) {
      const k = ease((lt - 0.5) / 0.4), r = 70 * S * (2 - k);
      ctx.globalAlpha = k; drawStamp(ctx, W - 110 * S, 120 * S, r, tx(it.p.name), shortDate(st[it.p.id]), '#f3dca8', 0.2); ctx.globalAlpha = 1;
    }
    // barre di avanzamento
    const bw = (W - 80 * S - (items.length - 1) * 6) / items.length;
    items.forEach((_, j) => { ctx.fillStyle = j <= i ? '#fff' : 'rgba(255,255,255,.35)'; ctx.fillRect(40 * S + j * (bw + 6), H - 24 * S, j < i ? bw : j === i ? bw * lt / d : bw, 4); if (j > i) ctx.fillRect(40 * S + j * (bw + 6), H - 24 * S, bw, 4); });
  }
  function outro(tt) {
    ctx.fillStyle = '#1c120c'; ctx.fillRect(0, 0, W, H);
    ctx.globalAlpha = ease(tt / 0.8); ctx.textAlign = 'center';
    const stats = [[String(stampOrder().length || route.length), t('stops')], [kmBetweenStamps().toFixed(1), t('kmWalked')], [String(items.length), t('photos')]];
    stats.forEach(([n, l], i) => {
      const x = o.vertical ? W / 2 : W * (0.25 + i * 0.25), y = o.vertical ? H * (0.3 + i * 0.16) : H * 0.42;
      ctx.fillStyle = '#d4a24c'; ctx.font = `700 ${70 * S}px Playfair, Georgia, serif`; ctx.fillText(n, x, y);
      ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.font = `500 ${22 * S}px Inter, sans-serif`; ctx.fillText(l, x, y + 40 * S);
    });
    ctx.fillStyle = '#fff'; ctx.font = `italic 400 ${54 * S}px Playfair, Georgia, serif`; ctx.fillText('Romely', W / 2, H * (o.vertical ? 0.84 : 0.8));
    ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.font = `500 ${18 * S}px Inter, sans-serif`; ctx.fillText(t('madeWith'), W / 2, H * (o.vertical ? 0.88 : 0.88));
    ctx.globalAlpha = 1;
  }
  function frame(tt) {
    if (tt < plan.intro) { intro(tt); }
    else if (tt < plan.intro + items.length * plan.per) {
      const k = tt - plan.intro, i = Math.floor(k / plan.per), lt = k - i * plan.per;
      photo(i, lt);
      const fade = 0.5;
      if (lt < fade && i === 0) { ctx.globalAlpha = 1 - lt / fade; intro(plan.intro); ctx.globalAlpha = 1; }
      else if (lt < fade) { ctx.globalAlpha = 1 - lt / fade; photo(i - 1, plan.per); ctx.globalAlpha = 1; }
    } else outro(tt - plan.intro - items.length * plan.per);
    ctx.globalAlpha = 1;
  }
  return { frame, plan, W, H };
}
// Musica generata dal telefono (nessun file, nessun diritto d'autore): accordi morbidi con arpeggio.
function startMusic(actx, dest, total) {
  const master = actx.createGain(); master.gain.value = 0; master.connect(dest);
  const lp = actx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; lp.connect(master);
  const t0 = actx.currentTime + 0.05;
  master.gain.setValueAtTime(0, t0); master.gain.linearRampToValueAtTime(0.5, t0 + 2); master.gain.setValueAtTime(0.5, t0 + total - 2.5); master.gain.linearRampToValueAtTime(0, t0 + total);
  const prog = [[261.63, 329.63, 392.0], [220.0, 261.63, 329.63], [174.61, 220.0, 261.63], [196.0, 246.94, 293.66]];
  const bar = 2.4;
  for (let b = 0; b * bar < total; b++) {
    const ch = prog[b % 4], ts = t0 + b * bar;
    ch.forEach(f => { // pad
      const o = actx.createOscillator(), g = actx.createGain(); o.type = 'triangle'; o.frequency.value = f / 2;
      g.gain.setValueAtTime(0, ts); g.gain.linearRampToValueAtTime(0.06, ts + 0.6); g.gain.linearRampToValueAtTime(0.0, ts + bar + 0.3);
      o.connect(g); g.connect(lp); o.start(ts); o.stop(ts + bar + 0.4);
    });
    for (let s = 0; s < 8; s++) { // arpeggio
      const f = ch[[0, 1, 2, 1, 0, 2, 1, 2][s]] * (s % 4 === 3 ? 2 : 1), tn = ts + s * bar / 8;
      const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0, tn); g.gain.linearRampToValueAtTime(0.09, tn + 0.02); g.gain.exponentialRampToValueAtTime(0.001, tn + 0.9);
      o.connect(g); g.connect(lp); o.start(tn); o.stop(tn + 1);
    }
  }
}
function recordVideo(cv, o, items, onProgress) {
  return new Promise((resolve, reject) => {
    const r = makeVideoRenderer(cv, o, items);
    const mime = pickMime();
    if (!window.MediaRecorder || !cv.captureStream) return reject(new Error('Video non supportato su questo dispositivo'));
    const stream = cv.captureStream(30);
    let actx = null;
    if (o.music && (window.AudioContext || window.webkitAudioContext)) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      const dest = actx.createMediaStreamDestination();
      startMusic(actx, dest, r.plan.total);
      dest.stream.getAudioTracks().forEach(tr => stream.addTrack(tr));
    }
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 6e6 } : { videoBitsPerSecond: 6e6 });
    const chunks = [];
    rec.ondataavailable = e => e.data && e.data.size && chunks.push(e.data);
    rec.onstop = () => { if (actx) actx.close(); resolve(new Blob(chunks, { type: (mime || 'video/webm').split(';')[0] })); };
    rec.onerror = e => reject(e.error || e);
    r.frame(0); rec.start(500);
    const start = performance.now();
    const loop = () => {
      const tt = (performance.now() - start) / 1000;
      if (tt >= r.plan.total) { r.frame(r.plan.total - 0.01); setTimeout(() => rec.stop(), 150); onProgress(100); return; }
      r.frame(tt); onProgress(Math.round(tt / r.plan.total * 100));
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  });
}
