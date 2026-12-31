/* global setTimeout, console, fetch */
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import path from 'node:path';

const ARTIFACT_DIR =
  'C:\\Users\\Police Society\\.gemini\\antigravity\\brain\\fe8a323e-abba-4882-b1e6-a9bca21fed4c';

const server = spawn('npm', ['run', 'preview', '--', '--host', '127.0.0.1', '--port', '4324'], {
  shell: true,
  stdio: 'ignore',
});

for (let i = 0; i < 30; i++) {
  try {
    const res = await fetch('http://127.0.0.1:4324/');
    if (res.ok) break;
  } catch {
    // wait for server
  }
  await new Promise((r) => setTimeout(r, 500));
}

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });

  await page.goto('http://127.0.0.1:4324/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(300);
  const stage0 = await page.getAttribute('[data-testid="connected-business-world"]', 'data-stage');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'audit-hero-stage0.png') });

  await page.waitForTimeout(2600);
  const stage1 = await page.getAttribute('[data-testid="connected-business-world"]', 'data-stage');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'audit-hero-stage1.png') });

  await page.waitForTimeout(2800);
  const stage2 = await page.getAttribute('[data-testid="connected-business-world"]', 'data-stage');
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'audit-hero-stage2.png') });

  await page.setViewportSize({ width: 1366, height: 768 });
  await page.goto('http://127.0.0.1:4324/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'audit-1366-hero.png') });

  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('http://127.0.0.1:4324/', { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'audit-375-mobile.png') });

  console.log(JSON.stringify({ stage0, stage1, stage2, consoleErrors }));
} finally {
  await browser.close();
  server.kill();
}
