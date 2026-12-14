const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium, expect } = require('@playwright/test');

const [origin, output, mode = 'publico', baseline] = process.argv.slice(2);
const state = 'data-reveal-state';
const targets = '[data-reveal], [data-reveal-item]';
const viewports = [
  [320, 568],
  [390, 844],
  [768, 1024],
  [1024, 768],
  [1440, 900],
  [1920, 1080]
];
const article = '/noticias/metodologia-iniciacao-ao-rendimento';
const publicRoutes = [
  '/',
  '/sobre',
  '/formacao',
  '/galeria',
  '/noticias',
  article,
  '/apoiadores',
  '/matriculas'
];
const previewRoutes = [
  '/equipe',
  '/conquistas',
  '/atletas-revelados',
  '/projetos-sociais',
  '/transparencia',
  '/noticias/resultados-sub-12-sub-13-estadual-nfp-2025',
  '/noticias/sub-10-terceiro-lugar-copa-nfp-2026'
];
const sampleSelectors = {
  '/': '#home-editorial-title, #galeria-title, #home-sponsors-title',
  '/galeria': 'img[data-reveal="scale"]',
  '/apoiadores': '#patrocinio > [data-reveal]',
  '/equipe': '#equipe > [aria-hidden][data-reveal]',
  '/noticias': '#press-title',
  '/matriculas': '#faq-title'
};

async function nextFrames(page) {
  await page.evaluate(
    () =>
      new Promise((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(resolve));
      })
  );
}

async function isolate(context, ...addresses) {
  await context.route('**/*', (route) =>
    addresses.includes(new URL(route.request().url()).origin)
      ? route.continue()
      : route.abort()
  );
}

async function load(page, route, address = origin) {
  const response = await page.goto(address + route);
  assert.equal(response.status(), 200, route);
  if (route === '/noticias') {
    await expect(
      page.getByRole('searchbox', { name: 'Pesquisar notícias' })
    ).toBeAttached();
    await page.waitForFunction(() => {
      const cover = document.querySelector('main article img');
      return cover?.complete && cover.naturalWidth > 0;
    });
  }
  await page.evaluate(() => document.fonts.ready);
  await nextFrames(page);
}

async function layout(page) {
  return page.evaluate(() => {
    const drawables = [
      ...document.querySelectorAll(
        'main h1, main img, main a[href], main button, main input, main select, main textarea, main summary'
      )
    ];
    const firstFold = drawables.filter((node) => {
      const rect = node.getBoundingClientRect();
      return (
        rect.top < innerHeight && rect.bottom > 0 && rect.width && rect.height
      );
    });
    const hidden = firstFold.filter((node) => {
      for (
        let parent = node;
        parent && parent.matches('main, main *');
        parent = parent.parentElement
      ) {
        const { opacity, visibility } = getComputedStyle(parent);
        if (Number(opacity) === 0 || visibility === 'hidden') return true;
      }
      return false;
    });
    const title = document.querySelector('main h1');
    const hero = document.querySelector(
      '.hero__image, main img[fetchpriority="high"]'
    );
    return {
      width: innerWidth,
      height: innerHeight,
      documentWidth: document.documentElement.scrollWidth,
      h1: title?.textContent.trim(),
      firstFoldElements: firstFold.length,
      hiddenFirstFold: hidden.map(
        (node) =>
          node.tagName +
          ' ' +
          (node.id ||
            node.getAttribute('src') ||
            node.textContent.trim().slice(0, 55))
      ),
      priority: hero && {
        src: hero.getAttribute('src'),
        fetch: hero.getAttribute('fetchpriority'),
        opacity: getComputedStyle(hero).opacity
      },
      robots: document.querySelector('meta[name="robots"]')?.content,
      preparedInside: [
        ...document.querySelectorAll('[data-reveal-state="prepared"]')
      ]
        .filter((node) => node.getBoundingClientRect().top < innerHeight)
        .map(
          (node) => node.id || node.getAttribute('data-reveal') || node.tagName
        )
    };
  });
}

