// Contenuti dell'app: luoghi, itinerari, trasporti, sapori, consigli.
// Testi in italiano (it) e inglese (en). Orari e prezzi sono indicativi: verificare sui siti ufficiali.

const CATS = {
  ancient:  { it: 'Roma antica',   en: 'Ancient Rome',   icon: '🏛️', color: '#b5562f' },
  church:   { it: 'Chiese',        en: 'Churches',       icon: '⛪', color: '#7a4e9c' },
  square:   { it: 'Piazze e fontane', en: 'Squares & fountains', icon: '⛲', color: '#2f7fb5' },
  museum:   { it: 'Musei',         en: 'Museums',        icon: '🖼️', color: '#c08a1e' },
  hood:     { it: 'Quartieri',     en: 'Neighbourhoods', icon: '🏘️', color: '#3c8d5a' },
  view:     { it: 'Panorami e parchi', en: 'Views & parks', icon: '🌅', color: '#d9703a' },
  trip:     { it: 'Fuori porta',   en: 'Day trips',      icon: '🚆', color: '#5b6b7c' },
};

const PLACES = [
{
  id: 'colosseo', cat: 'ancient', lat: 41.8902, lng: 12.4922, mins: 90, wiki: { it: 'Colosseo', en: 'Colosseum' },
  name: { it: 'Colosseo', en: 'Colosseum' },
  short: { it: 'L’anfiteatro più grande mai costruito dai Romani.', en: 'The largest amphitheatre the Romans ever built.' },
  story: {
    it: 'Inaugurato nell’80 d.C. dall’imperatore Tito con 100 giorni di giochi, l’Anfiteatro Flavio poteva ospitare tra 50.000 e 70.000 spettatori. Qui si svolgevano combattimenti tra gladiatori, cacce ad animali esotici (venationes) ed esecuzioni pubbliche. Il nome “Colosseo” arriva dal Medioevo, dalla vicina statua colossale di Nerone alta circa 35 metri. Nei secoli è stato fortezza, cava di travertino per palazzi e chiese, e oggi è uno dei monumenti più visitati al mondo.',
    en: 'Opened in 80 AD by Emperor Titus with 100 days of games, the Flavian Amphitheatre held between 50,000 and 70,000 spectators. It hosted gladiator fights, exotic animal hunts (venationes) and public executions. The name “Colosseum” dates from the Middle Ages and comes from the nearby colossal statue of Nero, about 35 metres tall. Over the centuries it served as a fortress and as a travertine quarry for palaces and churches.'
  },
  facts: [
    { it: 'Un enorme tendone, il velarium, manovrato da marinai della flotta di Miseno, riparava il pubblico dal sole.', en: 'A huge awning, the velarium, operated by sailors from the Misenum fleet, shaded the crowd.' },
    { it: 'I buchi sulle pietre non sono danni di guerra: nel Medioevo furono estratti i perni di ferro e bronzo che tenevano insieme i blocchi.', en: 'The holes in the stones are not war damage: in the Middle Ages people dug out the iron and bronze clamps holding the blocks together.' },
    { it: 'Sotto l’arena c’erano i sotterranei (ipogei) con montacarichi che facevano “spuntare” animali e scenografie dal pavimento.', en: 'Below the arena, the hypogeum held lifts that made animals and scenery “pop up” through the floor.' },
    { it: 'Si dice che finché starà in piedi il Colosseo, starà in piedi Roma (e con lei il mondo).', en: 'Legend says that as long as the Colosseum stands, Rome stands, and with it the world.' },
  ],
  tips: { it: 'Biglietto unico con Foro Romano e Palatino: prenota online con giorni di anticipo. Prima domenica del mese ingresso gratuito (code lunghe).', en: 'One ticket covers the Roman Forum and Palatine: book online days ahead. Free entry on the first Sunday of the month (long queues).' },
  info: { it: 'Metro B / C Colosseo · circa 9:00 fino al tramonto', en: 'Metro B / C Colosseo · approx. 9am to sunset' },
},
{
  id: 'foro', cat: 'ancient', lat: 41.8925, lng: 12.4853, mins: 75, wiki: { it: 'Foro Romano', en: 'Roman Forum' },
  name: { it: 'Foro Romano', en: 'Roman Forum' },
  short: { it: 'Il cuore politico, religioso e commerciale della Roma antica.', en: 'The political, religious and commercial heart of ancient Rome.' },
  story: {
    it: 'Era una valle paludosa tra Palatino e Campidoglio, bonificata già nel VII secolo a.C. con la Cloaca Massima. Per oltre mille anni qui si tenevano processi, elezioni, trionfi e discorsi pubblici. Tra le rovine si riconoscono la Curia (dove si riuniva il Senato), il Tempio di Saturno, la Casa delle Vestali e gli archi di Tito e Settimio Severo.',
    en: 'Originally a marshy valley between the Palatine and Capitoline hills, it was drained as early as the 7th century BC by the Cloaca Maxima. For over a thousand years it hosted trials, elections, triumphs and speeches. Among the ruins you can spot the Curia (Senate house), the Temple of Saturn, the House of the Vestals and the arches of Titus and Septimius Severus.'
  },
  facts: [
    { it: 'Nel Tempio del Divo Giulio, ancora oggi, qualcuno lascia fiori nel punto dove fu cremato Giulio Cesare.', en: 'At the Temple of Divus Julius people still leave flowers where Julius Caesar was cremated.' },
    { it: 'Le Vestali custodivano il fuoco sacro di Roma: se si spegneva, la sacerdotessa responsabile veniva punita duramente.', en: 'The Vestal Virgins guarded Rome’s sacred fire: if it went out, the priestess on duty was severely punished.' },
    { it: 'Sull’Arco di Tito è scolpito il bottino del Tempio di Gerusalemme, con il grande candelabro a sette braccia.', en: 'The Arch of Titus shows the spoils of the Temple of Jerusalem, including the great seven-branched menorah.' },
  ],
  tips: { it: 'Per la vista migliore sul Foro sali alla terrazza dietro il Campidoglio (gratis).', en: 'For the best free view of the Forum, go to the terraces behind the Capitoline Hill.' },
  info: { it: 'Stesso biglietto del Colosseo · Metro B Colosseo', en: 'Same ticket as the Colosseum · Metro B Colosseo' },
},
{
  id: 'palatino', cat: 'ancient', lat: 41.8894, lng: 12.4875, mins: 60, wiki: { it: 'Palatino', en: 'Palatine Hill' },
  name: { it: 'Palatino', en: 'Palatine Hill' },
  short: { it: 'Il colle dove nacque Roma e vissero gli imperatori.', en: 'The hill where Rome was born and emperors lived.' },
  story: {
    it: 'Secondo la leggenda qui Romolo fondò Roma il 21 aprile del 753 a.C. Il colle divenne poi il quartiere più esclusivo della città: Augusto vi abitò, e Domiziano vi fece costruire un immenso palazzo imperiale. Dal latino Palatium deriva la parola “palazzo” in molte lingue.',
    en: 'Legend says Romulus founded Rome here on 21 April 753 BC. The hill became the city’s most exclusive district: Augustus lived here and Domitian built an immense imperial palace. The Latin Palatium gave us the word “palace” in many languages.'
  },
  facts: [
    { it: 'Ai piedi del colle è stata cercata a lungo la grotta del Lupercale, dove la lupa avrebbe allattato Romolo e Remo.', en: 'At the foot of the hill archaeologists long searched for the Lupercal cave, where the she-wolf nursed Romulus and Remus.' },
    { it: 'Gli Orti Farnesiani, del Cinquecento, sono tra i primi giardini botanici privati d’Europa.', en: 'The 16th-century Farnese Gardens were among Europe’s first private botanical gardens.' },
  ],
  tips: { it: 'Molto meno affollato del Colosseo, con ombra e panorama sul Circo Massimo.', en: 'Far less crowded than the Colosseum, with shade and views over the Circus Maximus.' },
  info: { it: 'Stesso biglietto del Colosseo', en: 'Same ticket as the Colosseum' },
},
{
  id: 'pantheon', cat: 'ancient', lat: 41.8986, lng: 12.4769, mins: 30, wiki: { it: 'Pantheon (Roma)', en: 'Pantheon, Rome' },
  name: { it: 'Pantheon', en: 'Pantheon' },
  short: { it: 'Il tempio di tutti gli dèi, con la cupola più famosa della storia.', en: 'The temple of all gods, with history’s most famous dome.' },
  story: {
    it: 'Ricostruito dall’imperatore Adriano intorno al 125 d.C., è l’edificio antico meglio conservato di Roma perché nel 609 fu trasformato in chiesa. La sua cupola in calcestruzzo non armato, larga 43,3 metri, è ancora oggi la più grande del suo tipo al mondo. Dentro riposano Raffaello e i primi re d’Italia.',
    en: 'Rebuilt by Emperor Hadrian around 125 AD, it is Rome’s best-preserved ancient building because it became a church in 609. Its unreinforced concrete dome, 43.3 metres wide, is still the largest of its kind in the world. Raphael and Italy’s first kings are buried inside.'
  },
  facts: [
    { it: 'L’altezza della cupola è uguale al suo diametro: dentro potrebbe stare una sfera perfetta.', en: 'The dome’s height equals its diameter: a perfect sphere would fit inside.' },
    { it: 'Quando piove, l’acqua entra dall’oculo e defluisce da 22 piccoli fori nel pavimento leggermente bombato.', en: 'When it rains, water falls through the oculus and drains through 22 small holes in the slightly domed floor.' },
    { it: 'A Pentecoste i Vigili del Fuoco fanno cadere migliaia di petali di rosa dall’oculo.', en: 'At Pentecost firefighters drop thousands of rose petals through the oculus.' },
  ],
  tips: { it: 'Ingresso a pagamento (circa 5 €), gratuito per residenti e minori. Va bene anche di sera per vedere la piazza illuminata.', en: 'Paid entry (about €5), free for minors. Also lovely at night when the square is lit.' },
  info: { it: 'Piazza della Rotonda · bus 40, 64 (Largo Argentina)', en: 'Piazza della Rotonda · bus 40, 64 (Largo Argentina)' },
},
{
  id: 'trevi', cat: 'square', lat: 41.9009, lng: 12.4833, mins: 20, wiki: { it: 'Fontana di Trevi', en: 'Trevi Fountain' },
  name: { it: 'Fontana di Trevi', en: 'Trevi Fountain' },
  short: { it: 'La fontana barocca più spettacolare del mondo.', en: 'The world’s most spectacular Baroque fountain.' },
  story: {
    it: 'Progettata da Nicola Salvi e completata nel 1762, è la “mostra” finale dell’Acquedotto Vergine, costruito da Agrippa nel 19 a.C. e ancora funzionante. Al centro c’è Oceano su un carro trainato da cavalli marini: uno calmo e uno agitato, simbolo dei due volti del mare. Resa immortale da Anita Ekberg ne “La dolce vita”.',
    en: 'Designed by Nicola Salvi and completed in 1762, it marks the end of the Aqua Virgo aqueduct, built by Agrippa in 19 BC and still working. At its centre Oceanus rides a chariot pulled by sea horses, one calm and one wild, the two moods of the sea. Made immortal by Anita Ekberg in “La Dolce Vita”.'
  },
  facts: [
    { it: 'Si lancia una moneta con la mano destra sopra la spalla sinistra: una per tornare a Roma, due per innamorarsi, tre per sposarsi.', en: 'Throw a coin with your right hand over your left shoulder: one to return to Rome, two to fall in love, three to marry.' },
    { it: 'Ogni anno vengono raccolti oltre un milione di euro in monete, donati alla Caritas.', en: 'Over a million euros in coins are collected every year and donated to charity (Caritas).' },
    { it: 'Il “vaso” sulla destra, l’Asso di Coppe, si dice sia stato messo da Salvi per coprire la vista a un barbiere che criticava i lavori.', en: 'The big vase on the right, the “Ace of Cups”, was reportedly placed to block the view of a barber who kept criticising the work.' },
  ],
  tips: { it: 'Vai all’alba o dopo le 22 per trovarla quasi vuota. Dal 2026 l’accesso alla vasca prevede un piccolo ticket negli orari di punta: verifica in loco.', en: 'Go at dawn or after 10pm to find it almost empty. Access to the basin area may require a small ticket at peak hours: check on site.' },
  info: { it: 'Metro A Barberini (10 min a piedi)', en: 'Metro A Barberini (10 min walk)' },
},
{
  id: 'spagna', cat: 'square', lat: 41.9060, lng: 12.4828, mins: 30, wiki: { it: 'Scalinata di Trinità dei Monti', en: 'Spanish Steps' },
  name: { it: 'Piazza di Spagna e Scalinata', en: 'Spanish Steps' },
  short: { it: '135 gradini tra la Barcaccia e Trinità dei Monti.', en: '135 steps between the Barcaccia fountain and Trinità dei Monti.' },
  story: {
    it: 'La scalinata, costruita tra il 1723 e il 1726 con fondi francesi, collega la piazza alla chiesa di Trinità dei Monti. Prende il nome dall’ambasciata di Spagna presso la Santa Sede. Ai suoi piedi c’è la Fontana della Barcaccia di Pietro e Gian Lorenzo Bernini, a forma di barca semi-affondata.',
    en: 'Built between 1723 and 1726 with French money, the steps link the square to the church of Trinità dei Monti. The name comes from the Spanish Embassy to the Holy See. At the bottom is the Barcaccia fountain by Pietro and Gian Lorenzo Bernini, shaped like a half-sunken boat.'
  },
  facts: [
    { it: 'La Barcaccia ricorda, si dice, una barca trascinata fin qui dalla piena del Tevere del 1598.', en: 'The Barcaccia supposedly recalls a boat carried here by the Tiber flood of 1598.' },
    { it: 'Sulla destra della scalinata c’è la casa dove morì il poeta John Keats, oggi museo.', en: 'To the right of the steps is the house where poet John Keats died, now a museum.' },
    { it: 'È vietato sedersi sui gradini: la multa può superare i 200 €.', en: 'Sitting on the steps is banned: fines can exceed €200.' },
  ],
  tips: { it: 'Sali in cima al tramonto e prosegui verso il Pincio per una vista ancora più ampia.', en: 'Climb to the top at sunset and continue to the Pincio for an even wider view.' },
  info: { it: 'Metro A Spagna', en: 'Metro A Spagna' },
},
{
  id: 'navona', cat: 'square', lat: 41.8992, lng: 12.4731, mins: 30, wiki: { it: 'Piazza Navona', en: 'Piazza Navona' },
  name: { it: 'Piazza Navona', en: 'Piazza Navona' },
  short: { it: 'Lo stadio di Domiziano diventato salotto barocco.', en: 'Domitian’s stadium turned Baroque living room.' },
  story: {
    it: 'La forma allungata non è un caso: la piazza sorge esattamente sopra lo Stadio di Domiziano (86 d.C.), che ospitava 30.000 spettatori. Al centro la Fontana dei Quattro Fiumi di Bernini rappresenta Nilo, Gange, Danubio e Rio della Plata. Di fronte, la chiesa di Sant’Agnese in Agone di Borromini.',
    en: 'Its long shape is no accident: the square sits exactly on top of Domitian’s Stadium (86 AD), which held 30,000 people. At the centre, Bernini’s Fountain of the Four Rivers shows the Nile, Ganges, Danube and Río de la Plata. Opposite is Borromini’s church of Sant’Agnese in Agone.'
  },
  facts: [
    { it: 'Una leggenda dice che la statua del Rio della Plata alza la mano per proteggersi dal “crollo” della chiesa del rivale Borromini. In realtà la fontana fu finita prima della facciata.', en: 'Legend says the River Plate statue raises its hand to shield itself from rival Borromini’s church “collapsing”. In fact the fountain was finished before the façade.' },
    { it: 'Fino all’Ottocento, d’estate la piazza veniva allagata per giochi d’acqua e sfilate di carrozze.', en: 'Until the 1800s the square was flooded in summer for water games and carriage parades.' },
    { it: 'Sotto la piazza puoi visitare i resti dello stadio antico (ingresso da Piazza di Tor Sanguigna).', en: 'You can visit the remains of the ancient stadium underneath (entrance on Piazza di Tor Sanguigna).' },
  ],
  tips: { it: 'A dicembre c’è il mercatino della Befana. Evita di mangiare sulla piazza: le vie laterali sono migliori e costano meno.', en: 'In December there is the Befana Christmas market. Eat in the side streets: better and cheaper.' },
  info: { it: 'Bus 40, 64 · 10 min a piedi dal Pantheon', en: 'Bus 40, 64 · 10 min walk from the Pantheon' },
},
{
  id: 'sanpietro', cat: 'church', lat: 41.9022, lng: 12.4539, mins: 90, wiki: { it: 'Basilica di San Pietro in Vaticano', en: 'St. Peter\'s Basilica' },
  name: { it: 'Basilica di San Pietro', en: 'St. Peter’s Basilica' },
  short: { it: 'La chiesa più grande della cristianità, con la cupola di Michelangelo.', en: 'Christendom’s largest church, crowned by Michelangelo’s dome.' },
  story: {
    it: 'Costruita tra il 1506 e il 1626 sulla tomba dell’apostolo Pietro, ha visto lavorare Bramante, Raffaello, Michelangelo, Maderno e Bernini. All’interno: la Pietà di Michelangelo, il baldacchino di bronzo di Bernini alto 29 metri e la statua di San Pietro con il piede consumato dai baci dei pellegrini. La piazza, abbracciata dal colonnato di Bernini, ha 284 colonne.',
    en: 'Built between 1506 and 1626 over the tomb of the apostle Peter, it involved Bramante, Raphael, Michelangelo, Maderno and Bernini. Inside: Michelangelo’s Pietà, Bernini’s 29-metre bronze canopy and the statue of St Peter whose foot is worn by pilgrims’ kisses. The square is embraced by Bernini’s colonnade of 284 columns.'
  },
  facts: [
    { it: 'In piazza cerca i due dischi tra l’obelisco e le fontane: da lì le quattro file di colonne si allineano e sembrano una sola.', en: 'Find the two discs between the obelisk and the fountains: from there the four rows of columns line up and look like one.' },
    { it: 'La Pietà è l’unica opera firmata da Michelangelo: la firma è sulla fascia che attraversa il petto della Madonna.', en: 'The Pietà is the only work Michelangelo signed: the signature runs across the Virgin’s sash.' },
    { it: 'Per salire sulla cupola ci sono 551 gradini (231 se prendi l’ascensore per la prima parte).', en: 'There are 551 steps to the top of the dome (231 if you take the lift for the first part).' },
  ],
  tips: { it: 'Ingresso gratuito, controlli di sicurezza: vai presto (apre alle 7). Spalle e ginocchia coperte.', en: 'Free entry with security checks: go early (opens 7am). Shoulders and knees must be covered.' },
  info: { it: 'Metro A Ottaviano · bus 40, 64', en: 'Metro A Ottaviano · bus 40, 64' },
},
{
  id: 'musei-vaticani', cat: 'museum', lat: 41.9065, lng: 12.4536, mins: 180, wiki: { it: 'Musei Vaticani', en: 'Vatican Museums' },
  name: { it: 'Musei Vaticani e Cappella Sistina', en: 'Vatican Museums & Sistine Chapel' },
  short: { it: '7 km di capolavori, fino al Giudizio Universale.', en: '7 km of masterpieces, ending with the Last Judgement.' },
  story: {
    it: 'Fondati da papa Giulio II nel 1506, sono tra i musei più grandi del mondo: 54 gallerie con arte egizia, statue classiche come il Laocoonte, le Stanze di Raffaello e la Galleria delle Carte Geografiche. Il percorso culmina nella Cappella Sistina, dove Michelangelo dipinse la volta (1508–1512) e il Giudizio Universale (1536–1541).',
    en: 'Founded by Pope Julius II in 1506, they are among the world’s largest museums: 54 galleries with Egyptian art, classical statues like the Laocoön, Raphael’s Rooms and the Gallery of Maps. The route ends in the Sistine Chapel, where Michelangelo painted the ceiling (1508–1512) and the Last Judgement (1536–1541).'
  },
  facts: [
    { it: 'Nella Sistina si riunisce il Conclave per eleggere il Papa.', en: 'The Sistine Chapel is where the Conclave meets to elect the Pope.' },
    { it: 'Nel Giudizio, Michelangelo si ritrasse nella pelle scorticata tenuta da San Bartolomeo.', en: 'In the Last Judgement Michelangelo painted himself as the flayed skin held by St Bartholomew.' },
    { it: 'La scala elicoidale di Momo (1932) è una doppia spirale: chi sale non incrocia chi scende.', en: 'The Momo spiral staircase (1932) is a double helix: people going up never meet those coming down.' },
  ],
  tips: { it: 'Prenota online obbligatoriamente. Chiuso la domenica tranne l’ultima del mese (gratis). Nella Sistina vietato fotografare.', en: 'Book online. Closed on Sundays except the last Sunday of the month (free). No photos in the Sistine Chapel.' },
  info: { it: 'Metro A Cipro o Ottaviano', en: 'Metro A Cipro or Ottaviano' },
},
{
  id: 'castel', cat: 'museum', lat: 41.9031, lng: 12.4663, mins: 75, wiki: { it: 'Castel Sant\'Angelo', en: 'Castel Sant\'Angelo' },
  name: { it: 'Castel Sant’Angelo', en: 'Castel Sant’Angelo' },
  short: { it: 'Da tomba di Adriano a fortezza dei Papi.', en: 'From Hadrian’s tomb to the Popes’ fortress.' },
  story: {
    it: 'Nato come mausoleo dell’imperatore Adriano (139 d.C.), divenne fortezza, prigione e rifugio dei Papi, collegato al Vaticano dal Passetto di Borgo, un corridoio sopraelevato di 800 metri. Il nome viene dalla visione di papa Gregorio Magno nel 590: un angelo che rinfoderava la spada sulla cima, segnando la fine della peste.',
    en: 'Built as Emperor Hadrian’s mausoleum (139 AD), it became a fortress, prison and papal refuge, linked to the Vatican by the Passetto di Borgo, an 800-metre raised corridor. The name comes from Pope Gregory the Great’s vision in 590: an angel sheathing his sword on top, marking the end of the plague.'
  },
  facts: [
    { it: 'Nel 1527, durante il Sacco di Roma, papa Clemente VII fuggì qui di corsa attraverso il Passetto.', en: 'In 1527, during the Sack of Rome, Pope Clement VII fled here along the Passetto.' },
    { it: 'Puccini ambientò qui l’ultimo atto della Tosca, che si getta dagli spalti.', en: 'Puccini set the last act of Tosca here, where she leaps from the ramparts.' },
    { it: 'Il Ponte Sant’Angelo davanti è decorato da 10 angeli progettati da Bernini.', en: 'Ponte Sant’Angelo in front is lined with 10 angels designed by Bernini.' },
  ],
  tips: { it: 'Dalla terrazza dell’Angelo c’è una delle viste più belle su San Pietro e il Tevere.', en: 'The Angel’s terrace offers one of the best views over St Peter’s and the Tiber.' },
  info: { it: 'Metro A Lepanto (15 min) · bus 40', en: 'Metro A Lepanto (15 min) · bus 40' },
},
{
  id: 'campidoglio', cat: 'museum', lat: 41.8933, lng: 12.4828, mins: 90, wiki: { it: 'Musei Capitolini', en: 'Capitoline Museums' },
  name: { it: 'Campidoglio e Musei Capitolini', en: 'Capitoline Hill & Museums' },
  short: { it: 'La piazza di Michelangelo e il museo pubblico più antico del mondo.', en: 'Michelangelo’s square and the world’s oldest public museum.' },
  story: {
    it: 'Il colle più sacro dell’antichità, dove sorgeva il Tempio di Giove. La piazza fu ridisegnata da Michelangelo nel 1536. I Musei Capitolini, nati nel 1471 da una donazione di papa Sisto IV, custodiscono la Lupa Capitolina, la statua equestre originale di Marco Aurelio e la testa colossale di Costantino.',
    en: 'The most sacred hill of antiquity, home to the Temple of Jupiter. Michelangelo redesigned the square in 1536. The Capitoline Museums, founded in 1471 by a donation from Pope Sixtus IV, hold the Capitoline Wolf, the original equestrian statue of Marcus Aurelius and the colossal head of Constantine.'
  },
  facts: [
    { it: 'La statua di Marco Aurelio si salvò perché nel Medioevo la si credeva di Costantino, il primo imperatore cristiano.', en: 'The Marcus Aurelius statue survived because medieval Romans thought it depicted Constantine, the first Christian emperor.' },
    { it: 'Ancora oggi il Campidoglio è la sede del Comune di Roma: qui si celebrano molti matrimoni civili.', en: 'The Capitoline is still Rome’s city hall, and many civil weddings take place here.' },
  ],
  tips: { it: 'Sali la Cordonata di Michelangelo e poi gira a destra del palazzo Senatorio per la vista gratuita sul Foro.', en: 'Climb Michelangelo’s Cordonata ramp, then walk right of the Senate palace for a free view of the Forum.' },
  info: { it: 'Bus 40, 64, 87 (Piazza Venezia)', en: 'Bus 40, 64, 87 (Piazza Venezia)' },
},
{
  id: 'vittoriano', cat: 'view', lat: 41.8946, lng: 12.4831, mins: 45, wiki: { it: 'Vittoriano', en: 'Victor Emmanuel II Monument' },
  name: { it: 'Vittoriano (Altare della Patria)', en: 'Vittoriano (Altar of the Fatherland)' },
  short: { it: 'Il gigante di marmo bianco con terrazza panoramica.', en: 'The white marble giant with a panoramic terrace.' },
  story: {
    it: 'Inaugurato nel 1911 per celebrare Vittorio Emanuele II, primo re d’Italia unita, ospita la tomba del Milite Ignoto con la guardia d’onore e la fiamma perenne. I romani lo chiamano scherzosamente “la macchina da scrivere” o “la torta nuziale”.',
    en: 'Inaugurated in 1911 to honour Victor Emmanuel II, first king of unified Italy, it holds the Tomb of the Unknown Soldier with its honour guard and eternal flame. Romans jokingly call it “the typewriter” or “the wedding cake”.'
  },
  facts: [
    { it: 'Dentro la statua equestre del re, prima di montarla, si tenne una cena per 21 persone.', en: 'Before the king’s equestrian statue was mounted, a dinner for 21 people was held inside its belly.' },
    { it: 'Con l’ascensore panoramico “Roma dal cielo” arrivi sulla terrazza delle Quadrighe: vista a 360°.', en: 'The “Rome from the Sky” glass lift takes you to the Quadrigas terrace for a 360° view.' },
  ],
  tips: { it: 'L’ascensore è a pagamento; il monumento è gratuito.', en: 'The lift is paid; the monument itself is free.' },
  info: { it: 'Piazza Venezia · bus 40, 64, 87', en: 'Piazza Venezia · bus 40, 64, 87' },
},
{
  id: 'trastevere', cat: 'hood', lat: 41.8897, lng: 12.4697, mins: 120, wiki: { it: 'Trastevere', en: 'Trastevere' },
  name: { it: 'Trastevere', en: 'Trastevere' },
  short: { it: 'Vicoli d’edera, trattorie e la Roma più verace.', en: 'Ivy-covered alleys, trattorias and the most authentic Rome.' },
  story: {
    it: '“Trans Tiberim”, oltre il Tevere: per secoli quartiere di pescatori, artigiani e stranieri, i trasteverini si consideravano i veri romani. Il cuore è Piazza di Santa Maria in Trastevere, con una delle chiese più antiche della città e i suoi mosaici dorati del XII secolo. La sera si riempie di locali e musica.',
    en: '“Trans Tiberim”, across the Tiber: for centuries a district of fishermen, craftsmen and foreigners, whose people saw themselves as the truest Romans. Its heart is Piazza di Santa Maria in Trastevere, with one of the city’s oldest churches and golden 12th-century mosaics. At night it fills with bars and music.'
  },
  facts: [
    { it: 'A luglio si celebra la Festa de’ Noantri (“noi altri”), con processione della Madonna sul fiume.', en: 'In July the Festa de’ Noantri (“we others”) celebrates with a procession of the Madonna.' },
    { it: 'Ogni domenica mattina a Porta Portese c’è il mercato delle pulci più famoso di Roma.', en: 'Every Sunday morning Porta Portese hosts Rome’s most famous flea market.' },
  ],
  tips: { it: 'Prova un supplì da asporto e cena in una trattoria lontano dalla piazza principale.', en: 'Grab a supplì to go and have dinner in a trattoria away from the main square.' },
  info: { it: 'Tram 8 (Belli / Trastevere-Mastai)', en: 'Tram 8 (Belli / Trastevere-Mastai)' },
},
{
  id: 'bocca', cat: 'church', lat: 41.8881, lng: 12.4815, mins: 20, wiki: { it: 'Bocca della Verità', en: 'Mouth of Truth' },
  name: { it: 'Bocca della Verità', en: 'Mouth of Truth' },
  short: { it: 'Il mascherone che morde la mano dei bugiardi.', en: 'The stone mask that bites liars’ hands.' },
  story: {
    it: 'Un grande disco di marmo con il volto di una divinità fluviale, probabilmente un antico tombino del I secolo. È nel portico della chiesa di Santa Maria in Cosmedin. Secondo la leggenda medievale, chi mette la mano nella bocca e mente se la vede staccare.',
    en: 'A large marble disc with the face of a river god, probably an ancient drain cover from the 1st century. It stands in the portico of Santa Maria in Cosmedin. Medieval legend says that if you lie with your hand in its mouth, it will be bitten off.'
  },
  facts: [
    { it: 'La scena di “Vacanze romane” in cui Gregory Peck finge di perdere la mano non era nel copione: la reazione di Audrey Hepburn è autentica.', en: 'In “Roman Holiday” Gregory Peck’s fake lost hand was improvised: Audrey Hepburn’s scream is genuine.' },
    { it: 'Dentro la chiesa sono conservate reliquie attribuite a San Valentino.', en: 'Inside the church are relics attributed to St Valentine.' },
  ],
  tips: { it: 'Coda breve la mattina presto. Di fronte ci sono due templi romani ben conservati.', en: 'Short queue early morning. Opposite are two well-preserved Roman temples.' },
  info: { it: 'Bus 170, 81 · Metro B Circo Massimo (10 min)', en: 'Bus 170, 81 · Metro B Circo Massimo (10 min)' },
},
{
  id: 'circo', cat: 'ancient', lat: 41.8861, lng: 12.4851, mins: 20, wiki: { it: 'Circo Massimo', en: 'Circus Maximus' },
  name: { it: 'Circo Massimo', en: 'Circus Maximus' },
  short: { it: 'Lo stadio delle corse delle bighe, per 250.000 persone.', en: 'The chariot-racing stadium for 250,000 people.' },
  story: {
    it: 'Lungo circa 600 metri, era il più grande luogo di spettacolo dell’antichità. Le corse delle bighe appassionavano i romani come oggi il calcio, con quattro squadre: Bianchi, Rossi, Verdi e Azzurri. Oggi è un grande prato usato per concerti ed eventi.',
    en: 'About 600 metres long, it was the largest entertainment venue of antiquity. Chariot races thrilled Romans like football today, with four teams: Whites, Reds, Greens and Blues. Today it is a huge lawn used for concerts and events.'
  },
  facts: [
    { it: 'Alcuni aurighi diventavano ricchissimi: Gaio Appuleio Diocle vinse oltre 1.400 gare.', en: 'Some charioteers became fabulously rich: Gaius Appuleius Diocles won over 1,400 races.' },
    { it: 'Con l’esperienza in realtà aumentata “Circo Maximo Experience” lo vedi com’era.', en: 'The augmented-reality “Circo Maximo Experience” shows it as it was.' },
  ],
  tips: { it: 'Ottimo per una pausa e per guardare le rovine del Palatino dal basso.', en: 'Great for a break while looking up at the Palatine ruins.' },
  info: { it: 'Metro B Circo Massimo', en: 'Metro B Circo Massimo' },
},
{
  id: 'caracalla', cat: 'ancient', lat: 41.8790, lng: 12.4924, mins: 75, wiki: { it: 'Terme di Caracalla', en: 'Baths of Caracalla' },
  name: { it: 'Terme di Caracalla', en: 'Baths of Caracalla' },
  short: { it: 'Una spa imperiale per 1.600 persone alla volta.', en: 'An imperial spa for 1,600 people at a time.' },
  story: {
    it: 'Inaugurate nel 216 d.C., erano un enorme centro benessere con piscine calde, tiepide e fredde, palestre, biblioteche e giardini. Le mura alte oltre 30 metri danno l’idea della loro grandiosità. D’estate ospitano la stagione lirica all’aperto del Teatro dell’Opera.',
    en: 'Opened in 216 AD, they were a vast wellness centre with hot, warm and cold pools, gyms, libraries and gardens. Walls over 30 metres high still show their grandeur. In summer they host the Rome Opera’s open-air season.'
  },
  facts: [
    { it: 'Sotto le terme c’erano chilometri di gallerie dove gli schiavi alimentavano i forni giorno e notte.', en: 'Below were kilometres of tunnels where slaves fed the furnaces day and night.' },
    { it: 'Nel 1990 qui si tenne il primo concerto dei Tre Tenori.', en: 'In 1990 the first Three Tenors concert was held here.' },
  ],
  tips: { it: 'Di solito poco affollate: perfette se ami la Roma antica ma odi le code.', en: 'Usually uncrowded: perfect if you love ancient Rome but hate queues.' },
  info: { it: 'Metro B Circo Massimo (10 min)', en: 'Metro B Circo Massimo (10 min)' },
},
{
  id: 'borghese', cat: 'museum', lat: 41.9142, lng: 12.4922, mins: 120, wiki: { it: 'Galleria Borghese', en: 'Galleria Borghese' },
  name: { it: 'Villa e Galleria Borghese', en: 'Villa & Galleria Borghese' },
  short: { it: 'Bernini, Caravaggio e Canova in un parco meraviglioso.', en: 'Bernini, Caravaggio and Canova in a wonderful park.' },
  story: {
    it: 'Il cardinale Scipione Borghese, nipote di papa Paolo V, creò nel Seicento una villa con una collezione d’arte straordinaria. Nella Galleria trovi Apollo e Dafne e il Ratto di Proserpina di Bernini, sei Caravaggio e la Paolina Borghese di Canova. Il parco intorno è il polmone verde del centro, con il laghetto e il Pincio.',
    en: 'In the 1600s Cardinal Scipione Borghese, nephew of Pope Paul V, created a villa with an extraordinary art collection. The Gallery holds Bernini’s Apollo and Daphne and Rape of Proserpina, six Caravaggios and Canova’s Pauline Bonaparte. The surrounding park is central Rome’s green lung, with a boating lake and the Pincio.'
  },
  facts: [
    { it: 'Nel Ratto di Proserpina le dita di Plutone sembrano affondare nella coscia di marmo come fosse carne vera.', en: 'In the Rape of Proserpina, Pluto’s fingers seem to sink into the marble thigh as if it were real flesh.' },
    { it: 'Nel parco puoi noleggiare biciclette, risciò o barchette sul laghetto del Tempio di Esculapio.', en: 'In the park you can rent bikes, rickshaws or rowing boats on the lake by the Temple of Asclepius.' },
  ],
  tips: { it: 'Galleria solo su prenotazione, turni di 2 ore. Chiusa il lunedì.', en: 'Gallery by reservation only, 2-hour slots. Closed on Mondays.' },
  info: { it: 'Metro A Spagna o Flaminio · bus 910', en: 'Metro A Spagna or Flaminio · bus 910' },
},
{
  id: 'popolo', cat: 'square', lat: 41.9107, lng: 12.4763, mins: 30, wiki: { it: 'Piazza del Popolo', en: 'Piazza del Popolo' },
  name: { it: 'Piazza del Popolo e Pincio', en: 'Piazza del Popolo & Pincio' },
  short: { it: 'La porta nord di Roma e la terrazza del tramonto.', en: 'Rome’s northern gateway and its sunset terrace.' },
  story: {
    it: 'Per secoli chi arrivava da nord entrava a Roma da qui. Al centro un obelisco egizio di oltre 3.000 anni portato da Augusto. Le due chiese “gemelle” incorniciano l’inizio di Via del Corso. Nella chiesa di Santa Maria del Popolo ci sono due Caravaggio, visibili gratuitamente.',
    en: 'For centuries travellers from the north entered Rome here. At its centre stands a 3,000-year-old Egyptian obelisk brought by Augustus. Two “twin” churches frame the start of Via del Corso. Santa Maria del Popolo holds two Caravaggios you can see for free.'
  },
  facts: [
    { it: 'Le chiese gemelle non sono gemelle: una ha la cupola ovale e l’altra circolare, per adattarsi a lotti diversi.', en: 'The twin churches are not twins: one has an oval dome and the other a round one, to fit different plots.' },
    { it: 'Secondo la leggenda la chiesa del Popolo fu costruita per scacciare il fantasma di Nerone, sepolto lì vicino.', en: 'Legend says Santa Maria del Popolo was built to drive away Nero’s ghost, buried nearby.' },
  ],
  tips: { it: 'Sali al Pincio per il tramonto sopra la cupola di San Pietro.', en: 'Climb to the Pincio for sunset over St Peter’s dome.' },
  info: { it: 'Metro A Flaminio', en: 'Metro A Flaminio' },
},
{
  id: 'campo', cat: 'square', lat: 41.8956, lng: 12.4722, mins: 30, wiki: { it: 'Campo de\' Fiori', en: 'Campo de\' Fiori' },
  name: { it: 'Campo de’ Fiori', en: 'Campo de’ Fiori' },
  short: { it: 'Mercato di giorno, movida di sera.', en: 'Market by day, nightlife by night.' },
  story: {
    it: 'Ogni mattina (tranne la domenica) c’è il mercato di frutta, fiori e spezie. Al centro la statua scura di Giordano Bruno, il filosofo bruciato qui come eretico nel 1600: guarda verso il Vaticano. A pochi passi, Piazza Farnese con il palazzo dell’ambasciata di Francia.',
    en: 'Every morning except Sunday there is a market of fruit, flowers and spices. In the middle stands the dark statue of Giordano Bruno, the philosopher burned here as a heretic in 1600: he faces the Vatican. Nearby is Piazza Farnese with the French Embassy palace.'
  },
  facts: [
    { it: 'È una delle poche piazze storiche di Roma senza una chiesa.', en: 'It is one of the few historic squares in Rome without a church.' },
    { it: 'Nella vicina Largo Argentina, dove fu ucciso Giulio Cesare, vive una colonia di gatti protetti.', en: 'At nearby Largo Argentina, where Julius Caesar was killed, lives a protected colony of cats.' },
  ],
  tips: { it: 'Prendi la pizza bianca calda dal Forno Campo de’ Fiori.', en: 'Grab hot pizza bianca from the Forno Campo de’ Fiori bakery.' },
  info: { it: 'Tram 8 / bus 40, 64 (Largo Argentina)', en: 'Tram 8 / bus 40, 64 (Largo Argentina)' },
},
{
  id: 'ghetto', cat: 'hood', lat: 41.8925, lng: 12.4778, mins: 60, wiki: { it: 'Ghetto di Roma', en: 'Roman Ghetto' },
  name: { it: 'Ghetto Ebraico', en: 'Jewish Ghetto' },
  short: { it: 'La comunità ebraica più antica d’Europa e i carciofi alla giudia.', en: 'Europe’s oldest Jewish community and fried artichokes.' },
  story: {
    it: 'Gli ebrei vivono a Roma dal II secolo a.C. Nel 1555 papa Paolo IV li chiuse in un ghetto recintato, abolito solo nel 1870. Oggi è un quartiere vivace con la Grande Sinagoga, il Portico d’Ottavia e ottimi ristoranti di cucina giudaico-romanesca.',
    en: 'Jews have lived in Rome since the 2nd century BC. In 1555 Pope Paul IV confined them to a walled ghetto, abolished only in 1870. Today it is a lively area with the Great Synagogue, the Portico of Octavia and excellent Roman-Jewish restaurants.'
  },
  facts: [
    { it: 'Le “pietre d’inciampo” dorate davanti alle case ricordano i deportati del 16 ottobre 1943.', en: 'The small brass “stumbling stones” in front of homes remember those deported on 16 October 1943.' },
    { it: 'La Fontana delle Tartarughe in Piazza Mattei è uno dei gioielli nascosti di Roma.', en: 'The Turtle Fountain in Piazza Mattei is one of Rome’s hidden gems.' },
  ],
  tips: { it: 'Assaggia il carciofo alla giudia e la crostata di ricotta e visciole del Boccione.', en: 'Try carciofo alla giudia and the ricotta-and-sour-cherry tart from Boccione bakery.' },
  info: { it: 'Tram 8 (Arenula) · bus 40, 64', en: 'Tram 8 (Arenula) · bus 40, 64' },
},
{
  id: 'aventino', cat: 'view', lat: 41.8834, lng: 12.4790, mins: 45, wiki: { it: 'Aventino', en: 'Aventine Hill' },
  name: { it: 'Aventino: Giardino degli Aranci e buco della serratura', en: 'Aventine: Orange Garden & Keyhole' },
  short: { it: 'Il colle segreto con la vista più magica di Roma.', en: 'The secret hill with Rome’s most magical view.' },
  story: {
    it: 'Il più tranquillo dei sette colli. Il Giardino degli Aranci offre un panorama sul Tevere e sulla cupola di San Pietro. Poco più avanti, in Piazza dei Cavalieri di Malta, guardando dal buco della serratura del portone si vede la cupola di San Pietro perfettamente incorniciata da un viale di siepi.',
    en: 'The quietest of the seven hills. The Orange Garden looks over the Tiber and St Peter’s dome. A little further, in Piazza dei Cavalieri di Malta, peering through the keyhole of a gate you see St Peter’s dome perfectly framed by a hedge-lined avenue.'
  },
  facts: [
    { it: 'Dal buco della serratura vedi tre Stati in un colpo: Ordine di Malta, Italia e Vaticano.', en: 'Through the keyhole you see three states at once: the Order of Malta, Italy and the Vatican.' },
    { it: 'Gli aranci del giardino ricordano quello piantato, si dice, da San Domenico nel vicino convento di Santa Sabina.', en: 'The orange trees recall one said to have been planted by St Dominic in the nearby convent of Santa Sabina.' },
  ],
  tips: { it: 'Vai al tramonto. Al buco della serratura spesso c’è fila: ne vale la pena.', en: 'Go at sunset. There is often a queue at the keyhole: it’s worth it.' },
  info: { it: 'Metro B Circo Massimo (15 min a piedi)', en: 'Metro B Circo Massimo (15 min walk)' },
},
{
  id: 'smaggiore', cat: 'church', lat: 41.8976, lng: 12.4984, mins: 40, wiki: { it: 'Basilica di Santa Maria Maggiore', en: 'Santa Maria Maggiore' },
  name: { it: 'Santa Maria Maggiore', en: 'Santa Maria Maggiore' },
  short: { it: 'Mosaici del V secolo e il soffitto con il primo oro d’America.', en: '5th-century mosaics and a ceiling gilded with America’s first gold.' },
  story: {
    it: 'Una delle quattro basiliche papali. Secondo la tradizione fu costruita dove nevicò miracolosamente il 5 agosto del 358. I mosaici della navata sono del V secolo. Il soffitto a cassettoni sarebbe dorato con il primo oro portato dalle Americhe, donato dai re di Spagna. Qui è sepolto Gian Lorenzo Bernini e, dal 2025, papa Francesco.',
    en: 'One of the four papal basilicas. Tradition says it was built where snow miraculously fell on 5 August 358. The nave mosaics date from the 5th century. The coffered ceiling is said to be gilded with the first gold brought from the Americas, a gift from the Spanish monarchs. Bernini is buried here, and since 2025 Pope Francis too.'
  },
  facts: [
    { it: 'Ogni 5 agosto, durante la messa, migliaia di petali bianchi cadono dal soffitto per ricordare la nevicata.', en: 'Every 5 August, white petals fall from the ceiling during Mass to recall the miraculous snow.' },
    { it: 'Il suo campanile romanico, di 75 metri, è il più alto di Roma.', en: 'Its 75-metre Romanesque bell tower is the tallest in Rome.' },
  ],
  tips: { it: 'Vicina alla stazione Termini: ottima tappa all’arrivo o alla partenza.', en: 'Close to Termini station: a good stop on arrival or departure.' },
  info: { it: 'Metro A/B Termini (5 min) · Metro A Vittorio Emanuele', en: 'Metro A/B Termini (5 min) · Metro A Vittorio Emanuele' },
},
{
  id: 'laterano', cat: 'church', lat: 41.8859, lng: 12.5057, mins: 45, wiki: { it: 'Basilica di San Giovanni in Laterano', en: 'Archbasilica of Saint John Lateran' },
  name: { it: 'San Giovanni in Laterano e Scala Santa', en: 'St John Lateran & Holy Stairs' },
  short: { it: 'La cattedrale di Roma, “madre di tutte le chiese”.', en: 'Rome’s cathedral, “mother of all churches”.' },
  story: {
    it: 'Non San Pietro, ma questa è la cattedrale del Papa come vescovo di Roma. Fondata da Costantino nel IV secolo, ha una facciata con 15 statue giganti visibili da lontano. Di fronte, la Scala Santa: secondo la tradizione sono i 28 gradini del palazzo di Ponzio Pilato saliti da Gesù, che i pellegrini salgono in ginocchio.',
    en: 'Not St Peter’s: this is the Pope’s cathedral as Bishop of Rome. Founded by Constantine in the 4th century, its façade has 15 giant statues visible from afar. Opposite are the Holy Stairs: by tradition the 28 steps of Pontius Pilate’s palace climbed by Jesus, which pilgrims ascend on their knees.'
  },
  facts: [
    { it: 'Davanti c’è l’obelisco più alto di Roma (oltre 31 metri), proveniente da Karnak.', en: 'In front stands Rome’s tallest obelisk (over 31 metres), from Karnak in Egypt.' },
    { it: 'Il 1° maggio la piazza ospita il grande concerto gratuito della Festa dei Lavoratori.', en: 'On 1 May the square hosts a huge free Labour Day concert.' },
  ],
  tips: { it: 'Combina con Santa Croce in Gerusalemme e il quartiere San Giovanni per mangiare.', en: 'Combine with Santa Croce in Gerusalemme and the San Giovanni area for food.' },
  info: { it: 'Metro A / C San Giovanni', en: 'Metro A / C San Giovanni' },
},
{
  id: 'vincoli', cat: 'church', lat: 41.8937, lng: 12.4930, mins: 20, wiki: { it: 'Basilica di San Pietro in Vincoli', en: 'San Pietro in Vincoli' },
  name: { it: 'San Pietro in Vincoli (Mosè)', en: 'San Pietro in Vincoli (Moses)' },
  short: { it: 'Il Mosè di Michelangelo e le catene di San Pietro.', en: 'Michelangelo’s Moses and St Peter’s chains.' },
  story: {
    it: 'Piccola basilica che custodisce le catene che, secondo la tradizione, legarono San Pietro in prigione. Ma tutti vengono per il Mosè di Michelangelo, parte della tomba di papa Giulio II: uno sguardo così intenso che, si racconta, lo scultore colpì il ginocchio con il martello gridando “Perché non parli?”.',
    en: 'A small basilica housing the chains that, by tradition, bound St Peter in prison. But everyone comes for Michelangelo’s Moses, part of Pope Julius II’s tomb: so lifelike that the sculptor allegedly struck its knee with his hammer shouting “Why don’t you speak?”.'
  },
  facts: [
    { it: 'Mosè ha due “corna” in testa: nasce da una traduzione latina della Bibbia che confondeva “raggi di luce” con “corna”.', en: 'Moses has two “horns”: from a Latin Bible translation that confused “rays of light” with “horns”.' },
  ],
  tips: { it: 'Ingresso gratuito; si trova a 10 minuti dal Colosseo.', en: 'Free entry; 10 minutes from the Colosseum.' },
  info: { it: 'Metro B Cavour', en: 'Metro B Cavour' },
},
{
  id: 'clemente', cat: 'church', lat: 41.8893, lng: 12.4976, mins: 45, wiki: { it: 'Basilica di San Clemente', en: 'Basilica of San Clemente' },
  name: { it: 'Basilica di San Clemente', en: 'Basilica of San Clemente' },
  short: { it: 'Tre livelli di storia: una chiesa sopra una chiesa sopra un tempio.', en: 'Three layers of history: a church on a church on a temple.' },
  story: {
    it: 'In superficie una chiesa del XII secolo con splendidi mosaici. Scendendo trovi una basilica del IV secolo con affreschi, e più giù ancora un tempio del dio Mitra e case romane del I secolo, dove si sente scorrere un fiume sotterraneo.',
    en: 'At street level is a 12th-century church with splendid mosaics. Below lies a 4th-century basilica with frescoes, and further down a temple of the god Mithras and 1st-century Roman houses, where you can hear an underground stream.'
  },
  facts: [
    { it: 'Un affresco sotterraneo contiene una delle prime frasi scritte in volgare italiano: “Fili de le pute, traite!”.', en: 'An underground fresco contains one of the earliest written phrases in vernacular Italian, a rather rude one.' },
  ],
  tips: { it: 'Gli scavi sotterranei sono a pagamento, la chiesa superiore è gratuita.', en: 'The underground excavations are paid; the upper church is free.' },
  info: { it: 'Metro B Colosseo (5 min)', en: 'Metro B Colosseo (5 min)' },
},
{
  id: 'appia', cat: 'ancient', lat: 41.8590, lng: 12.5106, mins: 180, wiki: { it: 'Via Appia Antica', en: 'Appian Way' },
  name: { it: 'Via Appia Antica e Catacombe', en: 'Appian Way & Catacombs' },
  short: { it: 'La “regina delle strade” e i cimiteri sotterranei cristiani.', en: 'The “queen of roads” and underground Christian cemeteries.' },
  story: {
    it: 'Costruita nel 312 a.C., collegava Roma a Brindisi. Il tratto vicino alla città è un parco con basolato originale, sepolcri, pini marittimi e acquedotti. Lungo la strada si visitano le catacombe di San Callisto e San Sebastiano, chilometri di gallerie dove i primi cristiani seppellivano i loro morti.',
    en: 'Built in 312 BC, it linked Rome to Brindisi. The stretch near the city is a park with original paving stones, tombs, umbrella pines and aqueducts. Along it you can visit the catacombs of St Callixtus and St Sebastian, kilometres of tunnels where early Christians buried their dead.'
  },
  facts: [
    { it: 'Dopo la rivolta di Spartaco, 6.000 schiavi furono crocifissi lungo la via Appia.', en: 'After Spartacus’ revolt, 6,000 slaves were crucified along the Appian Way.' },
    { it: 'Le catacombe di San Callisto hanno circa 20 km di gallerie su quattro livelli.', en: 'The St Callixtus catacombs have about 20 km of tunnels on four levels.' },
  ],
  tips: { it: 'Noleggia una bici: la domenica il tratto principale è chiuso al traffico.', en: 'Rent a bike: on Sundays the main stretch is closed to traffic.' },
  info: { it: 'Bus 118 da Circo Massimo · bus 218 da San Giovanni', en: 'Bus 118 from Circo Massimo · bus 218 from San Giovanni' },
},
{
  id: 'gianicolo', cat: 'view', lat: 41.8913, lng: 12.4613, mins: 40, wiki: { it: 'Gianicolo', en: 'Janiculum' },
  name: { it: 'Gianicolo', en: 'Janiculum Hill' },
  short: { it: 'La terrazza più bella su tutta Roma.', en: 'The finest terrace over all of Rome.' },
  story: {
    it: 'Non è uno dei sette colli classici, ma offre il panorama più completo del centro storico. Qui Garibaldi difese la Repubblica Romana nel 1849: busti di patrioti fiancheggiano la passeggiata. Lungo la salita c’è il Fontanone dell’Acqua Paola e il Tempietto del Bramante.',
    en: 'Not one of the classical seven hills, but it offers the most complete view of the historic centre. Garibaldi defended the Roman Republic here in 1849: busts of patriots line the promenade. On the way up are the Acqua Paola fountain and Bramante’s Tempietto.'
  },
  facts: [
    { it: 'Ogni giorno a mezzogiorno spara un colpo di cannone a salve, dal 1847, per sincronizzare le campane della città.', en: 'Every day at noon a cannon fires a blank shot, a tradition since 1847 to synchronise the city’s church bells.' },
  ],
  tips: { it: 'Arriva per le 12 per il cannone o al tramonto. Salita da Trastevere in 15 minuti.', en: 'Arrive by noon for the cannon or at sunset. A 15-minute climb from Trastevere.' },
  info: { it: 'Bus 115 · a piedi da Trastevere', en: 'Bus 115 · walk up from Trastevere' },
},
{
  id: 'piramide', cat: 'ancient', lat: 41.8765, lng: 12.4808, mins: 30, wiki: { it: 'Piramide Cestia', en: 'Pyramid of Cestius' },
  name: { it: 'Piramide Cestia e Cimitero Acattolico', en: 'Pyramid of Cestius & Protestant Cemetery' },
  short: { it: 'Una piramide egizia… costruita da un romano.', en: 'An Egyptian pyramid… built by a Roman.' },
  story: {
    it: 'Tomba del magistrato Gaio Cestio, costruita intorno al 12 a.C. quando a Roma andava di moda tutto ciò che era egizio. Alta 36 metri, fu inglobata nelle Mura Aureliane. Accanto, il romantico Cimitero Acattolico dove riposano i poeti Keats e Shelley, abitato da gatti.',
    en: 'The tomb of magistrate Gaius Cestius, built around 12 BC when all things Egyptian were fashionable in Rome. 36 metres tall, it was built into the Aurelian Walls. Next door is the romantic Protestant Cemetery, resting place of Keats and Shelley, and home to many cats.'
  },
  facts: [
    { it: 'Un’iscrizione dice che fu costruita in soli 330 giorni, come voleva il testamento.', en: 'An inscription says it was built in just 330 days, as the will required.' },
  ],
  tips: { it: 'Combina con Testaccio per pranzo.', en: 'Combine with Testaccio for lunch.' },
  info: { it: 'Metro B Piramide', en: 'Metro B Piramide' },
},
{
  id: 'testaccio', cat: 'hood', lat: 41.8770, lng: 12.4750, mins: 90, wiki: { it: 'Testaccio', en: 'Testaccio' },
  name: { it: 'Testaccio', en: 'Testaccio' },
  short: { it: 'Il quartiere del cibo romano, costruito su una collina di cocci.', en: 'Rome’s food district, built around a hill of broken pots.' },
  story: {
    it: 'Il Monte dei Cocci è una collina artificiale alta 35 metri fatta di circa 53 milioni di anfore romane d’olio rotte. Qui c’era il mattatoio della città: per questo nacquero piatti come la coda alla vaccinara e la pajata. Oggi il Mercato di Testaccio è perfetto per lo street food.',
    en: 'Monte Testaccio is a 35-metre artificial hill made of some 53 million broken Roman olive-oil amphorae. The city slaughterhouse was here, which gave birth to dishes like oxtail stew and pajata. Today the Testaccio Market is perfect for street food.'
  },
  facts: [
    { it: 'Si dice che il trapizzino, tasca di pizza ripiena, sia nato qui nel 2008.', en: 'The trapizzino, a stuffed pizza pocket, was born here in 2008.' },
  ],
  tips: { it: 'Mercato aperto dal lunedì al sabato, ideale a pranzo.', en: 'Market open Monday to Saturday, ideal for lunch.' },
  info: { it: 'Metro B Piramide · tram 3, 8', en: 'Metro B Piramide · tram 3, 8' },
},
{
  id: 'monti', cat: 'hood', lat: 41.8955, lng: 12.4930, mins: 60, wiki: { it: 'Rione Monti', en: 'Monti (rione of Rome)' },
  name: { it: 'Rione Monti', en: 'Monti' },
  short: { it: 'Il primo quartiere di Roma, oggi bohémien.', en: 'Rome’s first neighbourhood, now bohemian.' },
  story: {
    it: 'Nell’antichità era la Suburra, il quartiere popolare e malfamato dove nacque Giulio Cesare. Oggi è pieno di botteghe vintage, artigiani, enoteche e piccoli ristoranti. La piazza della Madonna dei Monti con la sua fontana è il ritrovo serale dei romani.',
    en: 'In ancient times this was the Subura, the crowded, notorious district where Julius Caesar was born. Today it’s full of vintage shops, artisans, wine bars and small restaurants. Piazza della Madonna dei Monti and its fountain is where locals gather in the evening.'
  },
  facts: [
    { it: 'Un muro alto 33 metri separava i Fori Imperiali dalla Suburra per proteggerli dagli incendi.', en: 'A 33-metre wall separated the Imperial Forums from the Subura to protect them from fires.' },
  ],
  tips: { it: 'Aperitivo serale in piazza dopo una giornata al Colosseo.', en: 'Evening aperitivo in the square after a day at the Colosseum.' },
  info: { it: 'Metro B Cavour', en: 'Metro B Cavour' },
},
{
  id: 'ostia', cat: 'trip', lat: 41.7556, lng: 12.2918, mins: 240, wiki: { it: 'Ostia antica', en: 'Ostia Antica' },
  name: { it: 'Ostia Antica', en: 'Ostia Antica' },
  short: { it: 'Una “Pompei” vicino Roma, senza folla.', en: 'A “Pompeii” near Rome, without the crowds.' },
  story: {
    it: 'Il porto dell’antica Roma, dove arrivavano grano e merci da tutto il Mediterraneo. Abbandonata e ricoperta dalla sabbia, conserva strade, case a più piani, terme, un teatro ancora usato d’estate, taverne con il bancone e perfino latrine pubbliche.',
    en: 'Ancient Rome’s port, where grain and goods arrived from all over the Mediterranean. Abandoned and covered by sand, it preserves streets, multi-storey houses, baths, a theatre still used in summer, taverns with their counters and even public latrines.'
  },
  facts: [
    { it: 'Nelle latrine pubbliche ci si sedeva uno accanto all’altro, chiacchierando: senza porte.', en: 'In the public latrines people sat side by side and chatted, with no doors.' },
    { it: 'Nel Piazzale delle Corporazioni i mosaici sono le “insegne” delle compagnie di navigazione.', en: 'In the Square of the Guilds, floor mosaics are the “logos” of shipping companies.' },
  ],
  tips: { it: 'Treno Roma–Lido da Piramide (biglietto urbano BIT), 30 minuti. Porta acqua e cappello.', en: 'Roma–Lido train from Piramide (standard BIT ticket), 30 minutes. Bring water and a hat.' },
  info: { it: 'Treno da Porta S. Paolo (Metro B Piramide)', en: 'Train from Porta S. Paolo (Metro B Piramide)' },
},
{
  id: 'tivoli', cat: 'trip', lat: 41.9629, lng: 12.7966, mins: 300, wiki: { it: 'Villa d\'Este (Tivoli)', en: 'Villa d\'Este' },
  name: { it: 'Tivoli: Villa d’Este e Villa Adriana', en: 'Tivoli: Villa d’Este & Hadrian’s Villa' },
  short: { it: 'Cinquecento fontane e la villa-città di un imperatore.', en: 'Five hundred fountains and an emperor’s city-sized villa.' },
  story: {
    it: 'Villa d’Este è un giardino rinascimentale con centinaia di fontane, giochi d’acqua e la Fontana dell’Organo che suona musica con la forza dell’acqua. A pochi chilometri, Villa Adriana: la residenza dell’imperatore Adriano, grande come una piccola città, con piscine, teatri e copie di monumenti visti nei suoi viaggi. Entrambe Patrimonio UNESCO.',
    en: 'Villa d’Este is a Renaissance garden with hundreds of fountains, water features and the Organ Fountain that plays music by water power. A few kilometres away, Hadrian’s Villa: the emperor’s residence, as big as a small town, with pools, theatres and copies of monuments he saw on his travels. Both are UNESCO sites.'
  },
  facts: [
    { it: 'La Fontana dell’Organo suona ogni due ore circa: controlla gli orari all’ingresso.', en: 'The Organ Fountain plays roughly every two hours: check times at the entrance.' },
  ],
  tips: { it: 'Treno regionale da Tiburtina (circa 1 ora) o bus Cotral da Ponte Mammolo.', en: 'Regional train from Tiburtina (about 1 hour) or Cotral bus from Ponte Mammolo.' },
  info: { it: 'Gita di mezza giornata o giornata intera', en: 'Half-day or full-day trip' },
},
];

