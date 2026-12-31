/* global console, setTimeout, document, URL, window */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const FLYNEST_URL = 'https://ashfeerka007-netizen.github.io/flyNest/';
const OUT_DIR = path.resolve('public/images/demos/flynest');

async function saveWebp(buffer, outPath, maxWidth = null, exactSize = null) {
  let img = sharp(buffer);
  if (exactSize) {
    img = img.resize(exactSize.width, exactSize.height, { fit: 'cover', position: 'top' });
  } else {
    const meta = await img.metadata();
    if (maxWidth && meta.width && meta.width > maxWidth) {
      img = img.resize({ width: maxWidth, withoutEnlargement: true });
      const resizedMeta = await sharp(await img.toBuffer()).metadata();
      if (resizedMeta.height && resizedMeta.height > 16000) {
        img = sharp(await img.toBuffer()).extract({
          left: 0,
          top: 0,
          width: resizedMeta.width,
          height: 16000,
        });
      }
    } else if (meta.height && meta.height > 16000) {
      img = img.extract({ left: 0, top: 0, width: meta.width, height: 16000 });
    }
  }
  await img.webp({ quality: 85 }).toFile(outPath);
}

async function waitForReady(page) {
  await page.waitForLoadState('networkidle').catch(() => {});
  await page.evaluate(async () => {
    if (document.fonts && document.fonts.ready) {
      await document.fonts.ready;
    }
    const imgs = Array.from(document.querySelectorAll('img'));
    await Promise.all(
      imgs.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((res) => {
          img.addEventListener('load', res, { once: true });
          img.addEventListener('error', res, { once: true });
          setTimeout(res, 4000);
        });
      })
    );
  });
  await page.waitForTimeout(1000);
}

await fs.mkdir(OUT_DIR, { recursive: true });
const browser = await chromium.launch();

try {
  // Desktop 1440x900
  const dCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const dPage = await dCtx.newPage();
  await dPage.goto(FLYNEST_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await waitForReady(dPage);

  const pageInfo = await dPage.evaluate(() => {
    const title = document.title;
    const h1 = document.querySelector('h1')?.textContent?.trim() || '';
    const links = Array.from(document.querySelectorAll('a[href]')).map((a) => ({
      text: (a.textContent || '').trim(),
      href: a.getAttribute('href'),
    }));
    const buttons = Array.from(document.querySelectorAll('button')).map((b) =>
      (b.textContent || '').trim()
    );
    return { title, h1, links: links.slice(0, 20), buttons: buttons.slice(0, 15) };
  });
  console.log('FlyNest page info:', JSON.stringify(pageInfo));

  const dBuf = await dPage.screenshot({ fullPage: false });
  await saveWebp(dBuf, path.join(OUT_DIR, 'desktop.webp'), 1440);
  await saveWebp(dBuf, path.join(OUT_DIR, 'thumbnail.webp'), null, { width: 960, height: 600 });

  const dFullBuf = await dPage.screenshot({ fullPage: true });
  await saveWebp(dFullBuf, path.join(OUT_DIR, 'desktop-full.webp'), 1440);

  // Check if there are scroll sections or clickable property cards / links
  const baseUrl = new URL(FLYNEST_URL);
  const subUrls = await dPage.evaluate((origin) => {
    const seen = new Set();
    const out = [];
    for (const a of document.querySelectorAll('a[href]')) {
      try {
        const u = new URL(a.href, origin);
        if (u.origin !== origin) continue;
        if (u.href === window.location.href || u.hash) continue;
        if (!seen.has(u.href)) {
          seen.add(u.href);
          out.push(u.href);
        }
      } catch {
        // ignore
      }
    }
    return out;
  }, baseUrl.origin);

  console.log('Discovered internal links:', subUrls);

  // Capture lower section of page if it's a single-page app or subpages if multi-page
  const scrollHeight = await dPage.evaluate(() => document.body.scrollHeight);
  if (scrollHeight > 1400) {
    await dPage.evaluate(() => window.scrollTo(0, 900));
    await dPage.waitForTimeout(500);
    const listBuf = await dPage.screenshot({ fullPage: false });
    await saveWebp(listBuf, path.join(OUT_DIR, 'property-listing.webp'), 1440);
  }

  // Try clicking a property/room card or navigating to a detail/booking view if present
  const clickableCard = dPage.locator('a, button').filter({ hasText: /book|view|detail|room|resort|explore/i }).first();
  if ((await clickableCard.count()) > 0) {
    try {
      await clickableCard.click({ timeout: 5000 });
      await waitForReady(dPage);
      const detailBuf = await dPage.screenshot({ fullPage: false });
      await saveWebp(detailBuf, path.join(OUT_DIR, 'property-details.webp'), 1440);
    } catch {
      // ignore if not interactive
    }
  }

  await dCtx.close();

  // Tablet 768x1024
  const tCtx = await browser.newContext({
    viewport: { width: 768, height: 1024 },
    deviceScaleFactor: 2,
  });
  const tPage = await tCtx.newPage();
  await tPage.goto(FLYNEST_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await waitForReady(tPage);
  const tBuf = await tPage.screenshot({ fullPage: false });
  await saveWebp(tBuf, path.join(OUT_DIR, 'tablet.webp'), 768);
  await tCtx.close();

  // Mobile 390x844
  const mCtx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 2,
  });
  const mPage = await mCtx.newPage();
  await mPage.goto(FLYNEST_URL, { waitUntil: 'domcontentloaded', timeout: 45000 });
  await waitForReady(mPage);
  const mBuf = await mPage.screenshot({ fullPage: false });
  await saveWebp(mBuf, path.join(OUT_DIR, 'mobile.webp'), 440);
  const mFullBuf = await mPage.screenshot({ fullPage: true });
  await saveWebp(mFullBuf, path.join(OUT_DIR, 'mobile-full.webp'), 440);
  await mCtx.close();

  console.log('FlyNest screenshots captured successfully');
} finally {
  await browser.close();
}
