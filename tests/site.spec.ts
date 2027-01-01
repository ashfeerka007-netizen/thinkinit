import { test, expect } from '@playwright/test';

const ALL_PAGES = [
  '/',
  '/about/',
  '/products/',
  '/products/gym-management-software/',
  '/products/laundry-management-software/',
  '/products/salon-queue-management-software/',
  '/services/',
  '/services/resort-homestay-website-development/',
  '/services/custom-website-development/',
  '/services/accounting-software-development/',
  '/services/business-management-software/',
  '/services/delivery-management-software/',
  '/services/custom-software-development/',
  '/portfolio/',
  '/portfolio/fortune-nest-resort/',
  '/portfolio/wdpcs/',
  '/contact/',
  '/request-demo/',
  '/get-a-quote/',
  '/privacy-policy/',
  '/terms-of-service/',
  '/thank-you/',
];

test.describe('ThinkinIT Technologies Website QA', () => {
  test('all pages load without console/page errors, have unique titles and canonical URLs', async ({
    page,
  }) => {
    test.setTimeout(60000);
    const titles = new Set<string>();
    const canonicals = new Set<string>();

    for (const path of ALL_PAGES) {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      page.on('pageerror', (err) => pageErrors.push(err.message));

      const response = await page.goto(path, { waitUntil: 'networkidle' });
      expect(response?.status(), `HTTP status for ${path}`).toBe(200);

      const title = await page.title();
      expect(title.length, `Title missing on ${path}`).toBeGreaterThan(5);
      expect(titles.has(title), `Duplicate title on ${path}: ${title}`).toBe(false);
      titles.add(title);

      const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
      expect(canonical, `Canonical missing on ${path}`).toBeTruthy();
      expect(canonicals.has(canonical!), `Duplicate canonical on ${path}`).toBe(false);
      canonicals.add(canonical!);

      const h1Count = await page.locator('h1').count();
      expect(h1Count, `Expected single H1 on ${path}`).toBe(1);

      expect(consoleErrors, `Console errors on ${path}`).toEqual([]);
      expect(pageErrors, `Page errors on ${path}`).toEqual([]);
    }
  });

  test('desktop dropdowns and FAQ accordion work accessibly', async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    const productsBtn = page.getByRole('button', { name: 'Products' });
    await productsBtn.click();
    await expect(productsBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: /Gym Management Software/i }).first()).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(productsBtn).toHaveAttribute('aria-expanded', 'false');

    const servicesBtn = page.locator('header').getByRole('button', { name: 'Services' });
    await servicesBtn.click();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: /Accounting Software/i }).first()).toBeVisible();

    // FAQ accordion
    const faqBtn = page.getByRole('button', {
      name: 'Can you customise software for my business?',
    });
    await faqBtn.click();
    await expect(faqBtn).toHaveAttribute('aria-expanded', 'true');

    // Scrolled header must have opaque white background (no content bleed-through)
    await page.evaluate(() => window.scrollTo(0, 600));
    const headerBg = await page
      .locator('header')
      .evaluate((el) => getComputedStyle(el).backgroundColor);
    expect(headerBg).toBe('rgb(255, 255, 255)');
  });

  test('responsive viewports have no horizontal overflow and mobile menu works', async ({
    page,
  }) => {
    const viewports = [320, 375, 768, 1280, 1440];
    for (const width of viewports) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/');
      const hasOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth
      );
      expect(hasOverflow, `Horizontal overflow at ${width}px`).toBe(false);
    }

    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeVisible();
    await page.getByRole('button', { name: 'Close navigation menu' }).click();
    await expect(page.getByRole('dialog', { name: 'Mobile navigation' })).toBeHidden();
  });

  test('Netlify forms, validation, and URL preselection work', async ({ page }) => {
    // Contact form
    await page.goto('/contact/');
    const contactForm = page.locator('form[name="contact-enquiry"]');
    await expect(contactForm).toHaveAttribute('data-netlify', 'true');
    await page.getByRole('button', { name: 'Send Enquiry' }).click();
    await expect(page.getByText('Please enter your full name.')).toBeVisible();

    // Demo preselection
    await page.goto('/request-demo/?product=gym-management');
    await expect(page.locator('#demo-product')).toHaveValue('Gym Management Software');

    // Quote preselection
    await page.goto('/get-a-quote/?service=accounting-software');
    await expect(page.locator('#quote-project-type')).toHaveValue('Accounting Software');
  });

  test('portfolio external links and 404 / sitemap / robots work', async ({ page }) => {
    await page.goto('/portfolio/');
    const extLinks = page.locator('a[target="_blank"]');
    const count = await extLinks.count();
    expect(count).toBeGreaterThanOrEqual(2);
    for (let i = 0; i < count; i++) {
      const rel = await extLinks.nth(i).getAttribute('rel');
      expect(rel).toContain('noopener');
    }

    const sitemapRes = await page.goto('/sitemap-index.xml');
    expect(sitemapRes?.status()).toBe(200);

    const robotsRes = await page.goto('/robots.txt');
    expect(robotsRes?.status()).toBe(200);

    const notFoundRes = await page.goto('/non-existent-page-check/');
    expect(notFoundRes?.status()).toBe(404);
    await expect(page.getByRole('heading', { name: 'Page Not Found.' })).toBeVisible();
  });

  test('product showcase device switcher, lightbox, and interactive demos work', async ({
    page,
  }) => {
    // Gym detail page: device switcher, lightbox, and tabs
    await page.goto('/products/gym-management-software/');
    await page.getByRole('button', { name: 'Mobile', exact: true }).click();
    await page.getByRole('button', { name: 'Enlarge Gym Management Software preview' }).click();
    await expect(page.getByRole('dialog', { name: /enlarged preview/i })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: /enlarged preview/i })).toBeHidden();

    const membersTab = page.getByRole('tab', { name: 'Members' });
    await membersTab.scrollIntoViewIfNeeded();
    await membersTab.click();
    await expect(page.getByText('Rahul Menon')).toBeVisible();

    // Laundry detail page: advance order workflow
    await page.goto('/products/laundry-management-software/');
    const advanceBtn = page.getByRole('button', { name: 'Advance Stage' });
    await advanceBtn.scrollIntoViewIfNeeded();
    await advanceBtn.click();
    await expect(page.getByText('#LD-204 · Arjun Krishnan — Washing')).toBeVisible();

    // Salon detail page: live queue controls
    await page.goto('/products/salon-queue-management-software/');
    const callNextBtn = page.getByRole('button', { name: 'Call Next Customer' });
    await callNextBtn.scrollIntoViewIfNeeded();
    await callNextBtn.click();
    await expect(page.getByText('Vikram N. · Beard Grooming')).toBeVisible();
  });

  test('hospitality service and FlyNest demo showcase work across pages', async ({ page }) => {
    await page.goto('/services/resort-homestay-website-development/');
    await expect(
      page.getByRole('heading', { name: 'Beautiful websites. Seamless booking experiences.' })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Hospitality websites' })).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Booking and reservation solutions' })
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Custom integration options' })).toBeVisible();

    const demoLink = page.getByRole('link', { name: /Explore Live Demo/i }).first();
    await expect(demoLink).toHaveAttribute(
      'href',
      'https://ashfeerka007-netizen.github.io/flyNest/'
    );
    await expect(demoLink).toHaveAttribute('target', '_blank');
    await expect(demoLink).toHaveAttribute('rel', /noopener/);

    await page.getByRole('button', { name: 'View fullscreen preview of FlyNest' }).click();
    await expect(page.getByRole('dialog', { name: 'FlyNest fullscreen preview' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog', { name: 'FlyNest fullscreen preview' })).toBeHidden();
  });

  test('interactive software demonstrations and /demos/ hub work end-to-end', async ({ page }) => {
    test.setTimeout(60000);
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    // 1. /demos/ hub & thumbnails
    await page.goto('/demos/', { waitUntil: 'networkidle' });
    await expect(
      page.getByRole('heading', { name: 'Experience what technology can do for your business.' })
    ).toBeVisible();
    for (const img of await page.locator('img').all()) {
      await img.scrollIntoViewIfNeeded();
      await expect(img).toHaveJSProperty('complete', true);
      const nw = await img.evaluate((el: HTMLImageElement) => el.naturalWidth);
      expect(nw).toBeGreaterThan(0);
    }

    // 2. Accounting demo: balanced voucher entry + Trial Balance + Reset
    await page.goto('/demos/accounting/');
    await page.getByRole('button', { name: 'New Voucher' }).click();
    await page.getByRole('button', { name: 'Post Voucher' }).click();
    await expect(page.getByText('Sample customer receipt entry').first()).toBeVisible();
    await page.getByRole('button', { name: 'Trial Balance' }).click();
    await expect(page.getByText('Debit = Credit Verified')).toBeVisible();
    await page.getByRole('button', { name: 'Reset Demo' }).click();

    // 3. Business Manager ERP demo: POS sale reduces stock + Reset
    await page.goto('/demos/business-management/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Sales & POS' }).click();
    await page.getByRole('button', { name: /Wayanad Green Cardamom/i }).click();
    await page.getByRole('button', { name: 'Complete Simulated Sale' }).click();
    await expect(page.getByText(/Simulated bill completed/i)).toBeVisible();
    await page.getByRole('button', { name: 'Reset Demo' }).click();

    // 4. Delivery demo: mobile partner action updates dispatch + Reset
    await page.goto('/demos/delivery-management/');
    await page.getByRole('button', { name: 'Accept Assignment', exact: true }).click();
    await expect(page.getByText('Partner Assigned').first()).toBeVisible();
    await page.getByRole('button', { name: 'Reset Demo' }).click();

    // 5. Custom Website demo: device switching & internal navigation
    await page.goto('/demos/custom-website/');
    await page.getByRole('button', { name: 'Mobile', exact: true }).click();
    await page.getByRole('button', { name: 'Toggle sample mobile menu' }).click();
    await page.getByRole('button', { name: 'services', exact: true }).click();
    await expect(page.getByText('Our Design & Build Services')).toBeVisible();

    // 6. Workflow Studio demo: advance stage & CTA link
    await page.goto('/demos/custom-software/');
    await page.getByRole('button', { name: /Advance to Approval/i }).click();
    await expect(page.getByText(/Stage advanced to Approval/i)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Request a Similar Solution' })).toHaveAttribute(
      'href',
      '/get-a-quote/?service=custom-software'
    );

    expect(errors).toEqual([]);
  });
});