async function capture(page, route, width, height, dir) {
  const scoped = sampleSelectors[route] || targets;
  const selector = `main :is(${scoped})`;
  const prepared = page.locator(`${selector}[${state}="prepared"]`).first();
  if (publicRoutes.includes(route) || route === '/equipe') {
    await expect(prepared).toHaveAttribute(state, 'prepared');
  }
  const count = await page.locator(`${selector}[${state}="prepared"]`).count();
  if (!count) {
    assert(
      !publicRoutes.includes(route) && route !== '/equipe',
      `Nenhum alvo elegível em ${route} ${width}×${height}`
    );
    return { status: 'imediato na primeira dobra', prepared: 0 };
  }
  const label =
    (route === '/' ? 'home' : route.slice(1).replaceAll('/', '-')) +
    '-' +
    width +
    'x' +
    height;
  const first = `capturas/${label}-entrada.jpg`;
  const last = `capturas/${label}-repouso.jpg`;

  const sample = await prepared.evaluate((target, stateAttribute) => {
    return new Promise((resolve) => {
      window.addEventListener('animationstart', function onStart(event) {
        if (event.target !== target) return;
        window.removeEventListener('animationstart', onStart);
        const animation = target
          .getAnimations()
          .find((entry) => entry.animationName === event.animationName);
        animation.pause();
        animation.currentTime = animation.effect.getTiming().delay + 100;
        const style = getComputedStyle(target);
        resolve({
          name: event.animationName,
          id: target.id,
          text: target.textContent.trim().slice(0, 90),
          image: target.getAttribute('src'),
          opacity: style.opacity,
          transform: style.transform,
          duration: style.animationDuration,
          state: target.getAttribute(stateAttribute)
        });
      });
      window.scrollTo({
        top: target.getBoundingClientRect().top + scrollY - innerHeight * 0.55,
        behavior: 'instant'
      });
    });
  }, state);
  assert.equal(sample.state, 'entering');
  assert(Number(sample.opacity) > 0 && Number(sample.opacity) < 1);
  if (dir)
    await page.screenshot({
      path: path.join(dir, first),
      quality: 76,
      type: 'jpeg'
    });
  const entering = page.locator(`${selector}[${state}="entering"]`);
  await entering.evaluateAll((nodes) => {
    for (const node of nodes) {
      node.getAnimations().forEach((animation) => animation.play());
    }
  });
  await expect(entering).toHaveCount(0);
  if (dir)
    await page.screenshot({
      path: path.join(dir, last),
      quality: 76,
      type: 'jpeg'
    });
  return {
    status: 'entrada observada',
    prepared: count,
    ...sample,
    ...(dir && { first, last })
  };
}

async function withoutScript(browser, routes) {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 }
  });
  await isolate(context, origin);
  try {
    const results = [];
    const page = await context.newPage();
    for (const route of routes) {
      assert.equal((await page.goto(origin + route)).status(), 200, route);
      const values = await page
        .locator(`main :is(${targets})`)
        .evaluateAll(
          (nodes, stateAttribute) =>
            nodes.map((node) => [
              getComputedStyle(node).opacity,
              node.getAttribute(stateAttribute)
            ]),
          state
        );
      assert(
        values.length &&
          values.every(
            ([opacity, phase]) => Number(opacity) > 0 && phase === null
          ),
        route
      );
      results.push({ route, targets: values.length });
    }
    return results;
  } finally {
    await context.close();
  }
}

