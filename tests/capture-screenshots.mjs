/* global setTimeout, console */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\Police Society\\.gemini\\antigravity\\brain\\fe8a323e-abba-4882-b1e6-a9bca21fed4c';

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4322'], {
  shell: true,
  stdio: 'ignore',
});

await new Promise((r) => setTimeout(r, 2500));

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'corp-1440-hero.png'),
    fullPage: false,
  });
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'corp-1440-full.png'),
    fullPage: true,
  });

  const viewports = [
    { name: 'corp-1920-hero.png', width: 1920, height: 1080 },
    { name: 'corp-1366-hero.png', width: 1366, height: 768 },
    { name: 'corp-1024-hero.png', width: 1024, height: 768 },
    { name: 'corp-768-tablet.png', width: 768, height: 1024 },
    { name: 'corp-390-mobile.png', width: 390, height: 844 },
    { name: 'corp-375-mobile.png', width: 375, height: 812 },
  ];

  for (const vp of viewports) {
    await page.setViewportSize({ width: vp.width, height: vp.height });
    await page.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
    await page.screenshot({
      path: path.join(ARTIFACT_DIR, vp.name),
      fullPage: false,
    });
  }

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
  await page.screenshot({
    path: path.join(ARTIFACT_DIR, 'corp-375-full.png'),
    fullPage: true,
  });

  console.log('Corporate screenshots captured successfully');
} finally {
  await browser.close();
  server.kill();
}
