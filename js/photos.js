/*
  PHOTO LIBRARY — the only file you edit to add photographs.

  1. Save your image in assets/images/gallery/  (JPG or WebP, about 1600 x 1200 px,
     under 300 KB; use a short lowercase name such as exterior-1.jpg).
  2. In the list for that section, put the file name in src: "exterior-1.jpg"
  3. Write a plain-English description in alt (what the photo shows, for screen readers
     and Google). Optionally add a caption and a tag such as "Before" or "After".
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
      { src: "mowing-1.jpg", alt: "Contractor mowing an overgrown lawn on a riding mower", caption: "" },
      { src: "lockbox-door.jpg", alt: "Lockbox installed on the door knob of a secured property", caption: "" },
      { src: "house-exterior.jpg", alt: "House exterior with a boarded-up window", caption: "" },
      { src: "mowing-2.jpg", alt: "Riding mower cutting the lawn at a property", caption: "" },
      { src: "tall-grass.jpg", alt: "Measuring the height of overgrown grass with a tape measure", caption: "" }
    ],

    /* ---- Property preservation projects ---- */
    "before-after": [
      { src: "", alt: "Property exterior before preservation work", tag: "Before", caption: "" },
      { src: "", alt: "Same property exterior after preservation work", tag: "After", caption: "" },
      { src: "", alt: "Interior room before cleanout and repair", tag: "Before", caption: "" },
      { src: "", alt: "Same interior room after cleanout and repair", tag: "After", caption: "" }
    ],
    "exterior": [
      { src: "", alt: "Exterior property maintenance photo 1", caption: "" },
      { src: "", alt: "Exterior property maintenance photo 2", caption: "" },
      { src: "", alt: "Exterior property maintenance photo 3", caption: "" }
    ],
    "interior": [
      { src: "", alt: "Interior repair photo 1", caption: "" },
      { src: "", alt: "Interior repair photo 2", caption: "" },
      { src: "", alt: "Interior repair photo 3", caption: "" }
    ],
    "board-up": [
      { src: "lockbox-door.jpg", alt: "Lockbox installed on the door knob of a secured property", caption: "" },
      { src: "door-key.jpg", alt: "Door knob and key at a property being secured", caption: "" },
      { src: "house-exterior.jpg", alt: "House exterior with a boarded-up window", caption: "" }
    ],
    "lawn": [
      { src: "mowing-1.jpg", alt: "Contractor mowing an overgrown lawn on a riding mower", caption: "" },
      { src: "trimming.jpg", alt: "Contractor trimming overgrown grass along a house foundation", caption: "" },
      { src: "mowing-2.jpg", alt: "Riding mower cutting the lawn at a property", caption: "" },
      { src: "grass-height.jpg", alt: "Tape measure documenting grass height", caption: "" },
      { src: "tall-grass.jpg", alt: "Measuring the height of overgrown grass with a tape measure", caption: "" }
    ],
    "debris": [
      { src: "", alt: "Debris removal photo 1", caption: "" },
      { src: "", alt: "Debris removal photo 2", caption: "" },
      { src: "", alt: "Debris removal photo 3", caption: "" }
    ],
    "winterization": [
      { src: "", alt: "Winterization photo 1", caption: "" },
      { src: "", alt: "Winterization photo 2", caption: "" },
      { src: "", alt: "Winterization photo 3", caption: "" }
    ],
    "inspections": [
      { src: "", alt: "Property inspection photo 1", caption: "" },
      { src: "", alt: "Property inspection photo 2", caption: "" },
      { src: "", alt: "Property inspection photo 3", caption: "" }
    ],
    "general": [
      { src: "house-yard.jpg", alt: "Vacant house with a mowed yard and a boarded-up window", caption: "" },
      { src: "house-exterior.jpg", alt: "House exterior with a boarded-up window", caption: "" }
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
