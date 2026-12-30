// Inhalte aus der bisherigen Website und den gedruckten Karten von ENTRADA.
// Offensichtliche Tippfehler der gedruckten Karten sind hier korrigiert, Preise sind unverändert.

export const betrieb = {
  name: 'ENTRADA Hotel-Restaurant',
  inhaber: 'S. Tasic',
  strasse: 'Walther-Rathenau-Straße\u00a028',
  ort: '33602 Bielefeld',
  telRestaurant: '0521 520 29 39',
  telRestaurantHref: '+495215202939',
  telHotel: '0521 98 64 09 30',
  telHotelHref: '+4952198640930',
  fax: '0521 520 26 46',
  mail: 'info@entrada-bielefeld.de',
  web: 'https://www.entrada-bielefeld.de/',
  lat: 52.0254281, lon: 8.5434362,
};

export const steaks = [
  { n: 'Hüftsteak', d: 'fein gemasert, fast völlig fettfrei', p: [['200 g', '14,90'], ['300 g', '22,20']] },
  { n: 'Rumpsteak', d: 'außen mit typischem Fettrand, innen zart und fettarm', p: [['200 g', '19,40'], ['300 g', '29,10']] },
  { n: 'Filetsteak', d: 'das zarteste Stück von der Rinderlende, ohne Fett', p: [['200 g', '26,50'], ['300 g', '39,90']] },
  { n: 'Rib-Eye-Steak', d: 'aus dem Zwischenrippenstück, mit typischem Fettauge', p: [['250 g', '24,90'], ['350 g', '34,80']] },
];

