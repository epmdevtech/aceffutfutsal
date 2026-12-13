const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const candidate = 'http://127.0.0.3:5219';
const eligible = 'http://127.0.0.4:5219';

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.route('**/*', r => [candidate, eligible].includes(new URL(r.request().url()).origin)
      ? r.continue() : r.abort());

    const tokenChecks = [];
    for (const [origin, route, selector] of [
      [candidate, '/sobre', '.aceff-about__lead'],
      [candidate, '/matriculas', '.aceff-location__lead'],
      [eligible, '/equipe', '.team-section__lead']
    ]) {
      assert.ok((await page.goto(origin + route)).ok());
      const color = await page.locator(selector).first().evaluate(e => getComputedStyle(e).color);
      assert.equal(color, 'rgb(81, 71, 68)', route);
      tokenChecks.push({ route, selector, color });
    }

    const widths = [];
    for (const width of [360, 390, 767, 768, 1023, 1024, 1440, 1920]) {
      await page.setViewportSize({ width, height: 1024 });
      await page.goto(candidate);
      const photo = page.locator('.hero__media img');
      const loaded = await photo.evaluate(async e => {
        await e.decode();
        return { resource: new URL(e.currentSrc).pathname, naturalWidth: e.naturalWidth };
      });
      const media = await page.locator('.hero__media').boundingBox();
      const cta = await page.locator('.hero__cta').boundingBox();
      widths.push({ width, media, cta, ...loaded });
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(candidate + '/formacao');
    const tabs = page.getByRole('tablist');
    assert.equal(await tabs.getByRole('tab').count(), 6);
    const tree = await tabs.ariaSnapshot();
    const panel = await page.getByRole('tabpanel').ariaSnapshot();
    assert.match(tree, /tab .*SUB-11.*selected/);
    assert.match(panel, /heading .*SUB-11/);
    assert.match(panel, /Consultar vagas para SUB-11/);
    fs.writeFileSync(path.join(__dirname, 'measurements/detail.json'),
      JSON.stringify({ tokenChecks, widths, accessibilityTree: { tabs: tree, panel } }, null, 2) + '\n');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
