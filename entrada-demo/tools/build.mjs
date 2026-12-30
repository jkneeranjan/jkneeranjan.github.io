// Writes the seven HTML pages into the folder above this one. Needs Node 18 or newer, no packages.
//   node tools/build.mjs          draft: notice bar on top, hidden from Google
//   node tools/build.mjs --live   live version: no notice bar, structured data for Google
//   --base=https://…/             another address for the preview links (default for the draft: entradabielefeld.de)
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as C from './content.mjs';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const LIVE = process.argv.includes('--live');
const OUT = path.join(ROOT, '..');
const BASE = (process.argv.find((a) => a.startsWith('--base=')) || '').slice(7) || (LIVE ? 'https://www.entrada-bielefeld.de/' : 'https://entradabielefeld.de/');
const DIMS = JSON.parse(fs.readFileSync(path.join(ROOT, 'dims.json'), 'utf8'));
const V = Date.now().toString(36);
const b = C.betrieb;

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const eur = (p) => `${p}&nbsp;€`;
const slug = (s) => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function img(name, alt, sizes, { eager = false, cls = '' } = {}) {
  const d = DIMS[name]; const w = d.ws[d.ws.length - 1];
  return `<img${cls ? ` class="${cls}"` : ''} src="assets/img/${name}-${d.ws[0]}.webp" srcset="${d.ws.map((x) => `assets/img/${name}-${x}.webp ${x}w`).join(', ')}" sizes="${sizes}" width="${w}" height="${Math.round(w * d.r)}" alt="${esc(alt)}"${eager ? ' fetchpriority="high"' : ' loading="lazy"'} decoding="async">`;
}
const btnTisch = (t = 'Tisch reservieren', cls = 'btn', extra = '') => `<a class="${cls}" href="kontakt.html#reservieren" data-book="restaurant"${extra}>${t}</a>`;
const btnZimmer = (t = 'Zimmer anfragen', cls = 'btn', extra = '') => `<a class="${cls}" href="kontakt.html#reservieren" data-book="hotel"${extra}>${t}</a>`;
const mailto = (s, body) => `mailto:${b.mail}?subject=${encodeURIComponent(s)}${body ? `&amp;body=${encodeURIComponent(body)}` : ''}`;

const NAV = [
  ['index.html#restaurant', 'Restaurant'], ['speisekarten.html', 'Speisekarten'], ['hotel.html', 'Hotel'], ['feiern.html', 'Feiern'], ['index.html#haus', 'Über uns'], ['kontakt.html', 'Kontakt'],
];

const jsonld = () => JSON.stringify({
  '@context': 'https://schema.org', '@graph': [
    { '@type': 'Restaurant', '@id': `${BASE}#restaurant`, name: 'ENTRADA Restaurant', servesCuisine: ['Steakhaus', 'Rodizio', 'Deutsche Küche'], telephone: b.telRestaurantHref, email: b.mail, url: BASE, menu: `${BASE}speisekarten.html`, acceptsReservations: true, maximumAttendeeCapacity: 170,
      address: { '@type': 'PostalAddress', streetAddress: b.strasse, postalCode: '33602', addressLocality: 'Bielefeld', addressCountry: 'DE' }, geo: { '@type': 'GeoCoordinates', latitude: b.lat, longitude: b.lon },
      openingHoursSpecification: [['11:15', '15:00'], ['17:30', '23:30']].map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens, closes })) },
    { '@type': 'Hotel', '@id': `${BASE}#hotel`, name: 'Hotel ENTRADA', numberOfRooms: 8, telephone: b.telHotelHref, email: b.mail, url: `${BASE}hotel.html`, priceRange: '70–120 €',
      address: { '@type': 'PostalAddress', streetAddress: b.strasse, postalCode: '33602', addressLocality: 'Bielefeld', addressCountry: 'DE' } },
  ],
});

