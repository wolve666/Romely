// Testi dell'interfaccia. I contenuti dei luoghi sono in italiano e inglese; le altre lingue usano l'inglese per i contenuti.
const LANGS = [
  { code: 'it', name: 'Italiano', flag: '🇮🇹' }, { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'es', name: 'Español', flag: '🇪🇸' }, { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'de', name: 'Deutsch', flag: '🇩🇪' }, { code: 'pt', name: 'Português', flag: '🇵🇹' },
  { code: 'nl', name: 'Nederlands', flag: '🇳🇱' }, { code: 'pl', name: 'Polski', flag: '🇵🇱' },
  { code: 'ro', name: 'Română', flag: '🇷🇴' }, { code: 'el', name: 'Ελληνικά', flag: '🇬🇷' },
  { code: 'cs', name: 'Čeština', flag: '🇨🇿' }, { code: 'sk', name: 'Slovenčina', flag: '🇸🇰' },
  { code: 'hu', name: 'Magyar', flag: '🇭🇺' }, { code: 'sv', name: 'Svenska', flag: '🇸🇪' },
  { code: 'da', name: 'Dansk', flag: '🇩🇰' }, { code: 'fi', name: 'Suomi', flag: '🇫🇮' },
  { code: 'bg', name: 'Български', flag: '🇧🇬' }, { code: 'hr', name: 'Hrvatski', flag: '🇭🇷' },
  { code: 'sl', name: 'Slovenščina', flag: '🇸🇮' }, { code: 'lt', name: 'Lietuvių', flag: '🇱🇹' },
  { code: 'lv', name: 'Latviešu', flag: '🇱🇻' }, { code: 'et', name: 'Eesti', flag: '🇪🇪' },
  { code: 'ga', name: 'Gaeilge', flag: '🇮🇪' }, { code: 'mt', name: 'Malti', flag: '🇲🇹' },
  { code: 'ru', name: 'Русский', flag: '🌐' }, { code: 'uk', name: 'Українська', flag: '🇺🇦' },
  { code: 'tr', name: 'Türkçe', flag: '🇹🇷' },
];

// Pacchetti lingua: ogni file i18n/<codice>.js chiama registerPack(codice, {...}).
// Il pacchetto contiene i testi dell'interfaccia (ui) e i contenuti tradotti, che vengono fusi nei dati.
const loadedPacks = { it: true, en: true };
function registerPack(code, pk) {
  UI[code] = Object.assign({}, UI[code] || {}, pk.ui || {});
  const put = (o, v) => { if (o && v != null && v !== '') o[code] = v; };
  if (pk.cats) for (const k in pk.cats) put(CATS[k], pk.cats[k]);
  if (pk.places) for (const id in pk.places) {
    const p = PLACES.find(x => x.id === id), v = pk.places[id]; if (!p) continue;
    put(p.name, v[0]); put(p.short, v[1]); put(p.story, v[2]);
    (v[3] || []).forEach((f, i) => put(p.facts[i], f)); put(p.tips, v[4]); put(p.info, v[5]);
  }
  (pk.itin || []).forEach((v, i) => { const it = ITINERARIES[i]; if (!it || !v) return; put(it.title, v[0]); put(it.intro, v[1]); (v[2] || []).forEach((d, j) => put(it.plan[j] && it.plan[j].title, d)); });
  (pk.metro || []).forEach((v, i) => { put(METRO[i] && METRO[i].route, v[0]); put(METRO[i] && METRO[i].key, v[1]); });
  (pk.tickets || []).forEach((v, i) => put(TRANSPORT.tickets[i], v));
  (pk.ttips || []).forEach((v, i) => put(TRANSPORT.tips[i], v));
  (pk.airports || []).forEach((v, i) => put(TRANSPORT.airports[i], v));
  (pk.food || []).forEach((v, i) => put(FOOD[i], v));
  (pk.tips || []).forEach((v, i) => put(TIPS[i], v));
  (pk.night || []).forEach((v, i) => put(NIGHT_TIPS[i], v));
  (pk.taxi || []).forEach((v, i) => put(TAXI[i], v));
  if (pk.eattypes) for (const k in pk.eattypes) put(EAT_TYPES[k], pk.eattypes[k]);
  if (pk.guides) for (const k in pk.guides) {
    const g = GUIDES[k], v = pk.guides[k]; if (!g || !v) continue;
    put(g.title, v[0]); put(g.intro, v[1]);
    for (const tk in (v[2] || {})) put(g.types[tk], v[2][tk]);
    (v[3] || []).forEach((d, i) => g.items[i] && put(g.items[i].d, d));
  }
  loadedPacks[code] = true;
}
function loadLang(code) {
  if (loadedPacks[code]) return Promise.resolve();
  return new Promise(res => {
    const s = document.createElement('script');
    s.src = 'i18n/' + code + '.js'; s.onload = res; s.onerror = res;
    document.head.appendChild(s);
  });
}

