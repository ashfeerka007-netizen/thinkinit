# Pre-Launch Checklist

- [ ] **Company Information:** Verify `siteConfig` in `src/config/site.ts` (email, verified phone number, WhatsApp number, business hours, social links).
- [ ] **Product Features:** Review `src/data/products.ts` and confirm every feature's `status` (`Available`, `Configurable`, `Planned`, `Unverified`).
- [ ] **Portfolio Verification:** Confirm Fortune Nest Resort (`https://www.fortunenestresort.com`) and WDPCS (`https://www.wdpcs.in`) details and add captured screenshots.
- [ ] **Legal Review:** Have a qualified representative review `/privacy-policy/` and `/terms-of-service/` and remove the review notice banner once approved.
- [ ] **Domain Confirmation:** Confirm canonical domain (`www.thinkinit.in` or `www.thinkinit.com`) in `PUBLIC_SITE_URL` and `public/robots.txt`.
- [ ] **Netlify Forms:** Test `contact-enquiry`, `demo-request`, and `project-quote` on a Netlify Deploy Preview and verify email notifications.
- [ ] **SEO & Sitemap:** Verify `sitemap-index.xml`, `robots.txt`, canonical tags, and structured data.
- [ ] **Accessibility & Performance:** Run Lighthouse audit and Playwright E2E suite on the production build.
- [ ] **Production Approval:** Obtain explicit business owner approval before merging to production and updating DNS.