function page(file, { title, desc, main, cls = '' }) {
  const t = LIVE ? title : `${title} (Entwurf)`;
  const cur = (h) => (h === file ? ' aria-current="page"' : '');
  return `<!DOCTYPE html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'${LIVE ? " 'unsafe-inline'" : ''}; font-src 'self'; frame-src https://lucidence.ai; base-uri 'self'; form-action 'none'">
<title>${esc(t)}</title>
<meta name="description" content="${esc(desc)}">
${LIVE ? `<link rel="canonical" href="${BASE}${file === 'index.html' ? '' : file}">` : '<meta name="robots" content="noindex, nofollow">'}
<meta property="og:type" content="website">
<meta property="og:locale" content="de_DE">
<meta property="og:title" content="${esc(t)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${BASE}${file === 'index.html' ? '' : file}">
<meta property="og:image" content="${BASE}assets/img/vorschau.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0F172B">
<link rel="icon" href="assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="assets/img/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/archivo-latin-wdth-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="assets/css/site.css?v=${V}">
<script src="assets/js/config.js?v=${V}" defer></script>
<script src="assets/js/site.js?v=${V}" defer></script>
${LIVE ? `<script type="application/ld+json">${jsonld()}</script>` : ''}
</head>
<body class="${cls}">
<a class="sprung" href="#inhalt">Zum Inhalt springen</a>
${LIVE ? '' : `<aside class="entwurf" aria-label="Hinweis zum Entwurf"><p>Website-Entwurf von <a href="https://lucidence.ai" rel="noopener">Lucidence AI</a>. Die offizielle Website finden Sie unter <a href="${b.web}" rel="noopener">entrada-bielefeld.de</a>.</p></aside>`}
<section id="hinweise" aria-label="Aktuelle Hinweise"></section>
<header class="kopf">
  <div class="kopf__innen">
    <a class="marke" href="index.html" aria-label="ENTRADA, zur Startseite">ENTRADA</a>
    <button class="kopf__menue" type="button" aria-expanded="false" aria-controls="navigation"><span class="kopf__striche" aria-hidden="true"></span>Menü</button>
    <nav class="nav" id="navigation" aria-label="Hauptnavigation">
      <ul>${NAV.map(([h, n]) => `<li><a href="${h}"${cur(h)}>${n}</a></li>`).join('')}</ul>
      <div class="nav__buchen">${btnTisch()}${btnZimmer('Zimmer anfragen', 'btn btn--rand')}</div>
    </nav>
  </div>
</header>
<main id="inhalt">
${main}
</main>
<footer class="fuss">
  <div class="fuss__raster">
    <div class="fuss__adresse">
      <p class="marke">ENTRADA</p>
      <address>${b.strasse}<br>${b.ort}</address>
      <dl class="daten">
        <div><dt>Restaurant</dt><dd><a href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a></dd></div>
        <div><dt>Hotel</dt><dd><a href="tel:${b.telHotelHref}">${b.telHotel}</a></dd></div>
        <div><dt>Fax</dt><dd>${b.fax}</dd></div>
        <div><dt>E-Mail</dt><dd><a href="mailto:${b.mail}">${b.mail}</a></dd></div>
      </dl>
    </div>
    <div>
      <h2>Öffnungszeiten</h2>
      <p><b>Restaurant, Montag bis Samstag</b><br>11:15 bis 15:00 Uhr<br>17:30 bis 23:30 Uhr<br>Sonntag Ruhetag</p>
      <p><b>Hotel, Montag bis Sonntag</b><br>11:15 bis 15:00 Uhr<br>17:30 bis 23:30 Uhr</p>
    </div>
    <div>
      <h2>Reservieren</h2>
      <ul class="fuss__links">
        <li>${btnTisch('Tisch reservieren', 'link')}</li>
        <li>${btnZimmer('Zimmer anfragen', 'link')}</li>
        <li><a class="link" href="feiern.html">Feier planen</a></li>
        <li><a class="link" href="speisekarten.html">Speisekarten ansehen</a></li>
      </ul>
    </div>
  </div>
  <div class="fuss__unten">
    <p>© ${new Date().getFullYear()} ENTRADA Hotel-Restaurant, Inhaber: ${b.inhaber}</p>
    <ul><li><a href="impressum.html">Impressum</a></li><li><a href="datenschutz.html">Datenschutz</a></li><li><a href="https://lucidence.ai" rel="noopener">Online-Reservierung von Lucidence AI</a></li></ul>
  </div>
</footer>
<div class="leiste" role="navigation" aria-label="Schnellzugriff">
  ${btnTisch('Tisch', 'leiste__a leiste__a--haupt')}${btnZimmer('Zimmer', 'leiste__a')}<a class="leiste__a" href="tel:${b.telRestaurantHref}">Anrufen</a>
</div>
</body>
</html>
`;
}

/* ---------- Bausteine ---------- */
const steakTabelle = `<table class="steaks">
  <caption class="nurlesen">Steaks vom Grill mit Gewicht und Preis</caption>
  <tbody>${C.steaks.map((s) => `<tr><th scope="row"><span>${s.n}</span><small>${s.d}</small></th>${s.p.map(([g, p]) => `<td><span class="g">${g.replace(' ', '&nbsp;')}</span> <span class="p">${eur(p)}</span></td>`).join('')}</tr>`).join('')}</tbody>
</table>`;

const scheibe = { englisch: ['#5A2A1C', '#A86A56', '#C2454B', '#A81E2A'], medium: ['#5A2A1C', '#A06B55', '#D98A84', '#D0646A'], durch: ['#4A2318', '#8A5A45', '#9A6A54', '#A0735E'] };
const garstufen = `<ul class="gar">${C.garstufen.map((g) => { const [k, a, m, z] = scheibe[g.k]; return `<li>
  <svg viewBox="0 0 320 104" aria-hidden="true" focusable="false"><defs><linearGradient id="gar-${g.k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${k}"/><stop offset=".10" stop-color="${a}"/><stop offset=".30" stop-color="${m}"/><stop offset=".5" stop-color="${z}"/><stop offset=".72" stop-color="${m}"/><stop offset=".91" stop-color="${a}"/><stop offset="1" stop-color="${k}"/></linearGradient></defs><path d="M12 60C6 34 34 14 88 12c58-3 104 9 156 3 40-5 66 14 64 40-3 28-40 38-92 36-54-3-96 6-146 2C36 90 18 82 12 60Z" fill="url(#gar-${g.k})" stroke="#3A1B12" stroke-width="5"/></svg>
  <h4>${g.n} <span>${g.z}</span></h4><p>${g.d}</p></li>`; }).join('')}</ul>`;

const marke = `<div class="wende">
  <button class="wende__karte" type="button" aria-pressed="false" aria-describedby="wende-text">
    <span class="wende__seite wende__seite--ja" aria-hidden="true">Ja, gern!</span>
    <span class="wende__seite wende__seite--stopp" aria-hidden="true">Stopp, ich hab’ genug</span>
    <span class="nurlesen">Karte umdrehen</span>
  </button>
  <p class="wende__text" id="wende-text" aria-live="polite"><b>Grün liegt oben.</b> Wir kommen mit dem nächsten Spieß an Ihren Tisch.</p>
</div>`;

const zeiten = `<table class="zeiten">
  <caption class="nurlesen">Öffnungszeiten</caption>
  <tbody>
    <tr><th scope="row">Restaurant</th><td>Montag bis Samstag<br>11:15 bis 15:00 Uhr<br>17:30 bis 23:30 Uhr<br>Sonntag Ruhetag</td></tr>
    <tr><th scope="row">Hotel</th><td>Montag bis Sonntag<br>11:15 bis 15:00 Uhr<br>17:30 bis 23:30 Uhr</td></tr>
  </tbody>
</table>`;