export const speisen = [
  { t: 'Vorspeisen', i: [
    ['Geräucherter Lachs', 'mit Rucola, Sahnemeerrettich und Brot', '12,90'],
    ['Serrano-Schinken', 'mit Rucola', '12,90'],
    ['Camembert, paniert', 'mit Preiselbeeren', '12,00'],
    ['3 Scampi', 'auf Blattspinat', '14,90'],
    ['Champignons „Mendoza“', 'gebratene Champignons mit Knoblauch', '9,90'],
    ['Champignons „Entrada“', 'gebratene Champignons in feiner Sherry-Sahnesauce', '10,50'],
  ] },
  { t: 'Suppen', i: [
    ['Tomatencremesuppe', '', '5,90'],
    ['Französische Zwiebelsuppe', '', '7,50'],
    ['Gulaschsuppe', '', '6,90'],
  ] },
  { t: 'Steaks vom Grill', steaks: true },
  { t: 'Hauptgerichte', i: [
    ['Pfeffersteak', '200 g Hüftsteak mit Pfefferrahmsauce und Baked Potato', '19,90'],
    ['Champignon-Steak', '200 g Hüftsteak mit Champignonrahmsauce und Bratkartoffeln', '20,90'],
    ['Pfefferspieß', 'Fleischspieß (Rumpsteak, Hüfte und Speck) mit Pfefferrahmsauce und Pommes frites', '19,80'],
    ['Steak Argentina', '200 g Hüftsteak mit Sauce Argentina und Baked Potato', '19,90'],
    ['Black and White', 'Hüftsteak und Pute mit Pfefferrahmsauce, Béchamelsauce und Pommes frites', '18,90'],
    ['Mexikanischer Feuertopf', 'Filet-, Rumpsteak- und Hüftfleischstücke mit Zwiebeln, Paprika, Champignons, Mais, roten Bohnen, Tomaten und Chili, serviert mit Reis', '19,90'],
    ['Grillteller', 'Rind, Schwein und Pute mit Baked Potato und Brot nach Art des Hauses', '20,50'],
    ['Putensteak', 'mit Kräuterbutter, Baked Potato und Brot nach Art des Hauses', '18,90'],
    ['Lammrückensteak', 'mit Rotwein-Kräutersauce, Prinzessbohnen und Kroketten', '26,90'],
    ['Schweinerückensteak', 'mit Champignonrahmsauce und Bratkartoffeln', '15,90'],
    ['3 Schweinelendchen', 'mit Champignonrahmsauce und Bratkartoffeln', '19,90'],
    ['Schnitzel', 'mit Pommes frites', '16,50'],
    ['Champignonrahmschnitzel', 'mit Pommes frites', '19,90'],
    ['Salatplatte „Carlos“', 'mit Putenstreifen und Champignons', '15,90'],
    ['Salatplatte „Entrada“', 'mit Schweinefiletspitzen', '16,90'],
  ] },
  { t: 'Fischgerichte', i: [
    ['Rotbarschfilet „Pariser Art“', 'mit Spinat und Salzkartoffeln', '17,50'],
    ['Zanderfilet', 'in einer feinen Zitronen-Buttersauce mit Salzkartoffeln', '19,50'],
    ['Gegrillte Scampi, 250 g', 'mit Spinat', '29,50'],
  ] },
  { t: 'Entradas Burger', i: [
    ['Steakhouse-Burger', 'Sesambrötchen, 225 g pures Rindfleisch (Rohgewicht), Cheddar, Eisbergsalat, Burgersauce „Homestyle“, Zwiebeln, Tomate, Ketchup und Gewürzgurke. Dazu wahlweise Pommes frites, Kartoffelecken oder Salat', '16,50'],
    ['Je weitere Zutat', 'Speck, Jalapeño oder Spiegelei', '2,00'],
    ['Je weitere Sauce', 'BBQ oder Tabasco', '1,00'],
  ] },
  { t: 'Vegetarische Gerichte', i: [
    ['Gedünstetes Gemüse', '', '15,00'],
    ['Gegrilltes Gemüse', 'mit Papa Asada', '16,50'],
    ['Papa Asada', 'mit Salsa (Zwiebeln, Paprika, Tomaten, grüner Pfeffer und Chili)', '16,50'],
  ] },
  { t: 'Salate', i: [
    ['Salat im Schälchen', 'für alle Salat-Feinschmecker', '8,60'],
    ['Salat zum Steak oder Hauptgericht', '', '5,50'],
  ] },
  { t: 'Beilagen', i: [
    ['Papa Asada', 'gebackene Kartoffel mit Sour Cream', '4,90'],
    ['Kartoffelecken', 'mit Sour Cream', '4,80'],
    ['Pommes frites', '', '4,50'],
    ['Reis', 'mit Kräuterbutter', '4,50'],
    ['Blattspinat', 'mit Zwiebeln und dezenter Knoblauchnote', '4,90'],
    ['Gebratene Maiskolben', 'mit Kräuterbutter', '5,00'],
    ['Knackiges Pfannengemüse', 'mit Paprika, Zwiebeln, Lauch und Champignons', '5,50'],
    ['Brot nach Art des Hauses', '', '2,50'],
    ['Grüne Bohnen', 'mit Speck und Zwiebeln', '4,90'],
    ['Mexikanische rote Bohnen', '', '4,80'],
    ['Brokkoli', '', '5,00'],
    ['Bratkartoffeln', '', '5,50'],
    ['Papas Crocetta', 'Kroketten', '4,60'],
  ] },
  { t: 'Saucen', i: [
    ['Pfefferrahmsauce', '', '4,10'],
    ['Champignonrahmsauce', '', '4,50'],
    ['Béchamelsauce', '', '3,90'],
    ['Salsa Argentina, scharf', 'mit Zwiebeln, Paprika, Tomaten, grünem Pfeffer und Chili', '4,50'],
  ] },
  { t: 'Für Kinder', i: [
    ['Kleines Putensteak', 'mit Pommes frites', '10,50'],
    ['Schnitzel', 'mit Pommes frites', '10,50'],
  ] },
  { t: 'Desserts', i: [
    ['2 Crêpes', 'mit Vanilleeis, heißer Schokolade und Sahne', '7,50'],
    ['Ananasschiffchen', 'mit Vanilleeis und Schokoladensauce', '6,80'],
    ['Gemischtes Eis', 'mit Sahne', '6,90'],
    ['3 Kugeln Vanilleeis', 'mit heißer Schokolade und Sahne', '7,50'],
    ['3 Kugeln Vanilleeis', 'mit heißen Himbeeren und Sahne', '7,50'],
    ['Panierte Banane', 'mit Zimt, Zucker und Honig', '6,90'],
  ] },
];

export const garstufen = [
  { k: 'englisch', n: 'Englisch', z: 'saftig-rosa', d: 'im Fleischkern blutig' },
  { k: 'medium', n: 'Medium', z: 'zartrosa', d: 'innen rosa, kräftige braune Kruste' },
  { k: 'durch', n: 'Well done', z: 'durch', d: 'außen stark gebräunt, innen ganz durchgegrillt' },
];

