/* PreservDesk site script: menu, photo slideshows, inquiry form. No dependencies. */
(() => {
  const d = document;
  const root = d.body.dataset.root || "./";

  /* Mobile menu */
  const btn = d.querySelector(".menu-btn"), nav = d.getElementById("site-nav");
  if (btn && nav) {
    const set = (open) => {
      nav.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open);
      btn.textContent = open ? "Close" : "Menu";
    };
    btn.addEventListener("click", () => set(!nav.classList.contains("open")));
    d.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("open")) { set(false); btn.focus(); } });
    nav.addEventListener("click", (e) => { if (e.target.closest("a")) set(false); });
  }

  /* Photo slideshows: scroll-snap track + buttons. Data lives in js/photos.js */
  const lib = window.PD_PHOTOS;
  d.querySelectorAll("[data-gallery]").forEach((box) => {
    const slides = lib && lib.galleries[box.dataset.gallery];
    const stage = box.querySelector(".g-stage");
    if (!slides || !slides.length || !stage) { box.hidden = true; return; }
    if (lib.hideEmptyGalleries && !slides.some((s) => s.src)) { box.hidden = true; return; }
    const track = d.createElement("ul");
    track.className = "g-track";
    track.tabIndex = 0;
    track.setAttribute("role", "list");
    track.setAttribute("aria-label", box.querySelector("h3").textContent + " photos");
    slides.forEach((s, i) => {
      const li = d.createElement("li");
      li.className = "g-slide";
      if (s.src) {
        const img = d.createElement("img");
        img.src = root + "assets/images/gallery/" + s.src;
        img.alt = s.alt || "";
        img.width = 1600; img.height = 1200;
        img.decoding = "async";
        if (i) img.loading = "lazy";
        li.append(img);
      } else {
        li.innerHTML = '<div class="ph"><span><strong>Photo placeholder</strong>' + (i + 1) + " of " + slides.length + " &middot; 4:3</span></div>";
      }
      if (s.tag) { const t = d.createElement("span"); t.className = "tag"; t.textContent = s.tag; li.append(t); }
      track.append(li);
    });
    stage.append(track);
    const cap = d.createElement("p"); cap.className = "g-cap"; cap.setAttribute("aria-live", "polite");
    const count = d.createElement("span"); count.className = "g-count";
    const ctl = d.createElement("div"); ctl.className = "g-ctl";
    const mk = (label, text, dir) => {
      const b = d.createElement("button"); b.type = "button"; b.textContent = text; b.setAttribute("aria-label", label);
      b.addEventListener("click", () => track.scrollBy({ left: dir * track.clientWidth }));
      return b;
    };
    ctl.append(mk("Previous photo", "\u2039", -1), count, mk("Next photo", "\u203A", 1));
    box.append(ctl, cap);
    let cur = -1;
    const update = () => {
      const i = Math.round(track.scrollLeft / track.clientWidth) || 0;
      if (i === cur) return; cur = i;
      count.textContent = (i + 1) + " / " + slides.length;
      cap.textContent = slides[i].caption || "";
    };
    track.addEventListener("scroll", update, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); track.scrollBy({ left: track.clientWidth }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); track.scrollBy({ left: -track.clientWidth }); }
    });
    update();
  });

  /* Inquiry form. If data-endpoint is set in the HTML it posts there; otherwise it opens an email draft. */
  const form = d.getElementById("inquiry-form");
  if (form) {
    const status = d.getElementById("form-status");
    const say = (msg, kind) => { status.textContent = msg; status.removeAttribute("data-ok"); status.removeAttribute("data-err"); status.setAttribute(kind, ""); };
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      const data = Object.fromEntries(new FormData(form));
      if (data.website) return; /* honeypot */
      const email = form.dataset.email;
      const endpoint = form.dataset.endpoint;
      if (endpoint) {
        const submit = form.querySelector("button[type=submit]");
        submit.disabled = true;
        try {
          const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          say("Thank you. Your request was sent and we will reply by email.", "data-ok");
        } catch (_) {
          say("Sorry, the form could not be sent. Please email " + email + " directly.", "data-err");
        }
        submit.disabled = false;
        return;
      }
      const body = ["Name: " + data.name, "Company: " + (data.company || "Not provided"), "Email: " + data.email,
        "Company type: " + data.type, "Service: " + data.service, "Approximate monthly work orders: " + (data.volume || "Not provided"), "", data.message].join("\r\n");
      location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Website inquiry: " + data.service) + "&body=" + encodeURIComponent(body);
      say("Your email app should open with a prepared message. Review it and press send. If nothing opens, email " + email + " directly. Nothing has been sent from this page.", "data-ok");
    });
  }

  d.querySelectorAll("[data-year]").forEach((n) => { n.textContent = new Date().getFullYear(); });
})();
