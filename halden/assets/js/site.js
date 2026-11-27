/* ==========================================================================
   HALDEN ALPINE LODGE — site configuration & components
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "halden",
    name: "Halden Alpine Lodge",
    short: "HALDEN",
    address: "Riedweg 42, 3920 Zermatt, Switzerland",
    phone: "+41 27 966 42 00",
    email: "stay@halden-lodge.ch",
    eventsEmail: "events@halden-lodge.ch",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Zermatt+Switzerland",
    mapEmbed: "https://www.google.com/maps?q=Zermatt,+Switzerland&output=embed",
    currency: "CHF",
    taxRate: 0.038,
    defaultNights: 5,
    leadDays: 30,
    refPrefix: "HLD",
    roomPlaceholder: "Select suite or chalet",
    newsletterThanks: "Merci — see you on the mountain.",
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [
      ["index.html", "Lodge", "home", "assets/img/thumbs/hero-matterhorn.jpg"],
      ["about.html", "Story", "about", "assets/img/thumbs/cabin-sunset.jpg"],
      ["accommodation.html", "Suites & Chalets", "accommodation", "assets/img/thumbs/room-lounge.jpg"],
      ["experiences.html", "Seasons", "experiences", "assets/img/thumbs/skier.jpg"],
      ["gallery.html", "Gallery", "gallery", "assets/img/thumbs/star-night.jpg"],
      ["contact.html", "Reserve", "contact", "assets/img/thumbs/chalet-night.jpg"]
    ],
    rooms: [
      { id: "matterhorn-suite", name: "Matterhorn Suite", price: 980, max: 2, img: "assets/img/room-black-bed.jpg" },
      { id: "arolla-suite", name: "Arolla Pine Suite", price: 1250, max: 3, img: "assets/img/room-dark-bed.jpg" },
      { id: "gornergrat-loft", name: "Gornergrat Loft", price: 1690, max: 4, img: "assets/img/room-loft.jpg" },
      { id: "edelweiss-chalet", name: "Edelweiss Chalet", price: 3200, max: 6, img: "assets/img/room-lounge.jpg" },
      { id: "summit-chalet", name: "Summit Chalet", price: 5400, max: 8, img: "assets/img/room-timber.jpg" },
      { id: "halden-penthouse", name: "Halden Penthouse", price: 7800, max: 8, img: "assets/img/chalet-night.jpg" }
    ]
  };
  window.SITE = SITE;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header data-autohide>
      <div class="wrap">
        <a class="brand" href="index.html" aria-label="${SITE.name} home"><b>${SITE.short}</b><small>Zermatt · 1,620 m</small></a>
        <div class="hdr-mid" aria-live="off"><span>Zermatt <b id="zTime">--:--</b></span><span>Matterhorn <b>4,478 m</b></span></div>
        <div class="hdr-right">
          <a href="contact.html#reserve" class="btn-h ember">Book</a>
          <button class="menu-btn" data-menu-open aria-label="Open menu" aria-expanded="false"><em class="fst-normal">Menu</em><span><i></i><i></i></span></button>
        </div>
      </div>
    </header>
    <div class="overlay" data-menu aria-hidden="true">
      <div class="ov-left">
        <div class="ov-top"><a class="brand" href="index.html"><b>${SITE.short}</b><small>Alpine Lodge</small></a><button class="ov-close" data-menu-close aria-label="Close menu"><i class="bi bi-x-lg"></i></button></div>
        <ul class="ov-links">${SITE.nav.map(([h, l, id], i) => `<li><a href="${h}" data-nav="${id}" data-i="${i}">${l}</a></li>`).join("")}</ul>
        <div class="ov-foot"><span>${SITE.phone}</span><span>${SITE.email}</span><span>Open Dec – Apr · Jun – Sep</span></div>
      </div>
      <div class="ov-right">${SITE.nav.map(([, l, , img], i) => `<img src="${img}" alt="" class="${i === 0 ? "is-active" : ""}" loading="lazy">`).join("")}</div>
    </div>`;
    const imgs = document.querySelectorAll(".ov-right img");
    document.querySelectorAll(".ov-links a").forEach((a) => a.addEventListener("mouseenter", () => {
      imgs.forEach((im, k) => im.classList.toggle("is-active", k === +a.dataset.i));
    }));
    const t = document.getElementById("zTime");
    const tick = () => { try { t.textContent = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Europe/Zurich" }).format(new Date()); } catch (e) { t.textContent = ""; } };
    if (t) { tick(); setInterval(tick, 30000); }
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="wrap">
        <div class="ftr-top">
          <div>
            <h5>Dispatches from the mountain</h5>
            <p class="mb-0">Snow reports, summer openings and quiet offers. Four letters a year.</p>
            <form class="news" data-newsletter novalidate><input type="email" placeholder="Email address" aria-label="Email address" required><button type="submit" aria-label="Subscribe"><i class="bi bi-arrow-right"></i></button></form>
            <div class="msg" data-msg role="status"></div>
          </div>
          <div><h5>Lodge</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div><h5>Contact</h5><ul><li>${SITE.address}</li><li><a href="tel:${SITE.phone.replace(/[^\d+]/g, "")}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
          <div><h5>Follow</h5><ul><li><a href="#">Instagram</a></li><li><a href="#">Vimeo</a></li><li><a href="#">LinkedIn</a></li></ul><a class="u-link mt-3" href="${SITE.mapsUrl}" target="_blank" rel="noopener">Directions <i class="bi bi-arrow-up-right"></i></a></div>
        </div>
      </div>
      <div class="wordmark" aria-hidden="true">${SITE.short}</div>
      <div class="wrap"><div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` — ${SITE.demoNotice}` : ""}</span><span><a href="#">Privacy</a> · <a href="#">Terms</a> · <a href="#">Imprint</a></span></div></div>
    </footer>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }

  /* Snowfall canvas (home hero) */
  const cv = document.getElementById("snow");
  if (cv && !reduce) {
    const ctx = cv.getContext("2d");
    let W, H, flakes = [];
    const size = () => { W = cv.width = cv.offsetWidth * devicePixelRatio; H = cv.height = cv.offsetHeight * devicePixelRatio; };
    const make = () => { const n = Math.min(160, Math.round(cv.offsetWidth / 9)); flakes = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, r: (Math.random() * 1.8 + .5) * devicePixelRatio, s: Math.random() * .6 + .3, d: Math.random() * Math.PI * 2 })); };
    const snowResize = new ResizeObserver(() => { size(); make(); });
    snowResize.observe(cv);
    let visible = true;
    const snowVis = new IntersectionObserver((e) => { visible = e[0].isIntersecting; });
    snowVis.observe(cv);
    const draw = () => {
      if (visible) {
        ctx.clearRect(0, 0, W, H);
        ctx.fillStyle = "rgba(255,255,255,.8)";
        ctx.beginPath();
        for (const f of flakes) {
          f.d += .01; f.y += f.s * devicePixelRatio; f.x += Math.sin(f.d) * .4 * devicePixelRatio;
          if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
          ctx.moveTo(f.x, f.y); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        }
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    draw();
  }

  /* Hover image preview for list rows */
  const hov = document.querySelector(".hover-img");
  if (hov && window.matchMedia("(hover: hover)").matches) {
    const himg = hov.querySelector("img");
    let x = 0, y = 0, cx = 0, cy = 0;
    document.querySelectorAll(".hrow").forEach((r) => {
      r.addEventListener("mouseenter", () => { himg.src = r.dataset.img; hov.classList.add("is-on"); });
      r.addEventListener("mouseleave", () => hov.classList.remove("is-on"));
    });
    window.addEventListener("mousemove", (e) => { x = e.clientX + 200; y = e.clientY; });
    const follow = () => { cx += (x - cx) * .12; cy += (y - cy) * .12; hov.style.left = cx + "px"; hov.style.top = cy + "px"; requestAnimationFrame(follow); };
    follow();
  }

  /* Drag to scroll strips */
  document.querySelectorAll(".strip").forEach((s) => {
    let down = false, sx = 0, sl = 0, moved = false;
    s.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; down = true; moved = false; sx = e.clientX; sl = s.scrollLeft; s.style.scrollSnapType = "none"; });
    window.addEventListener("pointermove", (e) => { if (!down) return; const dx = e.clientX - sx; if (Math.abs(dx) > 5) moved = true; s.scrollLeft = sl - dx; });
    window.addEventListener("pointerup", () => { if (!down) return; down = false; s.style.scrollSnapType = ""; });
    s.addEventListener("click", (e) => { if (moved) { e.preventDefault(); e.stopImmediatePropagation(); } }, true);
  });

  Resort.init();
})();
