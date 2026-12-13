const assert = require('node:assert/strict');
const { chromium } = require('@playwright/test');
const fs = require('node:fs');
const path = require('node:path');

const base = process.env.ACEFF_REVIEW_URL || 'http://127.0.0.3:5219';
const viewports = [[360, 800], [390, 844], [768, 1024], [1440, 900], [1920, 1080]];
const routes = ['/', '/sobre', '/formacao', '/galeria', '/apoiadores', '/matriculas',
  '/noticias', '/noticias/metodologia-iniciacao-ao-rendimento'];
const fallbacks = ['/pagina-inexistente', '/noticias/artigo-inexistente'];

(async () => {
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    await page.route('**/*', r => new URL(r.request().url()).origin === base ? r.continue() : r.abort());
    const xml = await (await page.request.get(base + '/sitemap.xml')).text();
    assert.deepEqual([...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m => new URL(m[1]).pathname), routes);

    const records = [];
    for (const [width, height] of [...viewports, [320, 800]]) {
      await page.setViewportSize({ width, height });
      for (const route of width === 320 ? ['/', '/formacao'] : [...routes, ...fallbacks]) {
        const expected = fallbacks.includes(route) ? 404 : 200;
        const result = await page.goto(base + route);
        assert.equal(result.status(), expected, route);
        await page.evaluate(() => document.fonts.ready);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
        assert.equal(overflow, 0, route + ' em ' + width);

        let axe;
        if (width === 390) {
          await page.addScriptTag({ path: process.argv[2] });
          axe = await page.evaluate(async () => {
            const result = await window.axe.run({
              runOnly: { type: 'tag', values: ['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa'] }
            });
            const info = item => ({ id: item.id, targets: item.nodes.map(n => n.target) });
            return { violations: result.violations.map(info), incomplete: result.incomplete.map(info) };
          });
          assert.deepEqual(axe.violations, [], route);
        }
        records.push({ route, width, height, status: result.status(), overflow, axe });
      }
    }
    fs.writeFileSync(path.join(__dirname, 'measurements/routes.json'), JSON.stringify(records, null, 2) + '\n');
  } finally {
    await browser.close();
  }
})().catch(err => { console.error(err); process.exitCode = 1; });
