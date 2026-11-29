/* =====================================================================
   CHHAP STUDIO — EDIT THIS FILE TO UPDATE YOUR WEBSITE
   ---------------------------------------------------------------------
   You never need to touch index.html, js/app.js or css/style.css.
   1. Put your photos in the "images" folder.
   2. Write the file names below, e.g. "images/kolkata-tram-front.jpg".
   3. Save and refresh the page.

   If a product has no photos yet (images: []), the site shows
   placeholder t-shirt drawings in the colour you set.
   ===================================================================== */

window.CHHAP = {
  brand: "Chhap Studio",
  tagline: "Custom sublimation and vinyl prints on tees, made to order.",
  cities: "Kolkata · Bangalore",
  shipping: "Shipping across India",

  /* ---- Contact details (replace the X's) ---- */
  whatsapp: "91XXXXXXXXXX",          // digits only, with 91 in front. Used for WhatsApp links.
  whatsappDisplay: "+91 XXXXX XXXXX", // how the number is shown on the site
  phone: "+91 XXXXX XXXXX",           // call number
  instagram: "chhapstudio",           // Instagram handle, without the @
  hours: "Mon to Sat, 10:00 AM to 7:00 PM",

  /* ---- Home page slider: your latest designs (5 or fewer) ----
     image: a photo file, or leave "" to show a placeholder.        */
  recent: [
    { title: "Tram Lines",      note: "Vinyl on black tee",          image: "", color: "#1d1d22" },
    { title: "Monsoon Bloom",   note: "All-over sublimation",        image: "", color: "#2f8f9d" },
    { title: "Filter Coffee",   note: "Vinyl, two colour",           image: "", color: "#c8a27a" },
    { title: "Howrah Nights",   note: "Sublimation on white",        image: "", color: "#f2f2f2" },
    { title: "Namma Metro",     note: "Vinyl on purple",             image: "", color: "#5b3f8c" }
  ],

  /* ---- Products page ----
     method: "Sublimation" or "Vinyl"
     price:  number in rupees
     images: list of photos, one per angle. Add as many as you like.
             Example: ["images/tram-front.jpg", "images/tram-back.jpg", "images/tram-side.jpg"]
     angles: optional names shown on each photo, same order as images. */
  products: [
    { name: "Tram Lines Tee",    method: "Vinyl",       price: 549, details: "180 GSM cotton · S to XXL", color: "#1d1d22", images: [], angles: ["Front", "Back", "Side"] },
    { name: "Monsoon Bloom Tee", method: "Sublimation", price: 499, details: "Polyester, all-over print", color: "#2f8f9d", images: [], angles: ["Front", "Back", "Side"] },
    { name: "Filter Coffee Tee", method: "Vinyl",       price: 549, details: "180 GSM cotton · S to XXL", color: "#c8a27a", images: [], angles: ["Front", "Back", "Side"] },
    { name: "Howrah Nights Tee", method: "Sublimation", price: 499, details: "Polyester, white base",     color: "#f2f2f2", images: [], angles: ["Front", "Back", "Side"] },
    { name: "Namma Metro Tee",   method: "Vinyl",       price: 599, details: "Oversized, 220 GSM",        color: "#5b3f8c", images: [], angles: ["Front", "Back", "Side"] },
    { name: "Your Design Here",  method: "Sublimation", price: 449, details: "Send us any photo or art",  color: "#e8e3da", images: [], angles: ["Front", "Back", "Side"] }
  ]
};
