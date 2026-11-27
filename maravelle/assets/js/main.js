/* ==========================================================================
   MARAVELLE RETREAT & SPA — Site script
   1. Edit SITE below to rebrand (name, contact, rooms & rates).
   2. Header & footer are injected into #site-header / #site-footer on every page.
   ========================================================================== */
(function () {
  "use strict";

  /* ---------------- Site configuration ---------------- */
  const SITE = {
    name: "Maravelle",
    tagline: "Retreat & Spa · Ubud",
    fullName: "Maravelle Retreat & Spa",
    address: "Jl. Raya Sayan No. 18, Ubud, Gianyar, Bali 80571, Indonesia",
    phone: "+62 361 975 1188",
    whatsapp: "+62 812 3880 1188",
    email: "stay@maravelle-resort.com",
    events: "events@maravelle-resort.com",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sayan+Ubud+Bali",
    mapEmbed: "https://www.google.com/maps?q=Sayan,+Ubud,+Bali&output=embed",
    taxRate: 0.21, // Bali tax & service charge
    demoNotice: "Concept website · Fictional property for demonstration",
    nav: [
      { href: "index.html", label: "Home", id: "home" },
      { href: "about.html", label: "About", id: "about" },
      { href: "accommodation.html", label: "Stay", id: "accommodation" },
      { href: "experiences.html", label: "Experiences", id: "experiences" },
      { href: "gallery.html", label: "Gallery", id: "gallery" },
      { href: "contact.html", label: "Contact", id: "contact" }
    ],
    rooms: [
      { id: "garden-suite", name: "Garden Suite", price: 420, img: "assets/img/room-garden-suite.jpg", max: 2 },
      { id: "teak-loft", name: "Teak Loft Suite", price: 560, img: "assets/img/room-teak-loft.jpg", max: 3 },
      { id: "sky-pavilion", name: "Sky Pavilion", price: 780, img: "assets/img/room-sky-pavilion.jpg", max: 2 },
      { id: "lagoon-villa", name: "Lagoon Pool Villa", price: 980, img: "assets/img/room-lagoon-villa.jpg", max: 3 },
      { id: "cliff-villa", name: "Cliffside Glass Villa", price: 1350, img: "assets/img/room-cliff-villa.jpg", max: 4 },
      { id: "royal-residence", name: "Royal Residence", price: 2400, img: "assets/img/room-royal-residence.jpg", max: 6 }
    ]
  };
  window.SITE = SITE;

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const page = document.body.dataset.page || "";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const money = (n) => "$" + Math.round(n).toLocaleString("en-US");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };

  const LOGO = '<svg class="brand-mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M24 6c5 6 7 12 7 18s-3 12-7 16c-4-4-7-10-7-16s2-12 7-18Z"/><path d="M24 40c-6-1-13-5-16-13 6-1 11 1 16 6"/><path d="M24 40c6-1 13-5 16-13-6-1-11 1-16 6"/><path d="M24 14v26"/><path d="M10 42h28"/></svg>';

  /* ---------------- Header / footer components ---------------- */
  function renderHeader() {
    const host = $("#site-header");
    if (!host) return;
    const links = SITE.nav.map((n) => `<li><a href="${n.href}" class="${n.id === page ? "active" : ""}"${n.id === page ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("");
    const mLinks = SITE.nav.map((n, i) => `<li><a href="${n.href}" class="${n.id === page ? "active" : ""}">${n.label}<small>0${i + 1}</small></a></li>`).join("");
    host.outerHTML = `
      <div class="topbar">
        <div class="container-xl d-flex justify-content-between align-items-center">
          <div><i class="bi bi-geo-alt me-2"></i>Sayan Ridge, Ubud — Bali</div>
          <div class="d-flex align-items-center">
            <a href="tel:${SITE.phone.replace(/\s/g, "")}"><i class="bi bi-telephone me-2"></i>${SITE.phone}</a><span class="sep">|</span>
            <a href="mailto:${SITE.email}"><i class="bi bi-envelope me-2"></i>${SITE.email}</a>
          </div>
        </div>
      </div>
      <header class="site-header" id="siteHeader">
        <div class="container-xl">
          <a class="brand" href="index.html" aria-label="${SITE.fullName} home">${LOGO}<span><span class="brand-name">${SITE.name.toUpperCase()}</span><span class="brand-sub">${SITE.tagline}</span></span></a>
          <nav aria-label="Main"><ul class="main-nav">${links}</ul></nav>
          <a href="contact.html#reserve" class="btn-lux header-cta">Book Your Stay</a>
          <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
        </div>
      </header>
      <div class="mobile-menu" id="mobileMenu" aria-hidden="true">
        <div class="mobile-menu-head">
          <a class="brand" href="index.html">${LOGO}<span><span class="brand-name">${SITE.name.toUpperCase()}</span><span class="brand-sub">${SITE.tagline}</span></span></a>
          <button class="mobile-close" id="navClose" aria-label="Close menu"><i class="bi bi-x-lg"></i></button>
        </div>
        <ul>${mLinks}</ul>
        <a href="contact.html#reserve" class="btn-lux w-100 mt-4">Book Your Stay</a>
        <div class="mobile-menu-foot">
          <div><i class="bi bi-telephone me-2"></i><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></div>
          <div><i class="bi bi-envelope me-2"></i><a href="mailto:${SITE.email}">${SITE.email}</a></div>
        </div>
      </div>`;
  }

  function renderFooter() {
    const host = $("#site-footer");
    if (!host) return;
    const year = new Date().getFullYear();
    host.outerHTML = `
      <footer class="site-footer">
        <div class="container-xl">
          <div class="newsletter row align-items-center g-0">
            <div class="col-lg-6">
              <span class="eyebrow">Letters from Ubud</span>
              <h3>Seasonal offers &amp; stories, twice a month.</h3>
            </div>
            <div class="col-lg-6">
              <form id="newsletterForm" novalidate>
                <input type="email" id="nlEmail" placeholder="Your email address" aria-label="Email address" required>
                <button class="btn-lux" type="submit">Subscribe</button>
              </form>
              <div class="msg" id="nlMsg" role="status"></div>
            </div>
          </div>
          <div class="footer-main row g-5">
            <div class="col-lg-4 col-md-6">
              <a class="brand" href="index.html">${LOGO}<span><span class="brand-name">${SITE.name.toUpperCase()}</span><span class="brand-sub">${SITE.tagline}</span></span></a>
              <p>Twenty-eight suites and pool villas suspended above the Ayung River gorge — a slow, sincere kind of luxury rooted in Balinese hospitality.</p>
              <div class="socials">
                <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
                <a href="#" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
                <a href="#" aria-label="Pinterest"><i class="bi bi-pinterest"></i></a>
              </div>
            </div>
            <div class="col-lg-2 col-md-6 col-6">
              <h5>Explore</h5>
              <ul>${SITE.nav.map((n) => `<li><a href="${n.href}">${n.label === "Stay" ? "Accommodation" : n.label}</a></li>`).join("")}</ul>
            </div>
            <div class="col-lg-2 col-md-6 col-6">
              <h5>Experiences</h5>
              <ul>
                <li><a href="experiences.html#pools">Infinity Pools</a></li>
                <li><a href="experiences.html#spa">Riverside Spa</a></li>
                <li><a href="experiences.html#dining">Dining</a></li>
                <li><a href="experiences.html#nature">Nature &amp; Culture</a></li>
                <li><a href="experiences.html#events">Weddings &amp; Events</a></li>
              </ul>
            </div>
            <div class="col-lg-4 col-md-6">
              <h5>Reach Us</h5>
              <ul class="footer-contact">
                <li><i class="bi bi-geo-alt"></i><span>${SITE.address}</span></li>
                <li><i class="bi bi-telephone"></i><a href="tel:${SITE.phone.replace(/\s/g, "")}">${SITE.phone}</a></li>
                <li><i class="bi bi-envelope"></i><a href="mailto:${SITE.email}">${SITE.email}</a></li>
                <li><i class="bi bi-clock"></i><span>Reservations desk open 24 hours</span></li>
              </ul>
              <a href="${SITE.mapsUrl}" target="_blank" rel="noopener" class="link-arrow light mt-3">Get Directions <i class="bi bi-arrow-right"></i></a>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${year} ${SITE.fullName}. All rights reserved.${SITE.demoNotice ? ` <span class="opacity-50 ms-1">${SITE.demoNotice}</span>` : ""}</span>
            <nav><a href="#">Privacy Policy</a><a href="#">Terms &amp; Conditions</a><a href="#">Cancellation Policy</a></nav>
          </div>
        </div>
      </footer>
      <button class="to-top" id="toTop" aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>
      <div class="lux-toast" id="luxToast" role="status" aria-live="polite"></div>`;
  }

  function toast(msg) {
    const t = $("#luxToast");
    if (!t) return;
    t.innerHTML = `<i class="bi bi-check2-circle"></i>${esc(msg)}`;
    t.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("show"), 3600);
  }

  /* ---------------- Preloader ---------------- */
  function initPreloader() {
    const pre = $(".preloader");
    const finish = () => {
      document.body.classList.add("loaded");
      if (pre) pre.classList.add("done");
    };
    if (!pre) { finish(); return; }
    let done = false;
    const go = () => { if (!done) { done = true; setTimeout(finish, 350); } };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    setTimeout(go, 2500); // never block longer than this
  }

  /* ---------------- Header behaviour ---------------- */
  function initHeader() {
    const header = $("#siteHeader");
    const toTop = $("#toTop");
    const onScroll = () => {
      const y = window.scrollY;
      const scrolled = y > 60;
      header && header.classList.toggle("scrolled", scrolled);
      document.body.classList.toggle("header-scrolled", scrolled);
      toTop && toTop.classList.toggle("show", y > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

    const menu = $("#mobileMenu"), openBtn = $("#navToggle"), closeBtn = $("#navClose");
    const setMenu = (open) => {
      if (!menu) return;
      menu.classList.toggle("open", open);
      menu.setAttribute("aria-hidden", String(!open));
      openBtn && openBtn.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("is-locked", open);
      if (open) closeBtn && closeBtn.focus();
    };
    openBtn && openBtn.addEventListener("click", () => setMenu(true));
    closeBtn && closeBtn.addEventListener("click", () => setMenu(false));
    menu && $$("a", menu).forEach((a) => a.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu && menu.classList.contains("open")) setMenu(false); });
  }

  /* ---------------- Reveal on scroll + counters ---------------- */
  function initReveal() {
    const items = $$(".reveal, .img-reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { items.forEach((el) => el.classList.add("in")); return; }
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); revealObserver.unobserve(en.target); } });
    }, { threshold: 0.14, rootMargin: "0px 0px -40px 0px" });
    items.forEach((el) => revealObserver.observe(el));
  }

  function initCounters() {
    const nums = $$("[data-count]");
    if (!nums.length) return;
    const run = (el) => {
      const end = parseFloat(el.dataset.count);
      if (reduceMotion) { el.textContent = end.toLocaleString("en-US"); return; }
      const dur = 1800, t0 = performance.now();
      const step = (t) => {
        const p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(end * e).toLocaleString("en-US");
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { run(en.target); counterObserver.unobserve(en.target); } });
    }, { threshold: 0.6 });
    nums.forEach((n) => counterObserver.observe(n));
  }

  /* ---------------- Home hero slideshow ---------------- */
  function initHeroSlider() {
    const slides = $$(".hero-slide");
    if (slides.length < 2) return;
    const dots = $$(".hero-dot"), pauseBtn = $(".hero-pause");
    let i = 0, timer = null, paused = reduceMotion;
    const show = (n) => {
      slides[i].classList.remove("active"); dots[i] && dots[i].classList.remove("active");
      i = (n + slides.length) % slides.length;
      slides[i].classList.add("active"); dots[i] && dots[i].classList.add("active");
    };
    const start = () => { clearInterval(timer); if (!paused) timer = setInterval(() => show(i + 1), 6500); };
    dots.forEach((d, n) => d.addEventListener("click", () => { show(n); start(); }));
    if (pauseBtn) {
      const sync = () => {
        pauseBtn.innerHTML = paused ? '<i class="bi bi-play-fill"></i>' : '<i class="bi bi-pause-fill"></i>';
        pauseBtn.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
      };
      pauseBtn.addEventListener("click", () => { paused = !paused; sync(); start(); });
      sync();
    }
    start();
  }

  /* ---------------- Horizontal sliders ---------------- */
  function initSliders() {
    $$("[data-slider]").forEach((wrap) => {
      const track = $(".h-slider", wrap);
      const prev = $("[data-prev]", wrap), next = $("[data-next]", wrap), bar = $(".slider-progress span", wrap);
      if (!track) return;
      const stepSize = () => { const c = track.children[0]; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).gap || 0) : track.clientWidth; };
      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        prev && (prev.disabled = track.scrollLeft <= 4);
        next && (next.disabled = track.scrollLeft >= max - 4);
        if (bar) {
          const vis = track.clientWidth / track.scrollWidth;
          bar.style.width = Math.max(vis * 100, 10) + "%";
          bar.style.left = (max > 0 ? (track.scrollLeft / max) * (100 - vis * 100) : 0) + "%";
        }
      };
      prev && prev.addEventListener("click", () => track.scrollBy({ left: -stepSize() }));
      next && next.addEventListener("click", () => track.scrollBy({ left: stepSize() }));
      track.addEventListener("scroll", update, { passive: true });
      track.tabIndex = 0;
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: stepSize() }); }
        if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -stepSize() }); }
      });
      const sliderResize = new ResizeObserver(update);
      sliderResize.observe(track);
      update();
    });
  }

  /* ---------------- Testimonials ---------------- */
  function initTestimonials() {
    const track = $(".t-track");
    if (!track) return;
    const slides = Array.from(track.children), dotsWrap = $(".t-dots");
    let idx = 0, timer;
    dotsWrap.innerHTML = slides.map((_, n) => `<button aria-label="Show review ${n + 1}"></button>`).join("");
    const dots = $$("button", dotsWrap);
    const go = (n) => { idx = (n + slides.length) % slides.length; track.scrollTo({ left: track.clientWidth * idx }); mark(); };
    const mark = () => dots.forEach((d, n) => d.classList.toggle("active", n === idx));
    dots.forEach((d, n) => d.addEventListener("click", () => { go(n); restart(); }));
    track.addEventListener("scroll", () => {
      const n = Math.round(track.scrollLeft / track.clientWidth);
      if (n !== idx) { idx = n; mark(); }
    }, { passive: true });
    const restart = () => { clearInterval(timer); if (!reduceMotion) timer = setInterval(() => go(idx + 1), 7000); };
    track.addEventListener("pointerenter", () => clearInterval(timer));
    track.addEventListener("pointerleave", restart);
    mark(); restart();
  }

  /* ---------------- Parallax backgrounds ---------------- */
  function initParallax() {
    const els = $$(".parallax-band .bg");
    if (!els.length || reduceMotion) return;
    const tick = () => {
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > innerHeight) return;
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0, ${p * -80}px, 0)`;
      });
    };
    window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
    tick();
  }

  /* ---------------- Lightbox (any [data-lightbox] link) ---------------- */
  function initLightbox() {
    const triggers = $$("[data-lightbox]");
    if (!triggers.length) return;
    const lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = `
      <div class="lb-top"><span class="lb-count"></span><button class="lb-btn lb-close" aria-label="Close"><i class="bi bi-x-lg"></i></button></div>
      <div class="lb-stage"><button class="lb-btn lb-prev" aria-label="Previous image"><i class="bi bi-arrow-left"></i></button><img alt=""><button class="lb-btn lb-next" aria-label="Next image"><i class="bi bi-arrow-right"></i></button></div>
      <div class="lb-caption"></div><div class="lb-thumbs"></div>`;
    document.body.appendChild(lb);
    const img = $(".lb-stage img", lb), cap = $(".lb-caption", lb), count = $(".lb-count", lb), thumbs = $(".lb-thumbs", lb);
    let set = [], cur = 0, lastFocus = null;

    const visible = (group) => triggers.filter((t) => t.dataset.lightbox === group && !t.closest(".hide"));
    const show = (n) => {
      cur = (n + set.length) % set.length;
      const t = set[cur];
      img.classList.add("swap");
      setTimeout(() => {
        img.src = t.getAttribute("href");
        img.alt = t.dataset.caption || "";
        img.onload = () => img.classList.remove("swap");
      }, 160);
      cap.textContent = t.dataset.caption || "";
      count.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(set.length).padStart(2, "0")}`;
      $$("button", thumbs).forEach((b, k) => b.classList.toggle("active", k === cur));
      const active = $$("button", thumbs)[cur];
      active && active.scrollIntoView({ block: "nearest", inline: "center" });
    };
    const open = (t) => {
      set = visible(t.dataset.lightbox);
      thumbs.innerHTML = set.map((s, k) => { const ti = s.querySelector("img"); return `<button aria-label="Image ${k + 1}"><img src="${ti ? ti.getAttribute("src") : s.getAttribute("href")}" alt="" loading="lazy"></button>`; }).join("");
      $$("button", thumbs).forEach((b, k) => b.addEventListener("click", () => show(k)));
      lastFocus = document.activeElement;
      lb.classList.add("open");
      document.body.classList.add("is-locked");
      show(set.indexOf(t));
      $(".lb-close", lb).focus();
    };
    const close = () => { lb.classList.remove("open"); document.body.classList.remove("is-locked"); lastFocus && lastFocus.focus(); };

    triggers.forEach((t) => t.addEventListener("click", (e) => { e.preventDefault(); open(t); }));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lb-next", lb).addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target.classList.contains("lb-stage")) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].clientX - sx;
      if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
    });
  }

  /* ---------------- Filters (gallery + rooms) ---------------- */
  function initFilters() {
    $$("[data-filter-group]").forEach((bar) => {
      const target = $(bar.dataset.filterGroup);
      if (!target) return;
      const btns = $$(".filter-btn", bar);
      btns.forEach((b) => b.addEventListener("click", () => {
        btns.forEach((x) => { x.classList.remove("active"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("active"); b.setAttribute("aria-pressed", "true");
        const f = b.dataset.filter;
        $$("[data-cat]", target).forEach((it) => {
          const show = f === "all" || it.dataset.cat.split(" ").includes(f);
          it.classList.toggle("hide", !show);
          if (show) { it.classList.add("in"); }
        });
      }));
    });
  }

  /* ---------------- Sub-navigation scroll-spy ---------------- */
  function initSubnav() {
    const nav = $(".subnav");
    if (!nav || !("IntersectionObserver" in window)) return;
    const links = $$("a", nav);
    const map = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
    const spyObserver = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          links.forEach((l) => l.classList.remove("active"));
          const a = map.get(en.target.id);
          if (a) { a.classList.add("active"); a.scrollIntoView({ block: "nearest", inline: "center" }); }
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    map.forEach((_, id) => { const s = document.getElementById(id); s && spyObserver.observe(s); });
  }

  /* ---------------- Dates helpers ---------------- */
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const nightsBetween = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
  const pretty = (s) => s ? new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—";

  function linkDates(inEl, outEl) {
    if (!inEl || !outEl) return;
    const today = new Date();
    inEl.min = iso(today);
    if (!inEl.value) inEl.value = iso(addDays(today, 14));
    const sync = () => {
      outEl.min = iso(addDays(new Date(inEl.value || today), 1));
      if (!outEl.value || outEl.value <= inEl.value) outEl.value = iso(addDays(new Date(inEl.value), 3));
    };
    inEl.addEventListener("change", sync);
    sync();
  }

  /* ---------------- Home booking bar ---------------- */
  function initBookingBar() {
    const f = $("#bookingBar");
    if (!f) return;
    linkDates($("#bbIn"), $("#bbOut"));
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      store.set("maravelle-search", { checkin: $("#bbIn").value, checkout: $("#bbOut").value, adults: $("#bbAdults").value, room: $("#bbRoom").value });
      window.location.href = "contact.html#reserve";
    });
  }

  /* ---------------- Room details page: booking card ---------------- */
  function initRoomBook() {
    $$("[data-room-book]").forEach((f) => {
      const g = (n) => $(`[name=${n}]`, f);
      const ci = g("checkin"), co = g("checkout"), out = $("[data-est]", f), p = +f.dataset.estPrice;
      linkDates(ci, co);
      const up = () => {
        const n = nightsBetween(ci.value, co.value);
        out.innerHTML = n > 0 ? `${n} night${n > 1 ? "s" : ""} × ${money(p)} = <b>${money(p * n)}</b> <span>before tax</span>` : "";
      };
      [ci, co].forEach((el) => el.addEventListener("change", () => setTimeout(up)));
      up();
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const room = g("room").value;
        store.set("maravelle-search", { checkin: ci.value, checkout: co.value, adults: g("guests").value, room });
        window.location.href = "contact.html?room=" + encodeURIComponent(room) + "#reserve";
      });
    });
  }

  /* ---------------- Reservation form ---------------- */
  function initReservation() {
    const f = $("#reserveForm");
    if (!f) return;
    const roomSel = $("#rRoom"), inEl = $("#rIn"), outEl = $("#rOut"), adults = $("#rAdults"), kids = $("#rKids");
    roomSel.innerHTML = '<option value="">Choose your sanctuary</option>' + SITE.rooms.map((r) => `<option value="${r.id}">${r.name} — from ${money(r.price)}/night</option>`).join("");

    // Prefill from home search, or from ?room= links on the accommodation page
    const saved = store.get("maravelle-search");
    const qRoom = new URLSearchParams(location.search).get("room") || (store.get("maravelle-room") || "");
    if (saved) { inEl.value = saved.checkin || ""; outEl.value = saved.checkout || ""; adults.value = saved.adults || "2"; if (saved.room) roomSel.value = saved.room; }
    if (qRoom && SITE.rooms.some((r) => r.id === qRoom)) roomSel.value = qRoom;
    linkDates(inEl, outEl);

    const sum = {
      img: $("#sumImg"), room: $("#sumRoom"), dates: $("#sumDates"), nights: $("#sumNights"), guests: $("#sumGuests"),
      rate: $("#sumRate"), tax: $("#sumTax"), total: $("#sumTotal")
    };
    const update = () => {
      const r = SITE.rooms.find((x) => x.id === roomSel.value) || SITE.rooms[0];
      const n = Math.max(nightsBetween(inEl.value, outEl.value) || 0, 0);
      const base = r.price * n, tax = base * SITE.taxRate;
      sum.img.src = r.img; sum.img.alt = r.name;
      sum.room.textContent = roomSel.value ? r.name : r.name + " (example)";
      sum.dates.textContent = `${pretty(inEl.value)} → ${pretty(outEl.value)}`;
      sum.nights.textContent = n + (n === 1 ? " night" : " nights");
      sum.guests.textContent = `${adults.value} adult${adults.value === "1" ? "" : "s"}${kids.value !== "0" ? `, ${kids.value} child${kids.value === "1" ? "" : "ren"}` : ""}`;
      sum.rate.textContent = `${money(r.price)} × ${n}`;
      sum.tax.textContent = money(tax);
      sum.total.textContent = money(base + tax);
      const cap = adults.parentElement.querySelector(".cap-note");
      const over = roomSel.value && (+adults.value + +kids.value) > r.max;
      cap.textContent = over ? `${r.name} sleeps up to ${r.max} guests — consider a second room.` : "";
    };
    [roomSel, inEl, outEl, adults, kids].forEach((el) => el.addEventListener("change", update));
    update();

    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (outEl.value <= inEl.value) outEl.setCustomValidity("Check-out must be after check-in"); else outEl.setCustomValidity("");
      if (!f.checkValidity()) { f.classList.add("was-validated"); const bad = $(":invalid", f); bad && bad.focus(); return; }
      const ref = "MRV-" + Date.now().toString(36).toUpperCase().slice(-6);
      $("#reserveRef").textContent = ref;
      $("#reserveName").textContent = $("#rName").value.split(" ")[0];
      $("#reserveEmail").textContent = $("#rEmail").value;
      f.classList.add("d-none");
      $("#reserveSuccess").classList.add("show");
      $("#forms").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      store.set("maravelle-search", null);
    });
    $("#reserveAgain") && $("#reserveAgain").addEventListener("click", () => {
      f.reset(); f.classList.remove("was-validated", "d-none"); $("#reserveSuccess").classList.remove("show");
      linkDates(inEl, outEl); update();
    });
  }

  /* ---------------- Inquiry form ---------------- */
  function initInquiry() {
    const f = $("#inquiryForm");
    if (!f) return;
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add("was-validated"); const bad = $(":invalid", f); bad && bad.focus(); return; }
      $("#inquiryName").textContent = $("#iName").value.split(" ")[0];
      f.classList.add("d-none");
      $("#inquirySuccess").classList.add("show");
      $("#forms").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
    $("#inquiryAgain") && $("#inquiryAgain").addEventListener("click", () => {
      f.reset(); f.classList.remove("was-validated", "d-none"); $("#inquirySuccess").classList.remove("show");
    });
  }

  /* ---------------- Contact page tabs ---------------- */
  function initFormTabs() {
    const tabs = $$(".form-tabs button");
    if (!tabs.length) return;
    const activate = (id, scroll) => {
      tabs.forEach((t) => { const on = t.dataset.tab === id; t.classList.toggle("active", on); t.setAttribute("aria-selected", String(on)); });
      $$(".form-tabpane").forEach((p) => p.classList.toggle("active", p.id === "pane-" + id));
      if (scroll) document.getElementById("forms").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    };
    tabs.forEach((t) => t.addEventListener("click", () => activate(t.dataset.tab)));
    const fromHash = () => { if (location.hash === "#reserve" || location.hash === "#inquiry") activate(location.hash.slice(1), true); };
    window.addEventListener("hashchange", fromHash);
    fromHash();
    $$("[data-open-tab]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); activate(a.dataset.openTab, true); }));
  }

  /* ---------------- Room "Reserve" links ---------------- */
  function initRoomLinks() {
    $$("[data-room]").forEach((a) => a.addEventListener("click", () => store.set("maravelle-room", a.dataset.room)));
  }

  /* ---------------- Map (load on demand) ---------------- */
  function initMap() {
    const btn = $("#loadMap");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const box = btn.closest(".map-box");
      const fr = document.createElement("iframe");
      fr.src = SITE.mapEmbed; fr.loading = "lazy"; fr.title = "Map showing " + SITE.fullName; fr.referrerPolicy = "no-referrer-when-downgrade";
      box.appendChild(fr);
      $(".map-overlay", box).remove();
    });
  }

  /* ---------------- Newsletter ---------------- */
  function initNewsletter() {
    const f = $("#newsletterForm");
    if (!f) return;
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const em = $("#nlEmail"), msg = $("#nlMsg");
      if (!em.checkValidity() || !em.value) { msg.textContent = "Please enter a valid email address."; em.focus(); return; }
      msg.textContent = "Thank you — welcome to our Letters from Ubud.";
      em.value = "";
      toast("Subscribed successfully");
    });
  }

  /* ---------------- Fill config-driven text ---------------- */
  function fillConfig() {
    $$("[data-site]").forEach((el) => {
      const k = el.dataset.site, v = SITE[k];
      if (!v) return;
      el.textContent = v;
      if (el.tagName === "A") {
        if (k === "email" || k === "events") el.href = "mailto:" + v;
        if (k === "phone" || k === "whatsapp") el.href = "tel:" + v.replace(/\s/g, "");
      }
    });
  }

  /* ---------------- Boot ---------------- */
  renderHeader();
  renderFooter();
  fillConfig();
  initPreloader();
  initHeader();
  initReveal();
  initCounters();
  initHeroSlider();
  initSliders();
  initTestimonials();
  initParallax();
  initFilters();
  initLightbox();
  initSubnav();
  initBookingBar();
  initRoomBook();
  initFormTabs();
  initReservation();
  initInquiry();
  initRoomLinks();
  initMap();
  initNewsletter();
})();
