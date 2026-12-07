# PreservDesk

A responsive, single-page website for property preservation processing, bids, and operations support. The site uses plain HTML, CSS, and JavaScript; Vite provides the local development server and production build.

## Develop locally

Use Node.js 24 LTS and npm. From the repository root:

```sh
npm ci --cache /workspace/.npm-cache
npm run dev -- --port 3000
```

The cache location above works in the cloud environment, where the home directory is not writable. On another computer, omit `--cache /workspace/.npm-cache` to use npm's default cache. The development server listens on all interfaces; open the address provided by your development environment.

```sh
npm test
npm run build
npm run preview -- --port 3000
```

`npm test` runs the existing Node test suite for email-draft formatting and encoding. `npm run build` generates the production site in `dist/`. The preview command serves that build for local verification; deploy the contents of `dist/` to a static host when ready to publish.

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
| `tests/inquiry.test.js` | Email-draft tests                                                       |

The contact address is **perservdesk@gmail.com**. If it changes, update `js/inquiry.js` and the visible address and email links in `index.html`, then update the tests.

## Replace the photographs

Replace these files with your own photos while keeping the names:

- `assets/images/hero-property.jpg`: main property image; the included image is generated representative imagery.
- `assets/images/property-detail.jpg`: secondary image; the included image is a stock operations desk photograph.

These images do not depict PreservDesk's office, team, clients, or completed work. Source and image notes are recorded in `assets/images/CREDITS.md`.

Use optimized JPEGs with enough resolution for large screens. Review the crop at mobile and desktop widths and update the corresponding `alt` text in `index.html` to describe the replacement. Use images you have permission to publish.

## Contact behavior

The form creates a `mailto:` email draft addressed to **perservdesk@gmail.com**. Visitors must review and send it in an email application. This site has no contact backend or inquiry database, and submitting the form does not send a message automatically. A visitor without a configured email application can use the displayed address directly.

The site does not require API keys, a database, or external services to run. Before publishing, review the business copy, contact address, photos, and privacy notice for your actual operation.
