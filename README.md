# PreservDesk

A responsive, three-page website for property preservation processing, bids, and operations support. The site uses plain HTML, CSS, and JavaScript with no dependencies, Node.js requirement, or build step.

## Modern visual direction

The `modern-north-american-site` branch includes a separate modern design: bold sans-serif headings, softer image frames, an animated architectural illustration, and gentle section reveals. The original warm design remains on `warmer-site-and-seo`.

- `css/modern.css` contains the modern visual overrides and animation styles. It loads after the shared styles on all three pages.
- `js/modern.js` progressively adds section reveals to elements with `data-reveal`. Content stays visible when JavaScript is disabled or reduced motion is requested.
- `assets/illustrations/neighborhood.svg` contains the house illustration and its subtle cloud, tree, and window animations. These animations also respect reduced-motion preferences. This is illustrative artwork, not a photograph of completed client work.

The shared navigation keeps its fixed compact size, sticky position, and 80% transparent background. Photo slots are still configured in `js/gallery-data.js`.

## Develop locally

Open `index.html` directly in a browser. Keep the `css/`, `js/`, and `assets/` directories beside it so styles, interactions, and images load correctly.

If you prefer to use a local HTTP server and already have Python installed, run this optional command from the repository root:

```sh
python3 -m http.server 3000
```

For publication, upload all three HTML files (`index.html`, `products.html`, and `services.html`) and the complete `css/`, `js/`, and `assets/` directories to any static hosting service. All website asset paths are relative, so the same files work at a domain root or inside a subfolder without configuration changes.

Also deploy `robots.txt` at the confirmed domain root. Follow [the SEO launch checklist](seo/LAUNCH-CHECKLIST.md) before adding domain-specific metadata or an active sitemap. `preservdesk.com` is a proposed domain; ownership and hosting have not been confirmed. `seo/sitemap.xml.example` is a template, not the site's active sitemap.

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
| `js/gallery-data.js`        | Photo filenames, descriptions, and captions for shared gallery slots  |
| `js/gallery.js`             | Gallery slot rendering and full-size image dialog                     |
| `assets/brand/`             | Full horizontal logo, separate house mark, and favicon                |
| `assets/images/`            | Replaceable website photographs                                       |
| `assets/images/team/`       | Your team and office photographs                                      |
| `assets/images/work/`       | Approved field work and matching before-and-after photographs         |
| `assets/images/workflow/`   | Approved PPW, MCS360, and bid-package screenshots                     |
| `BRAND.md`                  | Palette, mark usage, and writing guidance                             |
| `docs/PHOTO-GUIDE.md`       | Steps for adding real company photos and workflow screenshots         |
| `docs/competitor-review.md` | Research status, owner-confirmed scope, and source-review next steps  |
| `seo/LAUNCH-CHECKLIST.md`   | Domain, search metadata, sitemap, and Search Console launch steps     |
| `seo/sitemap.xml.example`   | Inactive three-page sitemap template for a confirmed domain           |
| `robots.txt`                | Public crawling rules; sitemap added only after domain confirmation   |

The JavaScript files load as classic deferred scripts. Each page uses the shared `<preservdesk-header>` custom element, defined in `js/navigation.js`. Its `data-page` attribute (`home`, `products`, or `services`) identifies the current navigation item. The header stays at the top while scrolling and keeps the same compact size throughout. Its background is 80% transparent (20% opaque). Edit shared header markup and menu behavior in that one JavaScript file rather than duplicating it across HTML pages; edit its appearance in `css/styles.css` and `css/responsive.css`.

Load `js/inquiry.js` before `js/main.js`. The inquiry helper exposes `window.PreservDeskInquiry`, which the page interactions use to prepare email drafts. `main.js` checks whether the inquiry form and privacy-dialog controls exist, so pages without those elements can share the script. Keep the script order when editing pages. No module loader, framework, HTML-fetch step, or Node.js server is required.

Load `js/gallery-data.js` before `js/gallery.js`. The gallery script fills elements marked with `data-photo-slot` from the shared photo data and opens supplied images in a dialog. Keep photo content in the data file so the same image and caption remain consistent across all three pages.

The contact address is **perservdesk@gmail.com**. If it changes, update `js/inquiry.js` and the visible address and email links in all three HTML files.

## Replace the photographs

Actual PreservDesk team, job, and platform screenshots have not been supplied yet. Those gallery slots show honest placeholders until you add your images. Follow [the photo guide](docs/PHOTO-GUIDE.md) to populate the team, field work, before-and-after, PPW, MCS360, and bid-package slots in `js/gallery-data.js`.

Replace these files with your own photos while keeping the names:

- `assets/images/hero-property.jpg`: main property image; the included image is generated representative imagery.
- `assets/images/property-detail.jpg`: secondary image; the included image is a stock operations desk photograph.

These images do not depict PreservDesk's office, team, clients, or completed work. Source and image notes are recorded in `assets/images/CREDITS.md`.

Use optimized JPEGs with enough resolution for large screens. Review the crop at mobile and desktop widths and update the corresponding `alt` text wherever the image appears in the HTML files. Use images you have permission to publish.

To add gallery photos, place the files in the appropriate `assets/images/` subfolder, edit `js/gallery-data.js`, and publish the updated site files. The public website has no photo-upload or content-management feature; selecting a file locally does not update the published site.

## Contact behavior

The form creates a `mailto:` email draft addressed to **perservdesk@gmail.com**. Visitors must review and send it in an email application. This site has no contact backend or inquiry database, and submitting the form does not send a message automatically. A visitor without a configured email application can use the displayed address directly.

The site does not require API keys, a database, or external services to run. Before publishing, review the business copy, contact address, photos, and privacy notice for your actual operation.

## Search and competitor research

Page titles, descriptions, and headings should describe the actual service each page provides. Do not publish a canonical URL, domain-specific social URL, or active sitemap for a domain you do not control. The launch checklist covers those steps after the final domain and HTTPS hosting work.

The requested top-five competitor analysis remains unverified because search and candidate websites are blocked by the current network policy. [The research note](docs/competitor-review.md) records the actual failed requests, owner-confirmed service scope, and proposed improvements to this site. It does not claim competitor rankings, locations, or service parity. SEO preparation can help search engines understand the site; it does not guarantee indexing or rankings.
