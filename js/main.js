// Both scripts use defer, so the HTML and email helper are ready before startup.
(() => {
  const { contactEmail, createInquiryLink } = window.PreservDeskInquiry;

  // Mobile navigation: button, section links, Escape, and desktop resize.
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#main-navigation");

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute(
      "aria-label",
      isOpen ? "Open navigation" : "Close navigation",
    );
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a")) closeMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuButton.getAttribute("aria-expanded") === "true"
    ) {
      closeMenu();
      menuButton.focus();
    }
  });

  window.matchMedia("(min-width: 901px)").addEventListener("change", closeMenu);

  // Keep entered details on the page if an email application is unavailable.
  const inquiryForm = document.querySelector("#inquiry-form");
  inquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(inquiryForm));
    const fields = ["name", "message"];
    for (const field of fields) {
      const input = inquiryForm.elements.namedItem(field);
      input.setCustomValidity(
        data[field].trim() ? "" : "Please enter a few details.",
      );
      if (!input.reportValidity()) return;
    }
    const status = document.querySelector("#form-status");
    status.hidden = false;
    status.textContent =
      `Your email draft is ready. Review and send it in your email app. If it doesn’t open, email ${contactEmail} directly. Your inquiry has not been sent by this website.`;
    // A separate browsing context keeps the form intact when no mail app is set up.
    window.open(createInquiryLink(data), "_blank", "noopener,noreferrer");
  });

  inquiryForm.addEventListener("input", (event) => {
    if (typeof event.target.setCustomValidity === "function")
      event.target.setCustomValidity("");
  });

  // Native dialog supports keyboard focus management and Escape.
  const privacyDialog = document.querySelector("#privacy-dialog");
  document
    .querySelector("[data-open-privacy]")
    .addEventListener("click", () => privacyDialog.showModal());
  document
    .querySelector("[data-close-privacy]")
    .addEventListener("click", () => privacyDialog.close());
  privacyDialog.addEventListener("click", (event) => {
    if (event.target === privacyDialog) {
      const bounds = privacyDialog.getBoundingClientRect();
      if (
        event.clientX < bounds.left ||
        event.clientX > bounds.right ||
        event.clientY < bounds.top ||
        event.clientY > bounds.bottom
      )
        privacyDialog.close();
    }
  });

  document.querySelector("#year").textContent = new Date().getFullYear();
})();