// Itinerari consigliati per durata del soggiorno.
const ITINERARIES = [
  { days: 1, title: { it: 'Roma in un giorno', en: 'Rome in one day' },
    intro: { it: 'Le icone assolute, a piedi, da mattina a sera.', en: 'The absolute icons, on foot, from morning to night.' },
    plan: [
      { title: { it: 'Antica e barocca', en: 'Ancient and Baroque' }, stops: ['colosseo','foro','campidoglio','pantheon','navona','trevi','spagna'] },
    ] },
  { days: 2, title: { it: 'Due giorni classici', en: 'Two classic days' },
    intro: { it: 'Un giorno per Roma antica e il barocco, uno per il Vaticano e Trastevere.', en: 'One day for ancient and Baroque Rome, one for the Vatican and Trastevere.' },
    plan: [
      { title: { it: 'Imperi e fontane', en: 'Empires and fountains' }, stops: ['colosseo','foro','palatino','campidoglio','pantheon','trevi','spagna'] },
      { title: { it: 'Vaticano e Trastevere', en: 'Vatican and Trastevere' }, stops: ['musei-vaticani','sanpietro','castel','navona','campo','trastevere'] },
    ] },
  { days: 3, title: { it: 'Tre giorni completi', en: 'Three full days' },
    intro: { it: 'Aggiungi panorami, arte e i quartieri più veri.', en: 'Add viewpoints, art and the most authentic neighbourhoods.' },
    plan: [
      { title: { it: 'Roma antica', en: 'Ancient Rome' }, stops: ['colosseo','palatino','foro','vittoriano','campidoglio','monti'] },
      { title: { it: 'Vaticano e lungotevere', en: 'Vatican and riverside' }, stops: ['sanpietro','musei-vaticani','castel','navona','pantheon','trevi'] },
      { title: { it: 'Arte, parchi e Trastevere', en: 'Art, parks and Trastevere' }, stops: ['borghese','popolo','spagna','ghetto','trastevere','gianicolo'] },
    ] },
  { days: 4, title: { it: 'Quattro giorni da intenditore', en: 'Four days like a connoisseur' },
    intro: { it: 'I grandi classici più chiese segrete e il colle Aventino.', en: 'The great classics plus hidden churches and the Aventine Hill.' },
    plan: [
      { title: { it: 'Roma antica', en: 'Ancient Rome' }, stops: ['colosseo','palatino','foro','campidoglio','vittoriano'] },
      { title: { it: 'Vaticano', en: 'Vatican' }, stops: ['musei-vaticani','sanpietro','castel','navona','campo'] },
      { title: { it: 'Centro barocco e Borghese', en: 'Baroque centre and Borghese' }, stops: ['borghese','popolo','spagna','trevi','pantheon','ghetto'] },
      { title: { it: 'Roma segreta', en: 'Secret Rome' }, stops: ['vincoli','clemente','laterano','circo','bocca','aventino','trastevere'] },
    ] },
  { days: 5, title: { it: 'Cinque giorni con gita', en: 'Five days with a day trip' },
    intro: { it: 'Tutta Roma con calma, più Via Appia e Ostia Antica.', en: 'All of Rome at a relaxed pace, plus the Appian Way and Ostia Antica.' },
    plan: [
      { title: { it: 'Roma antica', en: 'Ancient Rome' }, stops: ['colosseo','palatino','foro','campidoglio','monti'] },
      { title: { it: 'Vaticano', en: 'Vatican' }, stops: ['musei-vaticani','sanpietro','castel','gianicolo','trastevere'] },
      { title: { it: 'Barocco e Borghese', en: 'Baroque and Borghese' }, stops: ['borghese','popolo','spagna','trevi','pantheon','navona'] },
      { title: { it: 'Appia e Caracalla', en: 'Appian Way and Caracalla' }, stops: ['laterano','caracalla','appia','circo','bocca','aventino'] },
      { title: { it: 'Ostia Antica e Testaccio', en: 'Ostia Antica and Testaccio' }, stops: ['piramide','ostia','testaccio'] },
    ] },
  { days: 6, title: { it: 'Sei giorni senza fretta', en: 'Six unhurried days' },
    intro: { it: 'Tutti i grandi classici con calma, chiese sotterranee e una giornata alle ville di Tivoli.', en: 'All the great classics at an easy pace, underground churches and a day at the villas of Tivoli.' },
    plan: [
      { title: { it: 'Roma antica e Monti', en: 'Ancient Rome and Monti' }, stops: ['colosseo','palatino','foro','campidoglio','vittoriano','monti'] },
      { title: { it: 'Vaticano e centro', en: 'Vatican and centre' }, stops: ['musei-vaticani','sanpietro','castel','navona','pantheon'] },
      { title: { it: 'Villa Borghese e Tridente', en: 'Villa Borghese and the Trident' }, stops: ['borghese','popolo','spagna','trevi'] },
      { title: { it: 'Basiliche e Via Appia', en: 'Basilicas and the Appian Way' }, stops: ['vincoli','clemente','laterano','caracalla','appia'] },
      { title: { it: 'Ghetto, Aventino e Trastevere', en: 'Ghetto, Aventine and Trastevere' }, stops: ['ghetto','bocca','circo','aventino','trastevere','gianicolo'] },
      { title: { it: 'Gita a Tivoli', en: 'Day trip to Tivoli' }, stops: ['tivoli'] },
    ] },
  { days: 7, title: { it: 'Una settimana da romano', en: 'A week like a Roman' },
    intro: { it: 'Sette giorni per vivere Roma: ogni quartiere, i sotterranei, l’Appia e il mare di Ostia Antica.', en: 'Seven days to live Rome: every neighbourhood, the underground, the Appian Way and Ostia Antica by the sea.' },
    plan: [
      { title: { it: 'Roma antica', en: 'Ancient Rome' }, stops: ['colosseo','palatino','foro','campidoglio','vittoriano'] },
      { title: { it: 'Vaticano e Trastevere', en: 'Vatican and Trastevere' }, stops: ['musei-vaticani','sanpietro','castel','gianicolo','trastevere'] },
      { title: { it: 'Centro barocco', en: 'Baroque centre' }, stops: ['pantheon','navona','campo','ghetto','trevi'] },
      { title: { it: 'Borghese, Spagna e Monti', en: 'Borghese, Spanish Steps and Monti' }, stops: ['borghese','popolo','spagna','monti'] },
      { title: { it: 'Basiliche e sotterranei', en: 'Basilicas and underground Rome' }, stops: ['smaggiore','vincoli','clemente','laterano'] },
      { title: { it: 'Appia e Aventino', en: 'Appian Way and Aventine' }, stops: ['caracalla','appia','circo','bocca','aventino'] },
      { title: { it: 'Ostia Antica e Testaccio', en: 'Ostia Antica and Testaccio' }, stops: ['piramide','ostia','testaccio'] },
    ] },
  { days: 0, night: true, title: { it: 'Roma by night', en: 'Rome by night' },
    intro: { it: 'Dal tramonto a notte fonda: monumenti illuminati, piazze senza folla e la vista più bella dal Gianicolo.', en: 'From sunset to late night: floodlit monuments, quiet squares and the best view from the Janiculum.' },
    plan: [
      { title: { it: 'Passeggiata serale', en: 'Evening walk' }, stops: ['colosseo','campidoglio','pantheon','navona','castel','trastevere','gianicolo'] },
    ] },
];