const karte = `<figure class="karte"><picture><source media="(max-width: 720px)" srcset="assets/img/karte-mobil.svg?v=${V}"><img src="assets/img/karte.svg?v=${V}" width="1400" height="1000" loading="lazy" alt="Karte: Das Entrada liegt an der Walther-Rathenau-Straße, Ecke Werner-Bock-Straße, zwischen Hauptbahnhof, Kesselbrink und Ravensberger Park."></picture><figcaption>Karte: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap-Mitwirkende</a></figcaption></figure>`;
const route = `https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent('Hotel und Restaurant Entrada, Walther-Rathenau-Straße 28, 33602 Bielefeld')}`;

const preisliste = `<dl class="preise">${C.zimmer.map((z) => `<div><dt>${z.n}</dt><dd>${z.p.replace(' €', '&nbsp;€')}</dd></div>`).join('')}<div><dt>Frühstück pro Person</dt><dd>15,00&nbsp;€</dd></div></dl>`;

/* ---------- Startseite ---------- */
const start = `
<section class="buehne">
  <div class="haus">
    <img class="haus__bild" src="assets/img/haus-abend-1100.webp" srcset="assets/img/haus-abend-1100.webp 1100w, assets/img/haus-abend-2000.webp 2000w" sizes="(max-width: 760px) 200vw, 85vw" width="2000" height="1356" alt="Das Entrada am Abend: ein Backsteinhaus mit leuchtendem Schriftzug und Rundbogenfenstern" fetchpriority="high">
    <span class="nacht nacht--4"></span><span class="nacht nacht--3"></span><span class="nacht nacht--2"></span><span class="nacht nacht--1"></span>
  </div>
  <div class="buehne__text">
    <h1>Herzlich willkommen im Entrada</h1>
    <p class="vorspann">Steakhaus und Hotel in einem Backsteinhaus von 1896, mitten in Bielefeld.</p>
    <p class="status" data-status hidden></p>
  </div>
  <div class="buchen">
    <form class="buchen__teil" data-schnell="restaurant" novalidate>
      <h2>Restaurant</h2>
      <div class="feld"><label for="s-personen">Personen</label><select id="s-personen" name="partySize">${Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${i === 1 ? ' selected' : ''}>${i + 1} ${i ? 'Personen' : 'Person'}</option>`).join('')}<option value="mehr">Mehr als 10</option></select></div>
      <div class="feld"><label for="s-datum">Datum</label><input id="s-datum" name="date" type="date"></div>
      <button class="btn" type="submit">Tisch reservieren</button>
    </form>
    <form class="buchen__teil" data-schnell="hotel" novalidate>
      <h2>Hotel</h2>
      <div class="feld"><label for="s-an">Anreise</label><input id="s-an" name="anreise" type="date"></div>
      <div class="feld"><label for="s-ab">Abreise</label><input id="s-ab" name="abreise" type="date"></div>
      <button class="btn" type="submit">Zimmer anfragen</button>
    </form>
  </div>
</section>

<section class="eingaenge" id="restaurant" aria-labelledby="h-eingang">
  <div class="rahmen">
    <div class="eingaenge__kopf">
      <h2 id="h-eingang">„Entrada“ heißt Eingang. Unser Haus hat zwei.</h2>
      <p>Der eine führt an den gedeckten Tisch, der andere in eines unserer acht Zimmer.</p>
    </div>
    <div class="tore">
      <article class="tor">
        <a class="tor__bild" href="speisekarten.html" tabindex="-1" aria-hidden="true">${img('saal', '', '(max-width: 960px) 88vw, 430px')}</a>
        <div class="tor__text">
          <h3>Restaurant</h3>
          <p>Steaks vom Grill, jeden Abend Rodizio und mittags wechselnde Gerichte. Dazu Lounge, Terrasse und 170 Sitzplätze.</p>
          <p class="knoepfe">${btnTisch()}<a class="link" href="speisekarten.html">Speisekarten ansehen</a></p>
        </div>
      </article>
      <article class="tor">
        <a class="tor__bild" href="hotel.html" tabindex="-1" aria-hidden="true">${img('doppelzimmer', '', '(max-width: 960px) 88vw, 430px')}</a>
        <div class="tor__text">
          <h3>Hotel</h3>
          <p>Moderne Einzel- und Doppelzimmer mit Bad, Minibar und Safe. WLAN und Parkplätze am Hotel sind kostenlos.</p>
          <p class="knoepfe">${btnZimmer()}<a class="link" href="hotel.html">Zimmer und Preise ansehen</a></p>
        </div>
      </article>
    </div>
  </div>
</section>

<section class="rodizio" id="rodizio" aria-labelledby="h-rodizio">
  <div class="rahmen rodizio__raster">
    <div class="rodizio__bild">
      ${img('saal-rodizio', 'Im Saal des Entrada schneidet ein Kellner den Gästen Fleisch direkt am Tisch vom Spieß', '(max-width: 960px) 100vw, 640px')}
      ${marke}
    </div>
    <div class="rodizio__text">
      <h2 id="h-rodizio">Rodizio, jeden Abend ab 18&nbsp;Uhr</h2>
      <p>Essen und genießen wie die Gauchos: Unsere Cortadores servieren die brasilianische Spezialität direkt am Spieß. Sie schneiden Ihnen frisch gebratenes Rind-, Schweine-, Hühner- oder Lammfleisch auf den Teller, so oft Sie möchten.</p>
      <p>Die Beilagen bringen wir an den Tisch. Dips und Salate wählen Sie frei vom Büfett. Ob es weitergeht, zeigen Sie uns mit der Karte auf Ihrem Tisch.</p>
      <dl class="preise">
        <div><dt>Pro Person</dt><dd>55,00&nbsp;€</dd></div>
        <div><dt>Kinder bis 15 Jahre, pro Lebensjahr</dt><dd>3,00&nbsp;€</dd></div>
      </dl>
      <p class="knoepfe">${btnTisch('Tisch für das Rodizio reservieren', 'btn', ' data-zeit="18:00"')}</p>
    </div>
  </div>
</section>

