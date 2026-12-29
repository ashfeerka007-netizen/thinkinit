# Netlify Deployment Guide

## 1. Repository & Build Settings

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Node.js version:** `20` (pinned in `.nvmrc` and `netlify.toml`)
- **Deploy previews:** Automatically enabled for pull requests in Netlify.

## 2. Environment Variables

Set the following in **Netlify > Site configuration > Environment variables**:
- `PUBLIC_SITE_URL` (e.g. `https://www.thinkinit.in`)
- `PUBLIC_BUSINESS_EMAIL`
- `PUBLIC_BUSINESS_PHONE` (if verified)
- `PUBLIC_WHATSAPP_NUMBER` (if verified)
- `PUBLIC_GA_MEASUREMENT_ID` (optional)
- `PUBLIC_GSC_VERIFICATION` (optional)

## 3. Netlify Forms Configuration

Three static forms are included:
- `contact-enquiry` (`/contact/`)
- `demo-request` (`/request-demo/`)
- `project-quote` (`/get-a-quote/`)

In the Netlify Dashboard:
1. **Form Detection:** Go to **Forms > Usage and configuration** and ensure **Form detection** is enabled.
2. **Email Notifications:** Under **Forms > Notifications**, add email notification rules for each form pointing to the business inbox.
3. **Spam Management:** Honeypot (`bot-field`) is active on all forms; Netlify's built-in Akismet/reCAPTCHA filtering can be monitored under **Forms > Spam submissions**.
4. **Usage Limits:** Monitor monthly submission quotas on the free tier so no paid add-ons are triggered unexpectedly.

## 4. Custom Domain & HTTPS

1. Confirm the canonical production domain (`www.thinkinit.in` or `www.thinkinit.com`).
2. Add the primary domain in **Domain management**.
3. Configure DNS records as instructed by Netlify while preserving existing MX/SPF/DKIM email records.
4. Enable **Force HTTPS** after SSL certificate provisioning completes.

## 5. Rollback

In Netlify **Deploys**, select any previous successful production deploy and click **Publish deploy** for an instant rollback.
