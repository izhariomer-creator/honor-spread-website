# Honor Spread Global Logistics website

Static website for Honor Spread Global Logistics Co., Ltd. (嘉裕运通国际物流有限公司). The English site is written for overseas forwarders, importers and shippers and the Chinese site for Chinese exporters. Design is built on the Canopi Logistics design system: Sora and Manrope, petrol ink, amber signal, plus a vermilion 信誉 seal.

Plain HTML, CSS and a little JavaScript. No framework, no build step, no Google services, so it loads in mainland China and every page is readable by search engines and AI crawlers without running JavaScript.

## Pages

| Path | What it is |
|---|---|
| `/` | English homepage for FOB agents |
| `/zh/` | Chinese homepage (中文) |
| `/lanes/shenzhen-to-rotterdam/` | Lane page template. Copy it for each POL and POD pair |
| `/tools/` | Tools hub |
| `/tools/cbm-calculator/` | CBM, W/M, air chargeable weight and container fit |
| `/tools/transit-times/` | Transit time finder, data in `assets/data/transit-times.json` |
| `/tools/incoterms/` | Incoterms 2020 cost and risk table, FOB China explained |
| `/tools/fob-checklist/` | Shipment booking checklist (saves ticks, print, email) |

## SEO and AI visibility already built in

- Unique title, meta description, canonical and Open Graph tags on every page
- `hreflang` between English and Chinese, plus `sitemap.xml`
- Schema (JSON-LD): Organization with offices and team, WebSite, FAQPage, Service, BreadcrumbList, HowTo, Dataset, WebApplication
- `robots.txt` that explicitly allows GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and Baiduspider
- `llms.txt` with the key facts
- All content in the HTML (no client side rendering), FAQ in native `<details>`
- Self hosted fonts in `assets/fonts/` (Google Fonts are blocked in mainland China). Chinese text uses the system fonts (PingFang SC, Microsoft YaHei)
- Meta keywords on the Chinese page for Baidu

## Photos

Photos are reused from canopilog.com. They are not stored in the repo: the deploy workflow downloads them into `assets/img/` on every deploy, using the list in `assets/img/sources.txt`. If Canopi's site changes its file names, update that list.

To use your own photos, commit them to `assets/img/` with the same names (`hero-port.jpg`, `ocean.jpg`, `air.jpg`, `multimodal.jpg`, `warehouse.jpg`, `customs.jpg`, `road.jpg`, `general-cargo.jpg`). Committed files are never overwritten. Check that any stock licences cover a second website.

Team portraits: replace the `<div class="portrait">` placeholder with `<img src="assets/img/team-wallace.jpg" alt="Wallace, CEO">` (same for the others). Use one photographer, the same background and the same light for all four.

## Draft mode (current)

The site is a draft. Every page has `<meta name="robots" content="noindex, nofollow">` and `robots.txt` blocks all crawlers, so nothing gets indexed while it lives on a test link.

At launch: delete the noindex line from every page (search for `DRAFT`) and replace `robots.txt` with `robots.launch.txt`.

## Deploy

Pushing to `main` deploys to GitHub Pages through `.github/workflows/deploy.yml`. One time setup: repo Settings, Pages, Source: **GitHub Actions**.

For production:
1. **Domain.** All absolute URLs use `https://www.honors-logistics.com`. If the domain is different, find and replace it across the repo, then add a `CNAME` file.
2. **China hosting.** GitHub Pages is not reliable inside mainland China. For the Chinese site, host on Alibaba Cloud or Tencent Cloud (needs an ICP filing, number goes in the footer), or a Hong Kong host with a China friendly CDN.
3. **Rate form.** It opens a pre-filled email by default. To post to a form service instead, add `data-endpoint="https://..."` to the `<form id="quote">`. Pick a service that works in China.
4. **Analytics.** Add Baidu Tongji to `/zh/` and your usual analytics to the English pages.
5. Register the site in Google Search Console, Bing Webmaster Tools and Baidu Webmaster (百度搜索资源平台) and submit `sitemap.xml`.

## Still to fill in

Search the repo for `[` to find every placeholder:

- Transit days and weekly sailings per lane (`[XX]`, `[X]`), also in `assets/data/transit-times.json`
- WhatsApp number (all `wa.me/[number]` links)
- Rate reply time and factory contact time (`[X] working hours`)
- Surnames, one line bios, photos and LinkedIn links for the team
- UK and South Africa office contacts
- ICP filing number, WeChat QR code, WhatsApp number
- LinkedIn, JCTrans and OLO profile URLs in the schema (`sameAs`)
- Street addresses for each office in the schema
- `assets/og-image.png` (1200 × 630 social share image)
- Confirm the commitments in the FOB agents section: no contact with the agent's consignee, itemised origin charges, pre-alert contents, agency agreement terms