<section class="grill" aria-labelledby="h-grill">
  <div class="rahmen">
    <div class="grill__raster">
      <div>
        <h2 id="h-grill">Steaks vom Grill</h2>
        ${steakTabelle}
        <p class="klein">Die Grammangaben beziehen sich auf das Rohgewicht.</p>
        <p class="knoepfe"><a class="btn btn--dunkel" href="speisekarten.html">Ganze Speisekarte ansehen</a></p>
      </div>
      <figure class="grill__bild">${img('steak', 'Rosa gegrilltes Steak mit Pfefferkörnern, Rucola und Tomate', '(max-width: 960px) 100vw, 560px')}</figure>
    </div>
    <div class="grill__gar">
      <h3>So grillen wir Ihr Steak</h3>
      <p>Sagen Sie uns, wie Sie es mögen. Ohne besonderen Wunsch grillen wir es medium.</p>
      ${garstufen}
    </div>
  </div>
</section>

<section class="mittag" aria-labelledby="h-mittag">
  <div class="rahmen mittag__raster">
    <h2 id="h-mittag">Mittags alle Gerichte für 12,90&nbsp;€</h2>
    <div>
      <p>Montag bis Samstag von 11:15 bis 15:00 Uhr, jede Woche mit neuen Gerichten. An Feiertagen gilt die Mittagskarte nicht.</p>
      <p>Unser Dauerbrenner am Mittag: 160&nbsp;g Hüftsteak mit Baked Potato und Sour Cream für 17,90&nbsp;€.</p>
      <p class="knoepfe"><a class="btn btn--dunkel" href="speisekarten.html#mittagskarte">Mittagskarte ansehen</a></p>
    </div>
  </div>
</section>

<section class="hotelteil" id="hotel" aria-labelledby="h-hotel">
  <div class="rahmen hotelteil__raster">
    <div class="hotelteil__bilder">
      ${img('doppelzimmer-2', 'Doppelzimmer im Hotel Entrada', '(max-width: 960px) 100vw, 660px')}
      ${img('einzelzimmer', 'Einzelzimmer mit Schreibtisch', '(max-width: 960px) 50vw, 330px')}
      ${img('bad', 'Bad mit Dusche und WC', '(max-width: 960px) 50vw, 330px')}
    </div>
    <div>
      <h2 id="h-hotel">Entspannen im Hotel Entrada</h2>
      <p>Tanken Sie Kraft in modernem und zugleich historischem Ambiente. Unser Hotel hat acht komfortabel eingerichtete Einzel- und Doppelzimmer. Zum Abendessen gehen Sie nur nach nebenan.</p>
      ${preisliste}
      <p class="klein">Zimmerpreise pro Nacht ohne Frühstück. Sie können saisonal abweichen.</p>
      <p class="knoepfe">${btnZimmer()}<a class="link" href="hotel.html">Ausstattung und Bilder ansehen</a></p>
    </div>
  </div>
</section>

<section class="feste" aria-labelledby="h-feste">
  ${img('saal', 'Festlich gedeckte Tafel im Saal des Entrada', '100vw', { cls: 'feste__bild' })}
  <div class="rahmen feste__text">
    <h2 id="h-feste">170 Sitzplätze für jeden Anlass</h2>
    <p>Ob Hochzeit, Betriebsfeier, Geschäftsessen oder Event: Ihre Reservierung nehmen wir gerne entgegen.</p>
    <p class="knoepfe"><a class="btn" href="feiern.html">Feier planen</a></p>
  </div>
</section>

<section class="geschichte" id="haus" aria-labelledby="h-haus">
  <div class="rahmen geschichte__raster">
    <figure>${img('haus-tag', 'Das Entrada bei Tag: zweigeschossiger Backsteinbau mit Giebel und Rundbogenfenstern', '(max-width: 960px) 100vw, 680px')}</figure>
    <div>
      <h2 id="h-haus">Ein Gasthaus von 1896</h2>
      <p>Unser Haus wurde 1896 als Gaststätte des Bielefelder Schlachthofs eröffnet. Die gegliederte Fassade aus rotem Backstein und die Rundbogenfenster sind bis heute erhalten.</p>
      <p>Drinnen erwarten Sie der Saal mit Fischgrätparkett und die Lounge, draußen die Terrasse. Im Hotel Entrada trifft gelebte Gastfreundschaft auf besonderes Flair.</p>
    </div>
  </div>
</section>

<section class="anfahrt" aria-labelledby="h-kontakt">
  <div class="rahmen anfahrt__raster">
    <div>
      <h2 id="h-kontakt">Noch Fragen? Wir sind gern für Sie da.</h2>
      <dl class="daten daten--gross">
        <div><dt>Restaurant</dt><dd><a href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a></dd></div>
        <div><dt>Hotel</dt><dd><a href="tel:${b.telHotelHref}">${b.telHotel}</a></dd></div>
        <div><dt>E-Mail</dt><dd><a href="mailto:${b.mail}">${b.mail}</a></dd></div>
        <div><dt>Adresse</dt><dd>${b.strasse}<br>${b.ort}</dd></div>
      </dl>
      ${zeiten}
      <p class="knoepfe"><a class="btn btn--dunkel" href="kontakt.html">Anfahrt und Parken</a></p>
    </div>
    ${karte}
  </div>
