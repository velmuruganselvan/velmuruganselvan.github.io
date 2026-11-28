import { chromium } from '/Users/velmuruganselvan/.gemini/antigravity/scratch/career-ops/node_modules/playwright/index.mjs';

async function testPortfolio() {
  console.log('[DevTools Audit] Launching headless browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1440, height: 900 }
  });
  const page = await context.newPage();

  const errors = [];
  page.on('pageerror', err => errors.push(err.message));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  console.log('[DevTools Audit] Navigating to http://localhost:3005...');
  const startTime = Date.now();
  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });
  const loadDuration = Date.now() - startTime;
  console.log(`[DevTools Audit] Portfolio loaded in ${loadDuration}ms`);

  const title = await page.title();
  console.log(`[DevTools Audit] Page Title: "${title}"`);

  // Verify key headings exist
  const heroText = await page.textContent('h1');
  console.log(`[DevTools Audit] Hero Headline: "${heroText.trim()}"`);

  // Capture screenshot of hero & case studies
  const previewPath = '/Users/velmuruganselvan/.gemini/antigravity/scratch/portfolio/portfolio-preview.png';
  await page.screenshot({ path: previewPath, fullPage: false });
  console.log(`[DevTools Audit] Saved preview screenshot to ${previewPath}`);

  // Test opening Resume Modal
  console.log('[DevTools Audit] Testing Resume Modal interaction...');
  const resumeBtn = await page.$('button:has-text("Resume / CV")');
  if (resumeBtn) {
    await resumeBtn.click();
    await page.waitForTimeout(500);
    const modalTitle = await page.textContent('h3:has-text("Curriculum Vitae")');
    console.log(`[DevTools Audit] Resume Modal Opened: "${modalTitle?.trim()}"`);
  }

  if (errors.length > 0) {
    console.warn('[DevTools Audit] Console errors detected:', errors);
  } else {
    console.log('[DevTools Audit] Clean browser session: 0 console errors detected!');
  }

  await browser.close();
  console.log('[DevTools Audit] Verification complete.');
}

testPortfolio().catch(err => {
  console.error('[DevTools Audit] Test failed:', err);
  process.exit(1);
});
