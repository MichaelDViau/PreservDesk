# PreservDesk

A responsive, three-page website for property preservation processing, bids, and operations support. The site uses plain HTML, CSS, and JavaScript with no dependencies, Node.js requirement, or build step.

## Develop locally

Open `index.html` directly in a browser. Keep the `css/`, `js/`, and `assets/` directories beside it so styles, interactions, and images load correctly.

If you prefer to use a local HTTP server and already have Python installed, run this optional command from the repository root:

```sh
python3 -m http.server 3000
```

For publication, upload all three HTML files (`index.html`, `products.html`, and `services.html`) and the complete `css/`, `js/`, and `assets/` directories to any static hosting service. All website asset paths are relative, so the same files work at a domain root or inside a subfolder without configuration changes.

## Edit the website

| File or directory           | Purpose                                                               |
| --------------------------- | --------------------------------------------------------------------- |
| `index.html`                | Home page, business positioning, contact form, and metadata           |
| `products.html`             | Deliverables and work packages                                        |
| `services.html`             | Service scope and operational support                                 |
| `css/styles.css`            | Colors, typography, layout, and interaction states                    |
| `css/responsive.css`        | Tablet and phone layouts, plus reduced-motion preferences             |
| `js/navigation.js`          | Shared compact header, page links, and mobile menu                    |
| `js/main.js`                | Optional page interactions: inquiry form, privacy dialog, footer year |
| `js/inquiry.js`             | Contact address and encoded email-draft formatting                    |
| `assets/brand/`             | Full horizontal logo, separate house mark, and favicon                |
| `assets/images/`            | Replaceable website photographs                                       |
| `BRAND.md`                  | Palette, mark usage, and writing guidance                             |
| `docs/competitor-review.md` | Research status, owner-confirmed scope, and source-review next steps  |

The JavaScript files load as classic deferred scripts. Each page uses the shared `<preservdesk-header>` custom element, defined in `js/navigation.js`. Its `data-page` attribute (`home`, `products`, or `services`) identifies the current navigation item. The header stays at the top while scrolling and keeps the same compact size throughout. Its background is 80% transparent (20% opaque). Edit shared header markup and menu behavior in that one JavaScript file rather than duplicating it across HTML pages; edit its appearance in `css/styles.css` and `css/responsive.css`.

Load `js/inquiry.js` before `js/main.js`. The inquiry helper exposes `window.PreservDeskInquiry`, which the page interactions use to prepare email drafts. `main.js` checks whether the inquiry form and privacy-dialog controls exist, so pages without those elements can share the script. Keep the script order when editing pages. No module loader, framework, HTML-fetch step, or Node.js server is required.

The contact address is **perservdesk@gmail.com**. If it changes, update `js/inquiry.js` and the visible address and email links in all three HTML files.

## Replace the photographs

Replace these files with your own photos while keeping the names:

- `assets/images/hero-property.jpg`: main property image; the included image is generated representative imagery.
- `assets/images/property-detail.jpg`: secondary image; the included image is a stock operations desk photograph.

These images do not depict PreservDesk's office, team, clients, or completed work. Source and image notes are recorded in `assets/images/CREDITS.md`.

Use optimized JPEGs with enough resolution for large screens. Review the crop at mobile and desktop widths and update the corresponding `alt` text wherever the image appears in the HTML files. Use images you have permission to publish.

## Contact behavior

The form creates a `mailto:` email draft addressed to **perservdesk@gmail.com**. Visitors must review and send it in an email application. This site has no contact backend or inquiry database, and submitting the form does not send a message automatically. A visitor without a configured email application can use the displayed address directly.

The site does not require API keys, a database, or external services to run. Before publishing, review the business copy, contact address, photos, and privacy notice for your actual operation.