const METRO = [
  { line: 'A', color: '#f37021', route: { it: 'Battistini ↔ Anagnina', en: 'Battistini ↔ Anagnina' },
    key: { it: 'Ottaviano (Vaticano), Lepanto, Flaminio (Piazza del Popolo), Spagna, Barberini (Trevi), Termini, San Giovanni', en: 'Ottaviano (Vatican), Lepanto, Flaminio (Piazza del Popolo), Spagna, Barberini (Trevi), Termini, San Giovanni' } },
  { line: 'B', color: '#1f5fae', route: { it: 'Laurentina ↔ Rebibbia / Jonio', en: 'Laurentina ↔ Rebibbia / Jonio' },
    key: { it: 'Termini, Cavour (Monti), Colosseo, Circo Massimo, Piramide (Testaccio, treno per Ostia)', en: 'Termini, Cavour (Monti), Colosseo, Circo Massimo, Piramide (Testaccio, train to Ostia)' } },
  { line: 'C', color: '#3aa346', route: { it: 'Monte Compatri-Pantano ↔ Colosseo-Fori Imperiali', en: 'Monte Compatri-Pantano ↔ Colosseo-Fori Imperiali' },
    key: { it: 'San Giovanni, Porta Metronia, Colosseo-Fori Imperiali (stazioni-museo aperte a dicembre 2025)', en: 'San Giovanni, Porta Metronia, Colosseo-Fori Imperiali (museum-stations opened December 2025)' } },
];

