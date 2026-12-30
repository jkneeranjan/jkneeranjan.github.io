/* ------------------------------------------------------------------
   ENTRADA: the only file you need to touch for the booking links.

   1. Lucidence dashboard → Booking Widget → "Direct Booking Link" → Copy
   2. Paste it between the quotes below and save. Every button on every
      page uses it from then on.

   While a link is empty, the site shows a click-through PREVIEW of the
   booking. The preview sends and stores nothing.
------------------------------------------------------------------- */
window.ENTRADA = {
  // RESTAURANT: "Tisch reservieren"
  // Example: "https://lucidence.ai/api/widget/entrada/page"
  restaurantBookingUrl: "https://lucidence.ai/api/widget/entrada-hotel-restaurant-b5n1/page",

  // HOTEL: "Zimmer anfragen"
  // A lucidence.ai link opens inside the site, any other https link in a new tab.
  hotelBookingUrl: "",

  // true  = empty links show the preview (demo)
  // false = empty links show phone number and e-mail instead
  preview: true,

  // Notices at the top of every page. "von" / "bis" = first / last day (YYYY-MM-DD), empty = no limit.
  hinweise: [
    { text: "Silvester ab 18 Uhr geöffnet. 1.\u00a0Januar geschlossen.", von: "", bis: "2027-01-01" }
  ],

  // Opening hours for the live status and the preview (0 = Sunday … 6 = Saturday)
  oeffnungszeiten: {
    0: [],
    1: [["11:15", "15:00"], ["17:30", "23:30"]],
    2: [["11:15", "15:00"], ["17:30", "23:30"]],
    3: [["11:15", "15:00"], ["17:30", "23:30"]],
    4: [["11:15", "15:00"], ["17:30", "23:30"]],
    5: [["11:15", "15:00"], ["17:30", "23:30"]],
    6: [["11:15", "15:00"], ["17:30", "23:30"]]
  },

  // Exceptions for single days
  sondertage: {
    "2026-12-31": { zeiten: [["18:00", "24:00"]], text: "Silvester: ab 18 Uhr geöffnet" },
    "2027-01-01": { zeiten: [], text: "Am 1. Januar geschlossen" }
  }
};