</section>`;

/* ---------- Speisekarten ---------- */
const pos = ([n, d, p]) => `<li><div class="pos"><span class="pos__n">${esc(n)}</span><span class="pos__l" aria-hidden="true"></span><span class="pos__p">${eur(p)}</span></div>${d ? `<p>${esc(d)}</p>` : ''}</li>`;
const gruppe = (gr) => gr.steaks
  ? `<section class="gruppe gruppe--steaks" id="${slug(gr.t)}"><h3>${gr.t}</h3>${steakTabelle}<p class="klein">Bitte sagen Sie uns, wie Sie Ihr Steak mögen: englisch (im Fleischkern blutig), medium (innen rosa, kräftige braune Kruste) oder well done (innen ganz durchgegrillt). Ohne Wunsch grillen wir medium. Die Grammangaben beziehen sich auf das Rohgewicht.</p></section>`
  : `<section class="gruppe" id="${slug(gr.t)}"><h3>${gr.t}</h3><ul class="liste">${gr.i.map(pos).join('')}</ul></section>`;
const trink = (x) => (x.u ? `<li class="zwischen">${x.u}</li>` : `<li class="trink"><span class="trink__n">${esc(x.n)}${x.d ? `<small>${esc(x.d)}</small>` : ''}</span><span class="trink__p">${x.p.map(([g, p]) => `<span>${g ? `<i>${g.replace(' ', '&nbsp;')}</i> ` : ''}${eur(p)}</span>`).join('')}</span></li>`);
const tag = (s) => { const [, m, d] = s.split('-'); return `${+d}. ${['', 'Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'][+m]}`; };
const REITER = [['speisekarte', 'Speisekarte'], ['mittagskarte', 'Mittagskarte'], ['getraenke', 'Getränke'], ['cocktails', 'Cocktails']];
const speisekarten = `
<section class="seitenkopf">
  <div class="rahmen seitenkopf__raster">
    <div><h1>Speisekarten</h1><p class="vorspann">Essen und genießen: Steaks vom Grill, Rodizio am Abend und jede Woche neue Mittagsgerichte.</p><p class="knoepfe">${btnTisch()}</p></div>
    <div class="bogen">${img('hueftsteak', 'Hüftsteak mit Baked Potato, Sour Cream und Salat', '(max-width: 760px) 70vw, 420px', { eager: true })}</div>
  </div>
</section>
<div class="rahmen karten" data-reiter>
  <div class="reiter" role="tablist" aria-label="Speisekarten">${REITER.map(([k, n], i) => `<a role="tab" id="tab-${k}" href="#${k}" aria-controls="${k}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${n}</a>`).join('')}</div>

  <section class="blatt" id="speisekarte" role="tabpanel" aria-labelledby="tab-speisekarte">
    <h2 class="nurlesen">Speisekarte</h2>
    <nav class="sprungliste" aria-label="Abschnitte der Speisekarte"><ul>${C.speisen.map((s) => `<li><a href="#${slug(s.t)}">${s.t}</a></li>`).join('')}</ul></nav>
    <section class="rodiziozeile"><h3>Rodizio, jeden Abend ab 18&nbsp;Uhr</h3><p>Frisch vom Spieß am Tisch geschnitten, mit Beilagen, Dips und Salaten vom Büfett. 55,00&nbsp;€ pro Person, Kinder bis 15 Jahre 3,00&nbsp;€ pro Lebensjahr.</p>${btnTisch('Rodizio reservieren', 'btn btn--dunkel', ' data-zeit="18:00"')}</section>
    <div class="spalten">${C.speisen.map(gruppe).join('')}</div>
    <p class="klein allergene">Unsere Speisen enthalten Zusatzstoffe und Allergene. Auf Wunsch liegt eine Liste für Sie bereit.</p>
  </section>

  <section class="blatt" id="mittagskarte" role="tabpanel" aria-labelledby="tab-mittagskarte">
    <div class="blatt__kopf"><h2>Alle Gerichte für 12,90&nbsp;€</h2><p>Montag bis Samstag von 11:15 bis 15:00 Uhr. Die Mittagskarte gilt nicht an Sonn- und Feiertagen.</p></div>
    <div class="mittag2">
      <section class="gruppe"><h3>Dauerbrenner</h3><ul class="liste">${pos(['Hüftsteak, 160 g', 'mit Baked Potato und Sour Cream, von 11:15 bis 15:00 Uhr', '17,90'])}</ul></section>
      <section class="gruppe"><h3>Mittagstisch Plus</h3><p class="klein">Montag bis Freitag von 11:15 bis 15:00 Uhr</p><ul class="liste">${C.mittagPlus.map(pos).join('')}</ul></section>
    </div>
    <h3 class="wochen__titel">Wochenkarte</h3>
    <p class="wochen__hinweis" data-wochen-hinweis>Hier sehen Sie die Wochen der zuletzt veröffentlichten Karte (April bis Juni 2026). Die Gerichte dieser Woche nennen wir Ihnen gern unter <a href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a>.</p>
    <div class="wochen">${C.mittagWochen.map((w) => `<section class="woche" data-von="${w.von}" data-bis="${w.bis}"><h4>${tag(w.von)} bis ${tag(w.bis)}</h4><ul>${w.g.map(([n, d]) => `<li><b>${esc(n)}</b>${d ? ` ${esc(d)}` : ''}</li>`).join('')}</ul></section>`).join('')}</div>
    <p class="klein allergene">Unsere Speisen enthalten Zusatzstoffe und Allergene. Auf Wunsch liegt eine Liste für Sie bereit.</p>
  </section>

  <section class="blatt" id="getraenke" role="tabpanel" aria-labelledby="tab-getraenke">
    <h2 class="nurlesen">Getränke</h2>
    <nav class="sprungliste" aria-label="Abschnitte der Getränkekarte"><ul>${C.getraenke.map((s) => `<li><a href="#${slug(s.t)}">${s.t}</a></li>`).join('')}</ul></nav>
    <div class="spalten">${C.getraenke.map((s) => `<section class="gruppe" id="${slug(s.t)}"><h3>${s.t}</h3><ul class="liste liste--trink">${s.i.map(trink).join('')}</ul>${s.f ? `<p class="klein">${s.f}</p>` : ''}</section>`).join('')}</div>
  </section>

  <section class="blatt" id="cocktails" role="tabpanel" aria-labelledby="tab-cocktails">
    <h2 class="nurlesen">Cocktails</h2>
    <div class="cocktails">
      <section class="gruppe"><h3>Cocktails</h3><ul class="liste">${C.cocktails.map(pos).join('')}</ul></section>
      <div>
        <div class="bogen bogen--klein">${img('cocktails', 'Zwei Cocktails mit Eis und frischer Minze', '(max-width: 760px) 80vw, 440px')}</div>
        <section class="gruppe"><h3>Alkoholfrei</h3><ul class="liste">${C.cocktailsAlkoholfrei.map(pos).join('')}</ul></section>
      </div>
    </div>
  </section>