const TRANSPORT = {
  tickets: [
    { name: 'BIT', price: '1,50 €', it: '100 minuti su bus e tram, una sola corsa in metro.', en: '100 minutes on buses and trams, one metro ride.' },
    { name: 'Roma 24h', price: '8,50 €', it: 'Corse illimitate per 24 ore dalla prima convalida.', en: 'Unlimited rides for 24 hours from first validation.' },
    { name: 'Roma 48h', price: '15,00 €', it: 'Corse illimitate per 48 ore.', en: 'Unlimited rides for 48 hours.' },
    { name: 'Roma 72h', price: '22,00 €', it: 'Corse illimitate per 72 ore.', en: 'Unlimited rides for 72 hours.' },
    { name: 'CIS', price: '29,00 €', it: 'Settimanale, 7 giorni.', en: 'Weekly pass, 7 days.' },
  ],
  tipsTitle: { it: 'Da sapere', en: 'Good to know' },
  tips: [
    { it: 'Puoi pagare con carta contactless o smartphone direttamente ai tornelli e sui mezzi (Tap&Go): vale come BIT.', en: 'Pay by contactless card or phone at the gates and on board (Tap&Go): it counts as a BIT ticket.' },
    { it: 'La metro funziona circa dalle 5:30 alle 23:30 (venerdì e sabato fino all’1:30). Di notte ci sono i bus notturni “n”.', en: 'The metro runs about 5:30am–11:30pm (to 1:30am Fri & Sat). At night use the “n” night buses.' },
    { it: 'Convalida sempre il biglietto cartaceo: i controlli sono frequenti e la multa è salata.', en: 'Always validate paper tickets: inspections are frequent and fines are steep.' },
    { it: 'Bus utili: 40 Express (Termini–Vaticano), 64 (stesso percorso, più fermate), tram 8 (Largo Argentina–Trastevere), 118 (Via Appia).', en: 'Useful lines: bus 40 Express (Termini–Vatican), 64 (same route, more stops), tram 8 (Largo Argentina–Trastevere), 118 (Appian Way).' },
    { it: 'Attenzione ai borseggiatori su metro A e bus 64.', en: 'Watch out for pickpockets on metro A and bus 64.' },
  ],
  airports: [
    { name: 'Fiumicino (FCO)', it: 'Leonardo Express per Termini (32 min, circa 14 €). Treno FL1 per Trastevere/Tiburtina (circa 8 €). Taxi a tariffa fissa per il centro: 55 €.', en: 'Leonardo Express to Termini (32 min, about €14). FL1 train to Trastevere/Tiburtina (about €8). Fixed-fare taxi to the centre: €55.' },
    { name: 'Ciampino (CIA)', it: 'Bus navetta per Termini (circa 40 min) o bus per Metro A Anagnina. Taxi a tariffa fissa per il centro: 40 €.', en: 'Shuttle bus to Termini (about 40 min) or bus to Metro A Anagnina. Fixed-fare taxi to the centre: €40.' },
  ],
  links: [
    { label: 'ATAC', url: 'https://www.atac.roma.it' },
    { label: 'Trenitalia', url: 'https://www.trenitalia.com' },
  ],
};

