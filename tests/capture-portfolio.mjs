/* global console, setTimeout, document, URL */
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs/promises';
import path from 'node:path';

const OUT_ROOT = path.resolve('public/images/portfolio');

const PROJECTS = [
  {
    key: 'fortune-nest',
    url: 'https://www.fortunenestresort.com',
  },
  {
    key: 'wdpcs',
    url: 'https://www.wdpcs.in',
  },
];

async function saveWebp(buffer, outPath, maxWidth = null) {
  let img = sharp(buffer);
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
    img = img.extract({
      left: 0,
      top: 0,
      width: meta.width,
      height: 16000,
    });
  }
  await img.webp({ quality: 84 }).toFile(outPath);
}

async function waitForPageReady(page) {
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
  await page.waitForTimeout(800);
}

const browser = await chromium.launch();

try {
  for (const proj of PROJECTS) {
    const dir = path.join(OUT_ROOT, proj.key);
    await fs.mkdir(dir, { recursive: true });
    console.log(`Capturing ${proj.key} from ${proj.url}...`);

    // 1. Desktop 1440x900 (2x)
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 2,
    });
    const dPage = await desktopCtx.newPage();
    await dPage.goto(proj.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForPageReady(dPage);

    const desktopBuf = await dPage.screenshot({ fullPage: false });
    await saveWebp(desktopBuf, path.join(dir, 'desktop.webp'), 1440);
    await saveWebp(desktopBuf, path.join(dir, 'thumbnail.webp'), 1200);

    const desktopFullBuf = await dPage.screenshot({ fullPage: true });
    await saveWebp(desktopFullBuf, path.join(dir, 'desktop-full.webp'), 1440);

    // Discover up to 2 internal subpages (rooms/gallery/services/about/contact)
    const baseOrigin = new URL(proj.url).origin;
    const links = await dPage.evaluate((origin) => {
      const anchors = Array.from(document.querySelectorAll('a[href]'));
      const seen = new Set();
      const out = [];
      for (const a of anchors) {
        try {
          const u = new URL(a.href, origin);
          if (u.origin !== origin) continue;
          if (u.pathname === '/' || u.hash) continue;
          if (/\.(pdf|jpg|png|webp|zip)$/i.test(u.pathname)) continue;
          const clean = u.origin + u.pathname;
          if (!seen.has(clean)) {
            seen.add(clean);
            out.push({ url: clean, text: (a.textContent || '').trim() });
          }
        } catch {
          // ignore
        }
      }
      return out;
    }, baseOrigin);

    const subpages = links.slice(0, 2);
    for (let i = 0; i < subpages.length; i++) {
      const sp = subpages[i];
      try {
        await dPage.goto(sp.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await waitForPageReady(dPage);
        const subBuf = await dPage.screenshot({ fullPage: false });
        await saveWebp(subBuf, path.join(dir, `gallery-0${i + 1}.webp`), 1440);
        console.log(`  Captured gallery-0${i + 1}.webp from ${sp.url}`);
      } catch (err) {
        console.log(`  Skipped subpage ${sp.url}: ${err.message}`);
      }
    }
    await desktopCtx.close();

    // 2. Tablet 768x1024 (2x)
    const tabletCtx = await browser.newContext({
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
    });
    const tPage = await tabletCtx.newPage();
    await tPage.goto(proj.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForPageReady(tPage);
    const tabletBuf = await tPage.screenshot({ fullPage: false });
    await saveWebp(tabletBuf, path.join(dir, 'tablet.webp'), 768);
    await tabletCtx.close();

    // 3. Mobile 390x844 (2x)
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
    });
    const mPage = await mobileCtx.newPage();
    await mPage.goto(proj.url, { waitUntil: 'domcontentloaded', timeout: 45000 });
    await waitForPageReady(mPage);
    const mobileBuf = await mPage.screenshot({ fullPage: false });
    await saveWebp(mobileBuf, path.join(dir, 'mobile.webp'), 440);
    const mobileFullBuf = await mPage.screenshot({ fullPage: true });
    await saveWebp(mobileFullBuf, path.join(dir, 'mobile-full.webp'), 440);
    await mobileCtx.close();

    console.log(`  Done ${proj.key}`);
  }
} finally {
  await browser.close();
}
