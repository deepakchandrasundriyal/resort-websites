/* ==========================================================================
   AZUREA ATOLL RESORT — site configuration & components
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "azurea",
    name: "Azurea Atoll Resort",
    address: "Azurea Island, Baa Atoll 06070, Republic of Maldives",
    phone: "+960 660 2210",
    whatsapp: "+960 777 2210",
    email: "aloha@azurea-maldives.com",
    eventsEmail: "celebrations@azurea-maldives.com",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Baa+Atoll+Maldives",
    mapEmbed: "https://www.google.com/maps?q=Baa+Atoll,+Maldives&output=embed",
    currency: "USD",
    taxRate: 0.27,
    defaultNights: 5,
    leadDays: 28,
    refPrefix: "AZR",
    roomPlaceholder: "Choose a villa",
    newsletterThanks: "You're in! Look out for sunshine in your inbox.",
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [
      ["index.html", "Home", "home", "house"], ["about.html", "About", "about", "info-circle"], ["accommodation.html", "Villas", "accommodation", "water"],
      ["experiences.html", "Experiences", "experiences", "stars"], ["gallery.html", "Gallery", "gallery", "images"], ["contact.html", "Contact", "contact", "chat-dots"]
    ],
    rooms: [
      { id: "beach-villa", name: "Beach Villa", price: 1150, max: 3, img: "assets/img/room-boho.jpg" },
      { id: "sunset-pool-villa", name: "Sunset Beach Pool Villa", price: 1680, max: 4, img: "assets/img/deck-pool.jpg" },
      { id: "lagoon-water-villa", name: "Lagoon Water Villa", price: 1890, max: 2, img: "assets/img/bungalows.jpg" },
      { id: "overwater-pool-villa", name: "Overwater Pool Villa", price: 2450, max: 3, img: "assets/img/aerial-villas.jpg" },
      { id: "ocean-residence", name: "Two-Bedroom Ocean Residence", price: 4900, max: 6, img: "assets/img/room-living.jpg" },
      { id: "azurea-reserve", name: "The Azurea Reserve", price: 11500, max: 8, img: "assets/img/jetty-island.jpg" }
    ]
  };
  window.SITE = SITE;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const LOGO = '<svg viewBox="0 0 34 34" fill="none" aria-hidden="true"><circle cx="17" cy="17" r="16" fill="#14b1ad"/><path d="M5 20c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><path d="M5 25c3 0 3-2 6-2s3 2 6 2 3-2 6-2 3 2 6 2" stroke="#8fe3dc" stroke-width="1.8" stroke-linecap="round"/><circle cx="17" cy="11" r="4" fill="#ff7454"/></svg>';
  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home">${LOGO}<span>Azurea<small>Maldives</small></span></a>`;
  const WAVE = (fill, anim) => `<div class="wave-wrap"><svg class="wave ${anim ? "wave-anim" : ""}" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M-60 55 C 200 5, 420 95, 720 50 S 1240 10, 1500 55 V100 H-60Z" fill="${fill}"/><path d="M-60 70 C 260 30, 520 100, 760 65 S 1260 35, 1500 72 V100 H-60Z" fill="${fill}"/></svg></div>`;
  window.AZ_WAVE = WAVE;

  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="pill">
        ${logo}
        <nav class="links" aria-label="Main">${SITE.nav.map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <a href="contact.html#reserve" class="btn-a coral sm">Book a villa</a>
        <button class="burger" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-grid-fill"></i></button>
      </div>
    </header>
    <div class="sheet" data-menu aria-hidden="true">
      <div class="grab"></div>
      <div class="d-flex justify-content-between align-items-center">${logo}<button class="sheet-close" data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
      <div class="sheet-grid">${SITE.nav.map(([h, l, id, ic]) => `<a href="${h}" data-nav="${id}"><i class="bi bi-${ic}"></i>${l}</a>`).join("")}</div>
      <a href="contact.html#reserve" class="btn-a coral w-100">Book a villa</a>
      <p class="small text-center mt-3 mb-0">${SITE.phone} · ${SITE.email}</p>
    </div>
    <div class="sheet-bg" data-menu-close></div>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    const top = ftr.dataset.top || "#ffffff";
    ftr.outerHTML = `
    <footer class="ftr" style="background:var(--ocean)">
      <div style="background:${top}">${WAVE("#063b4c", true)}</div>
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${logo}<p class="mt-3">Forty-two villas on a private island in the Baa Atoll UNESCO Biosphere Reserve — 35 minutes by seaplane from Malé.</p><div class="soc-a"><a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a><a href="#" aria-label="TikTok"><i class="bi bi-tiktok"></i></a><a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a><a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a></div></div>
          <div class="col-6 col-lg-2"><h5>Explore</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-2"><h5>Contact</h5><ul><li><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">Email us</a></li><li><a href="${SITE.mapsUrl}" target="_blank" rel="noopener">Find us</a></li></ul></div>
          <div class="col-lg-4"><h5>Island letters</h5><p class="mb-0">Offers, marine-life sightings and sunsets — once a month.</p><form class="ftr-news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-a sm" type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · <span class="opacity-50">${SITE.demoNotice}</span>` : ""}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Sustainability</a></span></div>
      </div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Wave placeholders */
  document.querySelectorAll("[data-wave]").forEach((el) => {
    el.outerHTML = `<div style="background:${el.dataset.bg || "transparent"};${el.dataset.flip !== undefined ? "transform:scaleY(-1)" : ""}">${WAVE(el.dataset.wave, el.dataset.anim !== undefined)}</div>`;
  });

  /* Bubbles */
  document.querySelectorAll(".bubbles").forEach((b) => {
    if (reduce) return;
    b.innerHTML = Array.from({ length: 18 }, () => {
      const s = 6 + Math.random() * 22;
      return `<span style="left:${Math.random() * 100}%;width:${s}px;height:${s}px;animation-duration:${8 + Math.random() * 10}s;animation-delay:${-Math.random() * 12}s"></span>`;
    }).join("");
  });

  /* Booking stepper */
  const form = document.getElementById("reserveForm");
  if (form && form.querySelector(".fstep")) {
    const steps = Array.from(form.querySelectorAll(".fstep")), heads = Array.from(document.querySelectorAll(".step-i")), bar = document.querySelector(".stepbar span");
    let cur = 0;
    const go = (n) => {
      cur = Math.max(0, Math.min(n, steps.length - 1));
      steps.forEach((s, i) => s.classList.toggle("is-active", i === cur));
      heads.forEach((h, i) => { h.classList.toggle("is-active", i === cur); h.classList.toggle("is-done", i < cur); h.setAttribute("aria-current", i === cur ? "step" : "false"); });
      if (bar) bar.style.width = ((cur + 1) / steps.length * 100) + "%";
    };
    const valid = (i) => {
      const fields = Array.from(steps[i].querySelectorAll("input, select, textarea"));
      const out = document.getElementById("rOut"), inn = document.getElementById("rIn");
      if (i === 0 && out && inn) out.setCustomValidity(out.value <= inn.value ? "Check-out must be after check-in" : "");
      const bad = fields.find((f) => !f.checkValidity());
      if (bad) { steps[i].classList.add("was-validated"); const focusable = bad.type === "hidden" || bad.classList.contains("visually-hidden") ? steps[i].querySelector(".vp input") : bad; focusable && focusable.focus(); const msg = steps[i].querySelector("[data-pick-msg]"); if (msg && bad.id === "rRoom") msg.hidden = false; return false; }
      return true;
    };
    form.querySelectorAll("[data-step-next]").forEach((b) => b.addEventListener("click", () => { if (valid(cur)) { go(cur + 1); form.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" }); } }));
    form.querySelectorAll("[data-step-prev]").forEach((b) => b.addEventListener("click", () => go(cur - 1)));
    heads.forEach((h, i) => h.addEventListener("click", () => { if (i <= cur) go(i); else { for (let k = cur; k < i; k++) { if (!valid(k)) return go(k); } go(i); } }));
    form.addEventListener("submit", () => {
      for (let k = 0; k < steps.length; k++) { if (!Array.from(steps[k].querySelectorAll("input, select, textarea")).every((f) => f.checkValidity())) { go(k); break; } }
    }, true);
    go(0);

    /* Villa picker ⇄ hidden select */
    const sel = document.getElementById("rRoom");
    form.querySelectorAll(".vp input").forEach((r) => r.addEventListener("change", () => {
      sel.value = r.value; sel.dispatchEvent(new Event("change"));
      const msg = form.querySelector("[data-pick-msg]"); if (msg) msg.hidden = true;
    }));
    /* Counters */
    form.querySelectorAll(".counter").forEach((c) => {
      const s = c.querySelector("select");
      c.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
        const i = s.selectedIndex + (b.dataset.d === "+" ? 1 : -1);
        if (i >= 0 && i < s.options.length) { s.selectedIndex = i; s.dispatchEvent(new Event("change")); }
      }));
    });
    form.addEventListener("reset", () => setTimeout(() => { go(0); form.querySelectorAll(".vp input").forEach((r) => { r.checked = false; }); }, 0));
  }

  Resort.init();

  /* After engine init: sync picker with prefilled select */
  const sel = document.getElementById("rRoom");
  if (sel && sel.value) { const r = document.querySelector(`.vp input[value="${sel.value}"]`); if (r) r.checked = true; }
})();
