/* ==========================================================================
   Resort Engine — shared interaction layer (design-agnostic)
   Each site loads this file, then its own site.js, which defines window.SITE,
   renders the header/footer and calls Resort.init().
   Hooks are data-attributes, so every theme can use its own markup & classes.
   ========================================================================== */
(function () {
  "use strict";

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const store = {
    get(k) { try { return JSON.parse(sessionStorage.getItem(k)); } catch (e) { return null; } },
    set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage unavailable */ } }
  };
  const S = () => window.SITE || {};
  const money = (n) => {
    const c = S().currency || "USD";
    try { return new Intl.NumberFormat(S().locale || "en-US", { style: "currency", currency: c, maximumFractionDigits: 0 }).format(n); }
    catch (e) { return c + " " + Math.round(n).toLocaleString("en-US"); }
  };
  const smooth = () => (reduceMotion ? "auto" : "smooth");

  /* ---------- Toast ---------- */
  function toast(msg) {
    let t = $("[data-toast]");
    if (!t) { t = document.createElement("div"); t.className = "toast-msg"; t.setAttribute("data-toast", ""); t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg;
    t.classList.add("is-shown");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => t.classList.remove("is-shown"), 3600);
  }

  /* ---------- Loader ---------- */
  function loader() {
    const pre = $("[data-loader]");
    const finish = () => { document.body.classList.add("is-loaded"); pre && pre.classList.add("is-done"); };
    if (!pre) { requestAnimationFrame(finish); return; }
    let done = false;
    const go = () => { if (!done) { done = true; setTimeout(finish, 300); } };
    if (document.readyState === "complete") go(); else window.addEventListener("load", go);
    setTimeout(go, 2400);
  }

  /* ---------- Header state, menu, back to top ---------- */
  function header() {
    const h = $("[data-header]"), top = $("[data-totop]");
    const onScroll = () => {
      const y = window.scrollY, sc = y > 50;
      h && h.classList.toggle("is-scrolled", sc);
      document.body.classList.toggle("is-scrolled", sc);
      if (h && h.hasAttribute("data-autohide")) {
        h.classList.toggle("is-hidden", y > 400 && y > (onScroll.last || 0));
        onScroll.last = y;
      }
      top && top.classList.toggle("is-shown", y > 700);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    top && top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: smooth() }));

    const menu = $("[data-menu]");
    if (!menu) return;
    const openers = $$("[data-menu-open]"), closers = $$("[data-menu-close]");
    const set = (open) => {
      menu.classList.toggle("is-open", open);
      menu.setAttribute("aria-hidden", String(!open));
      openers.forEach((o) => o.setAttribute("aria-expanded", String(open)));
      document.body.classList.toggle("is-locked", open);
      if (open) { const c = closers[0]; c && setTimeout(() => c.focus(), 50); }
    };
    openers.forEach((o) => o.addEventListener("click", () => set(!menu.classList.contains("is-open"))));
    closers.forEach((c) => c.addEventListener("click", () => set(false)));
    $$("a", menu).forEach((a) => a.addEventListener("click", () => set(false)));
    document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.classList.contains("is-open")) set(false); });
  }

  /* ---------- Reveal + counters ---------- */
  function reveal() {
    const els = $$("[data-reveal]");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => e.classList.add("is-in")); return; }
    const revealObserver = new IntersectionObserver((ens) => ens.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); revealObserver.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    els.forEach((e) => revealObserver.observe(e));
  }
  function counters() {
    const els = $$("[data-count]");
    const run = (el) => {
      const end = parseFloat(el.dataset.count), dec = (el.dataset.count.split(".")[1] || "").length;
      const fmt = (v) => v.toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec });
      if (reduceMotion) { el.textContent = fmt(end); return; }
      const t0 = performance.now(), dur = 1700;
      const step = (t) => { const p = Math.min((t - t0) / dur, 1); el.textContent = fmt(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    };
    if (!("IntersectionObserver" in window)) { els.forEach(run); return; }
    const countObserver = new IntersectionObserver((ens) => ens.forEach((en) => { if (en.isIntersecting) { run(en.target); countObserver.unobserve(en.target); } }), { threshold: 0.5 });
    els.forEach((e) => countObserver.observe(e));
  }

  /* ---------- Slideshow (fade) ---------- */
  function slideshows() {
    $$("[data-slideshow]").forEach((root) => {
      const slides = $$("[data-slide]", root), dots = $$("[data-slide-dot]", root), pause = $("[data-slide-pause]", root);
      const count = $("[data-slide-count]", root);
      if (slides.length < 2) return;
      let i = 0, timer = null, paused = reduceMotion;
      const ms = parseInt(root.dataset.interval || "6500", 10);
      const show = (n) => {
        slides[i].classList.remove("is-active"); dots[i] && dots[i].classList.remove("is-active");
        i = (n + slides.length) % slides.length;
        slides[i].classList.add("is-active"); dots[i] && dots[i].classList.add("is-active");
        if (count) count.textContent = String(i + 1).padStart(2, "0");
        root.dispatchEvent(new CustomEvent("slide", { detail: i }));
      };
      const start = () => { clearInterval(timer); if (!paused) timer = setInterval(() => show(i + 1), ms); };
      dots.forEach((d, n) => d.addEventListener("click", () => { show(n); start(); }));
      $$("[data-slide-prev]", root).forEach((b) => b.addEventListener("click", () => { show(i - 1); start(); }));
      $$("[data-slide-next]", root).forEach((b) => b.addEventListener("click", () => { show(i + 1); start(); }));
      if (pause) {
        const sync = () => { pause.innerHTML = paused ? '<i class="bi bi-play-fill"></i>' : '<i class="bi bi-pause-fill"></i>'; pause.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow"); };
        pause.addEventListener("click", () => { paused = !paused; sync(); start(); });
        sync();
      }
      slides[0].classList.add("is-active"); dots[0] && dots[0].classList.add("is-active");
      start();
    });
  }

  /* ---------- Horizontal scroll sliders ---------- */
  function scrollers() {
    $$("[data-scroller]").forEach((root) => {
      const track = $("[data-track]", root);
      if (!track) return;
      const prev = $("[data-prev]", root), next = $("[data-next]", root), bar = $("[data-progress]", root);
      const step = () => { const c = track.children[0]; return c ? c.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || getComputedStyle(track).gap || 0) : track.clientWidth; };
      const update = () => {
        const max = track.scrollWidth - track.clientWidth;
        prev && (prev.disabled = track.scrollLeft <= 4);
        next && (next.disabled = track.scrollLeft >= max - 4);
        if (bar) {
          const vis = Math.min(track.clientWidth / track.scrollWidth, 1);
          bar.style.width = Math.max(vis * 100, 8) + "%";
          bar.style.left = (max > 0 ? (track.scrollLeft / max) * (100 - vis * 100) : 0) + "%";
        }
      };
      prev && prev.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: smooth() }));
      next && next.addEventListener("click", () => track.scrollBy({ left: step(), behavior: smooth() }));
      track.addEventListener("scroll", update, { passive: true });
      track.tabIndex = 0;
      track.addEventListener("keydown", (e) => {
        if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: step(), behavior: smooth() }); }
        if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -step(), behavior: smooth() }); }
      });
      const scrollerResize = new ResizeObserver(update);
      scrollerResize.observe(track);
      update();
    });
  }

  /* ---------- Carousel with dots (testimonials etc.) ---------- */
  function carousels() {
    $$("[data-carousel]").forEach((root) => {
      const track = $("[data-track]", root), dotsWrap = $("[data-dots]", root);
      if (!track) return;
      const slides = Array.from(track.children);
      let idx = 0, timer;
      if (dotsWrap) dotsWrap.innerHTML = slides.map((_, n) => `<button type="button" aria-label="Show item ${n + 1}"></button>`).join("");
      const dots = dotsWrap ? $$("button", dotsWrap) : [];
      const mark = () => dots.forEach((d, n) => d.classList.toggle("is-active", n === idx));
      const go = (n) => { idx = (n + slides.length) % slides.length; track.scrollTo({ left: slides[idx].offsetLeft - track.offsetLeft, behavior: smooth() }); mark(); };
      dots.forEach((d, n) => d.addEventListener("click", () => { go(n); restart(); }));
      $$("[data-prev]", root).forEach((b) => b.addEventListener("click", () => { go(idx - 1); restart(); }));
      $$("[data-next]", root).forEach((b) => b.addEventListener("click", () => { go(idx + 1); restart(); }));
      track.addEventListener("scroll", () => { const n = Math.round(track.scrollLeft / track.clientWidth); if (n !== idx && n < slides.length) { idx = n; mark(); } }, { passive: true });
      const restart = () => { clearInterval(timer); if (!reduceMotion && root.dataset.autoplay !== "false") timer = setInterval(() => go(idx + 1), 7000); };
      root.addEventListener("pointerenter", () => clearInterval(timer));
      root.addEventListener("pointerleave", restart);
      mark(); restart();
    });
  }

  /* ---------- Parallax ---------- */
  function parallax() {
    const els = $$("[data-parallax]");
    if (!els.length || reduceMotion) return;
    const tick = () => els.forEach((el) => {
      const r = el.parentElement.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight) return;
      const sp = parseFloat(el.dataset.parallax || "0.15");
      el.style.transform = `translate3d(0, ${(r.top + r.height / 2 - innerHeight / 2) * -sp}px, 0)`;
    });
    window.addEventListener("scroll", () => requestAnimationFrame(tick), { passive: true });
    tick();
  }

  /* ---------- Filters ---------- */
  function filters() {
    $$("[data-filter-group]").forEach((bar) => {
      const target = $(bar.dataset.filterGroup);
      if (!target) return;
      const btns = $$("[data-filter]", bar);
      btns.forEach((b) => b.addEventListener("click", () => {
        btns.forEach((x) => { x.classList.remove("is-active"); x.setAttribute("aria-pressed", "false"); });
        b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
        const f = b.dataset.filter;
        $$("[data-cat]", target).forEach((it) => {
          const show = f === "all" || it.dataset.cat.split(" ").includes(f);
          it.classList.toggle("is-hidden", !show);
          if (show) it.classList.add("is-in");
        });
      }));
    });
  }

  /* ---------- Tabs ---------- */
  function tabs() {
    $$("[data-tabs]").forEach((root) => {
      const btns = $$("[data-tab]", root), panes = $$("[data-pane]", root);
      const activate = (id) => {
        btns.forEach((b) => { const on = b.dataset.tab === id; b.classList.toggle("is-active", on); b.setAttribute("aria-selected", String(on)); });
        panes.forEach((p) => p.classList.toggle("is-active", p.dataset.pane === id));
      };
      btns.forEach((b) => b.addEventListener("click", () => activate(b.dataset.tab)));
      root._activate = activate;
    });
    const hashTab = () => {
      const id = location.hash.slice(1);
      $$("[data-tabs]").forEach((root) => {
        if ($(`[data-tab="${id}"]`, root)) { root._activate(id); root.scrollIntoView({ behavior: smooth() }); }
      });
    };
    window.addEventListener("hashchange", hashTab);
    hashTab();
  }

  /* ---------- Scroll-spy ---------- */
  function spy() {
    const nav = $("[data-spy]");
    if (!nav || !("IntersectionObserver" in window)) return;
    const links = $$("a[href^='#']", nav);
    const spyObserver = new IntersectionObserver((ens) => ens.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === "#" + en.target.id));
      const a = links.find((l) => l.getAttribute("href") === "#" + en.target.id);
      a && a.scrollIntoView({ block: "nearest", inline: "center" });
    }), { rootMargin: "-45% 0px -50% 0px" });
    links.forEach((l) => { const s = document.getElementById(l.getAttribute("href").slice(1)); s && spyObserver.observe(s); });
  }

  /* ---------- Lightbox ---------- */
  function lightbox() {
    const triggers = $$("[data-lightbox]");
    if (!triggers.length) return;
    const lb = document.createElement("div");
    lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = `<div class="lb-bar"><span class="lb-count"></span><button class="lb-btn lb-close" type="button" aria-label="Close"><i class="bi bi-x-lg"></i></button></div>
      <div class="lb-stage"><button class="lb-btn lb-prev" type="button" aria-label="Previous image"><i class="bi bi-arrow-left"></i></button><img alt=""><button class="lb-btn lb-next" type="button" aria-label="Next image"><i class="bi bi-arrow-right"></i></button></div>
      <div class="lb-cap"></div><div class="lb-thumbs"></div>`;
    document.body.appendChild(lb);
    const img = $(".lb-stage img", lb), cap = $(".lb-cap", lb), count = $(".lb-count", lb), thumbs = $(".lb-thumbs", lb);
    let set = [], cur = 0, last = null;
    const show = (n) => {
      cur = (n + set.length) % set.length;
      const t = set[cur];
      img.classList.add("is-swap");
      setTimeout(() => { img.src = t.getAttribute("href"); img.alt = t.dataset.caption || ""; img.onload = () => img.classList.remove("is-swap"); }, 150);
      cap.textContent = t.dataset.caption || "";
      count.textContent = `${String(cur + 1).padStart(2, "0")} / ${String(set.length).padStart(2, "0")}`;
      $$("button", thumbs).forEach((b, k) => b.classList.toggle("is-active", k === cur));
      const a = $$("button", thumbs)[cur]; a && a.scrollIntoView({ block: "nearest", inline: "center" });
    };
    const open = (t) => {
      set = triggers.filter((x) => x.dataset.lightbox === t.dataset.lightbox && !x.closest(".is-hidden"));
      thumbs.innerHTML = set.map((s, k) => { const ti = s.querySelector("img"); return `<button type="button" aria-label="Image ${k + 1}"><img src="${ti ? ti.getAttribute("src") : s.getAttribute("href")}" alt="" loading="lazy"></button>`; }).join("");
      $$("button", thumbs).forEach((b, k) => b.addEventListener("click", () => show(k)));
      last = document.activeElement;
      lb.classList.add("is-open"); document.body.classList.add("is-locked");
      show(set.indexOf(t));
      $(".lb-close", lb).focus();
    };
    const close = () => { lb.classList.remove("is-open"); document.body.classList.remove("is-locked"); last && last.focus(); };
    triggers.forEach((t) => t.addEventListener("click", (e) => { e.preventDefault(); open(t); }));
    $(".lb-close", lb).addEventListener("click", close);
    $(".lb-prev", lb).addEventListener("click", () => show(cur - 1));
    $(".lb-next", lb).addEventListener("click", () => show(cur + 1));
    lb.addEventListener("click", (e) => { if (e.target.classList.contains("lb-stage")) close(); });
    document.addEventListener("keydown", (e) => {
      if (!lb.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") show(cur - 1);
      if (e.key === "ArrowRight") show(cur + 1);
    });
    let sx = 0;
    lb.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); });
  }

  /* ---------- Dates ---------- */
  const iso = (d) => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const nights = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
  const pretty = (s) => (s ? new Date(s + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : "—");
  function linkDates(inEl, outEl, lead) {
    if (!inEl || !outEl) return;
    const today = new Date();
    inEl.min = iso(today);
    if (!inEl.value) inEl.value = iso(addDays(today, lead || 21));
    const sync = () => {
      outEl.min = iso(addDays(new Date(inEl.value || today), 1));
      if (!outEl.value || outEl.value <= inEl.value) outEl.value = iso(addDays(new Date(inEl.value), S().defaultNights || 4));
    };
    inEl.addEventListener("change", sync);
    sync();
  }
  const key = () => (S().id || "resort") + "-search";

  /* ---------- Quick-book widget ---------- */
  function quickBook() {
    $$("[data-quick-book]").forEach((f) => {
      const ci = $("[name=checkin]", f), co = $("[name=checkout]", f);
      linkDates(ci, co, S().leadDays);
      const rs = $("select[name=room]", f);
      if (rs && rs.options.length <= 1 && S().rooms) rs.insertAdjacentHTML("beforeend", S().rooms.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join(""));
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        const g = (n) => { const el = $(`[name=${n}]`, f); return el ? el.value : ""; };
        store.set(key(), { checkin: g("checkin"), checkout: g("checkout"), adults: g("guests"), room: g("room") });
        location.href = "contact.html#reserve";
      });
    });
    $$("[data-room-link]").forEach((a) => a.addEventListener("click", () => {
      const cur = store.get(key()) || {};
      cur.room = a.dataset.roomLink; store.set(key(), cur);
    }));
  }

  /* ---------- Room page estimate: [data-est-price] form with checkin/checkout + [data-est] ---------- */
  function roomEstimate() {
    $$("[data-est-price]").forEach((f) => {
      const p = +f.dataset.estPrice, out = $("[data-est]", f), ci = $("[name=checkin]", f), co = $("[name=checkout]", f);
      if (!out || !ci || !co) return;
      const up = () => {
        const n = nights(ci.value, co.value);
        out.innerHTML = n > 0 ? `${n} night${n > 1 ? "s" : ""} × ${money(p)} = <b>${money(p * n)}</b> <span>before taxes</span>` : "";
      };
      [ci, co].forEach((el) => el.addEventListener("change", () => setTimeout(up)));
      up();
    });
  }

  /* ---------- Reservation ---------- */
  function reservation() {
    const f = $("#reserveForm");
    if (!f) return;
    const rooms = S().rooms || [];
    const room = $("#rRoom"), ci = $("#rIn"), co = $("#rOut"), ad = $("#rAdults"), kd = $("#rKids");
    room.innerHTML = `<option value="">${esc(S().roomPlaceholder || "Select accommodation")}</option>` + rooms.map((r) => `<option value="${r.id}">${esc(r.name)} — from ${money(r.price)}</option>`).join("");
    const saved = store.get(key());
    if (saved) { ci.value = saved.checkin || ""; co.value = saved.checkout || ""; if (saved.adults) ad.value = saved.adults; if (saved.room) room.value = saved.room; }
    linkDates(ci, co, S().leadDays);
    const sum = (k) => $(`[data-sum="${k}"]`);
    const extras = $$("[data-extra]", f);
    const update = () => {
      const r = rooms.find((x) => x.id === room.value) || rooms[0];
      if (!r) return;
      const n = Math.max(nights(ci.value, co.value) || 0, 0);
      const guests = +ad.value + (kd ? +kd.value : 0);
      let extra = 0;
      extras.forEach((x) => { if (x.checked) extra += x.dataset.per === "night" ? +x.dataset.extra * n : x.dataset.per === "guest" ? +x.dataset.extra * guests : +x.dataset.extra; });
      const base = r.price * n, tax = (base + extra) * (r.tax != null ? r.tax : (S().taxRate || 0));
      const set = (k, v) => { const el = sum(k); if (el) el.textContent = v; };
      const im = sum("img"); if (im) { im.src = r.img; im.alt = r.name; }
      set("room", room.value ? r.name : r.name + " (example)");
      set("dates", `${pretty(ci.value)} → ${pretty(co.value)}`);
      set("nights", n + (n === 1 ? " night" : " nights"));
      set("guests", `${ad.value} adult${ad.value === "1" ? "" : "s"}${kd && kd.value !== "0" ? `, ${kd.value} child${kd.value === "1" ? "" : "ren"}` : ""}`);
      set("rate", `${money(r.price)} × ${n}`);
      set("extras", money(extra));
      set("tax", money(tax));
      set("total", money(base + extra + tax));
      const note = $("[data-cap-note]", f);
      if (note) note.textContent = room.value && guests > r.max ? `${r.name} sleeps up to ${r.max} guests — we'll suggest a second room.` : "";
    };
    [room, ci, co, ad, kd, ...extras].forEach((el) => el && el.addEventListener("change", update));
    update();
    const success = $('[data-success="reserve"]');
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      co.setCustomValidity(co.value <= ci.value ? "Check-out must be after check-in" : "");
      if (!f.checkValidity()) { f.classList.add("was-validated"); const bad = $(":invalid", f); bad && bad.focus(); return; }
      const ref = (S().refPrefix || "RES") + "-" + Date.now().toString(36).toUpperCase().slice(-6);
      $$("[data-out]", success).forEach((el) => {
        const k = el.dataset.out;
        el.textContent = k === "ref" ? ref : k === "first" ? $("#rName").value.trim().split(" ")[0] : k === "email" ? $("#rEmail").value : "";
      });
      f.hidden = true; success.hidden = false;
      success.scrollIntoView({ behavior: smooth(), block: "center" });
      store.set(key(), null);
    });
    $$("[data-reset]", success).forEach((b) => b.addEventListener("click", () => {
      f.reset(); f.classList.remove("was-validated"); f.hidden = false; success.hidden = true; linkDates(ci, co, S().leadDays); update();
    }));
  }

  /* ---------- Tours: finder ---------- */
  const tkey = () => (S().id || "resort") + "-tour";
  function finder() {
    $$("[data-finder]").forEach((f) => {
      const list = $(f.dataset.finder);
      if (!list) return;
      const items = $$("[data-item]", list), count = $("[data-finder-count]"), empty = $("[data-finder-empty]");
      const run = () => {
        let n = 0;
        items.forEach((it) => {
          const ok = $$("[data-f]", f).every((sel) => {
            const v = sel.value, k = sel.dataset.f, have = it.dataset[k] || "";
            if (!v) return true;
            if (v.includes("-") && /^\d+-\d+$/.test(v)) { const [a, b] = v.split("-").map(Number); return +have >= a && +have <= b; }
            return have.split(" ").includes(v);
          });
          it.classList.toggle("is-hidden", !ok);
          if (ok) { n++; it.classList.add("is-in"); }
        });
        if (count) count.textContent = n;
        if (empty) empty.hidden = n > 0;
      };
      $$("[data-f]", f).forEach((s) => s.addEventListener("change", run));
      f.addEventListener("submit", (e) => e.preventDefault());
      f.addEventListener("reset", () => setTimeout(run));
      const q = new URLSearchParams(location.search);
      $$("[data-f]", f).forEach((s) => { const v = q.get(s.dataset.f); if (v) s.value = v; });
      run();
    });
  }

  /* ---------- Tours: booking card on a tour page ---------- */
  function tourCard() {
    $$("[data-tour-book]").forEach((f) => {
      const p = +f.dataset.estPrice, out = $("[data-est]", f), pax = $("[name=pax]", f), dep = $("[name=departure]", f);
      if (dep && dep.type === "date") { const t = new Date(); dep.min = iso(t); if (!dep.value) dep.value = iso(addDays(t, S().leadDays || 30)); }
      const up = () => { const n = +pax.value; out && (out.innerHTML = `${n} traveller${n > 1 ? "s" : ""} × ${money(p)} = <b>${money(p * n)}</b> <span>before taxes</span>`); };
      pax && pax.addEventListener("change", up); up();
      f.addEventListener("submit", (e) => {
        e.preventDefault();
        store.set(tkey(), { tour: $("[name=tour]", f).value, date: dep ? dep.value : "", pax: pax.value });
        location.href = (S().tourBookPage || "contact.html") + "#" + (S().tourBookHash || "book");
      });
    });
    $$("[data-tour-link]").forEach((a) => a.addEventListener("click", () => { const c = store.get(tkey()) || {}; c.tour = a.dataset.tourLink; store.set(tkey(), c); }));
  }

  /* ---------- Tours: booking form ---------- */
  function tourReservation() {
    const f = $("#tourForm");
    if (!f) return;
    const tours = S().tours || [];
    const tour = $("#tTour"), date = $("#tDate"), free = $("#tDateFree"), pax = $("#tPax"), room = $("#tRoom");
    tour.innerHTML = `<option value="">${esc(S().tourPlaceholder || "Choose a tour")}</option>` + tours.map((t) => `<option value="${t.id}">${esc(t.name)} — ${t.days > 1 ? t.days + " days" : "day trip"}, from ${money(t.price)}</option>`).join("");
    const saved = store.get(tkey()) || {};
    if (saved.tour) tour.value = saved.tour;
    if (saved.pax) pax.value = saved.pax;
    const fmtEnd = (d, days) => pretty(iso(addDays(new Date(d + "T00:00:00"), days - 1)));
    const fillDates = () => {
      const t = tours.find((x) => x.id === tour.value) || tours[0];
      const fixed = t && t.dates && t.dates.length;
      if (date) {
        date.closest("[data-date-wrap]").hidden = !fixed; date.required = !!fixed;
        if (fixed) {
          const keep = date.value || saved.date;
          date.innerHTML = `<option value="">Choose a departure</option>` + t.dates.map((d) => `<option value="${d[0]}"${d[1] === 0 ? " disabled" : ""}>${pretty(d[0])} → ${fmtEnd(d[0], t.days)} · ${d[1] === 0 ? "Full" : d[1] + " seats left"}</option>`).join("");
          if (keep && t.dates.some((d) => d[0] === keep && d[1] !== 0)) date.value = keep;
        }
      }
      if (free) {
        free.closest("[data-date-wrap]").hidden = !!fixed; free.required = !fixed;
        const td = new Date(); free.min = iso(td);
        if (!fixed && !free.value) free.value = saved.date && saved.date.length === 10 ? saved.date : iso(addDays(td, S().leadDays || 30));
      }
    };
    const sum = (k) => $(`[data-tsum="${k}"]`);
    const extras = $$("[data-textra]", f);
    const update = () => {
      const t = tours.find((x) => x.id === tour.value) || tours[0];
      if (!t) return;
      const fixed = t.dates && t.dates.length, start = fixed ? date.value : free.value;
      const n = +pax.value, opt = room ? room.selectedOptions[0] : null;
      const mult = opt && opt.dataset.mult ? +opt.dataset.mult : 1;
      const sup = opt && opt.dataset.sup === "single" ? (t.single || 0) * n : 0;
      const base = t.price * mult * n;
      let extra = 0;
      extras.forEach((x) => { if (x.checked) extra += x.dataset.per === "guest" ? +x.dataset.textra * n : +x.dataset.textra; });
      const tax = (base + sup + extra) * (t.tax != null ? t.tax : (S().tourTax != null ? S().tourTax : S().taxRate || 0));
      const set = (k, v) => { const el = sum(k); if (el) el.textContent = v; };
      const im = sum("img"); if (im) { im.src = t.img; im.alt = t.name; }
      set("tour", tour.value ? t.name : t.name + " (example)");
      set("dates", start ? (t.days > 1 ? `${pretty(start)} → ${fmtEnd(start, t.days)}` : pretty(start)) : "Choose a date");
      set("days", t.days > 1 ? `${t.days} days / ${t.days - 1} nights` : "Day trip");
      set("pax", `${n} traveller${n > 1 ? "s" : ""}`);
      set("rate", `${money(t.price * mult)} × ${n}`);
      set("room", opt ? opt.textContent.split(" (")[0] : "");
      set("single", money(sup));
      set("extras", money(extra));
      set("tax", money(tax));
      set("total", money(base + sup + extra + tax));
      const note = $("[data-tcap-note]", f);
      if (note) note.textContent = t.max && n > t.max ? `Groups on this tour are capped at ${t.max}. We'll suggest a private departure.` : "";
    };
    tour.addEventListener("change", () => { fillDates(); update(); });
    [date, free, pax, room, ...extras].forEach((el) => el && el.addEventListener("change", update));
    fillDates(); update();
    const success = $('[data-success="tour"]');
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add("was-validated"); const bad = $(":invalid", f); bad && bad.focus(); return; }
      const ref = (S().tourRefPrefix || S().refPrefix || "TR") + "-" + Date.now().toString(36).toUpperCase().slice(-6);
      $$("[data-out]", success).forEach((el) => {
        const k = el.dataset.out;
        el.textContent = k === "ref" ? ref : k === "first" ? $("#tName").value.trim().split(" ")[0] : k === "email" ? $("#tEmail").value : "";
      });
      f.hidden = true; success.hidden = false;
      success.scrollIntoView({ behavior: smooth(), block: "center" });
      store.set(tkey(), null);
    });
    $$("[data-reset]", success).forEach((b) => b.addEventListener("click", () => {
      f.reset(); f.classList.remove("was-validated"); f.hidden = false; success.hidden = true; fillDates(); update();
    }));
  }

  /* ---------- Inquiry ---------- */
  function inquiry() {
    const f = $("#inquiryForm");
    if (!f) return;
    const success = $('[data-success="inquiry"]');
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!f.checkValidity()) { f.classList.add("was-validated"); const bad = $(":invalid", f); bad && bad.focus(); return; }
      $$("[data-out]", success).forEach((el) => { if (el.dataset.out === "first") el.textContent = $("#iName").value.trim().split(" ")[0]; });
      f.hidden = true; success.hidden = false;
      success.scrollIntoView({ behavior: smooth(), block: "center" });
    });
    $$("[data-reset]", success).forEach((b) => b.addEventListener("click", () => { f.reset(); f.classList.remove("was-validated"); f.hidden = false; success.hidden = true; }));
  }

  /* ---------- Newsletter ---------- */
  function newsletter() {
    $$("[data-newsletter]").forEach((f) => f.addEventListener("submit", (e) => {
      e.preventDefault();
      const em = $("input[type=email]", f), msg = $("[data-msg]", f.parentElement);
      if (!em.value || !em.checkValidity()) { if (msg) msg.textContent = "Please enter a valid email address."; em.focus(); return; }
      if (msg) msg.textContent = S().newsletterThanks || "Thank you for subscribing.";
      em.value = "";
      toast("Subscribed successfully");
    }));
  }

  /* ---------- Map on demand ---------- */
  function maps() {
    $$("[data-load-map]").forEach((b) => b.addEventListener("click", () => {
      const box = b.closest("[data-map]");
      const fr = document.createElement("iframe");
      fr.src = S().mapEmbed; fr.loading = "lazy"; fr.title = "Map of " + (S().name || "the resort"); fr.referrerPolicy = "no-referrer-when-downgrade";
      box.appendChild(fr);
      const ov = $("[data-map-overlay]", box); ov && ov.remove();
    }));
  }

  /* ---------- Config text ---------- */
  function fill() {
    $$("[data-site]").forEach((el) => {
      const k = el.dataset.site, v = S()[k];
      if (v == null) return;
      el.textContent = v;
      if (el.tagName === "A") {
        if (/email/i.test(k)) el.href = "mailto:" + v;
        if (/phone|whatsapp/i.test(k)) el.href = "tel:" + String(v).replace(/[^\d+]/g, "");
        if (k === "mapsUrl") el.href = v;
      }
    });
    $$("[data-site-href]").forEach((el) => { const v = S()[el.dataset.siteHref]; if (v) el.href = v; });
    $$("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  }

  /* ---------- Active nav ---------- */
  function activeNav() {
    const page = document.body.dataset.page;
    $$("[data-nav]").forEach((a) => { if (a.dataset.nav === page) { a.classList.add("is-active"); a.setAttribute("aria-current", "page"); } });
  }

  window.Resort = {
    money, esc, toast, store, pretty, iso, addDays,
    init() {
      fill(); activeNav(); loader(); header(); reveal(); counters(); slideshows(); scrollers(); carousels(); parallax();
      filters(); tabs(); spy(); lightbox(); quickBook(); roomEstimate(); reservation(); finder(); tourCard(); tourReservation(); inquiry(); newsletter(); maps();
    }
  };
})();