export const mittagPlus = [
  ['Rinderhüfte und Schweinefilet', 'mit Zwiebeln und Steakhouse-Pommes', '18,90'],
  ['„Hawaii“-Steak vom Schwein', 'mit Bratkartoffeln, Ananas und Käse überbacken, dazu Salatbeilage', '18,50'],
  ['Nackensteak', 'mit Bratkartoffeln und Salat', '15,50'],
];

// Wochen der zuletzt veröffentlichten Mittagskarte (2026).
export const mittagWochen = [
  { von: '2026-04-13', bis: '2026-04-18', g: [['Schweinefleischspieß', 'mit Pommes'], ['Rahmschnitzel', 'mit Bratkartoffeln'], ['Seelachs, paniert', 'mit Remoulade und Salzkartoffeln']] },
  { von: '2026-04-20', bis: '2026-04-25', g: [['Tagliatelle mit Pute', 'mit Champignons und Tomatensauce'], ['Paprikaschnitzel', 'mit Bratkartoffeln'], ['Tilapia', 'mit Reis und Dillsauce']] },
  { von: '2026-04-27', bis: '2026-05-02', g: [['Schweinegeschnetzeltes', 'mit Reis'], ['Schnitzel „Balkan Art“', 'mit Bratkartoffeln'], ['Penne mit Lachs', 'mit Brokkoli und Sahnesauce']] },
  { von: '2026-05-04', bis: '2026-05-09', g: [['Putenspieß', 'mit Currysauce und Reis'], ['Schnitzel mit Pfeffer', 'mit Bratkartoffeln und Champignons'], ['Maischollenfilets', 'mit Kartoffeln und Salat']] },
  { von: '2026-05-11', bis: '2026-05-16', g: [['Spaghetti Napoli', ''], ['Cordon bleu', 'mit Bratkartoffeln'], ['Maischolle Finkenwerder Art', 'mit Bratkartoffeln']] },
  { von: '2026-05-18', bis: '2026-05-23', g: [['Chicken Crossies', 'mit Dip und Wedges'], ['Jägerschnitzel', 'mit Bratkartoffeln'], ['Pangasiusfilet', 'mit Salzkartoffeln und Kräutersauce']] },
  { von: '2026-05-25', bis: '2026-05-30', g: [['Schweinerückensteak', 'mit Bratkartoffeln'], ['Zwiebelschnitzel', 'mit Bratkartoffeln'], ['Rotbarschfilet', 'mit Salzkartoffeln']] },
  { von: '2026-06-01', bis: '2026-06-06', g: [['Crêpes', 'mit Champignonsauce und Salatbeilage'], ['Schnitzel „Wiener Art“', 'mit Bratkartoffeln'], ['Reis-Fisch-Pfanne', '']] },
  { von: '2026-06-08', bis: '2026-06-13', g: [['Penne alla panna', ''], ['Champignonrahmschnitzel', ''], ['Seelachs, paniert', 'mit Spinat und Salzkartoffeln']] },
  { von: '2026-06-15', bis: '2026-06-20', g: [['Kartoffel-Champignon-Pfanne', 'vegetarisch'], ['Paprikarahmschnitzel', 'dazu Bratkartoffeln'], ['Forelle', 'mit Salzkartoffeln und zerlassener Butter']] },
];

