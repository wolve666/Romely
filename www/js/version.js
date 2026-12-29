// Versione dell'app (formato 0.0.0) e indirizzo del file che descrive l'ultima versione disponibile.
// UPDATE_URL deve puntare a un JSON come: {"version":"0.2.0","apk":"https://.../romely-0.2.0.apk","notes":"..."}
const APP_VERSION = '0.5.2';
const UPDATE_URL = 'https://github.com/wolve666/Romely/releases/latest/download/latest.json';

// Lettura sicura: un dato salvato male non deve impedire l'avvio
function leggi(chiave, vuoto) {
  try { return JSON.parse(localStorage.getItem(chiave)) || vuoto; }
  catch (e) { console.warn('Dato rovinato:', chiave); return vuoto; }
}
