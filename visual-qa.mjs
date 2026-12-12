import { chromium } from 'playwright';

(async () => {
  const browser = await chromium.launch({ headless: true });
  for (const [name, viewport] of [['desktop', { width: 1440, height: 900 }], ['mobile', { width: 390, height: 844 }]]) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `docs/qa-hero-${name}.png` });
    if (name === 'desktop') {
      await page.evaluate(() => window.scrollTo(0, (document.querySelector('#hero-top').getBoundingClientRect().height - innerHeight) * 0.44));
      await page.waitForTimeout(1100);
      await page.screenshot({ path: 'docs/qa-hero-material-transition.png' });
      console.log('hero material opacity', await page.locator('[data-hero-material]').evaluate(el => getComputedStyle(el).opacity));
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(400);
    }
    await page.screenshot({ path: `docs/qa-${name}.png`, fullPage: true });
    await page.locator('#research-atlas').scrollIntoViewIfNeeded();
    await page.waitForTimeout(1200);
    await page.screenshot({ path: `docs/qa-atlas-${name}.png` });
    const result = await page.evaluate(() => ({
      horizontalOverflow: document.documentElement.scrollWidth > innerWidth,
      atlasCanvas: document.querySelectorAll('#research-atlas canvas').length,
      heroCanvas: document.querySelectorAll('#hero-top canvas').length,
      sections: document.querySelectorAll('main > section').length,
    }));
    await page.locator('#research-atlas button:visible').first().click();
    const panelOpened = await page.getByRole('dialog', { name: /research details/ }).isVisible();
    await page.keyboard.press('Escape');
    const panelClosed = await page.getByRole('dialog', { name: /research details/ }).count() === 0;
    if (name === 'desktop') {
      for (const id of ['manifesto-destination', 'laboratories', 'research-applications', 'education', 'research-journal']) {
        await page.locator(`#${id}`).scrollIntoViewIfNeeded();
        await page.waitForTimeout(600);
        await page.screenshot({ path: `docs/qa-${id}.png` });
      }
    }
    console.log(name, JSON.stringify({ ...result, panelOpened, panelClosed, errors }));
    await page.close();
  }
  const reduced = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  await reduced.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  console.log('reduced motion', JSON.stringify(await reduced.evaluate(() => ({
    atlasCanvas: document.querySelectorAll('#research-atlas canvas').length,
    heroCanvas: document.querySelectorAll('#hero-top canvas').length,
  }))));
  await reduced.close();
  await browser.close();
})().catch(error => { console.error(error); process.exit(1); });