const g = (n, ...p) => ({ n, p });          // Getränk mit Größen: ['0,25 l','3,10']
const zwei = (n, a, b, l1 = '0,25 l', l2 = '0,4 l') => g(n, [l1, a], ...(b ? [[l2, b]] : []));
export const getraenke = [
  { t: 'Alkoholfreies', i: [
    zwei('Coca-Cola', '3,10', '4,50'), zwei('Coca-Cola light', '3,10', '4,50'), zwei('Fanta', '3,10', '4,50'), zwei('Sprite', '3,10', '4,50'),
    zwei('Carolinen Brunnen', '3,10', '7,00', '0,25 l', '0,75 l'), zwei('Carolinen Naturell', '3,10', '7,00', '0,25 l', '0,75 l'), zwei('San Pellegrino', '4,20', '8,50', '0,25 l', '0,75 l'),
    zwei('Apfelschorle', '3,50', '4,80'), zwei('Bitter Lemon', '3,50'), zwei('Tonic Water', '3,50'), zwei('Ginger Ale', '3,50'),
    zwei('Orangensaft', '3,50', '5,90'), zwei('Apfelsaft', '3,50', '5,90'), zwei('Bananennektar', '3,50', '5,90'), zwei('Kirschsaft', '3,50', '5,90'), zwei('Mangonektar', '3,50', '5,90'), zwei('Ananassaft', '3,50', '5,90'), zwei('Maracujanektar', '3,50', '5,90'), zwei('Tomatensaft', '3,50', '5,90'),
    g('Bionade Holunder', ['0,33 l', '3,90']), g('Krombacher’s Fassbrause', ['0,33 l', '3,90']),
  ], f: 'Alle Fruchtsäfte und Nektare auch als Schorle erhältlich.' },
  { t: 'Biere vom Fass', i: [zwei('Krombacher', '3,60', '4,60', '0,3 l', '0,4 l'), zwei('Alster', '3,60', '4,60', '0,3 l', '0,4 l'), zwei('Diebels Alt', '3,60', '4,60', '0,3 l', '0,4 l'), zwei('Paulaner Hefeweizen', '3,90', '4,90', '0,3 l', '0,5 l')] },
  { t: 'Flaschenbiere', i: [g('Krombacher alkoholfrei', ['0,33 l', '3,60']), g('Paulaner Hefeweizen alkoholfrei', ['0,5 l', '4,90']), g('Paulaner Kristallweizen', ['0,5 l', '4,90']), g('Paulaner Hefeweizen dunkel', ['0,5 l', '4,90']), g('Beck’s', ['0,33 l', '3,90']), g('Malzbier', ['0,33 l', '3,80'])] },
  { t: 'Kaffee', i: [g('Kaffee Crème', ['', '2,80']), g('Milchkaffee', ['', '3,90']), g('Cappuccino', ['', '3,60']), g('Latte macchiato', ['', '4,50']), g('Espresso', ['', '2,50']), g('Espresso doppio', ['', '4,50']), g('Espresso corretto', ['', '4,90']), g('Espresso macchiato', ['', '3,50']), g('Espresso mit Sahne', ['', '3,50']), g('Dazu Vanille oder Amaretto', ['', '1,50']), g('Dazu Baileys oder Rum', ['', '3,50'])] },
  { t: 'Tee und Schokolade', i: [g('Grüner Tee, Darjeeling, Rooibos, Pfefferminze, Früchtetee oder Kamille', ['', '3,50']), g('Schokolade', ['', '4,50']), g('Schokolade mit Sahne', ['', '5,50'])] },
  { t: 'Weißwein und Rosé', i: [
    { n: 'Sauvignon Blanc', d: 'Chile, rassig, saftig', p: [['0,2 l', '6,50'], ['0,5 l', '14,90'], ['0,75 l', '25,90']] },
    { n: 'Chardonnay', d: 'Mendoza, Argentinien, fruchtig, mild und trocken', p: [['0,2 l', '6,80'], ['0,5 l', '15,90'], ['0,75 l', '26,90']] },
    { n: 'Pinot Grigio', d: 'frisch, trocken und herb', p: [['0,2 l', '5,90'], ['0,5 l', '13,90'], ['0,75 l', '23,90']] },
    { n: 'Grauburgunder', d: 'fruchtig und trocken', p: [['0,2 l', '7,50'], ['0,5 l', '16,90'], ['0,75 l', '27,90']] },
    g('Weißweinschorle', ['0,2 l', '5,90']),
    { n: 'Rosé', d: 'leicht und fruchtig', p: [['0,2 l', '5,90']] },
  ] },
  { t: 'Rotwein', i: [
    { n: 'Montepulciano', d: 'leicht und trocken', p: [['0,2 l', '5,90'], ['0,5 l', '13,90'], ['0,75 l', '23,90']] },
    { n: 'Merlot', d: 'Mendoza, Argentinien, herzhaft und kräftig', p: [['0,2 l', '6,80'], ['0,5 l', '15,90'], ['0,75 l', '26,90']] },
    { n: 'Cabernet Sauvignon', d: 'kräftig und elegant', p: [['0,2 l', '7,50'], ['0,5 l', '16,90'], ['0,75 l', '27,90']] },
  ] },
  { t: 'Sekt, Champagner und Prosecco', i: [g('Lillet Wild Berry', ['0,2 l', '6,90']), g('Aperol Spritz', ['0,2 l', '6,90']), g('Hugo', ['0,2 l', '6,90']), g('Prosecco Frizzante', ['0,1 l', '5,50']), g('Sekt', ['0,2-l-Flasche', '14,00']), g('Moët & Chandon', ['0,75 l', '200,00'])] },
  { t: 'Vermouth und Aperitifs', i: ['Aperol', 'Campari', 'Martini Bianco', 'Martini Rosé', 'Martini Rosso', 'Martini d’Oro', 'Sherry', 'Portwein'].map((n) => g(n, ['5 cl', '5,00'])) },
  { t: 'Longdrinks', i: ['Amaretto-Apfel', 'Batida-Kirsch, Batida-Orange', 'Malibu-Orange', 'Campari-Orange', 'Campari-Soda', 'Likör 43-Milch', 'Southern Comfort-Ginger', 'Bacardi-Cola', 'Jim Beam-Cola'].map((n) => g(n, ['', '7,50'])) },
  { t: 'Whiskey', i: [
    { u: 'Bourbon' }, g('Jack Daniel’s', ['2 cl', '6,50']), g('Jim Beam', ['2 cl', '5,80']), g('Wild Turkey', ['2 cl', '5,80']), g('Four Roses', ['2 cl', '5,80']), g('Canadian Club', ['2 cl', '5,80']),
    { u: 'Blended Scotch' }, g('Chivas Regal', ['2 cl', '6,50']), g('Ballantine’s', ['2 cl', '5,00']), g('Johnnie Walker Red', ['2 cl', '5,00']), g('Johnnie Walker Black', ['2 cl', '6,50']), g('J&B', ['2 cl', '5,50']), g('Dimple', ['2 cl', '6,50']),
    { u: 'Malts' }, g('Glenfiddich', ['2 cl', '6,50']), g('Talisker, 10 Jahre', ['2 cl', '6,50']), g('Cragganmore, 12 Jahre', ['2 cl', '6,50']), g('Lagavulin, 16 Jahre', ['2 cl', '8,50']),
  ] },
  { t: 'Rum', i: [g('Bacardi Blanca, D’Oro oder Black', ['2 cl', '5,20']), g('Myers’s', ['2 cl', '5,20']), g('Havana Silver', ['2 cl', '5,50']), g('Havana 3 Añejo', ['2 cl', '5,50']), g('Havana Añejo Especial', ['2 cl', '6,00']), g('Havana 7 Años', ['2 cl', '7,00']), g('Lemon Hart 73 %', ['2 cl', '7,50'])] },
  { t: 'Brandy', i: [g('Cardenal Mendoza', ['2 cl', '5,20']), g('Vecchia Romagna', ['2 cl', '4,00']), g('Osborne Veterano', ['2 cl', '4,00']), g('Asbach Uralt', ['2 cl', '4,50']), g('Carlos', ['2 cl', '5,50']), g('Rémy Martin', ['2 cl', '6,50'])] },
  { t: 'Calvados, Edelobst und Grappa', i: [g('Calvados', ['2 cl', '4,20']), g('Williams Birne, Kirsche oder Himbeere', ['2 cl', '4,20']), g('Obstler', ['2 cl', '4,20']), g('Grappa di Pinot', ['2 cl', '4,20']), g('Grappa di Prosecco', ['2 cl', '4,20'])] },
  { t: 'Wodka, Gin und Tequila', i: [g('Smirnoff', ['2 cl', '3,80']), g('Absolut', ['2 cl', '3,80']), g('Moskovskaya', ['2 cl', '3,80']), g('Gordon’s Gin', ['2 cl', '3,90']), g('Bombay Sapphire', ['2 cl', '5,50']), g('Tanqueray', ['2 cl', '5,50']), g('Sierra Silver', ['2 cl', '4,90']), g('Sierra Gold', ['2 cl', '4,90'])] },
  { t: 'Bitters', i: [g('Averna', ['4 cl', '5,50']), g('Ramazzotti', ['4 cl', '5,50']), g('Fernet-Branca', ['2 cl', '3,90']), g('Fernet Menta', ['2 cl', '3,90']), g('Jägermeister', ['2 cl', '3,90']), g('Linie Aquavit', ['2 cl', '3,90']), g('Jubiläums Aquavit', ['2 cl', '3,90']), g('Malteser', ['2 cl', '3,90'])] },
  { t: 'Anisées', i: ['Sambuca', 'Pernod', 'Ricard'].map((n) => g(n, ['2 cl', '4,00'])) },
  { t: 'Liköre', i: ['Cointreau', 'Baileys', 'Batida de Coco', 'Grand Marnier', 'Southern Comfort', 'Amaretto', 'Galliano', 'Tia Maria', 'Kahlúa', 'D.O.M. Bénédictine', 'Drambuie'].map((n) => g(n, ['2 cl', '4,50'])) },
];

