#!/usr/bin/env python3
"""Optional page builder (Python 3 standard library only).

Pages live in src/pages/*.html as a small header (key: value lines), a line of '---',
then the page body. This script wraps each body in the shared header/footer and writes
plain static HTML. Run:  python3 tools/build.py
The generated files are committed, so you never need to run this to deploy the site.
"""
import json, pathlib, re, datetime

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://preservdesk.com"   # CONFIRM: proposed domain, not yet verified as owned
EMAIL = "info@preservdesk.com"
PHONE = "+1-xxx-xxx-xxxx"      # CONFIRM: placeholder. Replace with the real number (also set WA below)
WA = "https://wa.me/1XXXXXXXXXX"  # CONFIRM: placeholder. Format https://wa.me/<country code + number, digits only>
NAME = "PreservDesk"
YEAR = datetime.date.today().year
TODAY = datetime.date.today().isoformat()

NAV = [("services/", "Services"), ("pricing/", "Pricing"), ("our-work/", "Our work"), ("about/", "About"), ("contact/", "Contact")]
SERVICES = [
    ("property-preservation-bid-processing/", "Bid Processing"),
    ("property-preservation-completion-processing/", "Completion Processing"),
    ("property-preservation-account-management/", "Account Management"),
    ("property-preservation-outsourcing/", "Outsourcing &amp; Operations Support"),
]
LEGAL = [("privacy-policy/", "Privacy Policy"), ("terms-of-use/", "Terms of Use"),
         ("cookie-policy/", "Cookie Policy"), ("accessibility/", "Accessibility")]

def parse(path):
    head, body = path.read_text(encoding="utf-8").split("\n---\n", 1)
    meta = dict(l.split(": ", 1) for l in head.strip().splitlines())
    return meta, body.strip()

def gallery(match):
    key, title, desc = (match.group(1).split("|") + ["", ""])[:3]
    return (f'<div class="gallery" data-gallery="{key}"><h3>{title}</h3><p class="gd">{desc}</p>'
            f'<div class="g-stage" role="group" aria-roledescription="carousel" aria-label="{title}"></div></div>')

