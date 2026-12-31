# Content Management Guide

All business details, products, services, portfolio projects, FAQs, and navigation are stored in typed TypeScript files so updates do not require editing page templates.

## 1. Updating Company Information

Edit `src/config/site.ts`:
- `companyName`, `brandName`, `tagline`, `description`, `vision`, `mission`, `coreValues`
- `email`, `phone`, `whatsappNumber`, `businessHours`, `locationLabel`, `socialLinks`
- `quoteBudgetOptions` for the Get a Quote form

## 2. Managing Products & Feature Availability

Edit `src/data/products.ts`:
- Each product feature has a `status`: `'Available' | 'Configurable' | 'Planned' | 'Unverified'`.
- Only `'Available'` features are displayed as standard functionality.
- `'Configurable'` features are displayed in a separate "Optional Customisations" section.
- `'Planned'` and `'Unverified'` features are excluded from public pages until verified.

## 3. Adding or Updating Services

Edit `src/data/services.ts` to add a new service object. Dynamic route `src/pages/services/[slug].astro` automatically generates its page at `/services/<slug>/`.

## 4. Adding Portfolio Projects & Screenshots

Edit `src/data/portfolio.ts`:
- Add a new `PortfolioProject` entry.
- Place desktop/mobile screenshots in `public/images/portfolio/` and set `screenshotDesktop` / `screenshotMobile` paths.

## 5. Updating FAQs & Navigation

- Homepage FAQs: `src/data/faqs.ts`
- Header navigation & dropdowns: `src/data/navigation.ts`
