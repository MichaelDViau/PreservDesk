/*
  PHOTO LIBRARY — the only file you edit to add photographs.

  1. Save your image in assets/images/gallery/  (JPG or WebP, about 1600 x 1200 px,
     under 300 KB; use a short lowercase name such as exterior-1.jpg).
  2. In the list for that section, put the file name in src: "exterior-1.jpg"
  3. Write a plain-English description in alt (what the photo shows, for screen readers
     and Google). Optionally add a caption.
  4. Add or remove { ... } lines to show more or fewer photos in a slideshow.

  An entry with src "" shows a labelled placeholder. Do not put client names, addresses
  or other identifying details in photos or captions.
  Set hideEmptyGalleries to true to hide every slideshow that has no real photos yet.
*/
window.PD_PHOTOS = {
  hideEmptyGalleries: false,
  galleries: {
    /* ---- Home page photo strip under the headline: shows 4 photos at once (2 on phones) and slides slowly. Add up to 8; empty src lines are skipped, and the strip hides if none are set. Any landscape photo works (shown 4:3). ---- */
    "hero": [
      { src: "house-yard.jpg", alt: "Vacant house with a mowed yard and a boarded-up window", caption: "" },
      { src: "water-heater-winterized.jpg", alt: "Water heater and furnace tagged as winterized", caption: "" },
      { src: "mowing-1.jpg", alt: "Contractor mowing an overgrown lawn on a riding mower", caption: "" },
      { src: "sink-antifreeze.jpg", alt: "Antifreeze poured into a sink during winterization", caption: "" },
      { src: "lockbox-door.jpg", alt: "Lockbox installed on the door knob of a secured property", caption: "" },
      { src: "house-corner.jpg", alt: "Two-story vinyl-sided house exterior on a sunny day", caption: "" },
      { src: "pressure-test.jpg", alt: "Pressure gauge reading during a plumbing air test", caption: "" },
      { src: "edging.jpg", alt: "Contractor edging a driveway with a string trimmer", caption: "" },
      { src: "shower-tag.jpg", alt: "Shower valve with a winterization tag attached", caption: "" },
      { src: "empty-room.jpg", alt: "Empty dining and living area with a chandelier", caption: "" },
      { src: "house-trees.jpg", alt: "Single-story house with trees and a leaf-covered yard", caption: "" },
      { src: "compressor-2.jpg", alt: "Air compressor used to blow out water lines", caption: "" }
    ],

    /* ---- Property preservation projects ---- */
    "exterior": [
      { src: "house-corner.jpg", alt: "Two-story vinyl-sided house exterior on a sunny day", caption: "" },
      { src: "porch-shrubs.jpg", alt: "Porch railing with overgrown shrubs that need trimming", caption: "" },
      { src: "ac-unit.jpg", alt: "Outdoor air conditioning unit beside a house", caption: "" },
      { src: "house-fascia.jpg", alt: "Brick house exterior with damaged fascia and overgrown vegetation", caption: "" },
      { src: "house-trees.jpg", alt: "Single-story house with trees and a leaf-covered yard", caption: "" },
      { src: "roof.jpg", alt: "Asphalt shingle roof on a vacant property", caption: "" },
      { src: "house-porch.jpg", alt: "Front of a house with porch and mowed lawn", caption: "" }
    ],
    "interior": [
      { src: "empty-room.jpg", alt: "Empty dining and living area with a chandelier", caption: "" },
      { src: "interior-floor.jpg", alt: "Empty room with hardwood floors and louvered closet doors", caption: "" },
      { src: "sink-tag.jpg", alt: "Bathroom sink with a winterization tag", caption: "" },
      { src: "toilet-tag.jpg", alt: "Toilet with a winterization tag", caption: "" },
      { src: "water-heater.jpg", alt: "Water heater and open wall section in a utility room", caption: "" },
      { src: "kitchen-cleanout.jpg", alt: "Kitchen with contents left behind that needs a cleanout", caption: "" }
    ],
    "board-up": [
      { src: "lockbox-door.jpg", alt: "Lockbox installed on the door knob of a secured property", caption: "" },
      { src: "door-key.jpg", alt: "Door knob and key at a property being secured", caption: "" },
      { src: "lockbox-knob.jpg", alt: "Open lockbox with keys hanging on a front door", caption: "" },
      { src: "door-damage.jpg", alt: "Front door with forced-entry damage at the latch", caption: "" },
      { src: "window-notices.jpg", alt: "Window at a vacant property with notices posted", caption: "" },
      { src: "padlocks.jpg", alt: "Long-shackle padlocks on hand for securing a property", caption: "" },
      { src: "house-exterior.jpg", alt: "House exterior with a boarded-up window", caption: "" }
    ],
    "lawn": [
      { src: "mowing-1.jpg", alt: "Contractor mowing an overgrown lawn on a riding mower", caption: "" },
      { src: "edging.jpg", alt: "Contractor edging a driveway with a string trimmer", caption: "" },
      { src: "trimming.jpg", alt: "Contractor trimming overgrown grass along a house foundation", caption: "" },
      { src: "edger-close.jpg", alt: "String trimmer edging along a sidewalk", caption: "" },
      { src: "mowing-2.jpg", alt: "Riding mower cutting the lawn at a property", caption: "" },
      { src: "grass-height.jpg", alt: "Tape measure documenting grass height", caption: "" },
      { src: "tall-grass.jpg", alt: "Measuring the height of overgrown grass with a tape measure", caption: "" },
      { src: "porch-shrubs.jpg", alt: "Overgrown shrubs against a porch railing", caption: "" }
    ],
    "debris": [
      { src: "kitchen-cleanout.jpg", alt: "Kitchen with contents left behind that needs a cleanout", caption: "" },
      { src: "house-fascia.jpg", alt: "Overgrown vegetation and leaning debris along a house", caption: "" }
    ],
    "winterization": [
      { src: "water-heater-winterized.jpg", alt: "Water heater and furnace tagged as winterized", caption: "" },
      { src: "shower-tag.jpg", alt: "Shower valve with a winterization tag attached", caption: "" },
      { src: "sink-tag.jpg", alt: "Bathroom sink with a winterization tag", caption: "" },
      { src: "toilet-tag.jpg", alt: "Toilet with a winterization tag", caption: "" },
      { src: "sink-antifreeze.jpg", alt: "Antifreeze poured into a sink", caption: "" },
      { src: "toilet-antifreeze.jpg", alt: "Antifreeze poured into a toilet bowl", caption: "" },
      { src: "drain-antifreeze.jpg", alt: "Antifreeze poured into a sink drain trap", caption: "" },
      { src: "pressure-test.jpg", alt: "Pressure gauge reading during a plumbing air test", caption: "" },
      { src: "compressor-2.jpg", alt: "Air compressor used to blow out water lines", caption: "" },
      { src: "compressor.jpg", alt: "Air compressor on site for winterization", caption: "" },
      { src: "antifreeze.jpg", alt: "Jug of RV and marine antifreeze used for winterizing plumbing", caption: "" },
      { src: "sink-winterized.jpg", alt: "Sink with a winterization notice posted", caption: "" }
    ],
    "inspections": [
      { src: "empty-room.jpg", alt: "Interior room photographed during a condition inspection", caption: "" },
      { src: "roof.jpg", alt: "Roof condition photographed during an inspection", caption: "" },
      { src: "ac-unit.jpg", alt: "Outdoor HVAC unit photographed for a condition report", caption: "" },
      { src: "window-notices.jpg", alt: "Window with notices posted at a vacant property", caption: "" },
      { src: "water-heater.jpg", alt: "Water heater and wall condition documented at a property", caption: "" },
      { src: "house-porch.jpg", alt: "Front of a house photographed for a condition report", caption: "" }
    ],
    "general": [
      { src: "house-yard.jpg", alt: "Vacant house with a mowed yard and a boarded-up window", caption: "" },
      { src: "house-exterior.jpg", alt: "House exterior with a boarded-up window", caption: "" },
      { src: "slider-lock.jpg", alt: "Installing a security lock on a sliding door track", caption: "" },
      { src: "interior-floor.jpg", alt: "Empty room with hardwood floors and louvered closet doors", caption: "" },
      { src: "house-corner.jpg", alt: "Two-story vinyl-sided house exterior on a sunny day", caption: "" }
    ],

    /* ---- Processing and office operations (use redacted screenshots and desk photos) ---- */
    "work-orders": [
      { src: "", alt: "Redacted work order queue being processed", caption: "" },
      { src: "", alt: "Work order review in progress", caption: "" }
    ],
    "bids": [
      { src: "", alt: "Redacted bid package prepared for submission", caption: "" },
      { src: "", alt: "Bid estimate with scope and photo documentation", caption: "" }
    ],
    "completions": [
      { src: "", alt: "Redacted completion package with organized photos", caption: "" },
      { src: "", alt: "Completion documentation review", caption: "" }
    ],
    "management": [
      { src: "", alt: "Property management workflow and status tracking", caption: "" },
      { src: "", alt: "Account activity overview", caption: "" }
    ],
    "accounts": [
      { src: "", alt: "Account management dashboard, redacted", caption: "" },
      { src: "", alt: "Extension and follow-up tracking, redacted", caption: "" }
    ],
    "quality": [
      { src: "", alt: "Photo quality control checklist", caption: "" },
      { src: "", alt: "Documentation review before submission", caption: "" }
    ]
  }
};

