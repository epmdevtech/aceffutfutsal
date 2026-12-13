const { chromium } = require('@playwright/test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'aceff-zoom-'));
  const extension = path.join(dir, 'extension');
  fs.mkdirSync(extension);
  fs.writeFileSync(path.join(extension, 'manifest.json'), JSON.stringify({
    name: 'Aceffut local zoom test', version: '1.0', manifest_version: 3,
    permissions: ['tabs'], background: { service_worker: 'worker.js' }
  }));
  fs.writeFileSync(path.join(extension, 'worker.js'), 'chrome.runtime.onInstalled.addListener(() => {});');

  const browser = await chromium.launchPersistentContext(path.join(dir, 'profile'), {
    channel: 'chromium', viewport: null, reducedMotion: 'reduce',
    args: ['--window-size=1280,1024', '--disable-extensions-except=' + extension,
      '--load-extension=' + extension]
  });
  try {
    const worker = browser.serviceWorkers()[0] || await browser.waitForEvent('serviceworker');
    const page = browser.pages()[0];
    await page.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.3:5219'
      ? route.continue() : route.abort());
    const records = [];
    for (const [route, selector] of [['/', '.hero__cta'], ['/formacao', '.aceff-methodology__training a']]) {
      await page.goto('http://127.0.0.3:5219' + route);
      for (const factor of [2, 4]) {
        const zoom = await worker.evaluate(async ({ url, factor }) => {
          const [tab] = await chrome.tabs.query({ url: url + '*' });
          await chrome.tabs.setZoom(tab.id, factor);
          return chrome.tabs.getZoom(tab.id);
        }, { url: page.url(), factor });
        assert.ok(Math.abs(zoom - factor) < 1e-8);
        const control = page.locator(selector);
        await page.reload();
        for (let step = 0; step < 25; step++) {
          await page.keyboard.press('Tab');
          if (await control.evaluate(e => e === document.activeElement)) break;
        }
        assert.ok(await control.evaluate(e => e === document.activeElement));
        const layout = await control.evaluate(e => {
          const rect = e.getBoundingClientRect();
          const banner = document.querySelector('.site-header').getBoundingClientRect();
          return {
            innerWidth, innerHeight,
            scrollWidth: document.documentElement.scrollWidth,
            focusVisible: e.matches(':focus-visible'),
            control: { top: rect.top, bottom: rect.bottom },
            headerBottom: banner.bottom
          };
        });
        assert.equal(layout.scrollWidth, layout.innerWidth, route + ' zoom ' + factor);
        assert.ok(layout.focusVisible);
        assert.ok(layout.control.bottom > layout.headerBottom && layout.control.top < layout.innerHeight, JSON.stringify({ route, factor, ...layout }));
        records.push({ route, factor, zoom, ...layout });
      }
    }
    fs.writeFileSync(path.join(__dirname, 'measurements/zoom.json'), JSON.stringify(records, null, 2) + '\n');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
