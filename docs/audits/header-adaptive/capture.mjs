import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const label = process.argv[2] ?? 'baseline';
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5219';
const outDir = path.resolve('docs/audits/header-adaptive', label);

const viewports = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1366', width: 1366, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'fullhd-1920', width: 1920, height: 1080 },
  { name: 'ultrawide-2560', width: 2560, height: 1080 }
];

const routes = ['/', '/sobre', '/noticias', '/galeria', '/matriculas', '/apoiadores'];

const results = [];

async function metrics(page) {
  return page.evaluate(() => {
    const header = document.querySelector('.site-header');
    const crest = document.querySelector('.site-brand__crest');
    const rect = header?.getBoundingClientRect();
    const crestRect = crest?.getBoundingClientRect();
    const style = header ? getComputedStyle(header) : null;
    const supportsBackdrop =
      typeof CSS !== 'undefined' &&
      CSS.supports?.(
        '(backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))'
      );
    return {
      state: header?.getAttribute('data-state') ?? null,
      headerHeight: rect ? Math.round(rect.height * 100) / 100 : null,
      crestHeight: crestRect ? Math.round(crestRect.height * 100) / 100 : null,
      background: style?.backgroundColor ?? null,
      backdropFilter:
        style?.backdropFilter ?? style?.webkitBackdropFilter ?? null,
      boxShadow: style?.boxShadow ?? null,
      supportsBackdrop: Boolean(supportsBackdrop),
      overflowX:
        document.documentElement.scrollWidth > window.innerWidth + 1,
      lcp: window.__aceffMetrics?.lcp ?? null,
      cls: window.__aceffMetrics?.cls ?? null,
      scrollY: Math.round(window.scrollY)
    };
  });
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();

for (const viewport of viewports) {
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height }
  });
  const page = await context.newPage();
  const errors = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    window.__aceffMetrics = { lcp: null, cls: 0 };
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries())
          window.__aceffMetrics.lcp = entry.startTime;
      }).observe({ type: 'largest-contentful-paint', buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput)
            window.__aceffMetrics.cls += entry.value;
        }
      }).observe({ type: 'layout-shift', buffered: true });
    } catch {
      /* métricas indisponíveis */
    }
  });

  for (const route of routes) {
    const routeName = route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
    const fileBase = `${viewport.name}--${routeName}`;
    await page.goto(baseURL + route, { waitUntil: 'load' });
    await page.waitForTimeout(900);
    const top = await metrics(page);
    await page.locator('.site-header').screenshot({
      path: path.join(outDir, `${fileBase}--top.png`)
    });
    await page.screenshot({
      path: path.join(outDir, `${fileBase}--top-viewport.png`)
    });
    await page.evaluate(() => window.scrollTo(0, 420));
    await page.waitForTimeout(700);
    const compact = await metrics(page);
    await page.locator('.site-header').screenshot({
      path: path.join(outDir, `${fileBase}--compact.png`)
    });
    await page.screenshot({
      path: path.join(outDir, `${fileBase}--compact-viewport.png`)
    });
    results.push({ viewport: viewport.name, route, top, compact });
  }

  if (errors.length) {
    results.push({ viewport: viewport.name, consoleErrors: errors });
  }
  await context.close();
}

await browser.close();
await mkdir(outDir, { recursive: true });
await writeFile(
  path.join(outDir, 'metrics.json'),
  `${JSON.stringify(results, null, 2)}\n`
);
console.log(`Capturas e métricas salvas em ${outDir}`);
