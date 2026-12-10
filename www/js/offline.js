// Mappa offline di Roma (da Ostia a Tivoli): tile vettoriali OpenFreeMap salvati in IndexedDB.
// La mappa legge prima dalla memoria del telefono (protocollo offline://) e, se manca qualcosa, da internet.
const OFF_BBOX = [12.25, 41.70, 12.85, 42.02]; // ovest, sud, est, nord
const OFF_MAXZ = 14;
const OFF_STYLES = ['liberty', 'dark'];
const OFF_BASE = 'https://tiles.openfreemap.org/styles/';
const OFF_RANGES = ['0-255', '256-511', '768-1023', '1024-1279', '8192-8447'];

const offDB = (() => {
  let p;
  const open = () => p || (p = new Promise((res, rej) => {
    const r = indexedDB.open('romely-map', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('f');
    r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error);
  }));
  const tx = async (mode, fn) => { const db = await open(); return new Promise((res, rej) => { const t = db.transaction('f', mode); const out = fn(t.objectStore('f')); t.oncomplete = () => res(out && out.result); t.onerror = () => rej(t.error); }); };
  return {
    get: k => tx('readonly', s => s.get(k)),
    put: (k, v) => tx('readwrite', s => { s.put(v, k); }),
    clear: () => tx('readwrite', s => { s.clear(); }),
  };
})();

const offMeta = () => { try { return JSON.parse(localStorage.getItem('offMap') || 'null'); } catch (e) { return null; } };
let offRemote = JSON.parse(localStorage.getItem('offRemote') || 'null'); // modelli URL originali, per riempire i buchi da internet

function offTiles() {
  const lon2x = (l, z) => Math.floor((l + 180) / 360 * 2 ** z);
  const lat2y = (a, z) => { const r = a * Math.PI / 180; return Math.floor((1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * 2 ** z); };
  const out = [];
  for (let z = 0; z <= OFF_MAXZ; z++)
    for (let x = lon2x(OFF_BBOX[0], z); x <= lon2x(OFF_BBOX[2], z); x++)
      for (let y = lat2y(OFF_BBOX[3], z); y <= lat2y(OFF_BBOX[1], z); y++) out.push([z, x, y]);
  return out;
}

// Stile con gli indirizzi riscritti verso offline://
function offStyle(name, style) {
  const s = JSON.parse(JSON.stringify(style));
  for (const k in s.sources) {
    const src = s.sources[k];
    if (src.type === 'vector') { delete src.url; src.tiles = ['offline://t/{z}/{x}/{y}']; src.minzoom = 0; src.maxzoom = OFF_MAXZ; }
  }
  if (s.glyphs) s.glyphs = 'offline://g/{fontstack}/{range}';
  if (s.sprite && typeof s.sprite === 'string') s.sprite = 'offline://s/' + name;
  return s;
}

async function offRemoteFetch(key) {
  if (!offRemote) throw new Error('no remote');
  let url;
  if (key.startsWith('t/')) { const [, z, x, y] = key.split('/'); url = offRemote.tiles.replace('{z}', z).replace('{x}', x).replace('{y}', y); }
  else if (key.startsWith('g/')) { const [, stack, range] = key.split('/'); url = offRemote.glyphs.replace('{fontstack}', encodeURIComponent(stack)).replace('{range}', range); }
  else if (key.startsWith('s/')) { const m = key.slice(2).match(/^([a-z]+)(.*)$/); url = offRemote.sprite[m[1]] + m[2]; }
  const r = await fetch(url); if (!r.ok) throw new Error(r.status);
  return r.arrayBuffer();
}

// Registrato quando la libreria della mappa viene caricata (solo all'apertura della Mappa)
function offRegisterProtocol() {
  if (!window.maplibregl || !maplibregl.addProtocol) return;
  maplibregl.addProtocol('offline', async params => {
    const key = decodeURIComponent(params.url.replace('offline://', ''));
    let buf = null;
    try { buf = await offDB.get(key); } catch (e) {}
    if (!buf) buf = await offRemoteFetch(key);
    if (params.type === 'json') return { data: JSON.parse(new TextDecoder().decode(buf)) };
    if (params.type === 'string') return { data: new TextDecoder().decode(buf) };
    return { data: buf };
  });
}

// Stile da usare per la mappa: offline se scaricato, altrimenti quello online.
async function mapStyleFor(name) {
  if (offMeta() && offMeta().done) {
    try { const s = await offDB.get('style/' + name); if (s) return offStyle(name, JSON.parse(new TextDecoder().decode(s))); } catch (e) {}
  }
  return OFF_BASE + name;
}

let offJob = null;
async function offDownload(onProgress) {
  if (offJob) return offJob;
  offJob = (async () => {
    localStorage.removeItem('offMap');
    const enc = new TextEncoder();
    let bytes = 0;
    const getBuf = async url => { const r = await fetch(url); if (!r.ok) throw new Error(r.status + ' ' + url); const b = await r.arrayBuffer(); bytes += b.byteLength; return b; };
    // Stili, sprite e font
    const remote = { sprite: {} }, stacks = new Set();
    for (const name of OFF_STYLES) {
      const buf = await getBuf(OFF_BASE + name); const style = JSON.parse(new TextDecoder().decode(buf));
      await offDB.put('style/' + name, buf);
      for (const k in style.sources) if (style.sources[k].type === 'vector' && style.sources[k].url && !remote.tiles) {
        const tj = await (await fetch(style.sources[k].url)).json(); remote.tiles = tj.tiles[0];
      }
      remote.glyphs = style.glyphs;
      if (typeof style.sprite === 'string') {
        remote.sprite[name] = style.sprite;
        for (const suf of ['.json', '.png', '@2x.json', '@2x.png']) await offDB.put('s/' + name + suf, await getBuf(style.sprite + suf));
      }
      (style.layers || []).forEach(l => { const f = l.layout && l.layout['text-font']; if (Array.isArray(f) && typeof f[0] === 'string') stacks.add(f.join(',')); });
    }
    offRemote = remote; localStorage.setItem('offRemote', JSON.stringify(remote));
    const fontJobs = [];
    stacks.forEach(st => OFF_RANGES.forEach(r => fontJobs.push(['g/' + st + '/' + r, remote.glyphs.replace('{fontstack}', encodeURIComponent(st)).replace('{range}', r)])));
    const tiles = offTiles().map(([z, x, y]) => ['t/' + z + '/' + x + '/' + y, remote.tiles.replace('{z}', z).replace('{x}', x).replace('{y}', y)]);
    const jobs = fontJobs.concat(tiles);
    let done = 0, i = 0;
    const worker = async () => {
      while (i < jobs.length) {
        const [key, url] = jobs[i++];
        let ok = false;
        for (let a = 0; a < 3 && !ok; a++) {
          try { const r = await fetch(url); if (r.status === 404 || r.status === 204) { ok = true; break; } if (!r.ok) throw new Error(r.status); const b = await r.arrayBuffer(); bytes += b.byteLength; await offDB.put(key, b); ok = true; }
          catch (e) { if (a === 2) throw e; await new Promise(r => setTimeout(r, 800 * (a + 1))); }
        }
        done++; onProgress && onProgress(done / jobs.length, bytes);
      }
    };
    await Promise.all([worker(), worker(), worker(), worker()]); // al massimo 4 richieste insieme
    localStorage.setItem('offMap', JSON.stringify({ done: true, bytes, tiles: tiles.length, date: Date.now() }));
    return bytes;
  })();
  try { return await offJob; } finally { offJob = null; }
}
async function offDelete() { await offDB.clear(); localStorage.removeItem('offMap'); }
