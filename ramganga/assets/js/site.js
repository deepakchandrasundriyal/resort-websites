/* ==========================================================================
   RAMGANGA WILDS — site configuration & components
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "ramganga",
    name: "Ramganga Wilds",
    address: "Village Dhikuli, Ramnagar–Ranikhet Road, Ramnagar, Nainital, Uttarakhand 244715",
    phone: "+91 5947 284 610",
    whatsapp: "+91 98370 46100",
    email: "safari@ramgangawilds.in",
    eventsEmail: "groups@ramgangawilds.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Dhikuli+Ramnagar+Uttarakhand",
    mapEmbed: "https://www.google.com/maps?q=Dhikuli,+Ramnagar,+Uttarakhand&output=embed",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.18,
    defaultNights: 2,
    leadDays: 21,
    refPrefix: "RGW",
    roomPlaceholder: "Choose cottage, tent or villa",
    newsletterThanks: "Shukriya! Field notes are on their way.",
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [["index.html", "Home", "home", "house"], ["about.html", "Our Story", "about", "book"], ["accommodation.html", "Stay", "accommodation", "house-door"],
          ["experiences.html", "Safaris", "experiences", "binoculars"], ["gallery.html", "Gallery", "gallery", "camera"], ["contact.html", "Book", "contact", "calendar-check"]],
    rooms: [
      { id: "sal-cottage", name: "Sal Forest Cottage", price: 14500, max: 3, img: "assets/img/cabins.jpg" },
      { id: "river-tent", name: "Ramganga River Tent", price: 16500, max: 2, img: "assets/img/tent-couch.jpg" },
      { id: "machan-treehouse", name: "Machan Treehouse", price: 18900, max: 2, img: "assets/img/cottage-tree.jpg" },
      { id: "grassland-villa", name: "Grassland Villa", price: 24000, max: 4, img: "assets/img/thatch-house.jpg" },
      { id: "pool-villa", name: "Ramganga Pool Villa", price: 32000, max: 4, img: "assets/img/resort-night.jpg" },
      { id: "wilds-residence", name: "The Wilds Residence", price: 58000, max: 8, img: "assets/img/resort-hills.jpg" }
    ]
  };
  window.SITE = SITE;

  const brand = `<a class="brand" href="index.html" aria-label="${SITE.name} home"><span class="stamp">RW</span><span><b>Ramganga Wilds</b><small>Jungle Lodge · Jim Corbett</small></span></a>`;
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap">
        ${brand}
        <nav class="nav-r" aria-label="Main">${SITE.nav.map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <a href="contact.html#reserve" class="btn-r">Book safari stay</a>
        <button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      </div>
    </header>
    <div class="panel" data-menu aria-hidden="true">
      <div class="panel-top">${brand}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id, ic]) => `<a class="pl" href="${h}" data-nav="${id}"><i class="bi bi-${ic}"></i>${l}</a>`).join("")}
      <a href="contact.html#reserve" class="btn-r mt-4">Book safari stay</a>
      <div class="foot">${SITE.phone}<br>${SITE.email}</div>
    </div>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="stripes" aria-hidden="true"></div>
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${brand}<p class="mt-3">A 22-cottage jungle lodge on the banks of the Ramganga, at the edge of India's oldest national park. Every stay supports the forest guards and villages who protect it.</p><div class="soc"><a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a></div></div>
          <div class="col-6 col-lg-2"><h5>Explore</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-3"><h5>Reach us</h5><ul><li>${SITE.address}</li><li><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
          <div class="col-lg-3"><h5>Field notes</h5><p class="mb-0">Monthly sighting reports and season openings.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Email address" aria-label="Email address" required><button type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span><a href="#">Park rules</a> · <a href="#">Privacy</a> · <a href="#">Cancellation</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Live camera-trap clock (IST) */
  const clocks = document.querySelectorAll("[data-clock]");
  if (clocks.length) {
    const tick = () => {
      let s = "";
      try { s = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }).format(new Date()).replace(",", " ·"); } catch (e) { s = ""; }
      clocks.forEach((c) => { c.textContent = s + " IST"; });
    };
    tick(); setInterval(tick, 1000);
  }

  Resort.init();
})();