const FOOD = [
  { emoji: '🍝', name: 'Carbonara', it: 'Guanciale, uova, pecorino e pepe. Niente panna, mai!', en: 'Guanciale, egg, pecorino and pepper. Never cream!' },
  { emoji: '🧀', name: 'Cacio e pepe', it: 'Solo pecorino romano, pepe nero e acqua di cottura: semplice e difficilissima.', en: 'Just pecorino, black pepper and pasta water: simple and very hard to get right.' },
  { emoji: '🍅', name: 'Amatriciana', it: 'Guanciale, pomodoro e pecorino, nata ad Amatrice e adottata da Roma.', en: 'Guanciale, tomato and pecorino, born in Amatrice and adopted by Rome.' },
  { emoji: '🍙', name: 'Supplì', it: 'Crocchetta di riso al sugo con cuore di mozzarella filante (“al telefono”).', en: 'Fried rice ball in tomato sauce with stringy mozzarella inside (“telephone style”).' },
  { emoji: '🌼', name: 'Fiori di zucca', it: 'Fiori di zucchina fritti ripieni di mozzarella e alici.', en: 'Fried courgette flowers stuffed with mozzarella and anchovy.' },
  { emoji: '🥬', name: 'Carciofo alla giudia', it: 'Carciofo fritto intero, croccante come un fiore. Tipico del Ghetto.', en: 'Whole deep-fried artichoke, crunchy as a flower. A Jewish Ghetto classic.' },
  { emoji: '🍕', name: 'Pizza al taglio', it: 'Pizza in teglia venduta a peso: perfetta per un pranzo veloce.', en: 'Pan pizza sold by weight: perfect for a quick lunch.' },
  { emoji: '🥐', name: 'Maritozzo', it: 'Panino dolce ripieno di panna montata, per colazione.', en: 'Sweet bun filled with whipped cream, for breakfast.' },
  { emoji: '🍨', name: 'Gelato', it: 'Diffida dei gelati gonfi e colorati: quello buono è in vaschette coperte o ha colori naturali.', en: 'Avoid towering, bright gelato: the good stuff is in covered tubs or has natural colours.' },
];

