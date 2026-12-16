import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';

const label = process.argv[2] ?? 'baseline';
const baseURL = process.env.BASE_URL ?? 'http://127.0.0.1:5219';
const samples = Number(process.env.ACEFF_AUDIT_SAMPLES ?? 3);
const outDir = path.resolve('docs/audits/footer-editorial', label);

if (!Number.isSafeInteger(samples) || samples < 1) {
  throw new Error('ACEFF_AUDIT_SAMPLES deve ser um inteiro positivo.');
}

const viewports = [
  { name: 'mobile-320', width: 320, height: 568 },
  { name: 'mobile-390', width: 390, height: 844 },
  { name: 'tablet-768', width: 768, height: 1024 },
  { name: 'desktop-1366', width: 1366, height: 768 },
  { name: 'desktop-1440', width: 1440, height: 900 },
  { name: 'fullhd-1920', width: 1920, height: 1080 },
  { name: 'ultrawide-2560', width: 2560, height: 1080 }
];

const routes = ['/'];

async function collect(page) {
  return page.evaluate(() => {
    const footer = document.querySelector('footer.site-footer, footer');
    if (!footer) return null;
    const rect = footer.getBoundingClientRect();
    const style = getComputedStyle(footer);
    const nav = footer.querySelector('.site-footer__nav-groups');
    const columns = footer.querySelectorAll(
      '.site-footer__identity, .site-footer__navigation, .site-footer__contacts'
    );
    const back = document.querySelector('.back-to-top');
    const backRect = back?.getBoundingClientRect();
    const backStyle = back ? getComputedStyle(back) : null;
    const interactive = [
      ...footer.querySelectorAll('a, button, address, h2, p')
    ].map((element) => {
      const r = element.getBoundingClientRect();
      return {
        tag: element.tagName.toLowerCase(),
        text: (element.textContent ?? '').trim().slice(0, 60),
        left: Math.round(r.left),
        top: Math.round(r.top),
        right: Math.round(r.right),
        bottom: Math.round(r.bottom)
      };
    });
    const backVisible =
      back &&
      backStyle &&
      backStyle.visibility !== 'hidden' &&
      backStyle.display !== 'none' &&
      backRect &&
      backRect.width > 0;
    const overlaps = backVisible
      ? interactive.filter(
          (item) =>
            backRect.left < item.right &&
            backRect.right > item.left &&
            backRect.top < item.bottom &&
            backRect.bottom > item.top
        )
      : [];
    const visibleColumns = [...columns].filter(
      (element) => getComputedStyle(element).display !== 'none'
    ).length;
    return {
      footerHeight: Math.round(rect.height),
      footerBackground: style.backgroundColor,
      footerColor: style.color,
      footerTop: Math.round(rect.top),
      footerBottom: Math.round(rect.bottom),
      navColumns: nav ? getComputedStyle(nav).gridTemplateColumns : null,
      visibleColumns,
      backToTop: backRect
        ? {
            x: Math.round(backRect.x),
            y: Math.round(backRect.y),
            width: Math.round(backRect.width),
            height: Math.round(backRect.height),
            background: backStyle?.backgroundColor,
            color: backStyle?.color,
            border: backStyle?.borderColor,
            visible: Boolean(backVisible)
          }
        : null,
      backToTopOverlaps: overlaps,
      overflowX: document.documentElement.scrollWidth > innerWidth + 1,
      cls: window.__aceffMetrics?.cls ?? null
    };
  });
}

await mkdir(outDir, { recursive: true });
const browser = await chromium.launch();
const results = [];

for (const viewport of viewports) {
  for (let sample = 1; sample <= samples; sample++) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height }
    });
    const page = await context.newPage();
    const errors = [];
    let requests = 0;
    page.on('request', () => {
      requests++;
    });
    page.on('console', (message) => {
      if (message.type() === 'error') errors.push(message.text());
    });
    page.on('pageerror', (error) => errors.push(error.message));
    await page.addInitScript(() => {
      window.__aceffMetrics = { lcp: null, cls: 0 };
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__aceffMetrics.lcp = {
              ms: entry.startTime,
              element: entry.element?.tagName ?? null,
              url: entry.url ? new URL(entry.url).pathname : null
            };
          }
        }).observe({ type: 'largest-contentful-paint', buffered: true });
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (!entry.hadRecentInput) window.__aceffMetrics.cls += entry.value;
          }
        }).observe({ type: 'layout-shift', buffered: true });
      } catch {
        /* métricas indisponíveis */
      }
    });

    for (const route of routes) {
      const routeName =
        route === '/' ? 'home' : route.slice(1).replaceAll('/', '-');
      const fileBase = `${viewport.name}--${routeName}`;
      await page.goto(baseURL + route, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(1500);
      const opening = await page.evaluate(() => ({ ...window.__aceffMetrics }));
      const requestsAtOpening = requests;
      await page.evaluate(() =>
        window.scrollTo(0, document.documentElement.scrollHeight)
      );
      await page.waitForTimeout(700);
      const metrics = await collect(page);
      if (sample === samples) {
        await page.screenshot({
          path: path.join(outDir, `${fileBase}--bottom-viewport.png`)
        });
        await page
          .locator('footer')
          .first()
          .screenshot({
            path: path.join(outDir, `${fileBase}--footer.png`),
            style: 'header, .skip-link { display: none !important; }'
          });
      }
      results.push({
        viewport: viewport.name,
        route,
        sample,
        opening,
        requestsAtOpening,
        requestsAfterScroll: requests,
        metrics
      });
    }

    if (errors.length) {
      results.push({ viewport: viewport.name, consoleErrors: errors });
    }
    await context.close();
  }
}

await browser.close();
await writeFile(
  path.join(outDir, 'metrics.json'),
  `${JSON.stringify(results, null, 2)}\n`
);
console.log(`Capturas e métricas salvas em ${outDir}`);
