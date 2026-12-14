const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const { chromium, devices } = require('@playwright/test');
const base = process.env.ACEFF_HERO_URL || 'http://127.0.0.3:5219';
const target = process.argv[2];
const sizes = [[320,568], [390,844], [430,932], [768,1024], [1024,768], [1366,768], [1440,900], [1920,1080], [2560,1080]];
fs.mkdirSync(target, { recursive: true });

async function isolate(context) {
  await context.route('**/*', route =>
    new URL(route.request().url()).origin === base ? route.continue() : route.abort());
}

function getGeometry() {
  function box(selector) {
    const element = document.querySelector(selector);
    return Object.fromEntries(['x', 'y', 'width', 'height', 'bottom'].map(key => [
      key, Number(element.getBoundingClientRect()[key].toFixed(2))
    ]));
  }
  const image = document.querySelector('.hero__image');
  const title = document.querySelector('.hero__title');
  const panel = document.querySelector('.hero__panel');
  const paragraphs = document.querySelector('.hero__lead');
  const cta = document.querySelector('.hero__cta');
  return {
    header: box('header'), stage: box('.hero__stage'), panel: box('.hero__panel'),
    photo: box('.hero__media'), cta: box('.hero__cta'), strip: box('.hero-strip'),
    next: box('main > section:nth-of-type(2)'), layout: getComputedStyle(document.querySelector('.hero__stage')).display,
    height: innerHeight, viewport: innerWidth, documentWidth: document.documentElement.scrollWidth,
    titleStyle: [getComputedStyle(title).fontFamily, getComputedStyle(title).fontWeight],
    leadStyle: [getComputedStyle(paragraphs).fontFamily, getComputedStyle(paragraphs).fontWeight],
    colors: [getComputedStyle(panel).backgroundColor, getComputedStyle(cta).backgroundColor],
    ctaHref: cta.getAttribute('href'), h1Count: document.querySelectorAll('h1').length,
    image: { src: new URL(image.currentSrc).pathname, naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight, fit: getComputedStyle(image).objectFit,
      position: getComputedStyle(image).objectPosition, alt: image.alt }
  };
}

async function performanceRun(browser, profile) {
  const context = await browser.newContext(profile.options);
  try {
    await isolate(context);
    const page = await context.newPage();
    const session = await context.newCDPSession(page);
    await session.send('Network.enable');
    await session.send('Network.setCacheDisabled', { cacheDisabled: true });
    if (profile.emulate) {
      await session.send('Emulation.setCPUThrottlingRate', { rate: 4 });
      await session.send('Network.emulateNetworkConditions', {
        offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750
      });
    }
    await page.addInitScript(() => {
      window.heroMeasurements = { lcp: [], shifts: [] };
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          window.heroMeasurements.lcp.push({
            ms: entry.startTime, url: entry.url, target: entry.element?.tagName
          });
        }
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver(list => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.heroMeasurements.shifts.push([entry.startTime, entry.value]);
        }
      }).observe({ type: 'layout-shift', buffered: true });
    });
    assert.equal((await page.goto(base)).status(), 200);
    await page.locator('.hero__image').evaluate(image => image.decode());
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(650);
    return await page.evaluate(() => {
      const resources = [...performance.getEntriesByType('navigation'), ...performance.getEntriesByType('resource')]
        .filter(entry => new URL(entry.name).origin === location.origin);
      let first = 0, last = 0, score = 0, cls = 0;
      for (const [time, value] of window.heroMeasurements.shifts) {
        if (score === 0 || time - first >= 5000 || time - last >= 1000) {
          first = time;
          score = 0;
        }
        last = time;
        score += value;
        cls = Math.max(cls, score);
      }
      return {
        lcp: window.heroMeasurements.lcp.at(-1), cls, requests: resources.length,
        bytes: resources.reduce((total, entry) => total + entry.transferSize, 0),
        javascript: resources.filter(entry => /\.js$/.test(new URL(entry.name).pathname))
          .map(entry => ({ path: new URL(entry.name).pathname, bytes: entry.transferSize })),
        photo: new URL(document.querySelector('.hero__image').currentSrc).pathname
      };
    });
  } finally {
    await context.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  try {
    const geometry = [];
    for (const [width, height] of sizes) {
      const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
      try {
        await isolate(context);
        const page = await context.newPage();
        assert.equal((await page.goto(base)).status(), 200);
        await page.locator('.hero__image').evaluate(image => image.decode());
        await page.evaluate(() => document.fonts.ready);
        const data = await page.evaluate(getGeometry);
        geometry.push(data);
        await page.screenshot({ path: path.join(target, `${width}x${height}-dobra.png`), animations: 'disabled' });
        await page.locator('#hero').screenshot({ path: path.join(target, `${width}x${height}-hero.png`), animations: 'disabled' });
      } finally {
        await context.close();
      }
    }
    fs.writeFileSync(path.join(target, 'geometria.json'), JSON.stringify({ browser: browser.version(), base, geometry }, null, 2) + '\n');
    const profiles = [
      { name: 'móvel', options: { ...devices['Pixel 5'], viewport: { width: 412, height: 823 }, deviceScaleFactor: 1.75 }, emulate: true },
      { name: 'desktop', options: { viewport: { width: 1440, height: 900 } }, emulate: false }
    ];
    const performance = {};
    for (const profile of profiles) {
      performance[profile.name] = [];
      for (let attempt = 0; attempt < 5; attempt++) {
        performance[profile.name].push(await performanceRun(browser, profile));
      }
    }
    fs.writeFileSync(path.join(target, 'desempenho.json'), JSON.stringify({ browser: browser.version(), base, performance }, null, 2) + '\n');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