const UI = {
  it: { lEat:'Mangiare', lShop:'Shopping', lFun:'Divertimento', grpCity:'Da vedere in città', grpNature:'Natura e gite', grpServices:'Servizi', places:'luoghi', parkSub:'ville storiche, giardini, parchi archeologici', tripSub:'Tivoli, Ostia Antica, Castelli Romani, laghi e mare', pAll:'Tutto da vedere', pGreen:'Solo verde', pTrips:'Gite', whatToSee:'Cosa vuoi vedere?', tapTiles:'Tocca i riquadri per accendere o spegnere i pin sulla mappa.', showN:'Mostra {n} luoghi', mapStyle:'Stile della mappa', styleLight:'Chiara', styleLightS:'come Maps', styleAuto:'Automatica', styleAutoS:'segue il telefono', styleDark:'Scura', styleDarkS:'per la sera', showAlso:'Sulla mappa mostra anche', labels:'Nomi dei luoghi', nearCards:'Schede dei più vicini', mOnMap:'Luoghi sulla mappa', mNearest:'i più vicini', mNone:'Nessun luogo in questa zona: sposta la mappa o cambia i filtri', card:'Scheda', route:'Percorso', guides:'Guide', guidesTitle:'Scopri Roma a modo tuo', guideNote:'Tocca un luogo per aprirlo in Google Maps. Orari e prezzi possono cambiare: verifica prima di andare.', byNight:'by night', nightTips:'Consigli per la sera', taxi:'Taxi', eat:'Dove mangiare', tryDish:'Da provare', eatNear:'Mangiare qui vicino', openMaps:'Apri in Google Maps', eatNote:'Locali storici e amati dai romani. Tocca per aprire indirizzo, orari e recensioni in Google Maps.', offMap:'Mappa offline', offDesc:'Una mappa di Roma salvata nel telefono, da Ostia a Tivoli: strade, piazze e nomi si vedono anche senza internet o in modalità aereo.', offS1:'Scaricala una volta sola, meglio con il Wi-Fi (circa 35 MB).', offS2:'Non devi fare altro: la scheda Mappa la usa da sola quando manca la connessione.', offS3:'Utile all’estero senza roaming o dove il segnale è debole. Puoi eliminarla quando vuoi.', offNote:'Foto, Google Maps e percorsi richiedono comunque internet.', offActive:'La scheda Mappa funziona anche senza internet', tapStops:'Tocca per vedere le fermate', stopsT:'Fermate', branch:'Diramazione', metroHelp:'Le fermate con il pallino grande sono vicine ai monumenti: tocca il monumento per aprirlo, tocca la fermata per trovarla in Google Maps. Le lettere colorate indicano dove cambiare linea.', offDl:'Scarica mappa (circa 35 MB)', offReady:'Mappa offline pronta', offDel:'Elimina', offErr:'Download interrotto: controlla la connessione e riprova', diary:'Diario', nearYou:'Sei vicino a', arrivedAt:'Sei arrivato a', checkin:'Check-in + foto', passport:'Passaporto di Roma', stamps:'timbri', makeCollage:'Crea collage', makeVideo:'Crea video', addPhoto:'Aggiungi foto', camera:'Scatta', gallery:'Galleria', noPhotos:'Il diario è vuoto. Fai check-in alle tappe o aggiungi le tue foto.', nextStop:'Prossima tappa', startItin:'Inizia questo itinerario', endItin:'Termina itinerario', itinDone:'Itinerario completato!', collage:'Collage', save:'Salva', share:'Condividi', layout:'Layout', text:'Testo', filters:'Filtri', frame:'Cornice', video:'Video ricordo', vertical:'Verticale', horizontal:'Orizzontale', music:'Musica', exportVideo:'Crea e condividi', rendering:'Creo il video…', saved:'Salvato', myTrip:'Il mio viaggio', kmWalked:'km tra le tappe', delPhoto:'Elimina foto', greetFrom:'Saluti da Roma', stampGot:'Timbro ottenuto!', tooFar:'Sei troppo lontano per il timbro: foto aggiunta al diario', locating:'Cerco la tua posizione…', choosePhotos:'Scegli le foto', selected:'selezionate', none:'Nessuno', warm:'Caldo', vintage:'Vintage', bw:'Bianco e nero', white:'Bianca', paper:'Carta', stampsOpt:'Timbri', tapToCheck:'Tocca per check-in', needPhotos:'Servono almeno 2 foto', dayN2:'Giorno', stopOf:'tappa', of:'di', clearDiary:'Svuota diario', confirmClear:'Eliminare tutte le foto e i timbri?', yes:'Sì', no:'No', duration:'Durata', story:'Storia', square:'Quadrato', post:'Post', morning:'Buongiorno', afternoon:'Buon pomeriggio', evening:'Buonasera', heroA:'Roma', heroB:'ti aspetta', categories:'Categorie', discover:'Scopri', visit:'Visita', zone:'Zona', photos:'Foto', photoCredit:'Foto da Wikimedia Commons, con licenze libere (CC). Tocca una foto per vedere autore e licenza.', madeWith:'Fatto con amore per Roma', fact:'Curiosità', home:'Home', explore:'Esplora', map:'Mappa', itin:'Itinerari', info:'Info', tagline:'La tua guida tascabile alla Città Eterna',
    howLong:'Quanti giorni resti?', day:'giorno', days:'giorni', mustSee:'Da non perdere', seeAll:'Vedi tutti', factOfDay:'Lo sapevi?',
    another:'Un’altra curiosità →', search:'Cerca un luogo…', all:'Tutti', favs:'Preferiti', nearMe:'Vicino a me', curiosities:'Curiosità',
    tips:'Consigli', howToGet:'Come arrivare', go:'Portami lì', onMap:'Sulla mappa', wiki:'Leggi di più su Wikipedia', back:'Indietro',
    stops:'tappe', dayN:'Giorno', showMap:'Mostra il percorso sulla mappa', walk:'a piedi', transport:'Trasporti', metro:'Metropolitana',
    tickets:'Biglietti', airports:'Aeroporti', food:'Cosa mangiare', live:'Vivere Roma', settings:'Impostazioni', language:'Lingua',
    version:'Versione', checkUpd:'Verifica aggiornamenti', download:'Scarica l’app', noFav:'Nessun preferito. Tocca il cuore su un luogo per salvarlo.',
    noRes:'Nessun risultato', pricesNote:'Prezzi e orari indicativi: verifica sempre sui siti ufficiali.', open:'Apri', min:'min', away:'da te',
    updAvail:'Aggiornamento disponibile', updNone:'Hai già l’ultima versione', updNotCfg:'Server aggiornamenti non ancora configurato',
    updErr:'Impossibile verificare gli aggiornamenti', updPerm:'Per aggiornare consenti a Romely di installare app, poi riprova', updNow:'Aggiorna ora', later:'Più tardi', downloading:'Download in corso…',
    close:'Chiudi', locErr:'Posizione non disponibile', contentLang:'' },
  en: { lEat:'Food', lShop:'Shopping', lFun:'Fun', grpCity:'Sights in the city', grpNature:'Nature and trips', grpServices:'Services', places:'places', parkSub:'historic villas, gardens, archaeological parks', tripSub:'Tivoli, Ostia Antica, Castelli Romani, lakes and sea', pAll:'All sights', pGreen:'Green only', pTrips:'Trips', whatToSee:'What do you want to see?', tapTiles:'Tap the tiles to turn map pins on or off.', showN:'Show {n} places', mapStyle:'Map style', styleLight:'Light', styleLightS:'like Maps', styleAuto:'Automatic', styleAutoS:'follows your phone', styleDark:'Dark', styleDarkS:'for the evening', showAlso:'Also show on the map', labels:'Place names', nearCards:'Nearest places cards', mOnMap:'Places on the map', mNearest:'nearest first', mNone:'No places in this area: move the map or change the filters', card:'Details', route:'Route', guides:'Guides', guidesTitle:'Discover Rome your way', guideNote:'Tap a place to open it in Google Maps. Hours and prices may change: check before you go.', byNight:'by night', nightTips:'Evening tips', taxi:'Taxi', eat:'Where to eat', tryDish:'Try', eatNear:'Eat nearby', openMaps:'Open in Google Maps', eatNote:'Historic spots loved by Romans. Tap to open address, hours and reviews in Google Maps.', offMap:'Offline map', offDesc:'A map of Rome saved on your phone, from Ostia to Tivoli: streets, squares and names stay visible without internet or in airplane mode.', offS1:'Download it once, ideally on Wi-Fi (about 35 MB).', offS2:'Nothing else to do: the Map tab uses it automatically when there is no connection.', offS3:'Handy abroad without roaming or where the signal is weak. You can delete it any time.', offNote:'Photos, Google Maps and directions still need internet.', offActive:'The Map tab now works without internet', tapStops:'Tap to see the stops', stopsT:'Stops', branch:'Branch', metroHelp:'Stops with a big dot are near the sights: tap a sight to open it, tap a stop to find it in Google Maps. Coloured letters show where to change lines.', offDl:'Download map (about 35 MB)', offReady:'Offline map ready', offDel:'Delete', offErr:'Download interrupted: check your connection and try again', diary:'Diary', nearYou:'You are near', arrivedAt:'You have reached', checkin:'Check-in + photo', passport:'Rome Passport', stamps:'stamps', makeCollage:'Make collage', makeVideo:'Make video', addPhoto:'Add photo', camera:'Camera', gallery:'Gallery', noPhotos:'Your diary is empty. Check in at stops or add your own photos.', nextStop:'Next stop', startItin:'Start this itinerary', endItin:'End itinerary', itinDone:'Itinerary completed!', collage:'Collage', save:'Save', share:'Share', layout:'Layout', text:'Text', filters:'Filters', frame:'Frame', video:'Memory video', vertical:'Vertical', horizontal:'Horizontal', music:'Music', exportVideo:'Create and share', rendering:'Creating your video…', saved:'Saved', myTrip:'My trip', kmWalked:'km between stops', delPhoto:'Delete photo', greetFrom:'Greetings from Rome', stampGot:'Stamp collected!', tooFar:'Too far for the stamp: photo added to your diary', locating:'Finding your location…', choosePhotos:'Choose photos', selected:'selected', none:'None', warm:'Warm', vintage:'Vintage', bw:'Black & white', white:'White', paper:'Paper', stampsOpt:'Stamps', tapToCheck:'Tap to check in', needPhotos:'You need at least 2 photos', dayN2:'Day', stopOf:'stop', of:'of', clearDiary:'Clear diary', confirmClear:'Delete all photos and stamps?', yes:'Yes', no:'No', duration:'Length', story:'Story', square:'Square', post:'Post', morning:'Good morning', afternoon:'Good afternoon', evening:'Good evening', heroA:'Rome', heroB:'is waiting', categories:'Categories', discover:'Discover', visit:'Visit', zone:'Area', photos:'Photos', photoCredit:'Photos from Wikimedia Commons under free licences (CC). Tap a photo to see author and licence.', madeWith:'Made with love for Rome', fact:'Fact', home:'Home', explore:'Explore', map:'Map', itin:'Itineraries', info:'Info', tagline:'Your pocket guide to the Eternal City',
    howLong:'How many days are you staying?', day:'day', days:'days', mustSee:'Must see', seeAll:'See all', factOfDay:'Did you know?',
    another:'Another fact →', search:'Search a place…', all:'All', favs:'Favourites', nearMe:'Near me', curiosities:'Curiosities',
    tips:'Tips', howToGet:'Getting there', go:'Take me there', onMap:'On the map', wiki:'Read more on Wikipedia', back:'Back',
    stops:'stops', dayN:'Day', showMap:'Show route on the map', walk:'walk', transport:'Transport', metro:'Metro',
    tickets:'Tickets', airports:'Airports', food:'What to eat', live:'Living Rome', settings:'Settings', language:'Language',
    version:'Version', checkUpd:'Check for updates', download:'Download the app', noFav:'No favourites yet. Tap the heart on a place to save it.',
    noRes:'No results', pricesNote:'Prices and times are indicative: always check official websites.', open:'Open', min:'min', away:'away',
    updAvail:'Update available', updNone:'You have the latest version', updNotCfg:'Update server not configured yet',
    updErr:'Could not check for updates', updPerm:'To update, allow Romely to install apps, then try again', updNow:'Update now', later:'Later', downloading:'Downloading…',
    close:'Close', locErr:'Location unavailable', contentLang:'' },
};
