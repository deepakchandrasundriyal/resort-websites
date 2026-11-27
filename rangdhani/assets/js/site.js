/* ==========================================================================
   RANG DHANI HOMESTAY — site configuration & components
   demoMode: true  → the WhatsApp button shows a preview of the message
   demoMode: false → it opens WhatsApp with the host's number (set whatsapp below)
   ========================================================================== */
(function () {
  "use strict";
  const SITE = {
    id: "rangdhani",
    name: "Rang Dhani Homestay",
    address: "Rang Dhani, Sam Road, Village Kanoi, Jaisalmer, Rajasthan 345001",
    phone: "+91 2992 274 315",
    whatsapp: "+91 94141 52630",
    email: "khamma@rangdhani.in",
    eventsEmail: "khamma@rangdhani.in",
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Sam+Sand+Dunes+Jaisalmer",
    mapEmbed: "https://www.google.com/maps?q=Sam+Sand+Dunes,+Jaisalmer&output=embed",
    currency: "INR",
    locale: "en-IN",
    taxRate: 0.05,
    defaultNights: 2,
    leadDays: 14,
    refPrefix: "RDH",
    roomPlaceholder: "Choose a room",
    newsletterThanks: "Dhanyavaad! We'll write from the desert.",
    demoNotice: "Concept website · Fictional homestay for demonstration",
    demoMode: true,
    nav: [["index.html", "Home", "home", "house-heart"], ["rooms.html", "Rooms & Food", "rooms", "door-open"], ["experiences.html", "Experiences & Gallery", "experiences", "sun"], ["contact.html", "Book & Contact", "contact", "telephone"]],
    rooms: [
      { id: "mitti-jhonpa", name: "Mitti Jhonpa (mud hut)", price: 3200, max: 2, img: "assets/img/grinding.jpg" },
      { id: "haveli-room", name: "Haveli Room", price: 4500, max: 3, img: "assets/img/room-haveli.jpg" },
      { id: "chhat-room", name: "Chhat Room (rooftop)", price: 5800, max: 2, img: "assets/img/room-window.jpg" },
      { id: "aangan-suite", name: "Aangan Family Suite", price: 7200, max: 5, img: "assets/img/haveli-stairs.jpg" }
    ]
  };
  window.SITE = SITE;

  const MOTIF = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="24" cy="24" r="6"/><path d="M24 4c4 6 4 10 0 14-4-4-4-8 0-14Zm0 40c-4-6-4-10 0-14 4 4 4 8 0 14ZM4 24c6-4 10-4 14 0-4 4-8 4-14 0Zm40 0c-6 4-10 4-14 0 4-4 8-4 14 0Z"/><path d="M10 10c7 1 9 4 9 9-5 0-8-2-9-9Zm28 28c-7-1-9-4-9-9 5 0 8 2 9 9Zm0-28c-1 7-4 9-9 9 0-5 2-8 9-9ZM10 38c1-7 4-9 9-9 0 5-2 8-9 9Z"/></svg>';
  window.RD_MOTIF = MOTIF;
  const logo = `<a class="logo" href="index.html" aria-label="${SITE.name} home">${MOTIF}<span><b>Rang Dhani</b><small>Homestay · Thar Desert</small></span></a>`;
  const tel = "tel:" + SITE.phone.replace(/[^\d+]/g, "");

  const hdr = document.getElementById("hdr");
  if (hdr) {
    hdr.outerHTML = `
    <header class="hdr" data-header>
      <div class="band thin"></div>
      <div class="wrap">
        ${logo}
        <nav class="nav-g" aria-label="Main">${SITE.nav.map(([h, l, id]) => `<a href="${h}" data-nav="${id}">${l}</a>`).join("")}</nav>
        <div class="hdr-cta"><a class="btn-g wa" href="contact.html#reserve"><i class="bi bi-whatsapp"></i> Chat</a><a class="btn-g" href="contact.html#reserve">Book a room</a></div>
        <button class="tog" data-menu-open aria-label="Open menu" aria-expanded="false"><i class="bi bi-list"></i></button>
      </div>
      <nav class="dropnav" data-menu aria-hidden="true" aria-label="Mobile">${SITE.nav.map(([h, l, id, ic]) => `<a href="${h}" data-nav="${id}"><i class="bi bi-${ic}"></i>${l}</a>`).join("")}</nav>
    </header>`;
  }

  const ftr = document.getElementById("ftr");
  if (ftr) {
    ftr.outerHTML = `
    <footer class="ftr">
      <div class="band"></div>
      <div class="wrap ftr-in">
        <div class="row g-5">
          <div class="col-lg-4">${logo}<p class="mt-3">A family home in a Thar desert village, 10 minutes from the Sam dunes. Four rooms, home-cooked food and the warmest welcome in Rajasthan.</p><p class="dev" style="color:var(--marigold)">पधारो म्हारे देस</p></div>
          <div class="col-6 col-lg-2"><h5>Pages</h5><ul>${SITE.nav.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join("")}</ul></div>
          <div class="col-6 col-lg-3"><h5>Contact</h5><ul><li>${SITE.address}</li><li><a href="${tel}">${SITE.phone}</a></li><li><a href="mailto:${SITE.email}">${SITE.email}</a></li></ul></div>
          <div class="col-lg-3"><h5>Letters from the desert</h5><p class="mb-0">Festival dates and seasonal news, a few times a year.</p><form class="news" data-newsletter novalidate><input type="email" placeholder="Your email" aria-label="Email address" required><button class="btn-g gold" style="min-height:42px;padding:0 16px" type="submit">Join</button></form><div class="msg" data-msg role="status"></div></div>
        </div>
        <div class="ftr-bot"><span>© <span data-year></span> ${SITE.name}${SITE.demoNotice ? ` · ${SITE.demoNotice}` : ""}</span><span>Registered homestay · Rajasthan Tourism (demo)</span></div>
      </div>
    </footer>
    <nav class="actbar" aria-label="Quick actions"><a href="${tel}"><i class="bi bi-telephone"></i>Call</a><a class="wa" href="contact.html#reserve"><i class="bi bi-whatsapp"></i>WhatsApp</a><a class="book" href="contact.html#reserve"><i class="bi bi-calendar-heart"></i>Book</a></nav>
    <button class="totop" data-totop aria-label="Back to top"><i class="bi bi-arrow-up"></i></button>`;
  }
  document.querySelectorAll("[data-motif]").forEach((el) => { el.innerHTML = MOTIF; });

  /* Room picker ⇄ hidden select */
  const form = document.getElementById("reserveForm");
  const sel = document.getElementById("rRoom");
  if (form && sel) {
    form.querySelectorAll(".rp input").forEach((r) => r.addEventListener("change", () => { sel.value = r.value; sel.dispatchEvent(new Event("change")); }));
    form.addEventListener("reset", () => setTimeout(() => form.querySelectorAll(".rp input").forEach((r) => { r.checked = false; }), 0));
    const hint = document.getElementById("pickHint");
    form.addEventListener("submit", () => { if (!sel.value && hint) { hint.style.visibility = "visible"; form.querySelector(".roompick").scrollIntoView({ block: "center" }); } }, true);
    form.querySelectorAll(".rp input").forEach((r) => r.addEventListener("change", () => { if (hint) hint.style.visibility = "hidden"; }));
  }

  /* WhatsApp booking message */
  const waBtn = document.getElementById("waBook");
  if (waBtn && form) {
    const modalEl = document.getElementById("waModal");
    const modal = modalEl && window.bootstrap ? new bootstrap.Modal(modalEl) : null;
    const v = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
    const build = () => {
      const r = SITE.rooms.find((x) => x.id === sel.value);
      const extras = Array.from(form.querySelectorAll("[data-extra]:checked")).map((x) => x.closest("label").querySelector("span").firstChild.textContent.trim());
      const lines = [
        `Khamma Ghani! I'd like to book a stay at ${SITE.name}.`,
        `• Dates: ${v("rIn") || "—"} to ${v("rOut") || "—"}`,
        `• Room: ${r ? r.name : "Any available"}`,
        `• Guests: ${v("rAdults")} adult(s)${v("rKids") && v("rKids") !== "0" ? `, ${v("rKids")} child(ren)` : ""}`,
        extras.length ? `• Add: ${extras.join(", ")}` : "",
        v("rName") ? `• Name: ${v("rName")}` : "",
        `Estimated total shown on site: ${document.querySelector('[data-sum="total"]').textContent}`
      ].filter(Boolean);
      return lines.join("\n");
    };
    waBtn.addEventListener("click", () => {
      const msg = build();
      if (!SITE.demoMode) { window.open(`https://wa.me/${SITE.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(msg)}`, "_blank", "noopener"); return; }
      modalEl.querySelector(".wa-msg").textContent = msg;
      modal && modal.show();
    });
    const copy = document.getElementById("waCopy");
    copy && copy.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(modalEl.querySelector(".wa-msg").textContent); Resort.toast("Message copied"); }
      catch (e) { Resort.toast("Select the text to copy it"); }
    });
  }

  Resort.init();

  if (sel && sel.value) { const r = document.querySelector(`.rp input[value="${sel.value}"]`); if (r) r.checked = true; }
})();
