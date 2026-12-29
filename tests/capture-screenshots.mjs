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
  // Desktop 1440x900
  const desktopPage = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await desktopPage.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
  await desktopPage.screenshot({
    path: path.join(ARTIFACT_DIR, 'desktop-1440-hero.png'),
    fullPage: false,
  });
  await desktopPage.screenshot({
    path: path.join(ARTIFACT_DIR, 'desktop-1440-full.png'),
    fullPage: true,
  });

  // Laptop 1366x768
  await desktopPage.setViewportSize({ width: 1366, height: 768 });
  await desktopPage.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
  await desktopPage.screenshot({
    path: path.join(ARTIFACT_DIR, 'laptop-1366-hero.png'),
    fullPage: false,
  });

  // Mobile 375x812
  const mobilePage = await browser.newPage({ viewport: { width: 375, height: 812 } });
  await mobilePage.goto('http://127.0.0.1:4322/', { waitUntil: 'networkidle' });
  await mobilePage.screenshot({
    path: path.join(ARTIFACT_DIR, 'mobile-375-hero.png'),
    fullPage: false,
  });
  await mobilePage.screenshot({
    path: path.join(ARTIFACT_DIR, 'mobile-375-full.png'),
    fullPage: true,
  });

  console.log('Screenshots captured successfully');
} finally {
  await browser.close();
  server.kill();
}
