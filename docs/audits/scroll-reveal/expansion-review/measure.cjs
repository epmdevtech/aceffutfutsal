const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const { chromium } = require('@playwright/test');
const { measure } = require('../capture-baseline.cjs');

const [base, candidate, output, ...selected] = process.argv.slice(2);
const defaultRoutes = [
  '/',
  '/sobre',
  '/formacao',
  '/galeria',
  '/noticias',
  '/noticias/metodologia-iniciacao-ao-rendimento',
  '/apoiadores',
  '/matriculas'
];
const routes = selected.length ? selected : defaultRoutes;
const pairs = Number(process.env.ACEFF_MEASURE_PAIRS ?? 1);

async function scrollAndNavigate(browser, origin) {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 }
  });
  await context.route('**/*', (route) =>
    new URL(route.request().url()).origin === origin
      ? route.continue()
      : route.abort()
  );
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await cdp.send('Performance.enable');
    await page.addInitScript(() => {
      window.entradas = { started: 0, peak: 0 };
      document.addEventListener('animationstart', (event) => {
        if (!event.animationName.startsWith('aceff-reveal-')) return;
        window.entradas.started++;
        window.entradas.peak = Math.max(
          window.entradas.peak,
          document.querySelectorAll('[data-reveal-state="entering"]').length
        );
      });
    });
    await page.goto(origin);
    await page.evaluate(() => document.fonts.ready);
    const scroll = await page.evaluate(async () => {
      const tasks = [];
      const observer = new PerformanceObserver((list) => {
        tasks.push(...list.getEntries().map(({ duration }) => duration));
      });
      observer.observe({ type: 'longtask' });
      const deltas = [];
      const max = document.documentElement.scrollHeight - innerHeight;
      let last = performance.now();
      for (let frame = 0; frame <= 90; frame++) {
        const time = await new Promise((resolve) =>
          requestAnimationFrame(resolve)
        );
        if (frame) deltas.push(time - last);
        last = time;
        window.scrollTo({ top: (max * frame) / 90, behavior: 'instant' });
      }
      await Promise.allSettled(
        document.getAnimations().map((animation) => animation.finished)
      );
      observer.disconnect();
      const ordered = deltas.slice().sort((a, b) => a - b);
      return {
        frames: deltas.length,
        medianMs: ordered[Math.floor(ordered.length / 2)],
        p95Ms: ordered[Math.floor(ordered.length * 0.95)],
        gapsOver50ms: ordered.filter((value) => value > 50).length,
        tasks,
        started: window.entradas.started,
        peakRunning: window.entradas.peak,
        remaining: document.querySelectorAll('[data-reveal-state]').length
      };
    });
    const cycles = [];
    for (let cycle = 1; cycle <= 6; cycle++) {
      for (const route of ['/galeria', '/noticias', '/sobre', '/']) {
        await page.evaluate(async (url) => {
          window.scrollTo({ top: 0, behavior: 'instant' });
          history.pushState({}, '', url);
          dispatchEvent(new PopStateEvent('popstate'));
          await new Promise((resolve) => {
            requestAnimationFrame(() => requestAnimationFrame(resolve));
          });
        }, route);
      }
      await cdp.send('HeapProfiler.collectGarbage');
      const { metrics } = await cdp.send('Performance.getMetrics');
      cycles.push({
        cycle,
        ...(await cdp.send('Memory.getDOMCounters')),
        heapBytes: metrics.find(({ name }) => name === 'JSHeapUsedSize').value
      });
    }
    return { scroll, cycles };
  } finally {
    await context.close();
  }
}

async function main() {
  assert(base && candidate && output && Number.isInteger(pairs) && pairs >= 1);
  const browser = await chromium.launch();
  const origins = { base, candidate };
  const evidence = {
    browser: browser.version(),
    origins,
    pairs,
    routes: {},
    scroll: {}
  };
  try {
    for (const route of routes) {
      evidence.routes[route] = {};
      for (const profile of ['mobile', 'desktop']) {
        const values = { base: [], candidate: [] };
        for (let lap = 0; lap < pairs; lap++) {
          const order = lap % 2 ? ['candidate', 'base'] : ['base', 'candidate'];
          for (const key of order) {
            values[key].push(
              await measure(
                browser,
                route,
                profile,
                origins[key],
                route === '/noticias' ? 2200 : 750
              )
            );
          }
        }
        evidence.routes[route][profile] = values;
      }
      console.log(
        route,
        Object.fromEntries(
          Object.entries(evidence.routes[route]).map(([profile, values]) => [
            profile,
            Object.values(values).map((runs) =>
              runs.map((sample) => sample.lcp?.ms)
            )
          ])
        )
      );
      await fs.writeFile(output, JSON.stringify(evidence, null, 2) + '\n');
    }
    if (!selected.length) {
      for (const key of ['base', 'candidate']) {
        evidence.scroll[key] = await scrollAndNavigate(browser, origins[key]);
      }
      await fs.writeFile(output, JSON.stringify(evidence, null, 2) + '\n');
    }
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
