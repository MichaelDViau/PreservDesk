/** Shared navigation for every page. No framework or HTML fetch is required. */
(() => {
  class PreservDeskHeader extends HTMLElement {
    connectedCallback() {
      if (this.querySelector("header")) return;
      const page = this.dataset.page || "home";
      const homeLink = (anchor) =>
        page === "home" ? `#${anchor}` : `./index.html#${anchor}`;
      const current = (name) => (page === name ? ' aria-current="page"' : "");

      this.innerHTML = `
        <header class="site-header">
          <div class="container header-inner">
            <a class="brand" href="./index.html" aria-label="PreservDesk home">
              <img src="./assets/brand/mark.svg" alt="" width="46" height="46" />
              <span>Preserv<span class="brand-desk">Desk</span><small>PROPERTY PRESERVATION OPERATIONS</small></span>
            </a>
            <button class="menu-toggle" type="button" aria-label="Open navigation" aria-controls="main-navigation" aria-expanded="false">
              <span></span><span></span>
            </button>
            <nav class="main-navigation" id="main-navigation" aria-label="Main navigation">
              <a href="./index.html"${current("home")}>Home</a>
              <a href="./products.html"${current("products")}>Products</a>
              <a href="./services.html"${current("services")}>Services</a>
              <a href="${homeLink("about")}">Our team</a>
              <a class="button button-small" href="${homeLink("contact")}">Let’s talk <span class="arrow-icon" aria-hidden="true"></span></a>
            </nav>
          </div>
        </header>`;

      const button = this.querySelector(".menu-toggle");
      const navigation = this.querySelector("nav");
      const closeMenu = () => {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open navigation");
        navigation.classList.remove("is-open");
      };

      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        button.setAttribute("aria-expanded", String(open));
        button.setAttribute(
          "aria-label",
          open ? "Close navigation" : "Open navigation",
        );
        navigation.classList.toggle("is-open", open);
      });
      navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) closeMenu();
      });
      document.addEventListener("click", (event) => {
        if (!this.contains(event.target)) closeMenu();
      });
      document.addEventListener("keydown", (event) => {
        if (
          event.key === "Escape" &&
          button.getAttribute("aria-expanded") === "true"
        ) {
          closeMenu();
          button.focus();
        }
      });
      window
        .matchMedia("(min-width: 901px)")
        .addEventListener("change", closeMenu);

      // Separate enter/exit thresholds prevent height changes from toggling the state repeatedly.
      const updateHeader = () => {
        if (window.scrollY > 100) this.classList.add("is-compact");
        if (window.scrollY < 30) this.classList.remove("is-compact");
      };
      let scheduled = false;
      window.addEventListener(
        "scroll",
        () => {
          if (scheduled) return;
          scheduled = true;
          window.requestAnimationFrame(() => {
            updateHeader();
            scheduled = false;
          });
        },
        { passive: true },
      );
      window.addEventListener("pageshow", updateHeader);
      updateHeader();
    }
  }

  customElements.define("preservdesk-header", PreservDeskHeader);
})();
