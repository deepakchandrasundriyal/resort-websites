/* ==========================================================================
   RITU — site configuration & components
   Edit SITE to rebrand: name, contacts, menus, prices, seatings and tax.
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "ritu",
    name: "Ritu",
    address: "Ground floor, Mill Compound 3, Lower Parel, Mumbai 400013",
    phone: "+91 22 4970 3388",
    whatsapp: "+91 98190 44721",
    email: "table@ritu-mumbai.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Lower+Parel+Mumbai",
    mapEmbed: "https://www.google.com/maps?q=Lower+Parel,+Mumbai&output=embed",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.05,
    currentSeason: 4,            // index in seasons: 4 = Hemant
    closedDay: 1,                // Monday
    bookAheadDays: 60,
    slots: ["19:00", "19:30", "20:00", "20:30", "21:00", "21:30"],
    maxParty: 8,
    newsletterThanks: "Thank you. You'll hear about each new season's menu first.",
    demoNotice: "Concept website · Fictional restaurant for demonstration",
    nav: [["index.html", "Ritu", "home"], ["menu.html", "Menu", "menu"], ["about.html", "Story", "about"], ["gallery.html", "Gallery", "gallery"], ["reservations.html", "Reservations", "reservations"]],
    menus: [{"id": "ritu", "name": "Ritu tasting menu", "price": 5200}, {"id": "short", "name": "Short tasting menu", "price": 3800}, {"id": "veg", "name": "Vegetarian tasting menu", "price": 4800}],
    seasons: [{"name": "Vasant", "en": "Spring"}, {"name": "Grishma", "en": "Summer"}, {"name": "Varsha", "en": "Monsoon"}, {"name": "Sharad", "en": "Early autumn"}, {"name": "Hemant", "en": "Late autumn"}, {"name": "Shishir", "en": "Winter"}]
  };
  window.SITE = SITE;

  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home"><b>Ritu</b><small>Mumbai</small></a>`;
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap hdr-in">
        <nav class="nav-r" aria-label="Main">${SITE.nav.slice(1, 4).map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        ${logo}
        <div class="hdr-r"><a href="reservations.html#book" class="btn-r gold sm">Reserve</a><button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button></div>
      </div>
    </header>
    <aside class="drawer" data-menu aria-hidden="true" aria-label="Menu">
      <div class="drawer-top">${logo}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id]) => `<a class="dl" href="${h}" data-nav="${id}">${l}</a>`).join("")}
      <a href="reservations.html#book" class="btn-r gold mt-4">Reserve a table</a>
      <div class="foot">${SITE.address}<br>${SITE.phone}</div>
    </aside>
    <div class="scrim" data-menu-close></div>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="wrap ftr-in">
        <div class="ftr-logo">${logo}</div>
        <div class="row g-5">
          <div class="col-md-4"><h5>Visit</h5><p>${SITE.address}</p><p><a href="${SITE.mapsUrl}" target="_blank" rel="noopener">Directions</a></p></div>
          <div class="col-md-4"><h5>Hours</h5><p>Tuesday – Sunday<br>7 pm – 11:30 pm<br>Closed on Mondays</p></div>
          <div class="col-md-4"><h5>New season, first</h5><p class="mb-0">One email when each new menu opens.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-r gold sm" type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Current season */
  const cur = SITE.seasons[SITE.currentSeason];
  document.querySelectorAll("[data-season]").forEach((li) => {
    if (+li.dataset.season === SITE.currentSeason) { li.classList.add("is-now"); li.insertAdjacentHTML("beforeend", '<span class="now">Now serving</span>'); }
  });
  document.querySelectorAll("[data-season-now]").forEach((el) => { el.textContent = `Now serving: the ${cur.name} menu`; });

  /* Reservations */
  const f = document.getElementById("tableForm");
  if (f) {
    const $ = (id) => document.getElementById(id);
    const date = $("tbDate"), pax = $("tbPax"), slots = $("tbSlots"), time = $("tbTime"), note = $("tbNote"), seat = $("tbSeat"), pair = $("tbPair");
    const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
    const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    const parse = (s) => new Date(s + "T00:00:00");
    const pretty = (s) => parse(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
    const today = new Date(); today.setHours(0, 0, 0, 0);
    const maxD = new Date(today); maxD.setDate(maxD.getDate() + SITE.bookAheadDays);
    date.min = iso(today); date.max = iso(maxD);
    const first = new Date(today); first.setDate(first.getDate() + 1);
    while (first.getDay() === SITE.closedDay) first.setDate(first.getDate() + 1);
    date.value = iso(first);
    const hash = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };

    const renderSlots = () => {
      const d = date.value, n = +pax.value;
      const closed = d && parse(d).getDay() === SITE.closedDay;
      const big = n > SITE.maxParty;
      note.innerHTML = closed ? "We're closed on Mondays. Please choose another day."
        : big ? 'For 9 or more guests, please book the <a href="#private">library room</a>.' : "";
      date.setCustomValidity(closed ? "closed" : "");
      const now = new Date();
      slots.innerHTML = SITE.slots.map((s) => {
        const [hh, mm] = s.split(":").map(Number);
        const past = d === iso(today) && (hh * 60 + mm) < now.getHours() * 60 + now.getMinutes() + 120;
        const full = closed || big || past || hash(d + s + (n > 4 ? "L" : "")) % 4 === 0;
        const lbl = new Date(2000, 0, 1, hh, mm).toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit" });
        return `<button type="button" role="radio" aria-checked="${time.value === s && !full}" class="${time.value === s && !full ? "is-sel" : ""}" data-slot="${s}" ${full ? "disabled" : ""}><b>${lbl}</b><small>${full ? (closed || big ? "—" : "Full") : "Available"}</small></button>`;
      }).join("");
      if (!slots.querySelector(".is-sel")) time.value = "";
      update();
    };
    slots.addEventListener("click", (e) => {
      const b = e.target.closest("[data-slot]"); if (!b || b.disabled) return;
      time.value = b.dataset.slot; $("tbTimeMsg").hidden = true;
      slots.querySelectorAll("[data-slot]").forEach((x) => { const on = x === b; x.classList.toggle("is-sel", on); x.setAttribute("aria-checked", String(on)); });
      update();
    });
    const sum = (k, v) => { const el = document.querySelector(`[data-tsm="${k}"]`); if (el) el.textContent = v; };
    const update = () => {
      const n = Math.min(+pax.value, SITE.maxParty);
      const m = f.querySelector("[name=tbMenu]:checked");
      const mp = +m.dataset.price, sp = +seat.selectedOptions[0].dataset.price, pp = +pair.value;
      const base = (mp + sp + pp) * n, tax = base * SITE.taxRate;
      sum("date", date.value ? pretty(date.value) : "Choose a date");
      sum("time", time.value ? slots.querySelector(".is-sel b").textContent : "Choose a time");
      sum("pax", +pax.value > SITE.maxParty ? "9+ (private room)" : `${n} guest${n > 1 ? "s" : ""}`);
      sum("menu", `${m.closest("label").querySelector("b").textContent} × ${n}`);
      sum("seat", seat.value === "counter" ? `Chef's counter (+${money(sp * n)})` : "Dining room");
      sum("pair", pp ? `${pair.selectedOptions[0].textContent.split(" (")[0]} (${money(pp * n)})` : "None");
      sum("tax", money(tax));
      sum("total", money(base + tax));
    };
    [date, pax].forEach((el) => el.addEventListener("change", renderSlots));
    [seat, pair].forEach((el) => el.addEventListener("change", update));
    f.querySelectorAll("[name=tbMenu]").forEach((r) => r.addEventListener("change", update));
    renderSlots();

    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const noTime = !time.value;
      $("tbTimeMsg").hidden = !noTime;
      if (+pax.value > SITE.maxParty) { note.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
      if (!f.checkValidity() || noTime) {
        f.classList.add("was-validated");
        const bad = f.querySelector(":invalid") || slots;
        bad.scrollIntoView({ behavior: "smooth", block: "center" }); if (bad.focus) bad.focus({ preventScroll: true });
        return;
      }
      const out = (k, v) => document.querySelectorAll(`[data-tb="${k}"]`).forEach((el) => { el.textContent = v; });
      out("first", $("tbName").value.trim().split(" ")[0]);
      out("pax", `${pax.value} guest${+pax.value > 1 ? "s" : ""}`);
      out("when", `${pretty(date.value)}, ${slots.querySelector(".is-sel b").textContent}`);
      out("email", $("tbEmail").value);
      out("ref", "RITU-" + Date.now().toString(36).toUpperCase().slice(-5));
      f.hidden = true; $("tbDone").hidden = false;
      $("tbDone").scrollIntoView({ behavior: "smooth", block: "center" });
    });
    $("tbAgain").addEventListener("click", () => { f.reset(); f.classList.remove("was-validated"); date.value = iso(first); time.value = ""; f.hidden = false; $("tbDone").hidden = true; renderSlots(); });
  }

  if (window.Resort) Resort.init();
})();