export const cocktails = [
  ['Tequila Sunrise', 'Tequila, Zitrone, Orangensaft, Grenadine', '8,00'],
  ['Cuba Libre', 'Havana Club, Limette, Cola', '8,00'],
  ['Sex on the Beach', 'Apricot Brandy, Pfirsichlikör, Wodka, Zitrone, Crème de Cassis, Maracujasaft', '9,00'],
  ['Piña Colada', 'Rum, Ananassaft, Kokossirup, Sahne', '9,00'],
  ['Swimming Pool', 'Blue Curaçao, Wodka, Bacardi, Ananassaft, Orangensaft, Sahne', '9,50'],
  ['Mai Tai', 'Brauner Rum, Lemon Hart, Apricot Brandy, Lime, Zitrone, Mandelsirup, Ananassaft', '10,50'],
  ['Flying Kangaroo', 'Bacardi, Wodka, Galliano, Kokossirup, Ananassaft, Orangensaft, Sahne', '10,00'],
  ['Planter’s Punch', 'Bacardi, Myers’s Rum, Zitrone, Ananassaft, Orangensaft, Grenadine', '9,50'],
  ['Caipirinha', 'Cachaça, Limette, Rohrzucker', '8,00'],
  ['Mojito', 'Bacardi, Limette, Minze, Soda', '8,00'],
  ['Long Island Ice Tea', 'Bacardi, Tequila, Wodka, Gin, Triple Sec, Orangensaft, Limette, Cola', '12,50'],
];
export const cocktailsAlkoholfrei = [
  ['Fruit Punch', 'Limette, Erdbeeren, Erdbeersirup, Mangosaft, Ananassaft, Maracujasaft', '6,00'],
  ['San Francisco', 'Ananassaft, Orangensaft, Maracujasaft, Mangosaft, Zitrone, Grenadine', '6,00'],
  ['Ipanema', 'Limette, Rohrzucker, Maracujasaft, Ginger Ale', '6,00'],
  ['Virgin Colada', 'Ananassaft, Kokossirup, Sahne', '6,00'],
];