</div>`;

/* ---------- Hotel ---------- */
const hotel = `
<section class="seitenkopf">
  <div class="rahmen seitenkopf__raster">
    <div><h1>Hotel Entrada</h1><p class="vorspann">Acht komfortable Einzel- und Doppelzimmer in Bielefeld-Mitte. Das Restaurant liegt gleich nebenan.</p><p class="knoepfe">${btnZimmer()}<a class="link" href="tel:${b.telHotelHref}">${b.telHotel}</a></p></div>
    <div class="bogen">${img('doppelzimmer', 'Doppelzimmer mit großem Bett und Schreibtisch', '(max-width: 760px) 70vw, 420px', { eager: true })}</div>
  </div>
</section>
<section class="zimmer" aria-labelledby="h-zimmer">
  <div class="rahmen">
    <div class="textkopf"><h2 id="h-zimmer">Die Zimmer</h2><p>In den hochwertigen Einzel- und Doppelzimmern erwartet Sie eine gehobene und moderne Ausstattung. Die Preise gelten pro Nacht ohne Frühstück und können saisonal abweichen.</p></div>
    <ul class="zimmerliste">${C.zimmer.map((z) => `<li>${img(z.img, z.alt, '(max-width: 760px) 100vw, 400px')}<h3>${z.n}</h3><p class="zimmerliste__p">${z.p.replace(' €', '&nbsp;€')}</p>${btnZimmer('Anfragen', 'btn btn--dunkel', ` data-zimmer="${z.k}" aria-label="${z.n} anfragen"`)}</li>`).join('')}</ul>
  </div>
</section>
<section class="ausstattung" aria-labelledby="h-aus">
  <div class="rahmen ausstattung__raster">
    <div><h2 id="h-aus">Ausstattung und Service</h2><ul class="haken">${C.ausstattung.map((a) => `<li>${a}</li>`).join('')}</ul></div>
    <div class="fruehstueck"><h2>Das Frühstück</h2><p>Morgens erwartet Sie unser Frühstücksteller mit Aufschnitt und frischen Brötchen, dazu warme Kaffeespezialitäten.</p><dl class="preise"><div><dt>Pro Person</dt><dd>15,00&nbsp;€</dd></div><div><dt>Frühstückszeit</dt><dd>7:00 bis 9:00 Uhr</dd></div></dl><p class="klein">Andere Zeiten sind nach Vereinbarung möglich.</p></div>
  </div>
</section>
<section class="bilder" aria-labelledby="h-bilder">
  <div class="rahmen"><h2 id="h-bilder">Bilder aus dem Hotel</h2>
  <ul class="galerie" data-galerie>${C.galerie.map(([n, a]) => { const d = DIMS[n]; return `<li><a href="assets/img/${n}-${d.ws[d.ws.length - 1]}.webp" data-alt="${esc(a)}">${img(n, a, '(max-width: 760px) 46vw, 300px')}</a></li>`; }).join('')}</ul></div>
</section>
<section class="aufruf" aria-labelledby="h-anfrage">
  <div class="rahmen aufruf__raster">
    ${img('team', 'Mitarbeiterin am Tresen des Hotels Entrada', '(max-width: 760px) 100vw, 480px')}
    <div><h2 id="h-anfrage">Wir prüfen Ihren Wunschtermin persönlich</h2><p>Senden Sie uns Ihre Reisedaten online. Unser Team meldet sich mit dem genauen Zimmerpreis und der Verfügbarkeit bei Ihnen.</p><p>Telefonisch erreichen Sie uns täglich von 11:00 bis 15:00 Uhr und von 17:30 bis 23:00 Uhr unter <a href="tel:${b.telHotelHref}">${b.telHotel}</a>.</p><p class="knoepfe">${btnZimmer()}<a class="link" href="${mailto('Zimmeranfrage')}">E-Mail schreiben</a></p></div>
  </div>
</section>`;

/* ---------- Feiern ---------- */
const feierMail = mailto('Anfrage für eine Feier', 'Guten Tag,\n\nwir möchten gern im Entrada feiern.\n\nAnlass:\nDatum:\nUhrzeit:\nPersonenzahl:\nÜbernachtung gewünscht (Anzahl Zimmer):\n\nMit freundlichen Grüßen\n');
const feiern = `
<section class="seitenkopf">
  <div class="rahmen seitenkopf__raster">
    <div><h1>Feiern im Entrada</h1><p class="vorspann">Unser Saal bietet 170 Sitzplätze für Hochzeiten, Betriebsfeiern, Geschäftsessen und Events.</p><p class="knoepfe"><a class="btn" href="${feierMail}">Feier per E-Mail anfragen</a><a class="link" href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a></p></div>
    <div class="bogen">${img('saal', 'Gedeckte Tafel im Saal', '(max-width: 760px) 70vw, 420px', { eager: true })}</div>
  </div>
</section>
<section class="feierteil" aria-labelledby="h-abend">
  <div class="rahmen feierteil__raster">
    <figure>${img('buffet', 'Büfett mit Vorspeisen, Salaten und Saucen', '(max-width: 960px) 100vw, 640px')}</figure>
    <div><h2 id="h-abend">Essen für die ganze Runde</h2><p>Für Gruppen eignet sich das Rodizio besonders gut: Das Fleisch kommt am Spieß an den Tisch, Salate und Dips holen sich Ihre Gäste vom Büfett. Pro Person kostet es 55,00&nbsp;€.</p><p>Sie möchten lieber von der Karte essen? Auch das planen wir gern mit Ihnen.</p><p class="knoepfe"><a class="link" href="speisekarten.html">Speisekarten ansehen</a></p></div>
  </div>
  <div class="rahmen feierteil__raster feierteil__raster--um">
    <figure>${img('hotel-eingang', 'Eingang des Hotels Entrada mit Parkplätzen davor', '(max-width: 960px) 100vw, 640px')}</figure>
    <div><h2>Übernachten, wo gefeiert wird</h2><p>In den acht Zimmern des Hotels schlafen Ihre Gäste direkt nebenan. Die Parkplätze am Hotel sind kostenlos.</p><p class="knoepfe">${btnZimmer('Zimmer anfragen', 'btn btn--dunkel')}</p></div>
  </div>
