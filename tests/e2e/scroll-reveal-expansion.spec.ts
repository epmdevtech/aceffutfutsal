import { expect, test, type Page } from '@playwright/test';

const mobile = 'Mobile Modern (390px)';
const desktop = 'Desktop Standard (1366px)';
const state = 'data-reveal-state';
const article = '/noticias/metodologia-iniciacao-ao-rendimento';
const thumbnail = '#galeria a[data-reveal-item]';
const routes = [
  ['/', '#home-editorial-title, #galeria-title, #home-sponsors-title'],
  [
    '/sobre',
    '#historia h2[data-reveal], #historia [data-reveal-item], #pilares [data-reveal]'
  ],
  ['/formacao', '.formation-intro'],
  ['/galeria', thumbnail],
  ['/noticias', '#press-title'],
  [article, 'main [data-reveal="fade-in"]'],
  [
    '/apoiadores',
    '#patrocinio .sponsor-contact__panel [data-reveal="fade-in"]'
  ],
  ['/matriculas', '#faq-title']
] as const;

async function nextFrame(page: Page) {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
      })
  );
}

for (const [path, selector] of routes) {
  test(`a rolagem revela conteúdo em ${path}`, async ({ page }, testInfo) => {
    test.skip(![mobile, desktop].includes(testInfo.project.name));
    const wide = testInfo.project.name === desktop;
    if (wide || path === '/noticias') {
      await page.setViewportSize({
        width: wide ? 1440 : 390,
        height: path === '/noticias' ? 700 : 900
      });
    }
    await page.route('https://*.tile.openstreetmap.org/**', (route) =>
      route.abort()
    );
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('main h1')).toBeVisible();
    await expect(page.locator('main h1')).toHaveCSS('opacity', '1');
    await expect(page.locator('main h1')).not.toHaveAttribute(state);
    const prepared = page
      .locator(`:is(${selector})[${state}="prepared"]`)
      .first();
    await expect(prepared).toHaveAttribute(state, 'prepared');
    const [animation, finalOpacity] = await prepared.evaluate((element) => {
      return new Promise<[string, string]>((resolve) => {
        element.addEventListener(
          'animationstart',
          (event) => {
            const name = (event as AnimationEvent).animationName;
            element.addEventListener(
              'animationend',
              () => {
                requestAnimationFrame(() =>
                  resolve([name, getComputedStyle(element).opacity])
                );
              },
              { once: true }
            );
          },
          { once: true }
        );
        window.scrollTo({
          top:
            element.getBoundingClientRect().top +
            window.scrollY -
            window.innerHeight / 2,
          behavior: 'instant'
        });
      });
    });
    expect(animation).toMatch(/^aceff-reveal-(up|in|scale)$/);
    if (path === '/galeria') expect(animation).toBe('aceff-reveal-up');
    expect(finalOpacity).toBe('1');
    expect(errors).toEqual([]);
  });
}

test('mantém fotos e marcas da Home opacas durante o Scroll Reveal', async ({
  page
}, testInfo) => {
  test.skip(![mobile, desktop].includes(testInfo.project.name));
  if (testInfo.project.name === desktop) {
    await page.setViewportSize({ width: 1440, height: 900 });
  }
  await page.goto('/');
  const photoLinks = page.locator('#galeria a.photo-action');
  const logos = page
    .getByRole('region', { name: 'Apoiadores da Aceffut' })
    .getByRole('img');
  await expect(photoLinks.first()).toBeAttached();
  await expect(logos.first()).toBeAttached();

  const secondaryPhotos = (await photoLinks.locator('img').all()).slice(1);
  const sponsorLogos = await logos.all();
  for (const image of [...secondaryPhotos, ...sponsorLogos]) {
    await expect(image).toHaveAttribute(state, 'prepared');
    await expect(image).toHaveCSS('opacity', '1');
    await expect(image).toHaveCSS('transform', 'none');
  }

  for (const image of [secondaryPhotos[0], sponsorLogos[0]]) {
    const appearance = await image.evaluate((element) => {
      return new Promise<{ name: string; opacity: string; scale: number }>(
        (resolve) => {
          element.addEventListener(
            'animationstart',
            (event) => {
              const style = getComputedStyle(element);
              resolve({
                name: (event as AnimationEvent).animationName,
                opacity: style.opacity,
                scale: new DOMMatrixReadOnly(style.transform).a
              });
            },
            { once: true }
          );
          element.scrollIntoView({ block: 'center', behavior: 'instant' });
        }
      );
    });
    expect(appearance.name).toBe('aceff-reveal-scale-down');
    expect(appearance.opacity).toBe('1');
    expect(appearance.scale).toBeGreaterThan(1);
    await expect(image).not.toHaveAttribute(state);
    await expect(image).toHaveCSS('opacity', '1');
    await expect(image).toHaveCSS('transform', 'none');
  }

  const secondaryLink = photoLinks.nth(1);
  await secondaryLink.focus();
  await expect(secondaryPhotos[0]).not.toHaveAttribute(state);
  await secondaryLink.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
});

