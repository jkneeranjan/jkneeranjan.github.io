# ENTRADA Hotel & Restaurant: website draft

Design draft for the hotel and restaurant ENTRADA in Bielefeld, made by [Lucidence AI](https://lucidence.ai). This is not the official website. The official site is [entrada-bielefeld.de](https://www.entrada-bielefeld.de/). Every page carries a notice bar and is hidden from search engines.

Plain HTML, CSS and JavaScript. No framework, no cookies, no tracking, no requests to other servers.

## Add the booking links

Open `assets/js/config.js` and paste the links:

| Setting | Used by | Where the link comes from |
|---|---|---|
| `restaurantBookingUrl` | every "Tisch reservieren" button | Lucidence dashboard, Booking Widget, Direct Booking Link: `https://lucidence.ai/api/widget/<slug>/page` |
| `hotelBookingUrl` | every "Zimmer anfragen" button | any https link. A lucidence.ai link opens inside the page, all others open in a new tab |

Party size, date and time chosen on the website are passed on to the Lucidence page (`partySize`, `date`, `time`). While a link is empty, the buttons open a click-through preview that sends and stores nothing.

The same file holds the notices at the top (with start and end date), the opening hours and single-day exceptions.

Direct links for a Google profile, Instagram or a QR code: `…/#tisch` opens the table booking, `…/#zimmer` opens the room request.

## Change texts, dishes and prices

Dishes, drinks, rooms and prices are in `tools/content.mjs`, page texts in `tools/build.mjs`. Then run:

```bash
node tools/build.mjs          # draft: notice bar, hidden from Google
node tools/build.mjs --live   # live version: no notice bar, structured data for Google
```

## Before it goes live

- Written approval from ENTRADA for all texts, prices, opening hours and photos, including the people shown in them
- Legal check of `impressum.html` and `datenschutz.html`

## Sources

- Texts, photos, menus and prices: entrada-bielefeld.de, read on 30 December 2026. Rights remain with ENTRADA and the photographers.
- History of the building: LWL, Industriekultur in Ostwestfalen-Lippe, entry "Schlachthof Bielefeld (Gaststätte)".
- Map: © OpenStreetMap contributors, Open Database License.
- Fonts: Archivo and Source Serif 4, SIL Open Font License (texts in `assets/fonts/`).