export const zimmer = [
  { k: 'einzel', n: 'Einzelzimmer', p: '70,00 bis 90,00 €', img: 'einzelzimmer', alt: 'Einzelzimmer mit Bett, Schreibtisch und Garderobe' },
  { k: 'doppel', n: 'Doppelzimmer', p: '90,00 bis 120,00 €', img: 'doppelzimmer', alt: 'Doppelzimmer mit großem Bett, Schreibtisch und Stehlampe' },
  { k: 'doppel-einzel', n: 'Doppelzimmer zur Einzelnutzung', p: '85,50 bis 110,00 €', img: 'doppelzimmer-2', alt: 'Doppelzimmer mit Blick auf Schreibtisch und Fenster' },
];

export const ausstattung = [
  'Kostenlose Parkplätze am Hotel', 'Kostenloses WLAN', 'Bad/WC mit Föhn', 'Minibar', 'Telefon', 'Safe', 'Nur Nichtraucherzimmer', 'Zahlung mit EC-Karte, Visa oder Mastercard',
];

export const galerie = [
  ['doppelzimmer', 'Doppelzimmer mit Schreibtisch und Fernseher'], ['einzelzimmer', 'Einzelzimmer mit Schreibtisch und Garderobe'], ['bad', 'Bad mit Dusche und WC'],
  ['schreibtisch', 'Schreibtisch mit Minibar und Fernseher'], ['hotel1', 'Doppelzimmer, Blick zum Schreibtisch'], ['hotel2', 'Bad mit Waschtisch aus Naturstein'],
  ['doppelzimmer-2', 'Doppelzimmer mit Zugang zum Bad'], ['hotel3', 'Waschtisch und Dusche'], ['hotel5', 'Doppelzimmer mit Schrank und Fernseher'],
  ['hotel9', 'Bad mit Fenster und Dusche'], ['hotel8', 'Doppelzimmer bei Abendlicht'], ['hotel12', 'Minibar im Zimmer'], ['hotel13', 'Safe im Zimmer'],
  ['hotel-strasse', 'Hotel Entrada von der Straße aus'], ['hotel-eingang', 'Eingang des Hotels mit Parkplätzen'],
];