test('reserva a altura da capa antes de observar a imprensa', async ({
  page
}, testInfo) => {
  test.skip(
    testInfo.project.name !== desktop || process.env.ACEFF_PROTOTYPE === '1'
  );
  await page.setViewportSize({ width: 1440, height: 700 });
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route(
    /\/treinador-orientacao(?:-320|-thumb)?\.webp$/,
    async (route) => {
      await gate;
      await route.continue();
    }
  );
  try {
    await page.goto('/noticias', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('searchbox')).toBeVisible();
    const cover = page.locator('.news-cover').first();
    await expect(cover).toHaveCSS('aspect-ratio', '16 / 9');
    const box = (await cover.boundingBox())!;
    expect(box.height).toBeCloseTo((box.width * 9) / 16, 1);
    await expect(page.locator('#press-title')).toHaveAttribute(
      state,
      'prepared'
    );
  } finally {
    resume();
  }
  await expect(page.locator('#press-title')).toHaveAttribute(state, 'prepared');
});

test('conclui a miniatura no foco e limita entradas concorrentes da galeria', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.addInitScript((selector) => {
    const rect = Element.prototype.getBoundingClientRect;
    Element.prototype.getBoundingClientRect = function () {
      const actual = rect.call(this);
      return this.matches(selector)
        ? new DOMRect(
            actual.x,
            Math.max(actual.y, window.innerHeight + 1),
            actual.width,
            actual.height
          )
        : actual;
    };

    const NativeObserver = IntersectionObserver;
    window.IntersectionObserver = class extends NativeObserver {
      private pending = new Set<Element>();

      constructor(
        callback: IntersectionObserverCallback,
        options?: IntersectionObserverInit
      ) {
        super(callback, options);
        window.addEventListener('test:enter-gallery', (event) => {
          if (!this.pending.size) return;
          const { detail: limit } = event as CustomEvent<number | null>;
          callback(
            [...this.pending].slice(0, limit ?? this.pending.size).map(
              (target) =>
                ({
                  target,
                  isIntersecting: true
                }) as IntersectionObserverEntry
            ),
            this
          );
        });
      }

      override observe(target: Element) {
        if (!target.matches(selector)) return super.observe(target);
        this.pending.add(target);
      }

      override unobserve(target: Element) {
        this.pending.delete(target);
        super.unobserve(target);
      }
    };
  }, thumbnail);
  await page.goto('/galeria');
  const images = page.locator(thumbnail);
  await expect(images.first()).toHaveAttribute(state, 'prepared');
  const focusState = await images.first().evaluate((image) => {
    (image as HTMLElement).focus({ preventScroll: true });
    return image.getAttribute('data-reveal-state');
  });
  expect(focusState).toBeNull();
  await expect(images.first()).toHaveCSS('opacity', '1');

  const [first, phases] = await page.evaluate((selector) => {
    const photos = [...document.querySelectorAll(selector)];
    const readPhases = () =>
      photos.map((image) => image.getAttribute('data-reveal-state'));
    window.scrollTo({ top: 1, behavior: 'instant' });
    window.dispatchEvent(new CustomEvent('test:enter-gallery', { detail: 2 }));
    const initial = readPhases();
    window.dispatchEvent(new CustomEvent('test:enter-gallery'));
    return [initial, readPhases()];
  }, thumbnail);
  expect(first.filter((phase) => phase === 'entering')).toHaveLength(2);
  expect(phases.length).toBeGreaterThan(5);
  expect(phases.filter((phase) => phase === 'entering')).toHaveLength(4);
  expect(phases).not.toContain('prepared');

  const filters = page.getByRole('group', { name: 'Filtros da Galeria' });
  await filters.getByRole('button').nth(1).click();
  await expect(page.locator(`#galeria [${state}]`)).toHaveCount(0);
  await filters.getByRole('button', { name: 'Todos', exact: true }).click();
  await expect(images.first()).toHaveCSS('opacity', '1');
  await expect(page.locator(`#galeria [${state}]`)).toHaveCount(0);

  const photo = page.getByRole('link', { name: /Ver imagem ampliada/ }).first();
  await photo.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toHaveCount(0);
  await expect(photo).toBeFocused();

  await page.reload();
  const pending = page.locator(`${thumbnail}[${state}="prepared"]`).first();
  await expect(pending).toHaveAttribute(state, 'prepared');
  const removed = await pending.elementHandle();
  await filters.getByRole('button').nth(1).click();
  expect(await removed?.getAttribute(state)).toBeNull();
  await filters.getByRole('button', { name: 'Todos', exact: true }).click();
  await expect(page.locator(`#galeria [${state}]`)).toHaveCount(0);
});