const TIPS = [
  { emoji: '🚰', it: 'I “nasoni”, le fontanelle in ghisa, danno acqua potabile fresca gratis. Tappa il foro in basso e l’acqua esce dall’alto per bere.', en: 'The “nasoni”, cast-iron fountains, give free fresh drinking water. Block the bottom hole and water spouts up for drinking.' },
  { emoji: '👗', it: 'Nelle chiese spalle e ginocchia coperte. Porta un foulard leggero.', en: 'Cover shoulders and knees in churches. Carry a light scarf.' },
  { emoji: '☕', it: 'Il caffè al banco costa meno che al tavolo. Il cappuccino si beve solo la mattina (ma nessuno ti arresterà).', en: 'Coffee at the bar is cheaper than at a table. Cappuccino is a morning drink (but nobody will arrest you).' },
  { emoji: '🧾', it: 'Il “coperto” al ristorante è normale. La mancia non è obbligatoria: arrotondare va benissimo.', en: 'A cover charge (“coperto”) is normal. Tipping is optional: rounding up is fine.' },
  { emoji: '🏨', it: 'In hotel si paga una tassa di soggiorno comunale a persona per notte.', en: 'Hotels charge a city tourist tax per person per night.' },
  { emoji: '🆘', it: 'Numero unico di emergenza: 112.', en: 'Single emergency number: 112.' },
  { emoji: '🎟️', it: 'Prima domenica del mese: musei statali gratis (Colosseo incluso). Prenota comunque dove possibile.', en: 'First Sunday of the month: state museums are free (Colosseum included). Book where possible.' },
];

// Roma by night: consigli per la sera.
const NIGHT_TIPS = [
  { emoji: '✨', it: 'Il centro di sera è illuminato e si gira a piedi: Trevi, Pantheon e Navona sono più magici (e meno affollati) dopo le 22.', en: 'The centre is floodlit at night and easy to walk: Trevi, the Pantheon and Navona are more magical (and quieter) after 10pm.' },
  { emoji: '🍹', it: 'Aperitivo dalle 18:30 alle 21: Monti, Trastevere e Campo de’ Fiori sono i posti giusti.', en: 'Aperitivo runs from 6:30 to 9pm: Monti, Trastevere and Campo de’ Fiori are the places to go.' },
  { emoji: '🎶', it: 'Vita notturna: Trastevere e San Lorenzo per i locali, Testaccio per i club, Pigneto per un’atmosfera alternativa.', en: 'Nightlife: Trastevere and San Lorenzo for bars, Testaccio for clubs, Pigneto for an alternative vibe.' },
  { emoji: '🚌', it: 'Rientro: metro fino alle 23:30 (venerdì e sabato fino all’1:30), poi bus notturni “n” o taxi.', en: 'Getting back: the metro runs until 11:30pm (1:30am Fri & Sat), then night buses “n” or a taxi.' },
  { emoji: '👛', it: 'Il centro è sicuro ma affollato: attenzione al portafoglio e, di notte, evita le vie isolate intorno a Termini.', en: 'The centre is safe but crowded: mind your wallet and avoid quiet streets around Termini late at night.' },
  { emoji: '🏛️', it: 'In alcuni periodi Musei Vaticani e Colosseo aprono anche di sera: controlla i siti ufficiali e prenota.', en: 'At certain times of year the Vatican Museums and the Colosseum open in the evening: check the official sites and book.' },
];

