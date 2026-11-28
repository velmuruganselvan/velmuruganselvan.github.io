import { chromium } from '/Users/velmuruganselvan/.gemini/antigravity/scratch/career-ops/node_modules/playwright/index.mjs';

async function capture() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1600 } });

  await page.goto('http://localhost:3005', { waitUntil: 'networkidle' });

  // Scroll to case studies section
  const caseStudiesSection = await page.$('#architecture');
  if (caseStudiesSection) {
    await caseStudiesSection.screenshot({
      path: '/Users/velmuruganselvan/.gemini/antigravity/scratch/portfolio/case-studies-preview.png'
    });
    console.log('Saved case-studies-preview.png successfully!');
  }

  // Also check heights of the two cards in row 1
  const cards = await page.$$('.grid.grid-cols-1.lg\\:grid-cols-2 > div');
  for (let i = 0; i < cards.length; i++) {
    const box = await cards[i].boundingBox();
    console.log(`Card ${i + 1} height: ${box?.height}px`);
  }

  await browser.close();
}

capture().catch(console.error);