test('filtros de notícias entregam resultados em repouso e as tags são iguais no HTML', async ({
  page,
  browser
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.goto('/noticias');
  const search = page.getByRole('searchbox', { name: 'Pesquisar notícias' });
  const summaries = page.locator('main [data-reveal-group="stagger"]');
  await nextFrame(page);
  const pending = summaries.locator(`[${state}="prepared"]`).first();
  const previousSummary = (await pending.count())
    ? await pending.elementHandle()
    : null;
  await search.fill('busca sem correspondência');
  await expect(page.getByText('Nenhuma notícia encontrada.')).toBeVisible();
  if (previousSummary)
    expect(await previousSummary.getAttribute(state)).toBeNull();
  await page.getByRole('button', { name: 'Limpar filtros' }).click();
  await nextFrame(page);
  await expect(summaries.locator(`[${state}]`)).toHaveCount(0);

  const base = new URL(page.url()).origin;
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  try {
    const staticPage = await staticContext.newPage();
    await staticPage.goto(base + article);
    await page.goto(article);
    const tags = 'main [data-reveal="fade-in"]';
    expect(await page.locator(tags).innerText()).toBe(
      await staticPage.locator(tags).innerText()
    );
    await expect(staticPage.locator(tags)).toHaveCSS('opacity', '1');
    await expect(staticPage.locator(`[${state}]`)).toHaveCount(0);
  } finally {
    await staticContext.close();
  }
});

for (const [path, fragment] of [
  ['/sobre', '#pilares'],
  ['/noticias', '#aceffut-na-midia'],
  ['/matriculas', '#faq']
]) {
  test(`a âncora ${fragment} revela os alvos imediatamente`, async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== mobile);
    if (path === '/noticias')
      await page.setViewportSize({ width: 390, height: 700 });
    await page.route('https://*.tile.openstreetmap.org/**', (route) =>
      route.abort()
    );
    const targets = page.locator(
      `${fragment} :is([data-reveal], [data-reveal-item])`
    );
    await page.goto(path + fragment);
    await expect(page.locator(fragment).locator('h2')).toBeInViewport();
    await expect(page.locator(`${fragment} [${state}]`)).toHaveCount(0);
    await page.goto(path);
    await expect(targets.first()).toHaveAttribute(state, 'prepared');
    const immediately = await page.evaluate(async (hash) => {
      return new Promise<number>((resolve) => {
        window.addEventListener(
          'hashchange',
          () => {
            resolve(
              document.querySelectorAll(`${hash} [data-reveal-state]`).length
            );
          },
          { once: true }
        );
        window.location.hash = hash;
      });
    }, fragment);
    expect(immediately).toBe(0);
  });
}

for (const [path, title, control] of [
  ['/noticias', '#press-title', '#aceffut-na-midia a'],
  ['/matriculas', '#faq-title', '#faq summary']
]) {
  test(`conclui o título da região no mesmo evento de foco em ${path}`, async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== mobile);
    if (path === '/noticias')
      await page.setViewportSize({ width: 390, height: 650 });
    await page.route('https://*.tile.openstreetmap.org/**', (route) =>
      route.abort()
    );
    await page.goto(path);
    await expect(page.locator(title)).toHaveAttribute(state, 'prepared');
    const immediate = await page
      .locator(control)
      .first()
      .evaluate((element, title) => {
        if (element instanceof HTMLElement)
          element.focus({ preventScroll: true });
        return document.querySelector(title)?.getAttribute('data-reveal-state');
      }, title);
    expect(immediate).toBeNull();
    await expect(page.locator(title)).toHaveCSS('opacity', '1');
  });
}

