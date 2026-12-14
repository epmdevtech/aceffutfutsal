const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { chromium, devices, expect } = require('@playwright/test');
const { measure } = require('../capture-baseline.cjs');

const [base, candidate, output] = process.argv.slice(2);
assert.ok(
  base && candidate && output,
  'Use: node compare-pilot.cjs BASE CANDIDATO SAIDA'
);
const sizes = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080]
];

async function isolate(context, origin) {
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort()
  );
}

async function routesFor(browser) {
  const context = await browser.newContext();
  try {
    const sitemap = await context.request.get(candidate + '/sitemap.xml');
    assert.ok(sitemap.ok());
    return [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      ([, url]) => new URL(url).pathname
    );
  } finally {
    await context.close();
  }
}

async function verifyLayout(browser, routes) {
  const results = [];
  for (const [width, height] of sizes) {
    const context = await browser.newContext({ viewport: { width, height } });
    await isolate(context, candidate);
    try {
      for (const route of routes) {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', (error) => errors.push(error.message));
        page.on('response', (response) => {
          if (
            response.url().startsWith(candidate) &&
            response.status() >= 400
          ) {
            errors.push(
              response.status() + ' ' + new URL(response.url()).pathname
            );
          }
        });
        page.on('requestfailed', (request) => {
          const failure = request.failure()?.errorText;
          if (
            request.url().startsWith(candidate) &&
            failure !== 'net::ERR_ABORTED'
          ) {
            errors.push(failure + ' ' + new URL(request.url()).pathname);
          }
        });
        const response = await page.goto(candidate + route);
        await page.evaluate(() => document.fonts.ready);
        await page.evaluate(
          () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
        );
        const result = await page.evaluate(() => ({
          width: innerWidth,
          documentWidth: document.documentElement.scrollWidth,
          headings: document.querySelectorAll('main h1').length,
          preparedInViewport: [...document.querySelectorAll('[data-reveal-state="prepared"]')].filter(
            (target) => target.getBoundingClientRect().top < innerHeight
          ).length
        }));
        results.push({
          route,
          status: response.status(),
          ...result,
          height,
          errors
        });
        await page.close();
      }
    } finally {
      await context.close();
    }
  }
  return results;
}

async function capturePilot(browser) {
  const result = [];
  for (const [width, height] of [
    [390, 844],
    [1440, 900],
    [844, 390],
    [2560, 1080]
  ]) {
    const context = await browser.newContext({ viewport: { width, height } });
    await isolate(context, candidate);
    try {
      const page = await context.newPage();
      await page.goto(candidate);
      await page.evaluate(() => document.fonts.ready);
      const label = width + 'x' + height;
      const metrics = await page.evaluate(() => ({
        width: innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        ctaBottom: Math.round(
          document.querySelector('.hero__cta').getBoundingClientRect().bottom
        )
      }));
      result.push({ label, ...metrics });
      if (width !== 390 && width !== 1440) continue;
      const intro = page.locator('[data-reveal="fade-up"]');
      await expect(intro).toHaveAttribute('data-reveal-state', 'prepared');
      await page.evaluate(() => {
        const section = document.querySelector(
          'section[aria-labelledby="home-institutional-title"]'
        );
        window.scrollTo({
          top: section.getBoundingClientRect().top + scrollY - 110,
          behavior: 'instant'
        });
      });
      await expect(intro).toHaveAttribute('data-reveal-state', 'entering');
      await page.evaluate(() => {
        const scope = document.querySelector(
          'section[aria-labelledby="home-institutional-title"]'
        );
        for (const animation of scope.getAnimations({ subtree: true })) {
          animation.pause();
          animation.currentTime = 100;
        }
      });
      await page.screenshot({
        path: path.join(output, label + '-entrada.png')
      });
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await expect(intro).not.toHaveAttribute('data-reveal-state');
      await page.screenshot({
        path: path.join(output, label + '-repouso.png')
      });
    } finally {
      await context.close();
    }
  }
  return result;
}

async function recordPilot(browser) {
  const dir = await fs.mkdtemp(path.join(os.tmpdir(), 'aceffut-reveal-video-'));
  const size = { width: 1440, height: 900 };
  const context = await browser.newContext({
    viewport: size,
    recordVideo: { dir, size }
  });
  await isolate(context, candidate);
  const page = await context.newPage();
  try {
    await page.goto(candidate);
    await expect(page.locator('.hero__cta')).toBeVisible();
    const introduction = page.locator('[data-reveal="fade-up"]');
    await expect(introduction).toHaveAttribute('data-reveal-state', 'prepared');
    await expect(page.locator('[data-reveal="line"]')).not.toHaveAttribute(
      'data-reveal-state'
    );
    await page
      .locator('section[aria-labelledby="home-institutional-title"]')
      .scrollIntoViewIfNeeded();
    await expect(introduction).not.toHaveAttribute('data-reveal-state');
    await expect(page.locator('[data-reveal="image-mask"]')).toHaveCSS(
      'clip-path',
      'none'
    );
    await page
      .locator('section[aria-labelledby="home-locations-title"]')
      .scrollIntoViewIfNeeded();
    await expect(
      page.locator('[data-reveal-item][data-reveal-state]')
    ).toHaveCount(0);
    await expect(
      page.getByRole('link', { name: 'Saiba como se matricular' })
    ).toBeInViewport();
  } finally {
    await context.close();
  }
  await page.video().saveAs(path.join(output, 'piloto-desktop.webm'));
}