// Taxi: consigli pratici.
const TAXI = [
  { emoji: '🚕', it: 'Usa solo i taxi bianchi ufficiali, con lo stemma di Roma Capitale e il numero di licenza sulla portiera. Rifiuta chi ti offre un passaggio in aeroporto o in stazione.', en: 'Only use official white taxis with the Roma Capitale crest and licence number on the door. Turn down anyone offering a ride at the airport or station.' },
  { emoji: '📞', it: 'Prendili ai posteggi (Termini, Piazza Venezia, Piazza di Spagna…) o chiamali: 06 0609, 06 3570, 06 6645, 06 4994.', en: 'Find them at taxi ranks (Termini, Piazza Venezia, Piazza di Spagna…) or call: +39 06 0609, 06 3570, 06 6645, 06 4994.' },
  { emoji: '📱', it: 'App: itTaxi, FreeNow, Uber (con Uber Taxi arrivano i taxi ufficiali) e ChiamaTaxi 060609 del Comune.', en: 'Apps: itTaxi, FreeNow, Uber (Uber Taxi sends official cabs) and the city’s ChiamaTaxi 060609.' },
  { emoji: '✈️', it: 'Tariffa fissa tra aeroporti e centro (dentro le Mura Aureliane): Fiumicino 55 €, Ciampino 40 €, bagagli e fino a 4 persone inclusi.', en: 'Fixed fares between the airports and the centre (inside the Aurelian Walls): Fiumicino €55, Ciampino €40, luggage and up to 4 people included.' },
  { emoji: '💳', it: 'Puoi pagare con carta: i taxi sono obbligati ad accettarla. Chiedi sempre la ricevuta.', en: 'You can pay by card: taxis must accept it. Always ask for a receipt.' },
];

// Dove mangiare: locali tipici e rinomati. type = categoria, try = piatto da provare, price = fascia.
const EAT_TYPES = {
  trattoria: { it: 'Trattoria', en: 'Trattoria', icon: '🍝' },
  pizza:     { it: 'Pizza', en: 'Pizza', icon: '🍕' },
  street:    { it: 'Cibo di strada', en: 'Street food', icon: '🥙' },
  gelato:    { it: 'Gelateria', en: 'Gelato', icon: '🍨' },
  coffee:    { it: 'Caffè', en: 'Coffee', icon: '☕' },
  sweets:    { it: 'Pasticceria', en: 'Pastry shop', icon: '🥐' },
  market:    { it: 'Mercato', en: 'Market', icon: '🧺' },
};
const EATS = [
  { id: 'roscioli', name: 'Roscioli Salumeria con Cucina', type: 'trattoria', try: 'Carbonara', price: '€€€', addr: 'Via dei Giubbonari 21', lat: 41.8937, lng: 12.4735 },
  { id: 'armando', name: 'Armando al Pantheon', type: 'trattoria', try: 'Cacio e pepe', price: '€€', addr: 'Salita de’ Crescenzi 31', lat: 41.8992, lng: 12.4757 },
  { id: 'enzo', name: 'Da Enzo al 29', type: 'trattoria', try: 'Amatriciana', price: '€€', addr: 'Via dei Vascellari 29', lat: 41.8880, lng: 12.4775 },
  { id: 'felice', name: 'Felice a Testaccio', type: 'trattoria', try: 'Cacio e pepe', price: '€€', addr: 'Via Mastro Giorgio 29', lat: 41.8786, lng: 12.4754 },
  { id: 'flavio', name: 'Flavio al Velavevodetto', type: 'trattoria', try: 'Polpette e carbonara', price: '€€', addr: 'Via di Monte Testaccio 97', lat: 41.8760, lng: 12.4760 },
  { id: 'checchino', name: 'Checchino dal 1887', type: 'trattoria', try: 'Coda alla vaccinara', price: '€€€', addr: 'Via di Monte Testaccio 30', lat: 41.8758, lng: 12.4745 },
  { id: 'nonnabetta', name: 'Nonna Betta', type: 'trattoria', try: 'Carciofo alla giudia', price: '€€', addr: 'Via del Portico d’Ottavia 16', lat: 41.8928, lng: 12.4775 },
  { id: 'fori', name: 'La Taverna dei Fori Imperiali', type: 'trattoria', try: 'Gricia', price: '€€', addr: 'Via della Madonna dei Monti 9', lat: 41.8935, lng: 12.4895 },
  { id: 'guerra', name: 'Pastificio Guerra', type: 'street', try: 'Pasta del giorno', price: '€', addr: 'Via della Croce 8', lat: 41.9058, lng: 12.4805 },
  { id: 'forno-roscioli', name: 'Antico Forno Roscioli', type: 'pizza', try: 'Pizza rossa', price: '€', addr: 'Via dei Chiavari 34', lat: 41.8945, lng: 12.4737 },
  { id: 'forno-campo', name: 'Forno Campo de’ Fiori', type: 'pizza', try: 'Pizza bianca', price: '€', addr: 'Campo de’ Fiori 22', lat: 41.8955, lng: 12.4720 },
  { id: 'pizzarium', name: 'Pizzarium Bonci', type: 'pizza', try: 'Pizza al taglio', price: '€', addr: 'Via della Meloria 43', lat: 41.9070, lng: 12.4475 },
  { id: 'remo', name: 'Da Remo', type: 'pizza', try: 'Pizza romana sottile', price: '€', addr: 'Piazza di Santa Maria Liberatrice 44', lat: 41.8803, lng: 12.4746 },
  { id: 'panattoni', name: 'Ai Marmi (Panattoni)', type: 'pizza', try: 'Pizza e supplì', price: '€', addr: 'Viale di Trastevere 53', lat: 41.8850, lng: 12.4725 },
  { id: 'poeta', name: 'Dar Poeta', type: 'pizza', try: 'Pizza', price: '€', addr: 'Vicolo del Bologna 45', lat: 41.8915, lng: 12.4685 },
  { id: 'supplizio', name: 'Supplizio', type: 'street', try: 'Supplì', price: '€', addr: 'Via dei Banchi Vecchi 143', lat: 41.8986, lng: 12.4677 },
  { id: 'isuppli', name: 'I Supplì', type: 'street', try: 'Supplì', price: '€', addr: 'Via di San Francesco a Ripa 137', lat: 41.8875, lng: 12.4720 },
  { id: 'trapizzino', name: 'Trapizzino', type: 'street', try: 'Trapizzino', price: '€', addr: 'Piazza Trilussa 46', lat: 41.8910, lng: 12.4690 },
  { id: 'buchetto', name: 'Er Buchetto', type: 'street', try: 'Panino con la porchetta', price: '€', addr: 'Via del Viminale 2', lat: 41.9000, lng: 12.4970 },
  { id: 'mercato-testaccio', name: 'Mercato di Testaccio', type: 'market', try: 'Street food romano', price: '€', addr: 'Via Lorenzo Ghiberti', lat: 41.8770, lng: 12.4745 },
  { id: 'giolitti', name: 'Giolitti', type: 'gelato', try: 'Gelato', price: '€', addr: 'Via degli Uffici del Vicario 40', lat: 41.9010, lng: 12.4775 },
  { id: 'fatamorgana', name: 'Fatamorgana Monti', type: 'gelato', try: 'Gelato', price: '€', addr: 'Piazza degli Zingari 5', lat: 41.8955, lng: 12.4925 },
  { id: 'teatro', name: 'Gelateria del Teatro', type: 'gelato', try: 'Gelato', price: '€', addr: 'Via dei Coronari 65', lat: 41.9005, lng: 12.4705 },
  { id: 'eustachio', name: 'Sant’Eustachio Il Caffè', type: 'coffee', try: 'Gran caffè', price: '€', addr: 'Piazza di Sant’Eustachio 82', lat: 41.8983, lng: 12.4752 },
  { id: 'tazzadoro', name: 'Tazza d’Oro', type: 'coffee', try: 'Granita di caffè', price: '€', addr: 'Via degli Orfani 84', lat: 41.8997, lng: 12.4771 },
  { id: 'regoli', name: 'Pasticceria Regoli', type: 'sweets', try: 'Maritozzo', price: '€', addr: 'Via dello Statuto 60', lat: 41.8950, lng: 12.5030 },
  { id: 'boccione', name: 'Pasticceria Boccione', type: 'sweets', try: 'Pizza ebraica', price: '€', addr: 'Via del Portico d’Ottavia 1', lat: 41.8926, lng: 12.4785 },
];

