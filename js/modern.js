/** Subtle motion, with a visible, fully usable page when animation is unavailable. */
(() => {
  const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
  const sections = document.querySelectorAll("[data-reveal]");
  if (preference.matches || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.08 },
  );

  sections.forEach((section) => {
    const bounds = section.getBoundingClientRect();
    section.classList.add("will-reveal");
    if (bounds.top < window.innerHeight && bounds.bottom > 0) {
      section.classList.add("is-visible");
    } else {
      observer.observe(section);
    }
  });

  preference.addEventListener("change", (event) => {
    if (!event.matches) return;
    observer.disconnect();
    sections.forEach((section) => section.classList.add("is-visible"));
  });
})();
