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
  brand: "Chhaap Studio",
  tagline: "Custom sublimation and vinyl prints on tees, made to order.",
  cities: "Kolkata · Bangalore",
  shipping: "Shipping across India",

  /* ---- Contact details (replace the X's) ---- */
  whatsapp: "917338670117",          // digits only, with 91 in front. Used for WhatsApp links.
  whatsappDisplay: "+91 73386 70117", // how the number is shown on the site
  phone: "+91 73386 70117",           // call number
  instagram: "chhaap_studio.in",           // Instagram handle, without the @
  hours: "Mon to Sat, 10:00 AM to 7:00 PM",

  /* ---- Home page slider: your latest designs (5 or fewer) ----
     image: a photo file, or leave "" to show a placeholder.        */
  recent: [
    { title: "Kaali", note: "Rage Tee", image: "images/black_kaali_sage_rage_v1.jpg", color: "" },
    { title: "The Christmas Cat", note: "Christmas Tee", image: "images/lavender_christmas_cat_puffy_vinyl.png", color: "" },
    { title: "The Magic is in You", note: "Magic Tee", image: "images/blue_magic_holographic_Pink_doodle.png", color: "" },
    // { title: "Howrah Nights",   note: "Sublimation on white",        image: "", color: "#f2f2f2" },
    // { title: "Namma Metro",     note: "Vinyl on purple",             image: "", color: "#5b3f8c" }
  ],

  /* ---- Products page ----
     method: "Sublimation" or "Vinyl"
     price:  number in rupees
     images: list of photos, one per angle. Add as many as you like.
             Example: ["images/tram-front.jpg", "images/tram-back.jpg", "images/tram-side.jpg"]
     angles: optional names shown on each photo, same order as images. */
  products: [
    { name: "Rage Tee",    method: "HTV+Sub",       price: 1149, details: "200 GSM cotton · S to XXL", color: "", images: ["images/black_kaali_sage_rage_v1.jpg", "images/black_kaali_sage_rage_v2.jpeg"], angles: ["On Wall", "Concept Maa Kali"] },
    { name: "Christmas Cat Tee", method: "HTV+Sub", price: 1099, details: "200 GSM cotton · S to XXL", color: "", images: ["images/lavender_christmas_cat_puffy_vinyl.png", "images/lavender_christmas_cat.jpeg"], angles: ["Puffy", "Plain"] },
    { name: "Christmas Girl Tee", method: "HTV+Sub", price: 1049, details: "200 GSM cotton · S to XXL", color: "", images: ["images/lavender_christmas_girl.jpg"], angles: ["Plain"] },
    { name: "Magic Tee", method: "HTV+Sub",       price: 1049, details: "200 GSM cotton · S to XXL", color: "", images: ["images/blue_magic_holographic_Pink_doodle.png","images/blue_magic_pink_doodle.jpg","images/lavender_magic_red_dancing_doodle.jpg"], angles: ["Blue + Holographic", "Blue + Pink", "Pink + Red"] },
    // { name: "Howrah Nights Tee", method: "Sublimation", price: 499, details: "Polyester, white base",     color: "#f2f2f2", images: [], angles: ["Front", "Back", "Side"] },
    // { name: "Namma Metro Tee",   method: "Vinyl",       price: 599, details: "Oversized, 220 GSM",        color: "#5b3f8c", images: [], angles: ["Front", "Back", "Side"] },
    // { name: "Your Design Here",  method: "Sublimation", price: 449, details: "Send us any photo or art",  color: "#e8e3da", images: [], angles: ["Front", "Back", "Side"] }
  ]
};