async function checkImmediateModes(browser) {
  const context = await browser.newContext({
    viewport: { width: 1440, height: 2200 }
  });
  await isolate(context, origin);
  try {
    const page = await context.newPage();
    await load(page, '/apoiadores');
    assert(
      await page.evaluate(
        () => document.documentElement.scrollHeight <= innerHeight
      )
    );
    assert.equal(await page.locator(`[${state}]`).count(), 0);
    await page.setViewportSize({ width: 390, height: 844 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const reduced = [];
    for (const route of publicRoutes) {
      await load(page, route);
      assert.equal(await page.locator(`[${state}]`).count(), 0, route);
      reduced.push(route);
    }

    // Hold the module request to observe the prerendered article and recover afterwards.
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    let resume;
    const gate = new Promise((resolve) => {
      resume = resolve;
    });
    const delay = async (route) => {
      await gate;
      await route.continue();
    };
    await page.route('**/assets/*.js', delay);
    try {
      await page.goto(origin + article, { waitUntil: 'commit' });
      await expect(page.locator('main h1')).toBeVisible();
      const tags = page.locator('main [data-reveal="fade-in"]');
      await expect(tags).toHaveCSS('opacity', '1');
      assert.equal(await page.locator(`[${state}]`).count(), 0);
    } finally {
      resume();
    }
    await expect(
      page.locator(`main [data-reveal="fade-in"][${state}="prepared"]`)
    ).toHaveCount(1);
    return {
      noScroll: '/apoiadores 1440×2200',
      reduced,
      delayedScript: article
    };
  } finally {
    await context.close();
  }
}

async function main() {
  assert(
    origin && output,
    'Informe a origem Vite e o diretório de evidências.'
  );
  await fs.mkdir(output, { recursive: true });
  const captures = mode === 'publico';
  if (captures)
    await fs.mkdir(path.join(output, 'capturas'), { recursive: true });
  const routes =
    mode === 'publico' ? publicRoutes : [...publicRoutes, ...previewRoutes];
  const sizes = mode === 'publico' ? viewports : [viewports[1], viewports[4]];
  const browser = await chromium.launch();
  const results = [];
  try {
    for (const [width, height] of sizes) {
      const context = await browser.newContext({ viewport: { width, height } });
      await isolate(context, origin, baseline);
      try {
        for (const route of routes) {
          const page = await context.newPage();
          const errors = [];
          page.on('pageerror', (error) => errors.push(error.message));
          page.on('response', (response) => {
            if (response.url().startsWith(origin) && response.status() >= 400) {
              errors.push(
                `${response.status()} ${new URL(response.url()).pathname}`
              );
            }
          });
          if (baseline) {
            await load(page, route, baseline);
          }
          const before = baseline && (await layout(page));
          await load(page, route);
          const after = await layout(page);
          assert.equal(after.documentWidth, width, route);
          assert.equal(
            after.hiddenFirstFold.length,
            0,
            JSON.stringify({ route, width, after })
          );
          assert.equal(
            after.preparedInside.length,
            0,
            JSON.stringify({ route, width, after })
          );
          assert.equal(
            Boolean(after.robots?.includes('noindex')),
            mode !== 'publico',
            route
          );
          if (before) {
            assert.equal(after.h1, before.h1, route);
            assert.equal(
              after.firstFoldElements,
              before.firstFoldElements,
              JSON.stringify({ route, width, before, after })
            );
            assert.deepEqual(after.priority, before.priority, route);
          }
          const motion =
            [390, 1440].includes(width) &&
            (await capture(page, route, width, height, captures && output));
          assert.deepEqual(errors, [], route);
          results.push({ route, width, height, before, after, motion, errors });
          await page.close();
        }
        console.log(mode, `${width}×${height}`, `${routes.length} rotas`);
      } finally {
        await context.close();
      }
    }

    const context = await browser.newContext({ javaScriptEnabled: false });
    try {
      const absent =
        mode === 'publico'
          ? [...previewRoutes, '/rota-inexistente']
          : ['/rota-inexistente'];
      for (const route of absent) {
        const page = await context.newPage();
        assert.equal((await page.goto(origin + route)).status(), 404, route);
        assert.equal(
          await page.locator('main h1').textContent(),
          'Página não encontrada'
        );
        assert.equal(await page.locator(`[${state}]`).count(), 0);
        await page.close();
      }
    } finally {
      await context.close();
    }

    const noJs = await withoutScript(browser, routes);
    const immediate = await checkImmediateModes(browser);
    const evidence = {
      mode,
      origin,
      baseline,
      browser: browser.version(),
      results,
      noJs,
      immediate
    };
    await fs.writeFile(
      path.join(output, 'rotas-' + mode + '.json'),
      JSON.stringify(evidence, null, 2) + '\n'
    );
  } finally {
    await browser.close();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
