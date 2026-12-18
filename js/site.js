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
    let slides = lib && lib.galleries[box.dataset.gallery];
    /* data-real-only: show only entries that have a photo; hide the whole block (and its section) until there is one. */
    if (slides && box.hasAttribute("data-real-only")) slides = slides.filter((s) => s.src);
    const stage = box.querySelector(".g-stage");
    if (!slides || !slides.length || !stage) { box.hidden = true; const sec = box.closest(".showcase"); if (sec) sec.hidden = true; return; }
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
        li.innerHTML = '<div class="ph"><span><strong>Photo placeholder</strong>' + (i + 1) + " of " + slides.length + "</span></div>";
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

    /* Optional autoplay: pauses on hover, focus, touch and when the tab is hidden; has a Pause button; off for reduced motion. */
    const ms = +box.dataset.autoplay;
    if (ms && slides.length > 1) {
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
      const play = d.createElement("button"); play.type = "button"; play.className = "g-play";
      let want = !reduce, hold = false, timer;
      const tick = () => {
        if (!want || hold || d.hidden) return;
        const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 2;
        track.scrollTo({ left: end ? 0 : track.scrollLeft + track.clientWidth });
      };
      const sync = () => { play.textContent = want ? "Pause" : "Play"; play.setAttribute("aria-label", want ? "Pause automatic slideshow" : "Start automatic slideshow"); track.setAttribute("aria-live", want ? "off" : "polite"); };
      play.addEventListener("click", () => { want = !want; sync(); });
      ctl.insertBefore(play, ctl.children[2]);
      ["mouseenter", "focusin", "touchstart"].forEach((t) => box.addEventListener(t, () => { hold = true; }, { passive: true }));
      ["mouseleave", "focusout", "touchend"].forEach((t) => box.addEventListener(t, () => { hold = false; }, { passive: true }));
      sync();
      timer = setInterval(tick, ms);
    }
  });

  /* Within each photo grid, show galleries that already have real photos first. */
  if (lib) d.querySelectorAll(".gal-grid").forEach((grid) => {
    const real = (g) => (lib.galleries[g.dataset.gallery] || []).some((p) => p.src);
    const items = [...grid.children];
    items.filter(real).concat(items.filter((g) => !real(g))).forEach((g) => grid.append(g));
  });

  /* Inquiry form. If data-endpoint is set in the HTML it posts there; otherwise it opens an email draft. */
  const form = d.getElementById("inquiry-form");
  if (form) {
    const status = d.getElementById("form-status");
    const pick = new URLSearchParams(location.search).get("plan"), sel = d.getElementById("f-plan");
    if (pick && sel && [...sel.options].some((o) => o.value === pick)) sel.value = pick;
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
        const label = submit.textContent;
        submit.disabled = true; submit.textContent = "Sending...";
        say("Sending your request...", "data-ok");
        try {
          /* FormSubmit alias endpoint (/el/...) answers a form POST with a redirect; "manual" lets us read that as success. */
          const fd = new FormData(form);
          fd.delete("website");
          fd.append("_subject", "Website inquiry: " + data.service);
          fd.append("_template", "table");
          fd.append("_captcha", "false");
          fd.append("_next", location.origin + location.pathname);
          const ctl = new AbortController(), t = setTimeout(() => ctl.abort(), 30000);
          let r;
          try { r = await fetch(endpoint, { method: "POST", body: fd, redirect: "manual", signal: ctl.signal }); } finally { clearTimeout(t); }
          let ok = r.type === "opaqueredirect";
          if (!ok && r.ok) { try { const j = await r.json(); ok = j.success === true || j.success === "true"; } catch (_) {} }
          if (!ok) throw new Error(r.status);
          form.reset();
          say("Thank you! Your email was sent. We will reply shortly.", "data-ok");
        } catch (_) {
          say("Sorry, the form could not be sent. Please try again or email " + email + " directly.", "data-err");
        }
        status.scrollIntoView({ block: "nearest", behavior: "smooth" });
        submit.textContent = label;
        submit.disabled = false;
        return;
      }
      const body = ["Name: " + data.name, "Company: " + (data.company || "Not provided"), "Email: " + data.email,
        "Company type: " + data.type, "Service: " + data.service, "Approximate monthly work orders: " + (data.volume || "Not provided"), "", data.message].join("\r\n");
      location.href = "mailto:" + email + "?subject=" + encodeURIComponent("Website inquiry: " + data.service) + "&body=" + encodeURIComponent(body);
      say("Your email app should open with a prepared message. Review it and press send. If nothing opens, email " + email + " directly. Nothing has been sent from this page.", "data-ok");
    });
  }

  /* Photo strip: 4 photos visible at once (2 on phones), sliding slowly right to left. Photos come from the "hero" list in js/photos.js. */
  const st = d.querySelector("[data-strip]");
  if (st) {
    const list = ((lib && lib.galleries[st.dataset.strip]) || []).filter((p) => p.src);
    if (!list.length) { st.hidden = true; }
    else {
      const track = d.createElement("div");
      track.className = "s-track";
      track.style.animationDuration = list.length * 7 + "s";
      [0, 1].forEach((copy) => {
        const ul = d.createElement("ul");
        if (copy) ul.setAttribute("aria-hidden", "true");
        list.forEach((p, i) => {
          const li = d.createElement("li"), img = d.createElement("img");
          img.src = root + "assets/images/gallery/" + p.src;
          img.alt = copy ? "" : p.alt || "";
          img.width = 640; img.height = 480; img.decoding = "async";
          if (copy || i > 3) img.loading = "lazy";
          li.append(img); ul.append(li);
        });
        track.append(ul);
      });
      st.querySelector(".s-view").append(track);
    }
  }

  /* Company strip: slow right-to-left slide (CSS), list from js/photos.js. static when reduced motion is on. */
  const mq = d.querySelector("[data-marquee]");
  if (mq && window.PD_CLIENTS) {
    const view = mq.querySelector(".m-view");
    const track = d.createElement("div");
    track.className = "m-track";
    const all = window.PD_CLIENTS;
    const list = all.some((c) => c.logo) ? all.filter((c) => c.logo) : all;
    const reps = Math.max(1, Math.ceil(10 / list.length)); /* keep each half wider than the screen so the loop has no gap */
    [0, 1].forEach((copy) => {
      const ul = d.createElement("ul");
      if (copy) ul.setAttribute("aria-hidden", "true");
      Array.from({ length: reps }, () => list).flat().forEach((c, n) => {
        const li = d.createElement("li");
        if (c.logo) {
          const img = d.createElement("img");
          img.src = root + "assets/images/logos/" + c.logo;
          img.alt = copy || n >= list.length ? "" : c.name;
          img.height = 40; img.width = 150;
          li.append(img);
        } else li.textContent = c.name;
        ul.append(li);
      });
      track.append(ul);
    });
    view.append(track);
  }

  d.querySelectorAll("[data-year]").forEach((n) => { n.textContent = new Date().getFullYear(); });
})();