async function scrollAndNavigate(browser, origin) {
  const context = await browser.newContext({
    ...devices['Pixel 5'],
    viewport: { width: 412, height: 823 },
    deviceScaleFactor: 1.75
  });
  await isolate(context, origin);
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Performance.enable');
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const scroll = await page.evaluate(async () => {
      const tasks = [];
      const observer = new PerformanceObserver((list) =>
        tasks.push(...list.getEntries().map(({ duration }) => duration))
      );
      observer.observe({ type: 'longtask' });
      const deltas = [];
      const max = document.documentElement.scrollHeight - innerHeight;
      let last = performance.now();
      for (let frame = 0; frame <= 90; frame += 1) {
        const time = await new Promise((resolve) =>
          requestAnimationFrame(resolve)
        );
        if (frame) deltas.push(time - last);
        last = time;
        window.scrollTo({ top: (max * frame) / 90, behavior: 'instant' });
      }
      const ordered = deltas.slice().sort((a, b) => a - b);
      observer.disconnect();
      return {
        frames: deltas.length,
        medianMs: ordered[Math.floor(ordered.length / 2)],
        p95Ms: ordered[Math.floor(ordered.length * 0.95)],
        over50Ms: ordered.filter((v) => v > 50).length,
        longTasks: tasks
      };
    });

    const samples = [];
    for (let count = 1; count <= 6; count += 1) {
      for (const [url, heading] of [
        ['/', /competição/i],
        ['/sobre', /Sobre a Aceffut/i]
      ]) {
        await page.evaluate((url) => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          history.pushState({}, '', url);
          dispatchEvent(new PopStateEvent('popstate'));
        }, url);
        await expect(page.locator('main h1')).toHaveText(heading);
        await page.evaluate(
          () =>
            new Promise((resolve) =>
              requestAnimationFrame(() => requestAnimationFrame(resolve))
            )
        );
      }
      await cdp.send('HeapProfiler.collectGarbage');
      const counters = await cdp.send('Memory.getDOMCounters');
      const { metrics } = await cdp.send('Performance.getMetrics');
      samples.push({
        cycle: count,
        ...counters,
        heapBytes: metrics.find(({ name }) => name === 'JSHeapUsedSize').value,
        prepared: await page.locator('[data-reveal-state]').count()
      });
    }
    return { scroll, samples };
  } finally {
    await context.close();
  }
}

async function measurePairs(browser) {
  const paired = {};
  for (const route of ['/', '/matriculas', '/noticias']) {
    paired[route] = {};
    for (const type of ['mobile', 'desktop']) {
      const data = (paired[route][type] = { base: [], candidate: [] });
      for (let sample = 0; sample < 3; sample += 1) {
        const order =
          sample % 2 ? ['candidate', 'base'] : ['base', 'candidate'];
        for (const label of order) {
          data[label].push(
            await measure(
              browser,
              route,
              type,
              label === 'base' ? base : candidate
            )
          );
        }
      }
      console.log('Carga pareada:', type, route);
    }
  }
  return paired;
}

async function main() {
  await fs.mkdir(output, { recursive: true });
  const browser = await chromium.launch();
  try {
    const routes = await routesFor(browser);
    const layout = await verifyLayout(browser, routes);
    const pilot = await capturePilot(browser);
    await fs.writeFile(
      path.join(output, 'viewports.json'),
      JSON.stringify({ routes, layout, pilot }, null, 2) + '\n'
    );
    assert.ok(
      layout.every(
        (row) =>
          row.status === 200 &&
          row.width === row.documentWidth &&
          row.headings === 1 &&
          row.preparedInViewport === 0 &&
          !row.errors.length
      )
    );
    assert.ok(pilot.every((row) => row.width === row.documentWidth));
    console.log('Matriz pública verificada:', layout.length);
    const load = await measurePairs(browser);
    const interaction = {
      base: await scrollAndNavigate(browser, base),
      candidate: await scrollAndNavigate(browser, candidate)
    };
    await fs.writeFile(
      path.join(output, 'desempenho.json'),
      JSON.stringify(
        {
          browser: browser.version(),
          base,
          candidate,
          load,
          interaction
        },
        null,
        2
      ) + '\n'
    );
    await recordPilot(browser);
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
