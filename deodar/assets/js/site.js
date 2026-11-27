/* ==========================================================================
   DEODAR RIDGE — site configuration & components
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "deodar",
    name: "Deodar Ridge",
    address: "Upper Chachogi Road, Naggar, Kullu, Himachal Pradesh 175130",
    phone: "+91 1902 248 316",
    whatsapp: "+91 94180 24831",
    email: "stay@deodarridge.in",
    eventsEmail: "treks@deodarridge.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Naggar+Kullu+Himachal+Pradesh",
    mapEmbed: "https://www.google.com/maps?q=Naggar,+Kullu,+Himachal+Pradesh&output=embed",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.18,
    defaultNights: 3,
    leadDays: 21,
    refPrefix: "DDR",
    roomPlaceholder: "Choose a room, cottage or villa",
    newsletterThanks: "Thank you! Mountain letters coming your way.",
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [["index.html", "Home", "home", "house"], ["about.html", "Our Story", "about", "book"], ["accommodation.html", "Rooms", "accommodation", "door-open"],
          ["experiences.html", "Experiences", "experiences", "signpost-2"], ["gallery.html", "Postcards", "gallery", "images"], ["contact.html", "Contact", "contact", "envelope"]],
    rooms: [
      { id: "orchard-room", name: "Apple Orchard Room", price: 9500, max: 2, img: "assets/img/rustic-bedroom.jpg" },
      { id: "deodar-cottage", name: "Deodar Cottage", price: 12800, max: 3, img: "assets/img/cabin-window.jpg" },
      { id: "valley-suite", name: "Valley View Suite", price: 15500, max: 3, img: "assets/img/room-sunlit.jpg" },
      { id: "attic-loft", name: "Kath-Kuni Attic Loft", price: 17900, max: 4, img: "assets/img/loft-living.jpg" },
      { id: "family-chalet", name: "Family Chalet", price: 26000, max: 6, img: "assets/img/room-living.jpg" },
      { id: "ridge-villa", name: "The Ridge Villa", price: 38000, max: 8, img: "assets/img/mist-cottage.jpg" }
    ],
    months: [
      { m: "Jan", lo: 0, hi: 9, t: "Snow season", d: "Crisp blue days and frosty nights. Fresh snow often dusts the orchards — the valley at its most peaceful.", tags: ["Snow likely", "Fireplaces on"], hot: "Snow likely", todo: ["Snow day at Solang", "Fireside reading", "Naggar Castle in winter light", "Hot siddu cooking class"] },
      { m: "Feb", lo: 2, hi: 11, t: "Late winter", d: "Snow on the peaks, sun on the terraces. Quiet trails and the clearest Himalayan views.", tags: ["Clear views", "Quiet season"], todo: ["Snowshoe walk", "Roerich Gallery", "Stargazing", "Local Kullu shawl weaving"] },
      { m: "Mar", lo: 5, hi: 16, t: "Blossom begins", d: "Apricot and plum blossom arrive; days warm up while the high passes stay white.", tags: ["Blossom", "Mild days"], todo: ["Orchard blossom walk", "Jana waterfall hike", "Village temples", "Picnic lunches"] },
      { m: "Apr", lo: 9, hi: 21, t: "Apple blossom", d: "The whole valley turns pink and white with apple blossom. Perfect walking weather.", tags: ["Apple blossom", "Peak season"], hot: "Apple blossom", todo: ["Chanderkhani day hike", "Paragliding at Dobhi", "River walks", "Blossom photography"] },
      { m: "May", lo: 12, hi: 25, t: "Trek season", d: "Long, sunny days and open trails. The escape from the plains' heat begins.", tags: ["Trek season", "Peak season"], todo: ["Bhrigu Lake trek", "Beas river rafting", "Atal Tunnel to Sissu", "Sunset bonfires"] },
      { m: "Jun", lo: 15, hi: 27, t: "High summer", d: "Warm days, cool evenings and wildflowers in the meadows above Naggar.", tags: ["Wildflowers", "Peak season"], todo: ["Hampta Pass trek", "Rafting", "Meadow picnics", "Paragliding"] },
      { m: "Jul", lo: 17, hi: 26, t: "Monsoon", d: "Green, misty and dramatic. Some roads slow down, but the forests are at their most alive.", tags: ["Monsoon", "Lush & misty"], todo: ["Forest bathing", "Spa afternoons", "Cooking classes", "Rainy-day reading"] },
      { m: "Aug", lo: 17, hi: 25, t: "Early apples", d: "Showers ease off and the first apples ripen on the trees around the cottages.", tags: ["Early harvest", "Green valley"], todo: ["Orchard harvest", "Waterfall walks", "Village fairs", "Kullu cuisine"] },
      { m: "Sep", lo: 14, hi: 24, t: "Apple harvest", d: "Peak harvest — pick apples from our orchard and watch crates head down the valley.", tags: ["Apple harvest", "Clear skies"], hot: "Apple harvest", todo: ["Apple picking", "Chanderkhani Pass trek", "Cider tasting", "Hamta day hike"] },
      { m: "Oct", lo: 9, hi: 21, t: "Golden autumn", d: "Sharp, clear air and gold-leafed forests. Kullu Dussehra fills the valley with colour.", tags: ["Kullu Dussehra", "Best visibility"], hot: "Kullu Dussehra", todo: ["Kullu Dussehra festival", "Photography walks", "Bhrigu Lake trek", "Bonfire nights"] },
      { m: "Nov", lo: 4, hi: 16, t: "Late autumn", d: "Quiet, crisp and golden. The first snow returns to the high ridges.", tags: ["Quiet season", "Crisp air"], todo: ["Forest walks", "Castle & museums", "Spa rituals", "Slow mornings"] },
      { m: "Dec", lo: 1, hi: 11, t: "Winter", d: "Woodsmoke, warm quilts and the chance of a white Christmas in the orchards.", tags: ["Snow likely", "Festive"], hot: "Snow likely", todo: ["Christmas & New Year dinners", "Snow at Solang", "Fireside evenings", "Hot chocolate walks"] }
    ]
  };
  window.SITE = SITE;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LOGO = '<svg viewBox="0 0 44 30" aria-hidden="true"><path d="M1 28 15 8l7 10 6-7 15 17Z" fill="#2c3e4c"/><path d="M15 8l4 6-4-2-3 3Z M28 11l3 4-3-1-2 2Z" fill="#fff"/><circle cx="34" cy="6" r="4" fill="#f0b34a"/><path d="M7 28l3-6 3 6Z M11 28l2.5-5 2.5 5Z" fill="#2f5d4e"/></svg>';
  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home">${LOGO}<span><b>Deodar Ridge</b><small>Naggar · Kullu Valley</small></span></a>`;
  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="wrap">
        ${logo}
        <nav class="nav-d" aria-label="Main">${SITE.nav.map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <a href="contact.html#reserve" class="btn-d">Book your stay</a>
        <button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      </div>
    </header>
    <aside class="drawer" data-menu aria-hidden="true">
      <div class="drawer-top">${logo}<button data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      ${SITE.nav.map(([h, l, id, ic]) => `<a class="dl" href="${h}" data-nav="${id}"><i class="bi bi-${ic}"></i>${l}</a>`).join("")}
      <a href="contact.html#reserve" class="btn-d mt-3">Book your stay</a>
      <div class="foot">${SITE.phone}<br>${SITE.email}</div>
    </aside>
    <div class="scrim" data-menu-close></div>`;
  }

  /* Ridge illustration */
  const trees = (w, base, n, seed) => {
    let s = seed, out = "";
    const rnd = () => { s = (s * 9301 + 49297) % 233280; return s / 233280; };
    for (let i = 0; i < n; i++) {
      const x = (i / n) * w + rnd() * 20, y = base - Math.sin(x / 220) * 10, h = 34 + rnd() * 40, bw = 8 + rnd() * 6;
      out += `M${x.toFixed(0)} ${(y - h).toFixed(0)}L${(x - bw).toFixed(0)} ${(y - h * .45).toFixed(0)}L${(x - bw * .5).toFixed(0)} ${(y - h * .5).toFixed(0)}L${(x - bw * 1.4).toFixed(0)} ${y.toFixed(0)}L${(x + bw * 1.4).toFixed(0)} ${y.toFixed(0)}L${(x + bw * .5).toFixed(0)} ${(y - h * .5).toFixed(0)}L${(x + bw).toFixed(0)} ${(y - h * .45).toFixed(0)}Z`;
    }
    return out;
  };
  const LAYERS = [
    { h: "58%", k: .45, mx: 6, svg: '<path d="M0 260 L120 200 L210 230 L330 120 L420 190 L520 150 L600 210 L720 90 L820 180 L930 140 L1030 200 L1150 100 L1260 180 L1360 150 L1440 190 V400 H0Z" fill="#a9bfcb"/><path d="M300 150 L330 120 L362 152 L344 146 L330 158 L316 146Z M690 122 L720 90 L752 124 L734 118 L720 130 L704 118Z M1120 132 L1150 100 L1182 134 L1164 128 L1150 140 L1134 128Z" fill="#fff" opacity=".9"/>' },
    { h: "48%", k: .3, mx: 12, svg: '<path d="M0 300 L140 240 L260 280 L380 210 L500 270 L640 220 L760 280 L880 230 L1000 290 L1120 240 L1260 290 L1440 250 V400 H0Z" fill="#7f9cad"/>' },
    { h: "38%", k: .18, mx: 20, svg: '<path d="M0 330 L160 290 L300 320 L460 270 L600 320 L760 290 L900 330 L1060 280 L1220 320 L1440 290 V400 H0Z" fill="#4f7180"/>' },
    { h: "26%", k: .06, mx: 32, svg: `<path d="M0 362 C 240 330, 480 352, 720 342 S 1200 332, 1440 352 V400 H0Z" fill="#2f5d4e"/><path d="${trees(1440, 356, 70, 7)}" fill="#244a3e"/>` }
  ];
  document.querySelectorAll("[data-ridge]").forEach((r) => {
    const html = `<div class="sky-sun"></div><div class="cloud" style="top:16%;width:160px;animation-duration:70s"></div><div class="cloud" style="top:28%;width:110px;animation-duration:95s;animation-delay:-40s"></div>` +
      LAYERS.map((l) => `<svg class="layer" viewBox="0 0 1440 400" preserveAspectRatio="none" style="height:${l.h}" aria-hidden="true">${l.svg}</svg>`).join("");
    r.insertAdjacentHTML("afterbegin", html);
    if (reduce) return;
    const layers = Array.from(r.querySelectorAll("svg.layer")), sun = r.querySelector(".sky-sun");
    let mx = 0, tmx = 0;
    const apply = () => {
      const y = Math.min(window.scrollY, r.offsetHeight);
      mx += (tmx - mx) * .08;
      layers.forEach((el, i) => { el.style.transform = `translate3d(${(mx * LAYERS[i].mx).toFixed(1)}px, ${(y * LAYERS[i].k).toFixed(1)}px, 0)`; });
      sun.style.transform = `translate3d(${(mx * 3).toFixed(1)}px, ${(y * .6).toFixed(1)}px, 0)`;
      requestAnimationFrame(apply);
    };
    r.addEventListener("mousemove", (e) => { const b = r.getBoundingClientRect(); tmx = ((e.clientX - b.left) / b.width - .5) * -2; });
    r.addEventListener("mouseleave", () => { tmx = 0; });
    apply();
  });

  const ftr = document.getElementById("ftr");
  if (ftr) {
    const bg = ftr.dataset.bg || "#fbf7ef";
    ftr.outerHTML = `
    <footer class="ftr">
      <svg class="ridges" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" style="background:${bg}"><path d="M0 80 L0 50 L120 22 L220 46 L340 8 L470 44 L600 18 L720 48 L860 12 L990 46 L1120 20 L1260 50 L1360 30 L1440 44 L1440 80Z" fill="#1d2a33"/></svg>
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${logo}<p class="mt-3">A 1940s kath-kuni estate turned 18-room mountain resort, among apple orchards and deodar forest above the Beas.</p></div>
          <div class="col-6 col-lg-2"><h5>Explore</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-3"><h5>Contact</h5><ul><li>${SITE.address}</li><li><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
          <div class="col-lg-3"><h5>Mountain letters</h5><p class="mb-0">Snowfall alerts, blossom dates and harvest offers.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-d" style="min-height:44px;padding:0 16px" type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Cancellation</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Month guide */
  const mg = document.getElementById("monthGuide");
  if (mg) {
    const btns = mg.querySelector(".months"), out = {
      big: mg.querySelector("[data-mg=big]"), bar: mg.querySelector(".thermo span"), title: mg.querySelector("[data-mg=title]"),
      desc: mg.querySelector("[data-mg=desc]"), tags: mg.querySelector(".mg-tags"), todo: mg.querySelector(".mg-do")
    };
    const E = Resort.esc;
    btns.innerHTML = SITE.months.map((m, i) => `<button type="button" data-i="${i}" aria-pressed="false">${m.m}${m.hot ? '<i class="bi bi-star-fill"></i>' : ""}</button>`).join("");
    const show = (i) => {
      const m = SITE.months[i];
      btns.querySelectorAll("button").forEach((b, k) => { b.classList.toggle("is-active", k === i); b.setAttribute("aria-pressed", String(k === i)); });
      out.big.innerHTML = `${m.lo}° <small>to</small> ${m.hi}°<small>C</small>`;
      const min = -5, max = 30;
      out.bar.style.left = ((m.lo - min) / (max - min) * 100) + "%";
      out.bar.style.width = ((m.hi - m.lo) / (max - min) * 100) + "%";
      out.title.textContent = `${m.m} · ${m.t}`;
      out.desc.textContent = m.d;
      out.tags.innerHTML = m.tags.map((t) => `<span class="${t === m.hot ? "hot" : ""}">${E(t)}</span>`).join("");
      out.todo.innerHTML = m.todo.map((t) => `<li><i class="bi bi-check2-circle"></i>${E(t)}</li>`).join("");
    };
    btns.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(+b.dataset.i); });
    show(new Date().getMonth());
  }

  /* Room thumbnail switchers */
  document.querySelectorAll(".room").forEach((card) => {
    const main = card.querySelector("img.main");
    card.querySelectorAll(".sw button").forEach((b) => b.addEventListener("click", () => {
      card.querySelectorAll(".sw button").forEach((x) => x.classList.remove("is-active"));
      b.classList.add("is-active");
      main.classList.add("is-fading");
      setTimeout(() => { main.src = b.dataset.src; main.onload = () => main.classList.remove("is-fading"); }, 180);
    }));
  });

  Resort.init();
})();
