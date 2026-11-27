/* ==========================================================================
   KALLISTE CLIFF SUITES — site configuration & components
   Edit SITE to rebrand. Header/footer are rendered into #hdr / #ftr.
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "kalliste",
    name: "Kalliste Cliff Suites",
    short: "KALLISTE",
    place: "Oia · Santorini",
    address: "Nomikou Street 14, Oia 847 02, Santorini, Greece",
    phone: "+30 22860 71 480",
    whatsapp: "+30 694 120 7714",
    email: "hello@kalliste-suites.gr",
    eventsEmail: "weddings@kalliste-suites.gr",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Oia+Santorini",
    mapEmbed: "https://www.google.com/maps?q=Oia,+Santorini&output=embed",
    currency: "EUR",
    taxRate: 0.13,
    defaultNights: 4,
    refPrefix: "KAL",
    roomPlaceholder: "Choose your suite or villa",
    newsletterThanks: "Efcharistó! You're on the list.",
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [
      ["index.html", "Home", "home"], ["about.html", "Our Story", "about"], ["accommodation.html", "Suites", "accommodation"],
      ["experiences.html", "Experiences", "experiences"], ["gallery.html", "Gallery", "gallery"], ["contact.html", "Contact", "contact"]
    ],
    rooms: [
      { id: "cave-suite", name: "Caldera Cave Suite", price: 690, max: 2, size: "45 m²", view: "Caldera", bed: "King", img: "assets/img/room-cave-suite.jpg",
        desc: "Carved into the volcanic cliff in the traditional yposkafo style, with vaulted white ceilings, a private terrace and an outdoor hot tub facing the volcano.",
        am: ["Outdoor heated hot tub", "Private caldera terrace", "Handmade Cycladic furniture", "Rain shower", "Nespresso & Greek coffee", "Daily breakfast on terrace"] },
      { id: "arch-suite", name: "Honeymoon Arch Suite", price: 890, max: 2, size: "55 m²", view: "Sunset", bed: "King", img: "assets/img/room-bedroom-soft.jpg",
        desc: "Our most romantic hideaway, framed by a sweeping whitewashed arch that faces Oia's legendary sunset, with a private plunge pool and a candlelit bathtub.",
        am: ["Private plunge pool", "Sunset-facing arch terrace", "Freestanding stone bathtub", "Welcome champagne", "Pillow menu", "Evening turndown with loukoumi"] },
      { id: "sunset-loft", name: "Sunset Loft Suite", price: 1050, max: 3, size: "70 m²", view: "Caldera & Sea", bed: "King + Sofa bed", img: "assets/img/room-loft.jpg",
        desc: "A split-level suite with a lofted bedroom, a sunlit lounge and two terraces — one for morning coffee, one for golden-hour cocktails.",
        am: ["Two private terraces", "Split-level layout", "Outdoor jacuzzi", "Bose sound system", "Minibar with local wines", "Ideal for small families"] },
      { id: "aegean-villa", name: "Aegean Pool Villa", price: 1480, max: 4, size: "95 m²", view: "Aegean Sea", bed: "King + Twin", img: "assets/img/room-villa-bed.jpg",
        desc: "A whitewashed villa with a heated infinity pool that seems to spill into the Aegean, a shaded pergola lounge and a dedicated villa host.",
        am: ["Heated infinity pool", "Pergola dining terrace", "Villa host service", "Outdoor shower", "Two bathrooms", "Private transfer included"] },
      { id: "signature-villa", name: "Oia Signature Villa", price: 2250, max: 4, size: "140 m²", view: "Panoramic caldera", bed: "2 King", img: "assets/img/room-white-bed.jpg",
        desc: "Two bedroom wings wrapped around a courtyard pool, with a cave hammam, a chef's kitchen and the widest caldera panorama on the property.",
        am: ["Courtyard infinity pool", "Private cave hammam", "Chef's kitchen", "Two en-suite bedrooms", "In-villa massage room", "Butler & private chef on request"] },
      { id: "grand-residence", name: "Kalliste Grand Residence", price: 3900, max: 6, size: "220 m²", view: "360° Aegean", bed: "3 King", img: "assets/img/villa-pool.jpg",
        desc: "Crowning the cliff, a three-bedroom residence with a 14-metre pool, rooftop sunset deck and its own entrance — for families and once-in-a-lifetime celebrations.",
        am: ["14 m infinity pool", "Rooftop sunset deck", "Three bedroom suites", "Private chef & butler", "Separate entrance", "Yacht day included (3+ nights)"] }
    ]
  };
  window.SITE = SITE;

  const LOGO = '<svg viewBox="0 0 46 30" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M5 29V17a18 18 0 0 1 36 0v12"/><path d="M13 29V19a10 10 0 0 1 20 0v10"/><path d="M1 29h44"/><circle cx="23" cy="5" r="3"/></svg>';
  const logo = (cls = "") => `<a class="logo ${cls}" href="index.html" aria-label="${SITE.name} home">${LOGO}<b>${SITE.short}</b><small>Cliff Suites · Santorini</small></a>`;
  const link = ([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`;

  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap">
        <nav aria-label="Primary left">${SITE.nav.slice(0, 3).map(link).join("")}</nav>
        ${logo()}
        <nav class="right" aria-label="Primary right">${SITE.nav.slice(3).map(link).join("")}<a href="contact.html#reserve" class="btn-k">Reserve</a></nav>
        <button class="burger" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      </div>
    </header>
    <aside class="drawer" data-menu aria-hidden="true">
      <div class="drawer-top">${logo()}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id]) => `<a class="dl" href="${h}" data-nav="${id}">${l}<i class="bi bi-arrow-up-right"></i></a>`).join("")}
      <a href="contact.html#reserve" class="btn-k mt-4">Reserve your suite</a>
      <div class="drawer-foot"><div><i class="bi bi-telephone me-2"></i>${SITE.phone}</div><div><i class="bi bi-envelope me-2"></i>${SITE.email}</div></div>
    </aside>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    const wash = ftr.dataset.wash !== undefined ? " on-wash" : "";
    ftr.outerHTML = `
    <footer class="ftr${wash}">
      <div class="wrap">
        <div class="ftr-news">
          ${logo()}
          <h3>Postcards from the caldera</h3>
          <p>Seasonal offers and island stories, a few times a year.</p>
          <form data-newsletter novalidate><input type="email" placeholder="Your email address" aria-label="Email address" required><button class="btn-k white" type="submit">Subscribe</button></form>
          <div class="msg" data-msg role="status"></div>
        </div>
        <div class="ftr-cols">
          <div><h5>Visit</h5><p class="mb-2">${SITE.address}</p><a href="${SITE.mapsUrl}" target="_blank" rel="noopener">Get directions <i class="bi bi-arrow-up-right"></i></a></div>
          <div><h5>Explore</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div><h5>Contact</h5><ul><li><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li><li><a href="mailto:${SITE.eventsEmail}">${SITE.eventsEmail}</a></li></ul></div>
          <div><h5>Follow</h5><div class="soc"><a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a><a href="#" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a></div><p class="mt-3 small">Open April – early November</p></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}. ${SITE.demoNotice ? `<span class="opacity-50">${SITE.demoNotice}</span>` : ""}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Cancellation</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Room details modal (accommodation page) */
  const modalEl = document.getElementById("roomModal");
  if (modalEl && window.bootstrap) {
    const modal = new bootstrap.Modal(modalEl);
    const E = window.Resort ? Resort.esc : (s) => s;
    document.querySelectorAll("[data-room-open]").forEach((b) => b.addEventListener("click", () => {
      const r = SITE.rooms.find((x) => x.id === b.dataset.roomOpen);
      if (!r) return;
      modalEl.querySelector(".modal-content").innerHTML = `
        <div class="row g-0">
          <div class="col-lg-6"><div class="rm-img"><img src="${r.img}" alt="${E(r.name)}"></div></div>
          <div class="col-lg-6 position-relative"><div class="rm-body">
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            <span class="kicker">${E(r.view)} view</span>
            <h3 class="h2" id="roomModalTitle">${E(r.name)}</h3>
            <div class="chips"><span class="chip">${E(r.size)}</span><span class="chip">Up to ${r.max} guests</span><span class="chip">${E(r.bed)}</span></div>
            <p>${E(r.desc)}</p>
            <div class="rm-am">${r.am.map((a) => `<div><i class="bi bi-check2-circle"></i>${E(a)}</div>`).join("")}</div>
            <div class="d-flex justify-content-between align-items-center flex-wrap gap-3">
              <div class="price">${Resort.money(r.price)} <small>/ night</small></div>
              <a href="contact.html#reserve" class="btn-k" data-room-link="${r.id}">Reserve this suite <i class="bi bi-arrow-right"></i></a>
            </div>
          </div></div>
        </div>`;
      modalEl.querySelector("[data-room-link]").addEventListener("click", () => {
        const k = SITE.id + "-search", cur = Resort.store.get(k) || {}; cur.room = r.id; Resort.store.set(k, cur);
      });
      modal.show();
    }));
  }

  Resort.init();
})();
