/* ==========================================================================
   SAAGWAN TENTED CAMP — site configuration & components
   Edit SITE to rebrand: name, contacts, tents, packages, rates and tax.
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "saagwan",
    name: "Saagwan Tented Camp",
    address: "Near Moharli gate, Tadoba, Chandrapur, Maharashtra 442404",
    phone: "+91 7172 284 516",
    whatsapp: "+91 94221 37840",
    email: "stay@saagwancamp.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Moharli+Tadoba",
    mapEmbed: "https://www.google.com/maps?q=Moharli,+Tadoba,+Maharashtra&output=embed",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.18,
    tourTax: 0.05,
    defaultNights: 2,
    leadDays: 45,
    refPrefix: "SGW",
    tourRefPrefix: "SGP",
    roomPlaceholder: "Choose a tent",
    tourPlaceholder: "Choose a package",
    newsletterThanks: "You're in. Season dates and safari permit alerts, a few times a year.",
    demoNotice: "Concept website · Fictional camp for demonstration",
    nav: [["index.html", "Camp", "home", "house"], ["about.html", "About", "about", "tree"], ["tents.html", "Tents", "tents", "door-open"],
          ["safaris.html", "Safaris", "safaris", "binoculars"], ["gallery.html", "Gallery", "gallery", "images"], ["contact.html", "Book", "contact", "calendar-check"]],
    // Safari planner: indicative timings and conditions per month
    months: [
      { core: "Open", am: "6:30 – 10:30", pm: "2:30 – 6:00", wx: "10 – 28 °C", note: "Cold mornings in the open gypsy, and a good month for birds." },
      { core: "Open", am: "6:30 – 10:30", pm: "2:30 – 6:00", wx: "12 – 31 °C", note: "Comfortable days and sightings picking up as the forest thins." },
      { core: "Open", am: "6:00 – 10:00", pm: "3:00 – 6:30", wx: "16 – 36 °C", note: "Palash in flower. Tigers start visiting the waterholes." },
      { core: "Open", am: "5:45 – 9:45", pm: "3:30 – 7:00", wx: "22 – 41 °C", note: "Excellent sightings at waterholes. Afternoons are hot." },
      { core: "Open", am: "5:45 – 9:45", pm: "3:30 – 7:00", wx: "26 – 44 °C", note: "The hottest month and usually the best for tiger sightings." },
      { core: "Open to 30 June", am: "5:45 – 9:45", pm: "3:30 – 7:00", wx: "26 – 40 °C", note: "Pre-monsoon showers arrive in the second half of the month." },
      { core: "Closed · buffer open", am: "6:00 – 10:00", pm: "3:00 – 6:30", wx: "23 – 32 °C", note: "Monsoon. Buffer-zone safaris only, with a green, quiet forest." },
      { core: "Closed · buffer open", am: "6:00 – 10:00", pm: "3:00 – 6:30", wx: "23 – 31 °C", note: "Lush forest, waterfalls on the escarpment, and lower rates." },
      { core: "Closed · buffer open", am: "6:00 – 10:00", pm: "3:00 – 6:30", wx: "23 – 32 °C", note: "The rains ease towards the end of the month." },
      { core: "Open from 1 Oct", am: "6:00 – 10:00", pm: "2:30 – 6:00", wx: "18 – 33 °C", note: "The core reopens. Thick green forest, sightings improving." },
      { core: "Open", am: "6:30 – 10:30", pm: "2:30 – 5:30", wx: "13 – 30 °C", note: "Pleasant weather and a popular month for holidays." },
      { core: "Open", am: "6:30 – 10:30", pm: "2:30 – 5:30", wx: "10 – 28 °C", note: "Cold mornings. Book early for Christmas and New Year." }
    ],
    rooms: [
 {
  "id": "forest-tent",
  "name": "Forest Tent",
  "price": 14000,
  "max": 3,
  "img": "assets/img/tent-forest.jpg"
 },
 {
  "id": "lake-tent",
  "name": "Lake-view Tent",
  "price": 17500,
  "max": 3,
  "img": "assets/img/safari-tent.jpg"
 },
 {
  "id": "machan-suite",
  "name": "Machan Tent Suite",
  "price": 22000,
  "max": 3,
  "img": "assets/img/tent-glow.jpg"
 },
 {
  "id": "family-tents",
  "name": "Family Bell Tents",
  "price": 26000,
  "max": 5,
  "img": "assets/img/bell-tent.jpg"
 },
 {
  "id": "saagwan-pavilion",
  "name": "Saagwan Pavilion",
  "price": 38000,
  "max": 4,
  "img": "assets/img/camp-lodge.jpg"
 }
],
    tours: [
 {
  "id": "tiger-weekend",
  "name": "Tiger Weekend",
  "price": 38500,
  "days": 3,
  "single": 12000,
  "max": 6,
  "img": "assets/img/tiger-road.jpg"
 },
 {
  "id": "tiger-trail",
  "name": "Tadoba Tiger Trail",
  "price": 54000,
  "days": 4,
  "single": 16000,
  "max": 6,
  "img": "assets/img/tiger-water.jpg"
 },
 {
  "id": "photo-safari",
  "name": "Wildlife Photography Safari",
  "price": 86000,
  "days": 5,
  "single": 22000,
  "max": 4,
  "img": "assets/img/tiger-face.jpg"
 },
 {
  "id": "monsoon-escape",
  "name": "Monsoon Buffer Escape",
  "price": 26500,
  "days": 3,
  "single": 9000,
  "max": 6,
  "img": "assets/img/tiger-grass.jpg"
 }
]
  };
  window.SITE = SITE;

  const LOGO = '<svg viewBox="0 0 44 36" aria-hidden="true"><path d="M2 34 22 4l20 30Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M22 4v30M15 34l7-12 7 12" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 20c3 1 4 4 7 4M36 20c-3 1-4 4-7 4" stroke="#d98a1c" stroke-width="2.4" stroke-linecap="round" fill="none"/></svg>';
  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home">${LOGO}<span><b>Saagwan</b><small>Tented Camp · Tadoba</small></span></a>`;
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap hdr-in">
        ${logo}
        <nav class="nav-s" aria-label="Main">${SITE.nav.map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <a href="contact.html#reserve" class="btn-s sm hdr-cta">Book a tent</a>
        <button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      </div>
    </header>
    <aside class="drawer" data-menu aria-hidden="true" aria-label="Menu">
      <div class="drawer-top">${logo}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id, ic]) => `<a class="dl" href="${h}" data-nav="${id}"><i class="bi bi-${ic}"></i>${l}</a>`).join("")}
      <a href="contact.html#reserve" class="btn-s mt-4">Book a tent</a>
      <div class="foot">${SITE.phone}<br>${SITE.email}</div>
    </aside>
    <div class="scrim" data-menu-close></div>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${logo}<p class="mt-3">Twelve tents under the teak on the edge of Tadoba-Andhari Tiger Reserve, with naturalist-led safaris twice a day.</p></div>
          <div class="col-6 col-lg-2"><h5>Camp</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-3"><h5>Tents & packages</h5><ul>${SITE.rooms.map((r) => `<li><a href="room-${r.id}.html">${r.name}</a></li>`).join("")}${SITE.tours.slice(0, 2).map((t) => `<li><a href="tour-${t.id}.html">${t.name}</a></li>`).join("")}</ul></div>
          <div class="col-lg-3"><h5>Permit alerts</h5><p class="mb-0">We'll tell you when safari permits open for your season.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-s sm" type="submit">Join</button></form><div class="msg" data-msg role="status"></div>
            <p class="mt-3 mb-0 small">${SITE.address}<br><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a></p></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Cancellation</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Safari planner */
  document.querySelectorAll(".planner").forEach((pl) => {
    const btns = pl.querySelectorAll("[data-month]");
    const show = (i) => {
      const m = SITE.months[i];
      btns.forEach((b) => { const on = +b.dataset.month === i; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      pl.querySelectorAll("[data-pl]").forEach((el) => { el.textContent = m[el.dataset.pl]; });
      pl.querySelector('[data-pl="core"]').classList.toggle("closed", m.core.startsWith("Closed"));
    };
    btns.forEach((b) => b.addEventListener("click", () => show(+b.dataset.month)));
    show(new Date().getMonth());
  });

  if (window.Resort) Resort.init();
})();