// Guide tematiche: Shopping, Fun, Nature, History. d = descrizione breve; q = ricerca Google al posto della mappa (eventi).
const GUIDES = {
  shop: { icon: '🛍️', color: '#b0476f', title: { it: 'Shopping in Rome', en: 'Shopping in Rome' },
    intro: { it: 'Vie della moda, gallerie, centri commerciali, outlet e mercati.', en: 'Fashion streets, galleries, malls, outlets and markets.' },
    types: { street: { it: 'Vie dello shopping', en: 'Shopping streets', icon: '👜' }, mall: { it: 'Centri commerciali', en: 'Malls', icon: '🏬' }, outlet: { it: 'Outlet', en: 'Outlets', icon: '🏷️' }, market: { it: 'Mercati', en: 'Markets', icon: '🧺' } },
    items: [
      { name: 'Via del Corso', type: 'street', lat: 41.9010, lng: 12.4800, d: { it: 'Un chilometro e mezzo di negozi tra Piazza del Popolo e Piazza Venezia, dalle grandi catene ai marchi italiani.', en: 'A mile of shops between Piazza del Popolo and Piazza Venezia, from big chains to Italian brands.' } },
      { name: 'Via Condotti', type: 'street', lat: 41.9050, lng: 12.4800, d: { it: 'La via del lusso davanti alla Scalinata di Trinità dei Monti: le grandi maison della moda.', en: 'The luxury street facing the Spanish Steps: home of the great fashion houses.' } },
      { name: 'Via del Babuino e Via Margutta', type: 'street', lat: 41.9080, lng: 12.4790, d: { it: 'Antiquari, gallerie d’arte, design e boutique raffinate.', en: 'Antique dealers, art galleries, design and refined boutiques.' } },
      { name: 'Via Cola di Rienzo', type: 'street', lat: 41.9070, lng: 12.4640, d: { it: 'Shopping elegante e meno turistico a Prati, vicino al Vaticano.', en: 'Stylish, less touristy shopping in Prati, near the Vatican.' } },
      { name: 'Via dei Coronari', type: 'street', lat: 41.8995, lng: 12.4700, d: { it: 'Botteghe artigiane, vintage e antiquariato a due passi da Piazza Navona.', en: 'Craft workshops, vintage and antiques a stone’s throw from Piazza Navona.' } },
      { name: 'Galleria Alberto Sordi', type: 'mall', lat: 41.9008, lng: 12.4800, d: { it: 'Elegante galleria liberty del 1922 con negozi e caffè, in Piazza Colonna.', en: 'Elegant 1922 Art Nouveau arcade with shops and cafés on Piazza Colonna.' } },
      { name: 'Rinascente Via del Tritone', type: 'mall', lat: 41.9025, lng: 12.4850, d: { it: 'Grande magazzino su otto piani, con un acquedotto romano nel seminterrato e terrazza panoramica.', en: 'Eight-floor department store with a Roman aqueduct in the basement and a rooftop terrace.' } },
      { name: 'Euroma2', type: 'mall', lat: 41.8130, lng: 12.4670, d: { it: 'Uno dei centri commerciali più grandi di Roma, all’EUR.', en: 'One of Rome’s largest shopping centres, in the EUR district.' } },
      { name: 'Porta di Roma', type: 'mall', lat: 41.9730, lng: 12.5390, d: { it: 'Enorme centro commerciale nella zona nord della città.', en: 'Huge shopping centre in the north of the city.' } },
      { name: 'Roma Est', type: 'mall', lat: 41.9070, lng: 12.6310, d: { it: 'Centro commerciale a est, sul Grande Raccordo Anulare.', en: 'Shopping centre to the east, on the ring road.' } },
      { name: 'Castel Romano Designer Outlet', type: 'outlet', lat: 41.7150, lng: 12.4410, d: { it: 'Oltre 150 negozi di marca in un villaggio in stile romano. Navetta da Termini.', en: 'Over 150 brand stores in a Roman-style village. Shuttle bus from Termini.' } },
      { name: 'Valmontone Outlet', type: 'outlet', lat: 41.7750, lng: 12.9150, d: { it: 'Grande outlet a 40 km da Roma, raggiungibile in treno.', en: 'Large outlet 40 km from Rome, reachable by train.' } },
      { name: 'Porta Portese', type: 'market', lat: 41.8815, lng: 12.4730, d: { it: 'Il mercato delle pulci della domenica mattina: vintage, curiosità e affari.', en: 'The Sunday-morning flea market: vintage, curiosities and bargains.' } },
      { name: 'Mercato di Via Sannio', type: 'market', lat: 41.8845, lng: 12.5115, d: { it: 'Abbigliamento vintage e usato a San Giovanni, dal lunedì al sabato mattina.', en: 'Vintage and second-hand clothes near San Giovanni, Monday to Saturday mornings.' } },
    ] },
  fun: { icon: '🎢', color: '#e0702e', title: { it: 'Fun in Rome', en: 'Fun in Rome' },
    intro: { it: 'Parchi tematici, mare, laghi e divertimento per tutta la famiglia.', en: 'Theme parks, beaches, lakes and fun for the whole family.' },
    types: { park: { it: 'Parchi tematici', en: 'Theme parks', icon: '🎢' }, beach: { it: 'Mare e laghi', en: 'Beaches and lakes', icon: '🏖️' }, fun: { it: 'Divertimento', en: 'Fun', icon: '🎈' } },
    items: [
      { name: 'Cinecittà World', type: 'park', lat: 41.7190, lng: 12.4480, d: { it: 'Il parco a tema del cinema e della TV, con attrazioni e spettacoli.', en: 'The film and TV theme park, with rides and shows.' } },
      { name: 'Rainbow Magicland', type: 'park', lat: 41.7770, lng: 12.9180, d: { it: 'Montagne russe e attrazioni per tutte le età a Valmontone.', en: 'Roller coasters and rides for all ages at Valmontone.' } },
      { name: 'Zoomarine', type: 'park', lat: 41.6480, lng: 12.4700, d: { it: 'Delfini, spettacoli e d’estate piscine e scivoli acquatici.', en: 'Dolphins, shows and, in summer, pools and water slides.' } },
      { name: 'Luneur Park', type: 'park', lat: 41.8310, lng: 12.4700, d: { it: 'Il luna park più antico d’Italia, rinnovato per i più piccoli.', en: 'Italy’s oldest funfair, revamped for young children.' } },
      { name: 'Bioparco di Roma', type: 'fun', lat: 41.9165, lng: 12.4840, d: { it: 'Lo zoo storico della città, dentro Villa Borghese.', en: 'The city’s historic zoo, inside Villa Borghese.' } },
      { name: 'Explora', type: 'fun', lat: 41.9125, lng: 12.4740, d: { it: 'Museo interattivo per bambini fino a 12 anni.', en: 'Hands-on museum for children up to 12.' } },
      { name: 'Time Elevator', type: 'fun', lat: 41.8985, lng: 12.4830, d: { it: 'Un viaggio multisensoriale nella storia di Roma.', en: 'A multisensory journey through Rome’s history.' } },
      { name: 'Ostia Lido', type: 'beach', lat: 41.7330, lng: 12.2900, d: { it: 'La spiaggia dei romani: treno da Piramide, circa 30 minuti.', en: 'The Romans’ beach: train from Piramide, about 30 minutes.' } },
      { name: 'Santa Marinella', type: 'beach', lat: 42.0350, lng: 11.8530, d: { it: 'Mare pulito e lungomare elegante, a un’ora di treno da Termini.', en: 'Clean sea and an elegant promenade, an hour by train from Termini.' } },
      { name: 'Sperlonga', type: 'beach', lat: 41.2600, lng: 13.4300, d: { it: 'Borgo bianco sul mare e spiagge tra le più belle del Lazio.', en: 'White seaside village with some of Lazio’s finest beaches.' } },
      { name: 'Lago di Bracciano', type: 'beach', lat: 42.1000, lng: 12.1750, d: { it: 'Lago balneabile con acqua limpida e il castello Odescalchi.', en: 'Swimmable lake with clear water and Odescalchi Castle.' } },
    ] },
  nature: { icon: '🌳', color: '#3c8d5a', title: { it: 'Nature in Rome', en: 'Nature in Rome' },
    intro: { it: 'Ville storiche, giardini e passeggiate rilassanti nel verde.', en: 'Historic villas, gardens and relaxing green walks.' },
    types: { villa: { it: 'Ville storiche', en: 'Historic villas', icon: '🏡' }, garden: { it: 'Giardini', en: 'Gardens', icon: '🌹' }, walk: { it: 'Passeggiate', en: 'Walks', icon: '🥾' } },
    items: [
      { name: 'Villa Borghese', type: 'villa', lat: 41.9142, lng: 12.4853, d: { it: 'Il parco più famoso: laghetto con le barchette, la terrazza del Pincio e la Galleria Borghese.', en: 'The most famous park: rowing boats on the lake, the Pincio terrace and the Borghese Gallery.' } },
      { name: 'Villa Doria Pamphilj', type: 'villa', lat: 41.8860, lng: 12.4480, d: { it: 'Il parco più grande di Roma, perfetto per correre o fare un picnic.', en: 'Rome’s largest park, perfect for a run or a picnic.' } },
      { name: 'Villa Ada', type: 'villa', lat: 41.9300, lng: 12.4970, d: { it: 'Boschi, laghetto e concerti all’aperto d’estate.', en: 'Woods, a lake and open-air concerts in summer.' } },
      { name: 'Villa Torlonia', type: 'villa', lat: 41.9140, lng: 12.5110, d: { it: 'Pini, la fiabesca Casina delle Civette e la villa che fu di Mussolini.', en: 'Pines, the fairy-tale House of the Owls and Mussolini’s former villa.' } },
      { name: 'Villa Celimontana', type: 'villa', lat: 41.8850, lng: 12.4950, d: { it: 'Piccola oasi verde a due passi dal Colosseo, con jazz d’estate.', en: 'A small green oasis near the Colosseum, with jazz in summer.' } },
      { name: 'Orto Botanico', type: 'garden', lat: 41.8930, lng: 12.4650, d: { it: 'Dodici ettari di piante rare ai piedi del Gianicolo.', en: 'Twelve hectares of rare plants below the Janiculum.' } },
      { name: 'Roseto Comunale', type: 'garden', lat: 41.8845, lng: 12.4825, d: { it: 'Oltre mille varietà di rose sull’Aventino, aperto in primavera.', en: 'Over a thousand varieties of roses on the Aventine, open in spring.' } },
      { name: 'Giardino degli Aranci', type: 'garden', lat: 41.8850, lng: 12.4795, d: { it: 'Aranci e una terrazza sul Tevere, magica al tramonto.', en: 'Orange trees and a terrace over the Tiber, magical at sunset.' } },
      { name: 'Parco degli Acquedotti', type: 'walk', lat: 41.8530, lng: 12.5600, d: { it: 'Archi degli acquedotti romani nella campagna, uno degli scorci più belli di Roma.', en: 'Arches of Roman aqueducts in the countryside, one of Rome’s finest sights.' } },
      { name: 'Parco della Caffarella', type: 'walk', lat: 41.8680, lng: 12.5200, d: { it: 'Valle verde con antichi ninfei, pecore al pascolo e sentieri vicino all’Appia.', en: 'Green valley with ancient nymphaea, grazing sheep and trails near the Appian Way.' } },
      { name: 'Lungotevere', type: 'walk', lat: 41.8960, lng: 12.4700, d: { it: 'Passeggiata lungo il fiume da Ponte Sisto a Castel Sant’Angelo, sotto i platani.', en: 'Riverside walk from Ponte Sisto to Castel Sant’Angelo, under the plane trees.' } },
    ] },
  history: { icon: '🏺', color: '#7a4e9c', title: { it: 'History in Rome', en: 'History in Rome' },
    intro: { it: 'I musei da non perdere e gli eventi che fanno rivivere la storia.', en: 'Must-see museums and events that bring history to life.' },
    types: { museum: { it: 'Musei', en: 'Museums', icon: '🏛️' }, event: { it: 'Eventi', en: 'Events', icon: '🎭' } },
    items: [
      { name: 'Musei Capitolini', type: 'museum', lat: 41.8930, lng: 12.4825, d: { it: 'Il museo pubblico più antico del mondo (1471): Lupa Capitolina e Marco Aurelio.', en: 'The world’s oldest public museum (1471): the Capitoline Wolf and Marcus Aurelius.' } },
      { name: 'Palazzo Massimo alle Terme', type: 'museum', lat: 41.9015, lng: 12.4985, d: { it: 'Affreschi della Villa di Livia e capolavori di scultura antica, vicino a Termini.', en: 'Frescoes from Livia’s villa and ancient sculpture masterpieces, near Termini.' } },
      { name: 'Museo dell’Ara Pacis', type: 'museum', lat: 41.9065, lng: 12.4755, d: { it: 'L’Altare della Pace di Augusto in un museo moderno sul Tevere.', en: 'Augustus’ Altar of Peace in a modern museum by the Tiber.' } },
      { name: 'Domus Aurea', type: 'museum', lat: 41.8915, lng: 12.4955, d: { it: 'La reggia di Nerone, visitabile su prenotazione con la realtà virtuale.', en: 'Nero’s palace, visited by booking with virtual reality.' } },
      { name: 'Mercati di Traiano', type: 'museum', lat: 41.8955, lng: 12.4865, d: { it: 'Il primo “centro commerciale” della storia, con vista sui Fori Imperiali.', en: 'History’s first “shopping mall”, overlooking the Imperial Forums.' } },
      { name: 'Galleria Doria Pamphilj', type: 'museum', lat: 41.8985, lng: 12.4810, d: { it: 'Collezione privata di una famiglia nobile, con Caravaggio e Velázquez.', en: 'A noble family’s private collection, with Caravaggio and Velázquez.' } },
      { name: 'Museo Etrusco di Villa Giulia', type: 'museum', lat: 41.9180, lng: 12.4770, d: { it: 'Il Sarcofago degli Sposi e il meglio dell’arte etrusca.', en: 'The Sarcophagus of the Spouses and the best of Etruscan art.' } },
      { name: 'Centrale Montemartini', type: 'museum', lat: 41.8670, lng: 12.4780, d: { it: 'Statue antiche tra i macchinari di una vecchia centrale elettrica.', en: 'Ancient statues among the machines of an old power station.' } },
      { name: 'Natale di Roma', type: 'event', q: 'Natale di Roma 21 aprile corteo storico', d: { it: '21 aprile: il compleanno di Roma, con corteo storico in costume e rievocazioni.', en: '21 April: Rome’s birthday, with a costumed historical parade and re-enactments.' } },
      { name: 'Caracalla Festival', type: 'event', lat: 41.8790, lng: 12.4925, d: { it: 'Estate: opera e balletti all’aperto tra le rovine delle Terme di Caracalla.', en: 'Summer: open-air opera and ballet among the ruins of the Baths of Caracalla.' } },
      { name: 'Estate Romana', type: 'event', q: 'Estate Romana eventi', d: { it: 'Da giugno a settembre: concerti, cinema all’aperto e spettacoli in tutta la città.', en: 'June to September: concerts, open-air cinema and shows all over the city.' } },
      { name: 'Festa de’ Noantri', type: 'event', lat: 41.8890, lng: 12.4700, d: { it: 'Luglio: la festa popolare di Trastevere, con processione sul Tevere.', en: 'July: Trastevere’s traditional festival, with a procession on the Tiber.' } },
      { name: 'Piazza Navona a Natale', type: 'event', lat: 41.8992, lng: 12.4731, d: { it: 'Da dicembre all’Epifania: bancarelle, giostra e la Befana.', en: 'December to Epiphany: stalls, a carousel and the Befana.' } },
    ] },
};

// Fermate metro (ordine da capolinea a capolinea). p = luoghi dell'app vicini, x = interscambio.
const METRO_STOPS = {
  A: [[
    ['Battistini'], ['Cornelia'], ['Baldo degli Ubaldi'], ['Valle Aurelia'], ['Cipro', ['sanpietro']], ['Ottaviano', ['sanpietro', 'castel']],
    ['Lepanto', ['castel']], ['Flaminio', ['popolo', 'borghese']], ['Spagna', ['spagna', 'borghese']], ['Barberini', ['trevi']], ['Repubblica'],
    ['Termini', ['smaggiore'], 'B'], ['Vittorio Emanuele', ['smaggiore']], ['Manzoni'], ['San Giovanni', ['laterano'], 'C'], ['Re di Roma'], ['Ponte Lungo'],
    ['Furio Camillo'], ['Colli Albani'], ['Arco di Travertino'], ['Porta Furba'], ['Numidio Quadrato'], ['Lucio Sestio'], ['Giulio Agricola'],
    ['Subaugusta'], ['Cinecittà'], ['Anagnina'],
  ]],
  B: [[
    ['Laurentina'], ['EUR Fermi'], ['EUR Palasport'], ['EUR Magliana'], ['Marconi'], ['Basilica San Paolo'], ['Garbatella'],
    ['Piramide', ['piramide', 'testaccio', 'aventino', 'ostia']], ['Circo Massimo', ['circo', 'aventino', 'bocca', 'caracalla']],
    ['Colosseo', ['colosseo', 'foro', 'palatino'], 'C'], ['Cavour', ['monti', 'vincoli']], ['Termini', ['smaggiore'], 'A'],
    ['Castro Pretorio'], ['Policlinico'], ['Bologna'],
  ], ['Rebibbia', [['Tiburtina'], ['Quintiliani'], ['Monti Tiburtini'], ['Pietralata'], ['Santa Maria del Soccorso'], ['Ponte Mammolo'], ['Rebibbia']]],
     ['Jonio (B1)', [['Sant\'Agnese/Annibaliano'], ['Libia'], ['Conca d\'Oro'], ['Jonio']]]],
  C: [[
    ['Monte Compatri-Pantano'], ['Graniti'], ['Finocchio'], ['Bolognetta'], ['Borghesiana'], ['Due Leoni-Fontana Candida'], ['Grotte Celoni'],
    ['Torre Gaia'], ['Torre Angela'], ['Torrenova'], ['Giardinetti'], ['Torre Maura'], ['Torre Spaccata'], ['Alessandrino'], ['Parco di Centocelle'],
    ['Mirti'], ['Gardenie'], ['Teano'], ['Malatesta'], ['Pigneto'], ['Lodi'], ['San Giovanni', ['laterano'], 'A'], ['Porta Metronia', ['caracalla', 'clemente']],
    ['Colosseo-Fori Imperiali', ['colosseo', 'foro', 'monti'], 'B'],
  ]],
};