def render(meta, body, root):
    path = meta["path"]
    url = SITE + path
    esc = lambda s: s.replace('"', "&quot;")
    body = re.sub(r"\[\[gallery ([^\]]+)\]\]", gallery, body).replace("{{root}}", root).replace("{{email}}", EMAIL).replace("{{phone}}", PHONE).replace("{{wa}}", WA)
    org = {"@type": "Organization", "@id": SITE + "/#org", "name": NAME, "url": SITE + "/", "email": EMAIL,
           "logo": SITE + "/assets/brand/mark.svg", "areaServed": {"@type": "Country", "name": "United States"},
           "description": "Property preservation processing, bid processing, completion processing and account management for U.S. property preservation companies, by a North American team."}
    graph = []
    if path == "/":
        graph += [org, {"@type": "WebSite", "@id": SITE + "/#site", "url": SITE + "/", "name": NAME, "publisher": {"@id": SITE + "/#org"}, "inLanguage": "en-US"}]
    if meta.get("service"):
        graph.append({"@type": "Service", "@id": url + "#service", "name": meta["service"], "serviceType": meta["service"],
                      "description": meta["description"], "url": url, "provider": org if path != "/" else {"@id": SITE + "/#org"},
                      "areaServed": {"@type": "Country", "name": "United States"}, "audience": {"@type": "BusinessAudience", "audienceType": "Property preservation companies"}})
    if path != "/" and meta.get("page") != "404":
        crumbs = [("Home", SITE + "/")]
        if meta.get("parent"):
            ppath, pname = meta["parent"].split("|")
            crumbs.append((pname, SITE + ppath))
        crumbs.append((meta["crumb"], url))
        graph.append({"@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": n, "item": u} for i, (n, u) in enumerate(crumbs)]})
    ld = f'<script type="application/ld+json">{json.dumps({"@context": "https://schema.org", "@graph": graph}, separators=(",", ":"))}</script>' if graph else ""
    cur = meta.get("page", "")
    nav = "".join(f'<a href="{root}{h}"{" aria-current=\"page\"" if cur == h.strip("/") else ""}>{t}</a>' for h, t in NAV[:-1])
    robots = "noindex, follow" if meta.get("page") == "404" else "index, follow, max-image-preview:large"
    canonical = "" if meta.get("page") == "404" else f'<link rel="canonical" href="{url}">'
    og = "" if meta.get("page") == "404" else f'''<meta property="og:type" content="website"><meta property="og:site_name" content="{NAME}">
<meta property="og:title" content="{esc(meta["title"])}"><meta property="og:description" content="{esc(meta["description"])}">
<meta property="og:url" content="{url}"><meta property="og:image" content="{SITE}/assets/brand/og-image.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="PreservDesk: property preservation processing and account management"><meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">'''
    needs_photos = "data-gallery=" in body or "data-marquee" in body or "data-strip=" in body
    scripts = (f'<script src="{root}js/photos.js" defer></script>' if needs_photos else "") + f'<script src="{root}js/site.js" defer></script>'
    foot_svc = "".join(f'<li><a href="{root}{h}">{t}</a></li>' for h, t in SERVICES)
    foot_legal = "".join(f'<li><a href="{root}{h}">{t}</a></li>' for h, t in LEGAL)
    return f'''<!doctype html>
<html lang="en-US">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{meta["title"]}</title>
<meta name="description" content="{esc(meta["description"])}">
<meta name="robots" content="{robots}">
<meta name="theme-color" content="#15354b">
{canonical}
{og}
<link rel="icon" href="{root}assets/brand/favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{root}css/site.css">
<noscript><link rel="stylesheet" href="{root}css/nojs.css"></noscript>
{ld}
</head>
<body data-root="{root}">
<a class="skip" href="#main">Skip to main content</a>
<header class="site-header"><div class="wrap header-in">
<a class="brand" href="{root}" aria-label="PreservDesk home"><img src="{root}assets/brand/mark.svg" alt="" width="36" height="36"><span>Preserv<b>Desk</b></span></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="site-nav">Menu</button>
<nav class="nav" id="site-nav" aria-label="Main">{nav}<a class="btn" href="{root}contact/"{" aria-current=\"page\"" if cur == "contact" else ""}>Request a quote</a></nav>
</div></header>
<main id="main">
{body}
</main>
<footer class="site-footer"><div class="wrap">
<div class="foot-grid">
<div><p class="brand foot-brand">PreservDesk</p><p>Property preservation processing and account management, by a North American team.</p><p><a href="mailto:{EMAIL}">{EMAIL}</a><br>{PHONE}<br><a href="{WA}" rel="noopener">WhatsApp us</a></p></div>
<div><h2>Services</h2><ul>{foot_svc}</ul></div>
<div><h2>Company</h2><ul><li><a href="{root}pricing/">Pricing</a></li><li><a href="{root}about/">About</a></li><li><a href="{root}our-work/">Our work</a></li><li><a href="{root}services/">All services</a></li><li><a href="{root}contact/">Contact</a></li></ul></div>
<div><h2>Legal</h2><ul>{foot_legal}</ul></div>
</div>
<p class="foot-base">&copy; <span data-year>{YEAR}</span> PreservDesk. All rights reserved. Platform and company names such as MCS, ServiceLink, Xome, NFR, PPW, Safeguard Properties, MSI and Five Brothers are trademarks of their respective owners. PreservDesk is an independent company and is not affiliated with, endorsed by, or certified by either.</p>
</div></footer>
<nav class="mbar" aria-label="Quick contact"><a href="{WA}" rel="noopener">WhatsApp</a><a href="mailto:{EMAIL}">Email</a><a href="{root}contact/">Free trial</a></nav>
{scripts}
</body>
</html>
'''

def main():
    urls = []
    for f in sorted((ROOT / "src/pages").glob("*.html")):
        meta, body = parse(f)
        path = meta["path"]
        if meta.get("page") == "404":
            root, out = "/", ROOT / "404.html"
        elif path == "/":
            root, out = "./", ROOT / "index.html"
        else:
            root, out = "../", ROOT / path.strip("/") / "index.html"
            out.parent.mkdir(parents=True, exist_ok=True)
        out.write_text(render(meta, body, root), encoding="utf-8")
        if meta.get("page") != "404":
            urls.append((path, meta.get("priority", "0.6")))
    urls.sort(key=lambda u: (-float(u[1]), u[0]))
    sm = "".join(f"<url><loc>{SITE}{p}</loc><lastmod>{TODAY}</lastmod><priority>{pr}</priority></url>\n" for p, pr in urls)
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + sm + "</urlset>\n")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\n\nSitemap: {SITE}/sitemap.xml\n")
    print(f"Built {len(urls)} pages + 404, sitemap.xml, robots.txt")

main()
