(() => {
  'use strict';
  const K = window.ENTRADA || {};
  const TEL = {
    restaurant: { zahl: '0521 520 29 39', href: 'tel:+495215202939' },
    hotel: { zahl: '0521 98 64 09 30', href: 'tel:+4952198640930' },
  };
  const MAIL = 'info@entrada-bielefeld.de';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attr = {}, ...kinder) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attr)) {
      if (v === false || v == null) continue;
      if (k === 'text') n.textContent = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    n.append(...kinder.filter((k) => k != null));
    return n;
  };

  /* ---------- Datum und Uhrzeit in Bielefeld ---------- */
  const zwei = (n) => String(n).padStart(2, '0');
  const jetzt = () => {
    const t = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
    return { iso: `${t.year}-${t.month}-${t.day}`, min: +t.hour * 60 + +t.minute };
  };
  const plusTage = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  const wtag = (iso) => new Date(`${iso}T12:00:00Z`).getUTCDay();
  const lang = (iso) => new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(`${iso}T12:00:00Z`));
  const minuten = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const uhr = (m) => `${zwei(Math.floor(m / 60))}:${zwei(m % 60)}`;
  const zeitenAm = (iso) => (K.sondertage && K.sondertage[iso] ? K.sondertage[iso].zeiten : (K.oeffnungszeiten || {})[wtag(iso)]) || [];
  const istDatum = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s || '');

  /* ---------- Hinweise oben ---------- */
  const halter = $('#hinweise');
  if (halter) {
    const heute = jetzt().iso;
    for (const h of K.hinweise || []) {
      if (!h.text || (h.von && heute < h.von) || (h.bis && heute > h.bis)) continue;
      halter.append(el('div', { class: 'hinweis', role: 'note' }, el('p', { text: h.text })));
    }
  }

  /* ---------- Live-Status ---------- */
  const status = () => {
    const { iso, min } = jetzt();
    const sonder = K.sondertage && K.sondertage[iso];
    const heute = zeitenAm(iso);
    const offen = heute.find(([a, b]) => min >= minuten(a) && min < minuten(b));
    const spaeter = heute.find(([a]) => min < minuten(a));
    if (offen && sonder) return { offen: true, text: sonder.text };
    if (offen) return { offen: true, text: `Jetzt geöffnet bis ${offen[1] === '24:00' ? 'Mitternacht' : `${offen[1]} Uhr`}` };
    if (sonder && spaeter) return { text: sonder.text };
    if (spaeter) return { text: `Heute ab ${spaeter[0]} Uhr geöffnet` };
    for (let i = 1; i < 8; i++) {
      const t = plusTage(iso, i); const z = zeitenAm(t);
      if (z.length) {
        const wann = i === 1 ? 'Morgen' : `Am ${new Intl.DateTimeFormat('de-DE', { weekday: 'long', timeZone: 'UTC' }).format(new Date(`${t}T12:00:00Z`))}`;
        const grund = sonder ? sonder.text : heute.length ? 'Für heute geschlossen' : 'Sonntag ist Ruhetag';
        return { text: `${grund}. ${wann} ab ${z[0][0]} Uhr geöffnet` };
      }
    }
    return null;
  };
  const zeigeStatus = () => {
    const s = status();
    $$('[data-status]').forEach((n) => { n.hidden = !s; if (s) { n.textContent = `Restaurant: ${s.text}`; n.dataset.offen = s.offen ? 'ja' : 'nein'; } });
  };
  zeigeStatus(); setInterval(zeigeStatus, 60000);

  /* ---------- Menü ---------- */
  const mb = $('.kopf__menue'); const nav = $('#navigation');
  const menue = (auf) => { mb.setAttribute('aria-expanded', auf); nav.classList.toggle('offen', auf); };
  if (mb) {
    mb.addEventListener('click', () => menue(mb.getAttribute('aria-expanded') !== 'true'));
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) menue(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('offen')) { menue(false); mb.focus(); } });
  }

  /* ---------- Rodizio-Karte ---------- */
  $$('.wende__karte').forEach((k) => k.addEventListener('click', () => {
    const stopp = k.getAttribute('aria-pressed') !== 'true';
    k.setAttribute('aria-pressed', stopp);
    const t = $('.wende__text', k.parentElement); t.textContent = '';
    t.append(el('b', { text: stopp ? 'Rot liegt oben. ' : 'Grün liegt oben. ' }), stopp ? 'Sie machen eine Pause oder sind satt. Zum Weiteressen einfach wieder umdrehen.' : 'Wir kommen mit dem nächsten Spieß an Ihren Tisch.');
  }));

  /* ---------- Speisekarten: Reiter ---------- */
  const reiter = $('[data-reiter]');
  if (reiter) {
    const tabs = $$('[role="tab"]', reiter); const blaetter = $$('[role="tabpanel"]', reiter);
    const zeige = (id) => {
      tabs.forEach((t) => { const an = t.getAttribute('aria-controls') === id; t.setAttribute('aria-selected', an); t.tabIndex = an ? 0 : -1; });
      blaetter.forEach((b) => { b.hidden = b.id !== id; });
    };
    const ausHash = (sprung) => {
      const ziel = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      const blatt = ziel && ziel.closest('[role="tabpanel"]');
      zeige(blatt ? blatt.id : blaetter[0].id);
      if (sprung && blatt && ziel !== blatt) ziel.scrollIntoView();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', (e) => { e.preventDefault(); const id = t.getAttribute('aria-controls'); zeige(id); history.replaceState(null, '', `#${id}`); });
      t.addEventListener('keydown', (e) => {
        const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!d) return;
        e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.click(); n.focus();
      });
    });
    window.addEventListener('hashchange', () => ausHash(true)); ausHash(true);
    const heute = jetzt().iso; const woche = $$('.woche', reiter).find((w) => heute >= w.dataset.von && heute <= w.dataset.bis);
    if (woche) { woche.classList.add('woche--jetzt'); woche.parentElement.prepend(woche); const h = $('[data-wochen-hinweis]', reiter); if (h) h.textContent = 'Die Gerichte wechseln jede Woche.'; }
  }

  /* ---------- Bildansicht ---------- */
  const galerie = $('[data-galerie]');
  if (galerie) {
    const links = $$('a', galerie); let i = 0;
    const bild = el('img', { alt: '' }); const text = el('p'); const zahl = el('p');
    const setze = (n) => { i = (n + links.length) % links.length; bild.src = links[i].href; bild.alt = links[i].dataset.alt; text.textContent = links[i].dataset.alt; zahl.textContent = `${i + 1} von ${links.length}`; };
    const lupe = el('dialog', { class: 'lupe', 'aria-label': 'Bildansicht' },
      el('div', { class: 'lupe__zeile' }, zahl, el('button', { type: 'button', text: 'Schließen', onclick: () => lupe.close() })),
      el('figure', {}, bild),
      el('div', { class: 'lupe__zeile' }, el('button', { type: 'button', text: 'Zurück', onclick: () => setze(i - 1) }), text, el('button', { type: 'button', text: 'Weiter', onclick: () => setze(i + 1) })));
    lupe.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') setze(i + 1); if (e.key === 'ArrowLeft') setze(i - 1); });
    lupe.addEventListener('click', (e) => { if (e.target.tagName === 'FIGURE') lupe.close(); });
    let x0 = null;
    lupe.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lupe.addEventListener('touchend', (e) => { if (x0 === null) return; const d = e.changedTouches[0].clientX - x0; x0 = null; if (Math.abs(d) > 50) setze(i + (d < 0 ? 1 : -1)); });
    document.body.append(lupe);
    links.forEach((a, n) => a.addEventListener('click', (e) => { e.preventDefault(); setze(n); lupe.showModal(); }));
  }

  /* ---------- Reservieren ---------- */
  const ZIMMER = { einzel: ['Einzelzimmer', '70,00 bis 90,00 €'], doppel: ['Doppelzimmer', '90,00 bis 120,00 €'], 'doppel-einzel': ['Doppelzimmer zur Einzelnutzung', '85,50 bis 110,00 €'] };
  const link = (art) => { const u = String((art === 'hotel' ? K.hotelBookingUrl : K.restaurantBookingUrl) || '').trim(); try { return u && new URL(u).protocol === 'https:' ? new URL(u) : null; } catch { return null; } };
  const vonLucidence = (u) => /(^|\.)lucidence\.ai$/.test(u.hostname);
  let dialog; let titel; let zeile; let inhalt; let fuss;

  const baue = () => {
    titel = el('h2', { id: 'dialog-titel' }); zeile = el('p');
    inhalt = el('div', { class: 'dialog__inhalt' }); fuss = el('div', { class: 'dialog__fuss' });
    dialog = el('dialog', { class: 'dialog', 'aria-labelledby': 'dialog-titel' },
      el('div', { class: 'dialog__kopf' }, el('div', {}, titel, zeile), el('button', { class: 'dialog__zu', type: 'button', 'aria-label': 'Schließen', text: '×', onclick: () => dialog.close() })),
      inhalt, fuss);
    dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener('close', () => { inhalt.textContent = ''; });
    document.body.append(dialog);
  };

  function oeffne(art, vor = {}) {
    if (!dialog) baue();
    const u = link(art); const tel = TEL[art];
    if (u && !vonLucidence(u)) { window.open(u.href, '_blank', 'noopener'); return; }
    titel.textContent = art === 'hotel' ? 'Zimmer anfragen' : 'Tisch reservieren';
    zeile.textContent = art === 'hotel' ? 'Hotel Entrada' : 'Restaurant Entrada';
    inhalt.textContent = ''; inhalt.className = 'dialog__inhalt'; fuss.textContent = '';
    fuss.append(el('p', {}, 'Lieber telefonisch? ', el('a', { href: tel.href, text: tel.zahl })));
    if (u) {
      // Echte Buchungsseite: Datum, Personenzahl und Uhrzeit werden übergeben.
      u.searchParams.set('lang', 'de');
      if (istDatum(vor.date)) u.searchParams.set('date', vor.date);
      if (/^\d{1,2}$/.test(vor.partySize || '')) u.searchParams.set('partySize', vor.partySize);
      if (/^\d{2}:\d{2}$/.test(vor.time || '')) u.searchParams.set('time', vor.time);
      inhalt.className += ' dialog__inhalt--rahmen';
      inhalt.append(el('iframe', { src: u.href, title: titel.textContent, sandbox: 'allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox' }));
      fuss.firstChild.append(' oder ', el('a', { href: u.href, target: '_blank', rel: 'noopener', text: 'im neuen Fenster öffnen' }));
    } else if (K.preview !== false) (art === 'hotel' ? vorschauHotel : vorschauTisch)(vor);
    else {
      inhalt.append(el('div', { class: 'schritt' },
        el('p', { text: art === 'hotel' ? 'Rufen Sie uns an oder schreiben Sie uns. Wir nennen Ihnen gern den genauen Preis und freie Zimmer.' : 'Rufen Sie uns an oder schreiben Sie uns. Wir reservieren Ihren Tisch gern persönlich.' }),
        el('a', { class: 'btn', href: tel.href, text: tel.zahl }),
        el('a', { class: 'btn btn--leer', href: `mailto:${MAIL}`, text: 'E-Mail schreiben' })));
    }
    if (!dialog.open) dialog.showModal();
  }

  const feld = (id, name, node) => { node.id = id; return el('div', { class: 'feld' }, el('label', { for: id, text: name }), node); };
  const probe = (t) => el('p', { class: 'probe', text: t });
  const kontaktfelder = (p, telPflicht) => ({
    name: el('input', { type: 'text', autocomplete: 'name', maxlength: 100 }), tel: el('input', { type: 'tel', autocomplete: 'tel', maxlength: 30 }),
    mail: el('input', { type: 'email', autocomplete: 'email', maxlength: 120 }), text: el('textarea', { rows: 2, maxlength: 500 }),
    ok: el('input', { type: 'checkbox' }), p, telPflicht,
  });
  const zeigeKontakt = (f, platz) => [
    feld(`${f.p}-name`, 'Ihr Name', f.name),
    el('div', { class: 'reihe' }, feld(`${f.p}-tel`, f.telPflicht ? 'Telefonnummer' : 'Telefonnummer (freiwillig)', f.tel), feld(`${f.p}-mail`, 'E-Mail (freiwillig)', f.mail)),
    feld(`${f.p}-text`, platz, f.text),
    el('label', { class: 'wahl' }, f.ok, el('span', {}, 'Ich stimme der Verarbeitung meiner Angaben gemäß der ', el('a', { href: 'datenschutz.html', target: '_blank', text: 'Datenschutzerklärung' }), ' zu.')),
  ];
  const pruefeKontakt = (f, meldung) => {
    const fehler = (t, n) => { meldung.textContent = t; n.focus(); return false; };
    if (!f.name.value.trim()) return fehler('Bitte geben Sie Ihren Namen ein.', f.name);
    if (f.telPflicht && !f.tel.value.trim()) return fehler('Bitte geben Sie Ihre Telefonnummer ein, damit wir uns melden können.', f.tel);
    if (f.tel.value.trim() && !/^[\d\s\-+()/]{5,30}$/.test(f.tel.value.trim())) return fehler('Bitte prüfen Sie Ihre Telefonnummer.', f.tel);
    if (f.mail.value.trim() && !f.mail.checkValidity()) return fehler('Bitte prüfen Sie Ihre E-Mail-Adresse.', f.mail);
    if (!f.ok.checked) return fehler('Bitte stimmen Sie der Datenschutzerklärung zu.', f.ok);
    meldung.textContent = ''; return true;
  };
  const fertig = (ueber, satz, liste, nochmal) => {
    inhalt.textContent = '';
    const h = el('h3', { text: ueber, tabindex: '-1' });
    inhalt.append(el('div', { class: 'schritt fertig' }, el('div', { class: 'fertig__fenster', 'aria-hidden': 'true' }), h, el('p', { text: satz }),
      el('dl', {}, ...liste.filter(([, v]) => v).map(([k, v]) => el('div', {}, el('dt', { text: k }), el('dd', { text: v })))),
      probe('Dies ist eine Vorschau. Es wurde nichts gebucht, gesendet oder gespeichert.'),
      el('div', { class: 'schritt__knoepfe' }, el('button', { class: 'btn btn--leer', type: 'button', text: 'Noch einmal ansehen', onclick: nochmal }), el('button', { class: 'btn', type: 'button', text: 'Schließen', onclick: () => dialog.close() }))));
    inhalt.scrollTop = 0; h.focus({ preventScroll: true });
  };
  const naechsterOffen = (iso) => { let t = iso; for (let i = 0; i < 14 && !zeitenAm(t).length; i++) t = plusTage(t, 1); return t; };

  /* Vorschau Restaurant: dieselben Schritte wie auf der Lucidence-Buchungsseite */
  function vorschauTisch(vor) {
    const { iso: heute, min } = jetzt();
    const personen = el('select', {}, ...Array.from({ length: 10 }, (_, i) => el('option', { value: i + 1, text: `${i + 1} ${i ? 'Personen' : 'Person'}` })), el('option', { value: 'mehr', text: 'Mehr als 10 Personen' }));
    personen.value = vor.partySize || '2';
    const datum = el('input', { type: 'date', min: heute, max: plusTage(heute, 182) });
    datum.value = istDatum(vor.date) && vor.date >= heute ? vor.date : naechsterOffen(heute);
    const raster = el('div', { class: 'zeitwahl__raster' }); const gruppe = el('fieldset', { class: 'zeitwahl' }, el('legend', { text: 'Uhrzeit' }), raster);
    const info = el('p', { class: 'meldung', role: 'status' }); const m2 = el('p', { class: 'meldung meldung--fehler', role: 'alert' });
    const weiter = el('button', { class: 'btn', type: 'submit', text: 'Weiter' });
    let zeit = vor.time || null;
    const slots = () => {
      raster.textContent = ''; info.textContent = ''; gruppe.hidden = true; weiter.disabled = true;
      if (personen.value === 'mehr') { info.textContent = `Für Gruppen ab 11 Personen rufen Sie uns bitte an: ${TEL.restaurant.zahl}`; return; }
      const d = datum.value; if (!istDatum(d)) return;
      if (d < heute) { info.textContent = 'Bitte wählen Sie ein Datum ab heute.'; return; }
      const z = zeitenAm(d);
      if (!z.length) { info.textContent = `${lang(d)}: An diesem Tag haben wir geschlossen. Bitte wählen Sie ein anderes Datum.`; return; }
      const alle = z.flatMap(([a, b]) => { const r = []; for (let t = Math.ceil(minuten(a) / 30) * 30; t <= minuten(b) - 90; t += 30) r.push(t); return r; }).filter((t) => d > heute || t >= min + 15);
      if (!alle.length) { info.textContent = 'Heute sind keine Zeiten mehr frei. Bitte wählen Sie ein anderes Datum.'; return; }
      info.textContent = lang(d); gruppe.hidden = false;
      if (!alle.some((t) => uhr(t) === zeit)) zeit = null;
      alle.forEach((t) => { const i = el('input', { type: 'radio', name: 'zeit', value: uhr(t), checked: uhr(t) === zeit, onchange: () => { zeit = i.value; weiter.disabled = false; } }); raster.append(el('label', {}, i, el('span', { text: uhr(t) }))); });
      weiter.disabled = !zeit;
    };
    personen.addEventListener('change', slots); datum.addEventListener('change', slots);
    const f = kontaktfelder('t', false);
    const s1 = el('form', { class: 'schritt', novalidate: true }, el('div', { class: 'reihe' }, feld('t-personen', 'Personen', personen), feld('t-datum', 'Datum', datum)), info, gruppe, weiter);
    const kurz = el('p', { class: 'meldung' });
    const s2 = el('form', { class: 'schritt', novalidate: true, hidden: true }, kurz, ...zeigeKontakt(f, 'Anmerkungen, zum Beispiel Kinderstuhl oder Geburtstag'), m2,
      el('div', { class: 'schritt__knoepfe' }, el('button', { class: 'btn btn--leer', type: 'button', text: 'Zurück', onclick: () => { s2.hidden = true; s1.hidden = false; } }), el('button', { class: 'btn', type: 'submit', text: 'Jetzt reservieren' })));
    const leute = () => personen.selectedOptions[0].textContent;
    s1.addEventListener('submit', (e) => { e.preventDefault(); if (!zeit || weiter.disabled) return; kurz.textContent = `Tisch für ${leute()} am ${lang(datum.value)} um ${zeit} Uhr`; s1.hidden = true; s2.hidden = false; inhalt.scrollTop = 0; f.name.focus({ preventScroll: true }); });
    s2.addEventListener('submit', (e) => { e.preventDefault(); if (pruefeKontakt(f, m2)) fertig('Reservierung bestätigt', 'Wir freuen uns auf Ihren Besuch!', [['Personen', leute()], ['Datum', lang(datum.value)], ['Uhrzeit', `${zeit} Uhr`], ['Name', f.name.value.trim()]], () => { inhalt.textContent = ''; vorschauTisch({}); }); });
    inhalt.append(probe('Vorschau: So läuft die Online-Reservierung ab. Es wird nichts gesendet.'), s1, s2); slots();
  }

  /* Vorschau Hotel: eine Anfrage, die das Team bestätigt */
  function vorschauHotel(vor) {
    const heute = jetzt().iso;
    const an = el('input', { type: 'date', min: heute, max: plusTage(heute, 365) }); const ab = el('input', { type: 'date', min: plusTage(heute, 1), max: plusTage(heute, 380) });
    an.value = istDatum(vor.anreise) && vor.anreise >= heute ? vor.anreise : ''; ab.value = istDatum(vor.abreise) ? vor.abreise : '';
    const gaeste = el('select', {}, el('option', { value: 1, text: '1 Gast' }), el('option', { value: 2, text: '2 Gäste' }), el('option', { value: 'mehr', text: 'Mehr Gäste' }));
    const art = el('select', {}, ...Object.entries(ZIMMER).map(([k, [n]]) => el('option', { value: k, text: n })));
    art.value = ZIMMER[vor.zimmer] ? vor.zimmer : 'doppel'; gaeste.value = art.value === 'doppel' ? '2' : '1';
    const frueh = el('input', { type: 'checkbox' }); const preis = el('p', { class: 'meldung', role: 'status' });
    const m1 = el('p', { class: 'meldung meldung--fehler', role: 'alert' }); const m2 = el('p', { class: 'meldung meldung--fehler', role: 'alert' });
    const naechte = () => Math.round((new Date(`${ab.value}T12:00:00Z`) - new Date(`${an.value}T12:00:00Z`)) / 864e5);
    const nText = () => { const n = naechte(); return n === 1 ? '1 Nacht' : `${n} Nächte`; };
    const zeigePreis = () => { preis.textContent = `${ZIMMER[art.value][0]}: ${ZIMMER[art.value][1]} pro Nacht ohne Frühstück`; };
    art.addEventListener('change', () => { zeigePreis(); if (art.value !== 'doppel') gaeste.value = '1'; });
    gaeste.addEventListener('change', () => { if (gaeste.value === '2') { art.value = 'doppel'; zeigePreis(); } });
    an.addEventListener('change', () => { if (istDatum(an.value)) { ab.min = plusTage(an.value, 1); if (!ab.value || ab.value <= an.value) ab.value = plusTage(an.value, 1); } });
    const f = kontaktfelder('h', true);
    const s1 = el('form', { class: 'schritt', novalidate: true }, el('div', { class: 'reihe' }, feld('h-an', 'Anreise', an), feld('h-ab', 'Abreise', ab)), el('div', { class: 'reihe' }, feld('h-gaeste', 'Gäste', gaeste), feld('h-art', 'Zimmer', art)), preis,
      el('label', { class: 'wahl' }, frueh, el('span', { text: 'Mit Frühstück, 15,00 € pro Person' })), m1, el('button', { class: 'btn', type: 'submit', text: 'Weiter' }));
    const kurz = el('p', { class: 'meldung' });
    const s2 = el('form', { class: 'schritt', novalidate: true, hidden: true }, kurz, ...zeigeKontakt(f, 'Anmerkungen, zum Beispiel späte Anreise'), m2,
      el('div', { class: 'schritt__knoepfe' }, el('button', { class: 'btn btn--leer', type: 'button', text: 'Zurück', onclick: () => { s2.hidden = true; s1.hidden = false; } }), el('button', { class: 'btn', type: 'submit', text: 'Anfrage senden' })));
    s1.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!istDatum(an.value) || an.value < heute) { m1.textContent = 'Bitte wählen Sie Ihren Anreisetag.'; an.focus(); return; }
      if (!istDatum(ab.value) || ab.value <= an.value) { m1.textContent = 'Bitte wählen Sie einen Abreisetag nach der Anreise.'; ab.focus(); return; }
      m1.textContent = ''; kurz.textContent = `${ZIMMER[art.value][0]}, ${nText()}, ab ${lang(an.value)}`; s1.hidden = true; s2.hidden = false; inhalt.scrollTop = 0; f.name.focus({ preventScroll: true });
    });
    s2.addEventListener('submit', (e) => { e.preventDefault(); if (pruefeKontakt(f, m2)) fertig('Anfrage erhalten', 'Unser Team prüft die Verfügbarkeit und meldet sich mit dem genauen Preis bei Ihnen.', [['Zimmer', ZIMMER[art.value][0]], ['Anreise', lang(an.value)], ['Abreise', lang(ab.value)], ['Dauer', nText()], ['Gäste', gaeste.selectedOptions[0].textContent], ['Frühstück', frueh.checked ? 'Ja' : 'Nein'], ['Name', f.name.value.trim()]], () => { inhalt.textContent = ''; vorschauHotel({}); }); });
    inhalt.append(probe('Vorschau: So läuft die Zimmeranfrage ab. Es wird nichts gesendet.'), s1, s2); zeigePreis();
  }

  /* Auslöser */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-book]'); if (!a || e.metaKey || e.ctrlKey) return;
    e.preventDefault(); oeffne(a.dataset.book, { time: a.dataset.zeit, zimmer: a.dataset.zimmer });
  });
  const heute = jetzt().iso;
  $$('[data-schnell]').forEach((form) => {
    $$('input[type="date"]', form).forEach((i) => { i.min = heute; i.max = plusTage(heute, form.dataset.schnell === 'hotel' ? 365 : 182); });
    const d = $('[name="date"]', form); if (d) d.value = naechsterOffen(heute);
    const an = $('[name="anreise"]', form); const ab = $('[name="abreise"]', form);
    if (an) an.addEventListener('change', () => { if (istDatum(an.value)) { ab.min = plusTage(an.value, 1); if (!ab.value || ab.value <= an.value) ab.value = plusTage(an.value, 1); } });
    form.addEventListener('submit', (e) => { e.preventDefault(); oeffne(form.dataset.schnell, Object.fromEntries(new FormData(form))); });
  });
  // Direktlinks, zum Beispiel für das Google-Profil, Instagram oder einen QR-Code: …/#tisch und …/#zimmer
  const direkt = () => { const z = { '#tisch': 'restaurant', '#zimmer': 'hotel' }[location.hash]; if (z) oeffne(z); };
  window.addEventListener('hashchange', direkt); direkt();
})();