</section>
<section class="planen" aria-labelledby="h-planen">
  <div class="rahmen"><h2 id="h-planen">Das hilft uns bei der Planung</h2><ul class="haken"><li>Anlass und Wunschdatum</li><li>Uhrzeit und ungefähre Dauer</li><li>Zahl der Erwachsenen und Kinder</li><li>Essenswünsche und Unverträglichkeiten</li><li>Zimmer für Gäste, die übernachten</li></ul>
  <p class="knoepfe"><a class="btn btn--dunkel" href="${feierMail}">Feier per E-Mail anfragen</a><a class="link" href="tel:${b.telRestaurantHref}">Lieber anrufen: ${b.telRestaurant}</a></p></div>
</section>`;

/* ---------- Kontakt ---------- */
const kontakt = `
<section class="seitenkopf seitenkopf--schmal">
  <div class="rahmen"><h1>Kontakt und Anfahrt</h1><p class="vorspann">${b.strasse}, ${b.ort}</p><p class="status" data-status hidden></p></div>
</section>
<section class="wege" id="reservieren" aria-label="Reservieren">
  <div class="rahmen wege__raster">
    <article><h2>Restaurant</h2><p>Reservieren Sie Ihren Tisch online oder telefonisch. Für mehr als 10 Personen rufen Sie uns bitte an.</p><p class="wege__tel"><a href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a></p>${btnTisch()}</article>
    <article><h2>Hotel</h2><p>Fragen Sie Ihr Zimmer online an. Preis und Verfügbarkeit bestätigt Ihnen unser Team persönlich.</p><p class="wege__tel"><a href="tel:${b.telHotelHref}">${b.telHotel}</a></p>${btnZimmer()}</article>
  </div>
</section>
<section class="anfahrt" aria-labelledby="h-anfahrt">
  <div class="rahmen anfahrt__raster">
    <div>
      <h2 id="h-anfahrt">So finden Sie uns</h2>
      <dl class="strecken">
        <div><dt>Mit dem Auto</dt><dd>Kostenlose Parkplätze am Hotel</dd></div>
        <div><dt>Mit dem Bus</dt><dd>Haltestelle Arbeitsamt, etwa 50 Meter entfernt</dd></div>
        <div><dt>Mit der Stadtbahn</dt><dd>Station Jahnplatz, etwa 600 Meter entfernt</dd></div>
        <div><dt>Mit der Bahn</dt><dd>Bielefeld Hauptbahnhof, etwa 850 Meter entfernt</dd></div>
      </dl>
      <p class="klein">Entfernungen in Luftlinie.</p>
      <p class="knoepfe"><a class="btn btn--dunkel" href="${route}" target="_blank" rel="noopener">Route in Google Maps öffnen</a></p>
    </div>
    ${karte}
  </div>
</section>
<section class="kontaktdaten" aria-labelledby="h-daten">
  <div class="rahmen kontaktdaten__raster">
    <div><h2 id="h-daten">Öffnungszeiten</h2>${zeiten}</div>
    <div><h2>Schreiben Sie uns</h2><dl class="daten daten--gross"><div><dt>E-Mail</dt><dd><a href="mailto:${b.mail}">${b.mail}</a></dd></div><div><dt>Fax</dt><dd>${b.fax}</dd></div><div><dt>Post</dt><dd>ENTRADA Hotel-Restaurant<br>${b.strasse}<br>${b.ort}</dd></div></dl></div>
  </div>
</section>`;

/* ---------- Rechtliches ---------- */
const impressum = `
<section class="seitenkopf seitenkopf--schmal"><div class="rahmen"><h1>Impressum</h1></div></section>
<div class="rahmen text">
  <h2>ENTRADA Hotel-Restaurant</h2>
  <p>Inhaber: ${b.inhaber}<br>${b.strasse}<br>${b.ort}</p>
  <p>Telefon Restaurant: <a href="tel:${b.telRestaurantHref}">${b.telRestaurant}</a><br>Telefon Hotel: <a href="tel:${b.telHotelHref}">${b.telHotel}</a><br>Fax: ${b.fax}<br>E-Mail: <a href="mailto:${b.mail}">${b.mail}</a></p>
  ${LIVE ? '' : `<h2>Verantwortlich für diesen Entwurf</h2>
  <p>Diese Seite ist ein Gestaltungsentwurf und nicht die offizielle Website des ENTRADA. Erstellt von der Lucidence AI UG (haftungsbeschränkt), Bielefelder Straße 66 A, 32756 Detmold, Amtsgericht Lemgo, HRB 12114. Weitere Angaben: <a href="https://lucidence.ai/legal/impressum" rel="noopener">Impressum von Lucidence AI</a>.</p>`}
  <h2>Informationspflichten</h2>
  <p>Wir haben die Informationen auf den Webseiten nach bestem Wissen zusammengestellt. Sie können sich jedoch jederzeit ändern, insbesondere um einer technischen beziehungsweise wirtschaftlichen Weiterentwicklung oder geänderten Einsatz- und Rahmenbedingungen Rechnung zu tragen, ohne dass es einer Ankündigung oder eines Hinweises auf die Änderung bedarf.</p>
  <p>Die Webseiten dienen allein der Information. Sie enthalten keinerlei verbindliche Garantien, Gewährleistungen oder Zusicherungen. Verbindliche Aussagen können nur im Einzelfall auf eine konkrete Anfrage hin getroffen werden.</p>
  <h2>Links</h2>
  <p>Die Seiten des Internetauftritts enthalten auch Verknüpfungen (sogenannte „Hyperlinks“) zu Webseiten im Internet, die von Dritten gepflegt werden und deren Inhalte uns nicht bekannt sind. Wir vermitteln lediglich den Zugang zu diesen Webseiten und übernehmen keinerlei Verantwortung für deren Inhalte. Unsere Links zu fremden Internetseiten dienen lediglich zur Erleichterung der Navigation. Wir machen uns die auf den verlinkten Seiten dargestellten Aussagen nicht zu eigen. Insbesondere haften wir nicht für dort begangene Verstöße gegen gesetzliche Bestimmungen und Rechte Dritter.</p>
  <h2>Karte</h2>
  <p>Kartendaten: © <a href="https://www.openstreetmap.org/copyright" rel="noopener">OpenStreetMap-Mitwirkende</a>, Open Database License.</p>
