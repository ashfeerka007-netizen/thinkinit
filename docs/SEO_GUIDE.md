# SEO & Search Console Guide

## 1. Canonical Domain Configuration

Set `PUBLIC_SITE_URL` in `.env` and Netlify environment variables (e.g. `https://www.thinkinit.in`). `astro.config.mjs` and `src/components/seo/SeoHead.astro` use this single source of truth for:
- `<link rel="canonical" ...>`
- `og:url` and `og:image`
- `sitemap-index.xml`
- JSON-LD Structured Data (`Organization`, `WebSite`, `WebPage`, `BreadcrumbList`, `Service`, `SoftwareApplication`)

Update `public/robots.txt` `Sitemap:` URL if the primary domain changes.

## 2. Google Search Console Setup

1. Add the domain property in Google Search Console.
2. Set `PUBLIC_GSC_VERIFICATION` or verify via DNS TXT record.
3. After production launch, submit `https://<domain>/sitemap-index.xml`.
4. Use **URL Inspection** on `/`, `/products/`, `/services/`, and `/portfolio/` to verify indexing.

## 3. Google Analytics (Optional)

Set `PUBLIC_GA_MEASUREMENT_ID` (e.g. `G-XXXXXXXXXX`) in Netlify environment variables to enable GA4 tracking. Leave empty if analytics are not yet configured.
