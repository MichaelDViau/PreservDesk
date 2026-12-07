/** Shared, optional photo slots. Empty slots never masquerade as completed work. */
(() => {
  const photos = window.PreservDeskPhotos || {};
  const labels = {
    team: "Team photo coming soon",
    fieldWork: "Work photo coming soon",
    workBefore: "Before photo coming soon",
    workAfter: "After photo coming soon",
    ppw: "PPW example coming soon",
    mcs360: "MCS360 example coming soon",
    bidPackage: "Bid example coming soon",
  };
  const screenshotSlots = new Set(["ppw", "mcs360", "bidPackage"]);
  function updateGalleryStatus() {
    document.querySelectorAll("[data-gallery-status]").forEach((note) => {
      const keys = note.dataset.galleryStatus.split(" ");
      note.hidden = keys.some((key) =>
        Array.from(document.querySelectorAll("[data-photo-slot]")).some(
          (frame) =>
            frame.dataset.photoSlot === key &&
            frame.classList.contains("has-photo"),
        ),
      );
    });
  }
  const icon =
    '<svg viewBox="0 0 48 48" fill="none" aria-hidden="true"><rect x="5" y="9" width="38" height="30" rx="3" stroke="currentColor" stroke-width="1.4"/><circle cx="17" cy="19" r="4" stroke="currentColor" stroke-width="1.4"/><path d="m7 35 11-10 8 7 6-5 10 10" stroke="currentColor" stroke-width="1.4"/></svg>';

  // One native dialog serves every configured image, with keyboard focus restored on close.
  const dialog = document.createElement("dialog");
  dialog.className = "photo-dialog";
  dialog.setAttribute("aria-label", "Photo viewer");
  dialog.innerHTML =
    '<button class="photo-dialog-close" type="button" aria-label="Close photo">×</button><p></p>';
  document.body.append(dialog);
  const largePhoto = document.createElement("img");
  const description = dialog.querySelector("p");
  let opener;

  dialog
    .querySelector("button")
    .addEventListener("click", () => dialog.close());
  dialog.addEventListener("close", () => {
    largePhoto.remove();
    opener?.focus();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (
      event.clientX < bounds.left ||
      event.clientX > bounds.right ||
      event.clientY < bounds.top ||
      event.clientY > bounds.bottom
    )
      dialog.close();
  });

  function renderPlaceholder(frame, key) {
    frame.classList.remove("has-photo");
    const placeholder = document.createElement("div");
    placeholder.className = "photo-placeholder";
    placeholder.innerHTML = icon;
    const text = document.createElement("span");
    text.textContent = labels[key] || "Photo coming soon";
    placeholder.append(text);
    frame.replaceChildren(placeholder);
    updateGalleryStatus();
  }

  document.querySelectorAll("[data-photo-slot]").forEach((frame) => {
    const key = frame.dataset.photoSlot;
    const photo = photos[key];
    if (screenshotSlots.has(key)) frame.classList.add("is-screenshot");
    if (!photo?.src?.trim()) {
      renderPlaceholder(frame, key);
      return;
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-open";
    button.setAttribute("aria-label", `Enlarge: ${photo.alt || labels[key]}`);
    const image = document.createElement("img");
    image.alt = photo.alt || "PreservDesk work photo";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => renderPlaceholder(frame, key), {
      once: true,
    });
    image.src = photo.src;
    const hint = document.createElement("span");
    hint.className = "photo-enlarge";
    hint.textContent = "View photo +";
    button.append(image, hint);
    button.addEventListener("click", () => {
      opener = button;
      largePhoto.src = photo.src;
      largePhoto.alt = image.alt;
      dialog.insertBefore(largePhoto, description);
      description.textContent = photo.caption || image.alt;
      dialog.showModal();
    });
    frame.replaceChildren(button);
    frame.classList.add("has-photo");
    const figureCaption = frame.closest("figure")?.querySelector("figcaption");
    if (photo.caption && figureCaption) {
      const note = document.createElement("p");
      note.className = "photo-note";
      note.textContent = photo.caption;
      figureCaption.append(note);
    }
  });
  updateGalleryStatus();
})();
