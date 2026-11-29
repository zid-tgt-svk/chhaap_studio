/* Chhap Studio site logic. Content lives in js/config.js. */
(function () {
  "use strict";
  var C = window.CHHAP || {};
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "text") node.textContent = attrs[k];
      else if (k === "html") node.innerHTML = attrs[k];
      else node.setAttribute(k, attrs[k]);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(c); });
    return node;
  }

  function waLink(message) {
    var base = "https://wa.me/" + String(C.whatsapp || "").replace(/\D/g, "");
    return message ? base + "?text=" + encodeURIComponent(message) : base;
  }

  /* ---------- Placeholder t-shirt drawing (used until real photos are added) ---------- */
  function isLight(hex) {
    var h = (hex || "#dddddd").replace("#", "");
    if (h.length === 3) h = h.split("").map(function (c) { return c + c; }).join("");
    var r = parseInt(h.substr(0, 2), 16), g = parseInt(h.substr(2, 2), 16), b = parseInt(h.substr(4, 2), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 150;
  }
  function placeholder(color, angle, title, wide) {
    color = color || "#dddddd";
    var light = isLight(color);
    var bg = light ? "#e9ebef" : "#f1f2f4";
    var stroke = light ? "#b9bcc4" : "rgba(0,0,0,.25)";
    var ink = light ? "#17171c" : "#ffffff";
    var a = (angle || "Front").toLowerCase();
    var w = wide ? 1000 : 400, h = wide ? 480 : 500, ox = wide ? 300 : 0, oy = wide ? 10 : 30;
    var body;
    if (a.indexOf("side") === 0) {
      body = '<path d="M170 70 Q200 62 230 70 L250 120 L238 160 L238 380 L162 380 L162 160 L150 120 Z" fill="' + color + '" stroke="' + stroke + '" stroke-width="2"/>' +
             '<path d="M230 70 L262 140 L240 158" fill="none" stroke="' + stroke + '" stroke-width="2"/>';
    } else {
      var neck = a.indexOf("back") === 0 ? "Q200 82 255 62" : "Q200 112 255 62";
      body = '<path d="M145 62 L95 80 L45 128 L80 178 L112 158 L112 380 L288 380 L288 158 L320 178 L355 128 L305 80 L255 62 ' + neck + ' Z" fill="' + color + '" stroke="' + stroke + '" stroke-width="2" stroke-linejoin="round"/>';
      if (a.indexOf("front") === 0) {
        body += '<g fill="' + ink + '" opacity=".9"><circle cx="186" cy="200" r="14" fill="#0096c7"/><circle cx="214" cy="200" r="14" fill="#d6006f"/><circle cx="200" cy="224" r="14" fill="#f5c400"/></g>' +
                '<text x="200" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="' + ink + '" letter-spacing="2">' + escapeXml((title || "").toUpperCase().slice(0, 16)) + '</text>';
      } else {
        body += '<text x="200" y="150" text-anchor="middle" font-family="Arial, sans-serif" font-weight="700" font-size="14" fill="' + ink + '" opacity=".7" letter-spacing="3">CHHAP</text>';
      }
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="100%" height="100%" fill="' + bg + '"/>' +
      '<g transform="translate(' + ox + ' ' + oy + ')">' + body + '</g>' +
      '<text x="' + (w / 2) + '" y="' + (wide ? 28 : h - 44) + '" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#7a7d86">Placeholder · add your photo in js/config.js</text>' +
      '</svg>';
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }
  function escapeXml(s) { return s.replace(/[<>&"']/g, function (c) { return { "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[c]; }); }

  /* ---------- Carousel ---------- */
  function carousel(root, slides, opts) {
    opts = opts || {};
    var index = 0, timer = null;
    var track = el("div", { "class": "carousel-track" });
    var dots = el("div", { "class": "carousel-dots", role: "group", "aria-label": "Choose slide" });

    slides.forEach(function (s, i) {
      var slide = el("div", { "class": "carousel-slide", role: "group", "aria-roledescription": "slide", "aria-label": (i + 1) + " of " + slides.length });
      var img = el("img", { src: s.src, alt: s.alt || "", loading: i === 0 ? "eager" : "lazy", draggable: "false" });
      if (s.fallback) img.addEventListener("error", function once() { img.removeEventListener("error", once); img.src = s.fallback; });
      slide.appendChild(img);
      if (s.extra) slide.appendChild(s.extra);
      track.appendChild(slide);
      var dot = el("button", { type: "button", "aria-label": "Show " + (s.label || "slide " + (i + 1)) });
      dot.addEventListener("click", function () { go(i); restart(); });
      dots.appendChild(dot);
    });
    root.appendChild(track);

    if (slides.length > 1) {
      var prev = el("button", { type: "button", "class": "carousel-arrow prev", "aria-label": "Previous", html: "&#8249;" });
      var next = el("button", { type: "button", "class": "carousel-arrow next", "aria-label": "Next", html: "&#8250;" });
      prev.addEventListener("click", function () { go(index - 1); restart(); });
      next.addEventListener("click", function () { go(index + 1); restart(); });
      root.appendChild(prev); root.appendChild(next); root.appendChild(dots);

      // swipe
      var startX = null, startY = null;
      root.addEventListener("touchstart", function (e) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
      root.addEventListener("touchend", function (e) {
        if (startX === null) return;
        var dx = e.changedTouches[0].clientX - startX, dy = e.changedTouches[0].clientY - startY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { go(index + (dx < 0 ? 1 : -1)); restart(); }
        startX = null;
      });
      root.addEventListener("keydown", function (e) {
        if (e.key === "ArrowLeft") { go(index - 1); restart(); }
        if (e.key === "ArrowRight") { go(index + 1); restart(); }
      });
      if (opts.autoplay && !reduceMotion) {
        root.addEventListener("mouseenter", stop);
        root.addEventListener("mouseleave", restart);
        root.addEventListener("focusin", stop);
      }
    }

    function go(i) {
      index = (i + slides.length) % slides.length;
      track.style.transform = "translateX(" + (-100 * index) + "%)";
      Array.prototype.forEach.call(dots.children, function (d, n) { d.setAttribute("aria-current", n === index ? "true" : "false"); });
    }
    function stop() { if (timer) clearInterval(timer); timer = null; }
    function restart() {
      stop();
      if (opts.autoplay && !reduceMotion && slides.length > 1) timer = setInterval(function () { go(index + 1); }, opts.autoplay);
    }
    go(0); restart();
  }

  /* ---------- Home slider ---------- */
  function buildHome() {
    var root = document.getElementById("hero-slider");
    var items = (C.recent || []).slice(0, 5);
    if (!items.length) { root.hidden = true; return; }
    var slides = items.map(function (d, i) {
      var ph = placeholder(d.color, "Front", d.title, true);
      var cap = el("div", { "class": "hero-caption" }, [
        el("span", { "class": "count", text: "Recent design " + (i + 1) + " / " + items.length }),
        el("h2", { text: d.title }),
        d.note ? el("p", { text: d.note }) : null
      ]);
      return { src: d.image || ph, fallback: ph, alt: d.title, label: d.title, extra: cap };
    });
    root.tabIndex = 0;
    carousel(root, slides, { autoplay: 4500 });
  }

  /* ---------- Product tiles ---------- */
  function buildProducts() {
    var grid = document.getElementById("product-grid");
    (C.products || []).forEach(function (p) {
      var angles = p.angles && p.angles.length ? p.angles : ["Front", "Back", "Side"];
      var photos = p.images && p.images.length ? p.images : angles.map(function () { return ""; });
      var slides = photos.map(function (src, i) {
        var angle = angles[i] || "View " + (i + 1);
        var ph = placeholder(p.color, angle, p.name.replace(/ tee$/i, ""));
        return { src: src || ph, fallback: ph, alt: p.name + ", " + angle, label: angle, extra: el("span", { "class": "angle-label", text: angle }) };
      });

      var media = el("div", { "class": "carousel", tabindex: "0", "aria-roledescription": "carousel", "aria-label": p.name + " photos" });
      carousel(media, slides);

      var methodClass = /vinyl/i.test(p.method) ? "tag tag-vinyl" : "tag tag-sub";
      var price = el("a", {
        "class": "btn price-btn",
        href: waLink("Hi Chhap Studio, I'd like to order the " + p.name + " (₹" + p.price + "). Size: "),
        target: "_blank", rel: "noopener",
        html: '<span class="amount">₹' + Number(p.price).toLocaleString("en-IN") + "</span><span>· Order</span>"
      });

      grid.appendChild(el("article", { "class": "product" }, [
        media,
        el("div", { "class": "product-body" }, [
          el("span", { "class": methodClass, text: p.method }),
          el("h3", { text: p.name }),
          p.details ? el("p", { "class": "product-details", text: p.details }) : null
        ]),
        price
      ]));
    });
  }

  /* ---------- Fill contact details everywhere ---------- */
  function fillText(sel, value) { document.querySelectorAll(sel).forEach(function (n) { n.textContent = value || ""; }); }
  function fillDetails() {
    fillText("[data-brand]", C.brand);
    fillText("[data-tagline]", C.tagline);
    fillText("[data-cities]", C.cities);
    fillText("[data-shipping]", C.shipping);
    fillText("[data-wa-display]", C.whatsappDisplay);
    fillText("[data-phone]", C.phone);
    fillText("[data-hours]", C.hours);
    document.querySelectorAll("[data-wa-link]").forEach(function (a) { a.href = waLink("Hi Chhap Studio, I'd like to place an order."); });
    document.querySelectorAll("[data-phone-link]").forEach(function (a) { a.href = "tel:" + String(C.phone || "").replace(/[^\d+]/g, ""); });
    document.querySelectorAll("[data-insta-link]").forEach(function (a) {
      var h = String(C.instagram || "").replace(/^@/, "");
      a.href = "https://instagram.com/" + h; a.textContent = "@" + h;
    });
    document.getElementById("year").textContent = new Date().getFullYear();

    var copyBtn = document.getElementById("copy-wa"), note = document.getElementById("copy-note");
    copyBtn.addEventListener("click", function () {
      var num = C.whatsappDisplay || "";
      function done() { note.textContent = "Copied " + num; }
      function fallback() { note.textContent = "Number: " + num + " (select and copy)"; }
      try { navigator.clipboard.writeText(num).then(done, fallback); } catch (e) { fallback(); }
    });
  }

  /* ---------- Page switching (Home / Products / Order / Contact) ---------- */
  var pages = ["home", "products", "order", "contact"];
  function route() {
    var name = (location.hash || "#home").slice(1);
    if (pages.indexOf(name) === -1) name = "home";
    document.querySelectorAll("[data-page]").forEach(function (s) { s.hidden = s.getAttribute("data-page") !== name; });
    document.querySelectorAll("[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === name) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    document.getElementById("site-nav").classList.remove("open");
    document.getElementById("menu-btn").setAttribute("aria-expanded", "false");
    window.scrollTo(0, 0);
  }

  var menuBtn = document.getElementById("menu-btn");
  menuBtn.addEventListener("click", function () {
    var nav = document.getElementById("site-nav");
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  fillDetails();
  buildHome();
  buildProducts();
  window.addEventListener("hashchange", route);
  route();
})();