</div>`;

const datenschutz = `
<section class="seitenkopf seitenkopf--schmal"><div class="rahmen"><h1>Datenschutz</h1></div></section>
<div class="rahmen text">
  ${LIVE ? '' : `<p class="kasten">Diese Texte sind ein Entwurf. Vor der Veröffentlichung muss eine Rechtsberatung oder ein Datenschutzbeauftragter sie prüfen und vervollständigen.</p>`}
  <h2>Das Wichtigste in Kürze</h2>
  <p>Diese Website setzt keine Cookies, nutzt keine Besucherstatistik und speichert nichts auf Ihrem Gerät. Schriften, Bilder und die Karte liegen auf demselben Server wie die Website selbst.</p>
  <h2>Verantwortlich</h2>
  <p>ENTRADA Hotel-Restaurant, Inhaber: ${b.inhaber}, ${b.strasse}, ${b.ort}, <a href="mailto:${b.mail}">${b.mail}</a></p>
  <h2>Aufruf der Website</h2>
  <p>${LIVE ? 'Beim Aufruf der Website verarbeitet der Hoster technisch notwendige Daten wie die IP-Adresse, die Uhrzeit und die aufgerufene Seite.' : 'Dieser Entwurf liegt bei GitHub Pages, einem Dienst der GitHub Inc. in den USA. Beim Aufruf verarbeitet GitHub technisch notwendige Daten wie die IP-Adresse, die Uhrzeit und die aufgerufene Seite. Für die fertige Website wird hier der endgültige Hoster genannt.'}</p>
  <h2>Anfragen per Telefon und E-Mail</h2>
  <p>Wenn Sie uns anrufen oder schreiben, verwenden wir Ihre Angaben wie Name, Firma, Adresse, Telefonnummer, E-Mail und die Art der Anfrage nur, um Ihre Anfrage zu beantworten. Wir geben sie nicht ohne Ihre Zustimmung an Dritte weiter.</p>
  <h2>Online-Reservierung</h2>
  <p>${LIVE ? '' : 'In diesem Entwurf ist „Tisch reservieren“ bereits mit der Buchungsseite verbunden: Was Sie dort absenden, wird als Reservierung gesendet und gespeichert. „Zimmer anfragen“ ist noch eine Vorschau, die nichts sendet und nichts speichert. '}Die Buchungsseite von Lucidence öffnet sich erst, wenn Sie auf „Tisch reservieren“${LIVE ? ' oder „Zimmer anfragen“' : ''} klicken. Anbieter ist die Lucidence AI UG (haftungsbeschränkt), Detmold, die Ihre Reservierungsdaten in unserem Auftrag verarbeitet.</p>
  <h2>Ihre Rechte</h2>
  <p>Sie können Auskunft über Ihre gespeicherten Daten verlangen, sie berichtigen oder löschen lassen und der Verarbeitung widersprechen. Außerdem können Sie sich bei der Landesbeauftragten für Datenschutz und Informationsfreiheit Nordrhein-Westfalen beschweren.</p>
</div>`;

/* ---------- Ausgabe ---------- */
const P = {
  'index.html': { title: 'ENTRADA Hotel & Restaurant in Bielefeld', desc: 'Steakhaus und Hotel in einem Backsteinhaus von 1896: Steaks vom Grill, Rodizio ab 18 Uhr, acht Zimmer und 170 Sitzplätze für Feiern in Bielefeld-Mitte.', main: start, cls: 's-start' },
  'speisekarten.html': { title: 'Speisekarten | ENTRADA Bielefeld', desc: 'Speisekarte, Mittagskarte, Getränke und Cocktails des Restaurants ENTRADA in Bielefeld mit allen Preisen.', main: speisekarten },
  'hotel.html': { title: 'Hotel ENTRADA in Bielefeld-Mitte', desc: 'Acht Einzel- und Doppelzimmer mit kostenlosem WLAN und Parkplätzen in Bielefeld-Mitte. Zimmer ab 70 Euro pro Nacht.', main: hotel },
  'feiern.html': { title: 'Feiern im ENTRADA Bielefeld', desc: '170 Sitzplätze für Hochzeit, Betriebsfeier, Geschäftsessen und Events in Bielefeld, mit Hotelzimmern nebenan.', main: feiern },
  'kontakt.html': { title: 'Kontakt und Anfahrt | ENTRADA Bielefeld', desc: 'Telefon, Öffnungszeiten, Anfahrt und Parkplätze: ENTRADA, Walther-Rathenau-Straße 28, 33602 Bielefeld.', main: kontakt },
  'impressum.html': { title: 'Impressum | ENTRADA Bielefeld', desc: 'Impressum des ENTRADA Hotel-Restaurant in Bielefeld.', main: impressum },
  'datenschutz.html': { title: 'Datenschutz | ENTRADA Bielefeld', desc: 'Datenschutzhinweise des ENTRADA Hotel-Restaurant in Bielefeld.', main: datenschutz },
};
for (const [f, p] of Object.entries(P)) fs.writeFileSync(path.join(OUT, f), page(f, p).replace(/\n{2,}/g, '\n'));
console.log('ok', Object.keys(P).length, 'Seiten', LIVE ? '(live)' : '(Entwurf)');
