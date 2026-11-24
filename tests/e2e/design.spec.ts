import { expect, test, type Page } from '@playwright/test';

const publicRoutes = [
  '/',
  '/noticias',
  '/noticias/metodologia-iniciacao-ao-rendimento',
  '/campeonatos'
];
const burgundy = 'rgb(112, 12, 18)';
const wine = 'rgb(66, 6, 9)';
const white = 'rgb(255, 255, 255)';

async function checkPage(page: Page, route: string) {
  const errors: string[] = [];
  const localFailures: string[] = [];
  const onError = (error: Error) => errors.push(error.message);
  const onConsole = (message: { type(): string; text(): string }) => {
    if (['error', 'warning'].includes(message.type()))
      errors.push(message.text());
  };
  const onResponse = (response: { url(): string; status(): number }) => {
    if (
      response.url().startsWith('http://localhost:5219/') &&
      response.status() >= 400
    ) {
      localFailures.push(`${response.status()} ${response.url()}`);
    }
  };

  page.on('pageerror', onError);
  page.on('console', onConsole);
  page.on('response', onResponse);
  try {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    await expect(page.getByRole('banner')).toHaveCSS('background-color', wine);
    await expect(page.getByRole('contentinfo')).toHaveCSS(
      'background-color',
      wine
    );
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      'content',
      '#700c12'
    );
    if (route === '/') {
      const portrait = await page.evaluate(
        () => matchMedia('(max-width: 600px) and (min-height: 720px)').matches
      );
      await expect
        .poll(() =>
          page
            .locator('#hero img')
            .evaluate((img: HTMLImageElement) => img.currentSrc)
        )
        .toMatch(
          portrait ? /hero-champion-portrait\.webp$/ : /hero-champion\.webp$/
        );
    }

    const rendered = await page.evaluate(async () => {
      const images = [...document.images];
      await Promise.all(
        images.map(async (image) => {
          image.loading = 'eager';
          await image.decode().catch(() => {});
        })
      );
      const ctasWithOrnaments = [
        ...document.querySelectorAll(
          '.action-primary:not([data-action-icon]), .action-secondary:not([data-action-icon])'
        )
      ].flatMap((element) =>
        element.querySelector('svg, img') ||
        /[→↗»➜➝]/.test(element.textContent ?? '') ||
        ['::before', '::after'].some(
          (pseudo) =>
            !['none', 'normal', '""'].includes(
              getComputedStyle(element, pseudo).content
            )
        )
          ? [element.textContent?.trim()]
          : []
      );
      const gradients = [...document.querySelectorAll('body, body *')].flatMap(
        (element) =>
          getComputedStyle(element).backgroundImage.includes('gradient(')
            ? [element.tagName]
            : []
      );
      return {
        hasOverflow: document.documentElement.scrollWidth > window.innerWidth,
        gradients,
        ctasWithOrnaments,
        brokenImages: images
          .filter((image) => image.naturalWidth === 0)
          .map((image) => image.currentSrc || image.src)
      };
    });
    expect(rendered).toEqual({
      hasOverflow: false,
      gradients: [],
      ctasWithOrnaments: [],
      brokenImages: []
    });
    expect(errors).toEqual([]);
    expect(localFailures).toEqual([]);
  } finally {
    page.off('pageerror', onError);
    page.off('console', onConsole);
    page.off('response', onResponse);
  }
}

test.beforeEach(async ({ page }) => {
  await page.route('https://www.google.com/maps/embed?**', (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Mapa externo isolado</title>'
    })
  );
});

test('preserva layout, imagens e identidade nas rotas públicas', async ({
  page
}) => {
  for (const route of publicRoutes) {
    await test.step(route, () => checkPage(page, route));
  }
});

test('cobre as larguras complementares do briefing', async ({
  page
}, testInfo) => {
  test.skip(
    testInfo.project.use.viewport?.width !== 1366,
    'executa uma vez nas larguras adicionais'
  );
  for (const width of [320, 414, 1024, 1440]) {
    await page.setViewportSize({ width, height: 860 });
    for (const route of publicRoutes) {
      await test.step(`${width}px ${route}`, () => checkPage(page, route));
    }
  }
});

test('aplica bordô e foco contrastante a ações, filtros e menu', async ({
  page
}) => {
  await page.goto('/');
  const heroAction = page.locator('#hero .action-primary');
  const heroSecondary = page.locator('#hero .action-secondary');
  await expect(heroAction).toHaveCSS('background-color', burgundy);
  await expect(heroAction).toHaveCSS('color', white);
  await expect(heroSecondary).toHaveCSS(
    'border-top-color',
    'rgb(243, 231, 232)'
  );
  await page.keyboard.press('Tab');
  await heroAction.focus();
  await expect(heroAction).toHaveCSS('outline-color', 'rgb(243, 231, 232)');
  await expect(heroAction).toHaveCSS('outline-style', 'solid');

  if ((page.viewportSize()?.width ?? 0) >= 1280) {
    await heroAction.hover();
    await expect(heroAction).toHaveCSS('background-color', 'rgb(89, 9, 14)');
    await page.mouse.down();
    try {
      await expect(heroAction).toHaveCSS('background-color', wine);
    } finally {
      await page.mouse.move(0, 0);
      await page.mouse.up();
    }
  } else {
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
    const menu = page.getByRole('navigation', { name: 'Navegação Mobile' });
    await expect(
      menu.getByRole('link', { name: 'Informações sobre matrículas' })
    ).toHaveCSS('background-color', burgundy);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  }

  const gallery = page.getByRole('group', { name: 'Filtros da Galeria' });
  await expect(gallery.getByRole('button', { name: 'Todos' })).toHaveCSS(
    'background-color',
    burgundy
  );
  const championships = gallery.getByRole('button', {
    name: 'Campeonatos',
    exact: true
  });
  await championships.click();
  await expect(championships).toHaveAttribute('aria-pressed', 'true');
  await page.mouse.move(0, 0);
  await expect(championships).toHaveCSS('background-color', burgundy);
});

test('entrega HTTP 404 e conteúdo legível para rota e notícia ausentes', async ({
  browser,
  baseURL,
  request
}) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    baseURL
  });
  try {
    const page = await context.newPage();
    for (const route of [
      '/rota-ausente',
      '/noticias/rascunho-planejamento-temporada'
    ]) {
      expect((await request.head(route)).status()).toBe(404);
      const response = await page.goto(route);
      expect(response?.status()).toBe(404);
      await expect(
        page.getByRole('heading', { name: 'Página não encontrada' })
      ).toBeVisible();
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, follow'
      );
      await expect(
        page.getByRole('link', { name: 'Ver notícias' })
      ).toHaveAttribute('href', '/noticias');
    }
  } finally {
    await context.close();
  }
});