/*
  COMPANY LOGO STRIP (home page, slides slowly right to left)
  - Each line is one company. When at least one company has a logo, only companies with a logo are shown
    (so the strip looks consistent). With no logos at all, the company names are shown as text.
  - To show a logo: save it (PNG, SVG or WebP, about 300 px wide, transparent or white background)
    in assets/images/logos/ and set logo: "safeguard.png".
  - Only add a company or logo you are allowed to show. Logos are trademarks of their owners;
    get permission or confirm brand-usage rules first. Delete a line to remove a company.
*/
window.PD_CLIENTS = [
  { name: "MCS", logo: "mcs.png" },
  { name: "ServiceLink", logo: "servicelink.png" },
  { name: "Xome", logo: "xome.png" },
  { name: "NFR (National Field Representatives)", logo: "nfr.png" },
  { name: "PropertyPres Wizard", logo: "propertypreswizard.png" },
  { name: "Altisource", logo: "altisource.png" },
  /* Names below have no logo file yet. They only appear if no company at all has a logo. */
  { name: "Safeguard Properties", logo: "" },
  { name: "MSI", logo: "" },
  { name: "Five Brothers", logo: "" },
  { name: "Cyprexx", logo: "" },
  { name: "Carrington Property Services", logo: "" },
  { name: "RK Management Group", logo: "" },
  { name: "Northsight Management", logo: "" },
  { name: "SingleSource", logo: "" },
  { name: "National Field Network", logo: "" },
  { name: "Sand Castle Field Services", logo: "" },
  { name: "Aim Your Way", logo: "" },
  { name: "EZ Inspections", logo: "" }
];
