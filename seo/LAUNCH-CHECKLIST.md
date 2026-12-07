# Search launch checklist

The proposed domain is `preservdesk.com`. Purchase, ownership, DNS, and hosting have **not** been confirmed. Keep domain-specific canonical URLs, social-sharing URLs, and an active sitemap out of the public site until you control the final domain and it serves the site over HTTPS.

## Confirm the live address

1. Confirm ownership of the final domain and connect it to the selected static host.
2. Verify that HTTPS works without certificate errors. Choose one preferred hostname, such as the root domain or `www`, and redirect the other to it.
3. Load `/`, `/products.html`, and `/services.html` on the preferred hostname. Each intended page should return HTTP `200`, with working images, styles, navigation, and contact behavior. Redirect alternate versions such as `/index.html` consistently if the host supports it.
4. Check the pages on a phone-sized screen and a desktop. Replace real-work placeholders with approved examples as those become available; do not describe representative imagery as completed client work.

## Set accurate metadata

- Give each page a distinct title, description, and main heading that explain its actual content. Use service terms naturally rather than repeating keywords.
- Add one absolute HTTPS canonical URL to each page's `<head>`, using that page's final preferred address. The home, products, and services pages must not all point to the home page.
- Add `og:url` with the same final page URL. Use an absolute HTTPS `og:image` URL for a public image on the confirmed domain, and describe that image accurately. Keep social titles and descriptions consistent with the page.
- If adding structured data, include only verified business information. Do not invent an address, country, reviews, client logos, ratings, or platform affiliations.

For example, **only after ownership and configuration are confirmed**, a products page hosted at the proposed address would use:

```html
<link rel="canonical" href="https://preservdesk.com/products.html" />
<meta property="og:url" content="https://preservdesk.com/products.html" />
```

Replace the host everywhere if the final domain differs. Select an actual approved image before setting `og:image`; do not publish an example filename that does not exist.

## Activate crawling files

1. Open `seo/sitemap.xml.example`. Replace every proposed URL with the confirmed preferred HTTPS address and verify that each page exists. The example is deliberately inactive.
2. Save the completed file as **`sitemap.xml` at the published site root**, beside `index.html`. Do not publish the example as the active sitemap or retain a domain you do not control. Include `lastmod` only if you can supply the actual content-modification date; do not invent future dates.
3. Publish `robots.txt` at the domain root. Its current `User-agent: *` and `Allow: /` rules allow public crawling without declaring a sitemap.
4. After the final sitemap URL works, add a line such as `Sitemap: https://preservdesk.com/sitemap.xml` to `robots.txt`, using the confirmed domain. Verify that both `/robots.txt` and `/sitemap.xml` return their intended files rather than an HTML fallback or error page.

`robots.txt` is a crawling instruction, not a way to secure confidential files. Deploy only the public site files; keep private business materials out of the deployment.

## Verify with search tools

1. Create or select the verified domain property in Google Search Console using the site's actual domain and the required ownership verification.
2. Submit the live sitemap and inspect the three page URLs. Check reported indexing or crawl issues after Google processes them.
3. Recheck internal links, image loading, page speed, and the contact path after deployment. Keep the site's factual copy and real examples current.

Search engines decide whether and where to index pages. Completing this checklist does not guarantee indexing, a top-five placement, leads, or a particular ranking.
