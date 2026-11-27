/* ==========================================================================
   COAL & COPPER — site configuration & components
   Edit SITE to rebrand: contacts, hours, happy hours, events, booking rules.
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "coalcopper",
    name: "Coal & Copper",
    address: "1184, 12th Main, HAL 2nd Stage, Indiranagar, Bengaluru 560008",
    phone: "+91 80 4126 7700",
    whatsapp: "+91 99000 31416",
    email: "hello@coalandcopper.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=12th+Main+Indiranagar+Bengaluru",
    mapEmbed: "https://www.google.com/maps?q=12th+Main,+Indiranagar,+Bengaluru&output=embed",
    currency: "INR",
    locale: "en-IN",
    // Opening hours per weekday (0 = Sunday), minutes from midnight; close > 1440 runs past midnight
    hours: [[720, 1440], [720, 1440], [720, 1440], [720, 1440], [720, 1440], [720, 1500], [720, 1500]],
    happyHours: [{ from: 720, to: 1140, days: [0, 1, 2, 3, 4, 5, 6], label: "12 pm – 7 pm" }, { from: 1350, to: 1440, days: [0, 1, 2, 3, 4], label: "10:30 pm – close" }],
    events: [{"day": 0, "name": "Sunday family brunch", "time": "12 pm \u2013 4 pm"}, {"day": 1, "name": "Burger Monday", "time": "All day"}, {"day": 2, "name": "Quiz night", "time": "8:30 pm"}, {"day": 3, "name": "Wings Wednesday", "time": "All day"}, {"day": 4, "name": "Live acoustic", "time": "8 pm \u2013 11 pm"}, {"day": 5, "name": "Live band", "time": "9 pm \u2013 12 am"}, {"day": 6, "name": "DJ & grill night", "time": "9 pm \u2013 12 am"}],
    bookAheadDays: 60,
    partyLeadDays: 3,
    newsletterThanks: "You're in. Expect one email a month with gigs and new beers.",
    demoNotice: "Concept website · Fictional restaurant for demonstration",
    nav: [["index.html", "Home", "home"], ["menu.html", "Menu", "menu"], ["about.html", "Our story", "about"], ["gallery.html", "Gallery", "gallery"], ["reservations.html", "Reservations", "reservations"]]
  };
  window.SITE = SITE;

  const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const money = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);
  const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const parse = (s) => new Date(s + "T00:00:00");
  const pretty = (s) => parse(s).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
  const clock = (m) => { m %= 1440; const h = Math.floor(m / 60), mm = m % 60; return `${(h + 11) % 12 + 1}${mm ? ":" + String(mm).padStart(2, "0") : ""} ${h >= 12 ? "pm" : "am"}`; };
  const ref = (p) => p + "-" + Date.now().toString(36).toUpperCase().slice(-5);

  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home"><span class="lm" aria-hidden="true">C<i>&amp;</i>C</span><span class="lt"><b>Coal &amp; Copper</b><small>Bar + Grill · Est. 2016</small></span></a>`;
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap hdr-in">
        ${logo}
        <nav class="nav-c" aria-label="Main">${SITE.nav.slice(1).map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <div class="hdr-r"><a href="reservations.html#table" class="btn-c light sm">Book a table</a><button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button></div>
      </div>
    </header>
    <aside class="drawer" data-menu aria-hidden="true" aria-label="Menu">
      <div class="drawer-top">${logo}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id]) => `<a class="dl" href="${h}" data-nav="${id}">${l}</a>`).join("")}
      <a href="reservations.html#table" class="btn-c light mt-4">Book a table</a>
      <a href="reservations.html#party" class="btn-c line mt-2">Plan a party</a>
      <div class="foot">${SITE.address}<br>${SITE.phone}</div>
    </aside>
    <div class="scrim" data-menu-close></div>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${logo}<p class="mt-3">Charcoal grill, clay tandoor, wood-fired pizza and beer brewed on site. Family floor till 9 pm.</p></div>
          <div class="col-6 col-lg-2"><h5>Visit</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-3"><h5>Hours</h5><p>Mon – Thu, Sun: 12 pm – 12 am<br>Fri – Sat: 12 pm – 1 am<br>Happy hours: 12 – 7 pm daily</p><p><a href="${SITE.mapsUrl}" target="_blank" rel="noopener">${SITE.address}</a></p></div>
          <div class="col-lg-3"><h5>Gigs & new beers</h5><p class="mb-0">One email a month. No spam.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-c light sm" type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a> · <a href="mailto:${SITE.email}">${SITE.email}</a> · Drink responsibly. 21+ for alcohol.</span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* ---------- Live status: open now, happy hour, tonight ---------- */
  const hhAt = (day, m) => SITE.happyHours.find((h) => h.days.includes(day) && m >= h.from && m < h.to);
  const statusNow = () => {
    const d = new Date(), day = d.getDay(), m = d.getHours() * 60 + d.getMinutes();
    const prev = (day + 6) % 7;
    if (m + 1440 < SITE.hours[prev][1]) return { open: true, day: prev, m: m + 1440, close: SITE.hours[prev][1] };
    const [o, c] = SITE.hours[day];
    return { open: m >= o && m < c, day, m, open_at: o, close: c };
  };
  const st = statusNow();
  const stEl = document.querySelector("[data-status]");
  if (stEl) {
    stEl.classList.toggle("is-open", st.open);
    stEl.querySelector('[data-st="open"]').textContent = st.open ? `Open now · till ${clock(st.close)}` : `Closed · opens ${clock(SITE.hours[st.day][0])}`;
    const hh = st.open && hhAt(st.day, st.m);
    const ev = SITE.events.find((e) => e.day === new Date().getDay());
    stEl.querySelector('[data-st="hh"]').textContent = hh ? `Happy hour till ${clock(hh.to)}` : ev ? `Today: ${ev.name}, ${ev.time}` : "";
  }
  const hhNow = document.querySelector("[data-hh-now]");
  if (hhNow) {
    const hh = st.open && hhAt(st.day, st.m);
    const next = SITE.happyHours.filter((h) => h.days.includes(st.day) && h.from > st.m)[0];
    hhNow.innerHTML = hh ? `<i class="bi bi-lightning-charge-fill"></i> Happy hour is on now, until ${clock(hh.to)}.`
      : next ? `<i class="bi bi-clock"></i> Next happy hour today at ${clock(next.from)}.`
        : `<i class="bi bi-clock"></i> Next happy hour tomorrow at 12 pm.`;
  }
  const today = new Date().getDay();
  document.querySelectorAll(".ev[data-day]").forEach((el) => {
    if (+el.dataset.day === today) { el.classList.add("is-today"); el.querySelector(".ev-d").insertAdjacentHTML("beforeend", ' <em>Tonight</em>'); }
  });

  /* ---------- Menu: categories, veg toggle, search ---------- */
  const mbar = document.querySelector("[data-mbar]");
  if (mbar) {
    const items = [...document.querySelectorAll(".mi")], groups = [...document.querySelectorAll(".mgroup")];
    const q = document.getElementById("mSearch"), veg = document.getElementById("mVeg"), count = document.getElementById("mCount"), empty = document.getElementById("mEmpty");
    let cat = "all";
    const apply = () => {
      const term = q.value.trim().toLowerCase();
      let n = 0;
      items.forEach((it) => {
        const ok = (cat === "all" || it.dataset.cat === cat) && (!veg.checked || it.dataset.veg === "1") && (!term || it.dataset.q.includes(term));
        it.hidden = !ok; if (ok) n++;
      });
      groups.forEach((g) => { g.hidden = !g.querySelector(".mi:not([hidden])"); });
      count.textContent = `${n} item${n === 1 ? "" : "s"}${veg.checked ? " · vegetarian" : ""}${term ? ` matching “${q.value.trim()}”` : ""}`;
      empty.hidden = n > 0;
    };
    const setCat = (c) => {
      cat = c;
      mbar.querySelectorAll("[data-cat]").forEach((b) => { const on = b.dataset.cat === c; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      apply();
    };
    mbar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]"); if (!b) return;
      setCat(b.dataset.cat);
      const top = document.getElementById("menu").getBoundingClientRect().top + scrollY - 70;
      if (scrollY > top) scrollTo({ top, behavior: "smooth" });
    });
    q.addEventListener("input", apply);
    veg.addEventListener("change", apply);
    document.getElementById("mClear").addEventListener("click", () => { q.value = ""; veg.checked = false; setCat("all"); });
    const h = location.hash.slice(1);
    if (mbar.querySelector(`[data-cat="${h}"]`)) setCat(h); else apply();
  }

  /* ---------- Table booking ---------- */
  const tf = document.getElementById("tblForm");
  if (tf) {
    const $ = (id) => document.getElementById(id);
    const date = $("tDate"), time = $("tTime"), ad = $("tAdults"), kids = $("tKids"), areaMsg = $("tAreaMsg");
    const t0 = new Date(); t0.setHours(0, 0, 0, 0);
    const max = new Date(t0); max.setDate(max.getDate() + SITE.bookAheadDays);
    date.min = iso(t0); date.max = iso(max); date.value = iso(t0);
    const tm = (v) => { const [h, m] = v.split(":").map(Number); return h * 60 + m; };
    const area = () => tf.querySelector("[name=tArea]:checked");
    const sum = (k, v) => { const el = document.querySelector(`[data-ts="${k}"]`); if (el) el.textContent = v; };
    const check = () => {
      const a = +ad.value, k = +kids.value, ar = area().value;
      let msg = "";
      if (ar === "bar" && k > 0) msg = "The bar counter is for guests aged 21 and above. Please choose the family floor or beer garden.";
      else if (ar === "bar" && a > 4) msg = "The bar counter seats up to 4. Please choose another area.";
      areaMsg.textContent = msg; areaMsg.hidden = !msg;
      const now = new Date();
      const past = date.value === iso(t0) && tm(time.value) < now.getHours() * 60 + now.getMinutes() + 30;
      time.setCustomValidity(past ? "past" : "");
      return !msg;
    };
    const update = () => {
      check();
      const a = +ad.value, k = +kids.value, day = date.value ? parse(date.value).getDay() : null;
      sum("date", date.value ? pretty(date.value) : "Choose a date");
      sum("time", time.selectedOptions[0].textContent);
      sum("pax", `${a} adult${a > 1 ? "s" : ""}${k ? `, ${k} child${k > 1 ? "ren" : ""}` : ""}`);
      sum("area", area().closest("label").querySelector("b").textContent);
      const ev = day == null ? null : SITE.events.find((e) => e.day === day);
      sum("event", ev ? `${ev.name} · ${ev.time}` : "—");
      const hh = day == null ? null : hhAt(day, tm(time.value));
      sum("hh", hh ? `Your time falls in happy hour (${hh.label}): house pints at ₹249.` : "Happy hours: 12 pm – 7 pm daily, and 10:30 pm – close Sunday to Thursday.");
    };
    tf.addEventListener("change", update);
    update();
    tf.addEventListener("submit", (e) => {
      e.preventDefault();
      const ok = check();
      if (!tf.checkValidity() || !ok) {
        tf.classList.add("was-validated");
        const bad = !ok ? areaMsg : tf.querySelector(":invalid");
        bad.scrollIntoView({ behavior: "smooth", block: "center" }); if (bad.focus) bad.focus({ preventScroll: true });
        return;
      }
      const out = (k, v) => document.querySelectorAll(`[data-tt="${k}"]`).forEach((el) => { el.textContent = v; });
      const a = +ad.value, k = +kids.value;
      out("first", $("tName").value.trim().split(" ")[0]);
      out("pax", `${a + k}`);
      out("area", area().closest("label").querySelector("b").textContent.toLowerCase());
      out("when", `${pretty(date.value)} at ${time.selectedOptions[0].textContent}`);
      out("ref", ref("CC"));
      tf.hidden = true; $("tblDone").hidden = false; $("tblDone").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  /* ---------- Party booking ---------- */
  const pf = document.getElementById("partyForm");
  if (pf) {
    const $ = (id) => document.getElementById(id);
    const date = $("pDate"), guests = $("pGuests"), gMsg = $("pGuestsMsg");
    const min = new Date(); min.setHours(0, 0, 0, 0); min.setDate(min.getDate() + SITE.partyLeadDays);
    const max = new Date(min); max.setDate(max.getDate() + 180);
    date.min = iso(min); date.max = iso(max);
    const sum = (k, v) => { const el = document.querySelector(`[data-ps="${k}"]`); if (el) el.textContent = v; };
    const update = () => {
      const g = Math.max(0, Math.round(+guests.value || 0));
      const sp = pf.querySelector("[name=pSpace]:checked"), pk = pf.querySelector("[name=pPkg]:checked");
      const cap = +sp.dataset.cap;
      let msg = "";
      if (g < 15 || g > 150) msg = "Parties are for 15 to 150 guests. For smaller groups, book a table.";
      else if (g > cap) msg = `${sp.closest("label").querySelector("b").textContent} holds up to ${cap}. Choose a bigger space.`;
      guests.setCustomValidity(msg); gMsg.textContent = msg || "Parties are for 15 to 150 guests.";
      pf.querySelectorAll("[name=pSpace]").forEach((r) => r.closest("label").classList.toggle("too-small", g > +r.dataset.cap));
      const extras = [$("pCake"), $("pDecor")].filter((c) => c.checked);
      const ex = extras.reduce((s, c) => s + +c.dataset.price, 0);
      const subtotal = +pk.dataset.price * g + ex;
      sum("pkg", `${pk.closest("label").querySelector("b").textContent} × ${g}`);
      sum("space", sp.closest("label").querySelector("b").textContent);
      sum("extras", extras.length ? money(ex) : "None");
      sum("sub", money(subtotal));
      sum("adv", money(Math.round(subtotal * 0.25)));
      sum("total", money(subtotal));
    };
    pf.addEventListener("input", update);
    pf.addEventListener("change", update);
    update();
    pf.addEventListener("submit", (e) => {
      e.preventDefault(); update();
      if (!pf.checkValidity()) {
        pf.classList.add("was-validated");
        const bad = pf.querySelector(":invalid"); bad.scrollIntoView({ behavior: "smooth", block: "center" }); bad.focus({ preventScroll: true });
        return;
      }
      const out = (k, v) => document.querySelectorAll(`[data-pt="${k}"]`).forEach((el) => { el.textContent = v; });
      out("first", $("pName").value.trim().split(" ")[0]);
      out("what", $("pType").value);
      out("pax", `${guests.value} guests`);
      out("when", pretty(date.value));
      out("email", $("pEmail").value);
      out("ref", ref("CCP"));
      pf.hidden = true; $("partyDone").hidden = false; $("partyDone").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  }

  document.querySelectorAll("[data-again]").forEach((b) => b.addEventListener("click", () => {
    const f = document.getElementById(b.dataset.again === "tbl" ? "tblForm" : "partyForm");
    const done = document.getElementById(b.dataset.again === "tbl" ? "tblDone" : "partyDone");
    f.reset(); f.classList.remove("was-validated"); f.hidden = false; done.hidden = true;
    if (b.dataset.again === "tbl") document.getElementById("tDate").value = document.getElementById("tDate").min;
    f.dispatchEvent(new Event("change"));
  }));

  if (window.Resort) Resort.init();
})();
