# PreservDesk

A responsive, single-page website for property preservation processing, bids, and operations support. The site uses plain HTML, CSS, and JavaScript with no dependencies or build step.

## Develop locally

Open `index.html` directly in a browser. Keep the `css/`, `js/`, and `assets/` directories beside it so styles, interactions, and images load correctly.

If you prefer to use a local HTTP server and already have Python installed, run this optional command from the repository root:

```sh
python3 -m http.server 3000
```

For publication, upload `index.html` and the complete `css/`, `js/`, and `assets/` directories to any static hosting service. All website asset paths are relative, so the same files work at a domain root or inside a subfolder without configuration changes.

## Edit the website

| File or directory       | Purpose                                                                 |
| ----------------------- | ----------------------------------------------------------------------- |
| `index.html`            | Page copy, sections, service descriptions, contact fields, and metadata |
| `css/styles.css`        | Colors, typography, layout, and interaction states                     |
| `css/responsive.css`    | Tablet and phone layouts, plus reduced-motion preferences              |
| `js/main.js`            | Mobile navigation, form interaction, privacy dialog, and footer year    |
| `js/inquiry.js`         | Contact address and encoded email-draft formatting                      |
| `assets/brand/`         | Full horizontal logo, separate house mark, and favicon                  |
| `assets/images/`        | Replaceable website photographs                                         |
| `BRAND.md`              | Palette, mark usage, and writing guidance                               |

The JavaScript files load as classic deferred scripts, with `js/inquiry.js` loaded before `js/main.js`. The inquiry helper exposes `window.PreservDeskInquiry`, which the page interactions use to prepare email drafts. Keep this script order when editing the page.

The contact address is **perservdesk@gmail.com**. If it changes, update `js/inquiry.js` and the visible address and email links in `index.html`.

## Replace the photographs

Replace these files with your own photos while keeping the names:

- `assets/images/hero-property.jpg`: main property image; the included image is generated representative imagery.
- `assets/images/property-detail.jpg`: secondary image; the included image is a stock operations desk photograph.

These images do not depict PreservDesk's office, team, clients, or completed work. Source and image notes are recorded in `assets/images/CREDITS.md`.

Use optimized JPEGs with enough resolution for large screens. Review the crop at mobile and desktop widths and update the corresponding `alt` text in `index.html` to describe the replacement. Use images you have permission to publish.

## Contact behavior

The form creates a `mailto:` email draft addressed to **perservdesk@gmail.com**. Visitors must review and send it in an email application. This site has no contact backend or inquiry database, and submitting the form does not send a message automatically. A visitor without a configured email application can use the displayed address directly.

The site does not require API keys, a database, or external services to run. Before publishing, review the business copy, contact address, photos, and privacy notice for your actual operation.