test('mostra imediatamente o polo que entra na primeira dobra após carregar a fonte', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  await page.setViewportSize({ width: 1440, height: 900 });
  let resume!: () => void;
  const gate = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route('**/*.woff2', async (route) => {
    await gate;
    await route.continue();
  });
  await page.route('https://*.tile.openstreetmap.org/**', (route) =>
    route.abort()
  );
  const pole = page.locator('#localizacao [data-reveal-item]').first();
  try {
    await page.goto('/matriculas', { waitUntil: 'domcontentloaded' });
    await expect(pole).toHaveAttribute(state, 'prepared');
    await pole.evaluate((element) => {
      element.addEventListener('animationstart', () => {
        element.setAttribute('data-opening-animation', '');
      });
    });
  } finally {
    resume();
  }
  await page.evaluate(() => document.fonts.ready);
  await expect(pole).toBeInViewport();
  await expect(pole).not.toHaveAttribute(state);
  await expect(pole).not.toHaveAttribute('data-opening-animation');
  await expect(pole).toHaveCSS('opacity', '1');
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

for (const failure of ['ausente', 'construtor', 'inscrição'] as const) {
  for (const path of ['/galeria', '/equipe'] as const) {
    test(`${path} permanece operável quando a medição falha: ${failure}`, async ({
      page
    }, testInfo) => {
      test.skip(testInfo.project.name !== mobile);
      test.skip(path === '/equipe' && process.env.ACEFF_PROTOTYPE !== '1');
      await page.addInitScript((failure) => {
        if (failure === 'ausente') {
          Object.defineProperty(window, 'ResizeObserver', { value: undefined });
          return;
        }
        const NativeObserver = ResizeObserver;
        const fail = () => {
          document.documentElement.dataset.resizeFailure = failure;
          throw new Error('Falha de medição simulada');
        };
        window.ResizeObserver = class extends NativeObserver {
          constructor(callback: ResizeObserverCallback) {
            super(callback);
            if (failure === 'construtor') fail();
          }

          override observe(target: Element, options?: ResizeObserverOptions) {
            if (target.matches('.gallery-masonry, #team-profiles')) fail();
            super.observe(target, options);
          }
        };
      }, failure);

      const errors: string[] = [];
      page.on('pageerror', (error) => errors.push(error.message));
      await page.goto(path);
      if (failure !== 'ausente') {
        await expect(page.locator('html')).toHaveAttribute(
          'data-resize-failure',
          failure
        );
      }
      await expect(page.locator('main h1')).toBeVisible();

      if (path === '/galeria') {
        const filters = page.getByRole('group', { name: 'Filtros da Galeria' });
        await filters.getByRole('button').nth(1).click();
        await filters
          .getByRole('button', { name: 'Todos', exact: true })
          .click();
        const firstPhoto = page
          .getByRole('link', { name: /Ver imagem ampliada/ })
          .first();
        await firstPhoto.click();
        await expect(page.getByRole('dialog')).toBeVisible();
        await page.keyboard.press('Escape');
        await expect(firstPhoto).toBeFocused();
      } else {
        const next = page.getByRole('button', { name: 'Próximo perfil' });
        const previous = page.getByRole('button', { name: 'Perfil anterior' });
        await expect(previous).toHaveAttribute('aria-disabled', 'true');
        await next.click();
        await expect(previous).toHaveAttribute('aria-disabled', 'false');
        await previous.click();
        await expect(previous).toHaveAttribute('aria-disabled', 'true');
      }
      expect(errors).toEqual([]);
    });
  }
}

test('preserva menu, retorno ao topo e navegação da equipe sem matchMedia', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== mobile);
  await page.addInitScript(() => {
    Object.defineProperty(window, 'matchMedia', { value: undefined });
  });
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/galeria');
  const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
  await menu.click();
  await expect(page.locator('.site-header__menu-button')).toHaveAttribute(
    'aria-expanded',
    'true'
  );
  await expect(
    page.getByRole('button', { name: 'Fechar menu de navegação' })
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeFocused();
  await page.getByRole('contentinfo').scrollIntoViewIfNeeded();
  await page.getByRole('button', { name: 'Voltar ao topo' }).click();
  await expect(page.locator('.site-brand')).toBeFocused();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  if (process.env.ACEFF_PROTOTYPE === '1') {
    await page.goto('/equipe');
    await page.getByRole('button', { name: 'Próximo perfil' }).click();
    await expect(
      page.getByRole('button', { name: 'Perfil anterior' })
    ).toBeEnabled();
  }
  expect(errors).toEqual([]);
});
