import { expect, test, type Page } from '@playwright/test';

const publicRoutes = [
  '/',
  '/noticias',
  '/noticias/metodologia-iniciacao-ao-rendimento'
];
const burgundy = 'rgb(112, 12, 18)';
const wine = 'rgb(66, 6, 9)';
const white = 'rgb(255, 255, 255)';
const heroWine = 'rgb(121, 14, 32)';
const heroGold = 'rgb(208, 174, 95)';
const heroGoldPressed = 'rgb(198, 160, 74)';
const graphite = 'rgb(37, 33, 34)';
const heroCream = 'rgb(242, 239, 236)';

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
    await expect(page.getByRole('banner')).toHaveCSS('background-color', white);
    await expect(page.getByRole('contentinfo')).toHaveCSS(
      'background-color',
      wine
    );
    await expect(page.locator('meta[name="theme-color"]')).toHaveAttribute(
      'content',
      '#700c12'
    );
    if (route === '/') {
      const hero = page.locator('#hero img');
      await expect(hero).toHaveAttribute('fetchpriority', 'high');
      await expect(hero).toHaveAttribute(
        'sizes',
        '(min-width: 1280px) 50vw, 100vw'
      );
      await expect(hero).toHaveAttribute(
        'srcset',
        /hero-champion-640\.webp 640w, .*hero-champion-800\.webp 800w/
      );
      await expect
        .poll(() => hero.evaluate((img: HTMLImageElement) => img.currentSrc))
        .toMatch(/hero-champion(?:-640|-800)?\.webp$/);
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

test('aplica o contraste do hero e o foco visível das ações', async ({
  page
}) => {
  await page.goto('/');
  const heroAction = page.locator('#hero .action-primary');
  const institutionalLink = page.getByRole('link', {
    name: 'Conheça a Aceffut'
  });
  await expect(page.locator('.hero__panel')).toHaveCSS(
    'background-color',
    heroWine
  );
  await expect(heroAction).toHaveCSS('background-color', heroGold);
  await expect(heroAction).toHaveCSS('color', graphite);
  await expect(heroAction).toHaveAttribute('href', '/matriculas');

  if (page.viewportSize()?.width === 768) {
    const box = await heroAction.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(1000);
  }
  await expect(institutionalLink).toHaveCSS('color', burgundy);
  await page.keyboard.press('Tab');
  await heroAction.focus();
  await expect(heroAction).toHaveCSS('outline-color', white);
  await expect(heroAction).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Tab');
  await expect(institutionalLink).toBeFocused();
  await expect(institutionalLink).toHaveCSS('outline-style', 'solid');

  if ((page.viewportSize()?.width ?? 0) >= 1280) {
    await heroAction.hover();
    await expect(heroAction).toHaveCSS('background-color', heroCream);
    await page.mouse.down();
    try {
      await expect(heroAction).toHaveCSS('background-color', heroGoldPressed);
    } finally {
      await page.mouse.move(0, 0);
      await page.mouse.up();
    }
  } else {
    await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
    const menu = page.getByRole('navigation', { name: 'Navegação Mobile' });
    await expect(
      menu.getByRole('link', { name: 'Matrículas', exact: true })
    ).toHaveCSS('background-color', burgundy);
    await page.keyboard.press('Escape');
    await expect(menu).toBeHidden();
  }
});

test('distingue a abertura, a metodologia e a categoria ativa', async ({
  page
}) => {
  await page.goto('/formacao');
  const methodology = page.locator('.aceff-methodology');
  await expect(methodology).toHaveCSS('background-color', white);
  await expect(methodology.locator('header')).toHaveCSS(
    'background-color',
    heroWine
  );
  await expect(methodology.locator('h2')).toHaveCSS('color', heroGold);
  await expect(methodology.locator('ol > li')).toHaveCount(5);
  await expect(page.getByRole('tabpanel')).toHaveCSS('background-color', wine);
});

test('entrega HTTP 404 e conteúdo legível para rota e notícia ausentes', async ({
  browser,
  baseURL,
  request
}) => {
  const isPreview = [
    process.env.ACEFF_PROTOTYPE,
    process.env.ACEFF_GALLERY_DEMO,
    process.env.ACEFF_SPONSOR_DEMO
  ].some((enabled) => enabled === '1');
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
        isPreview ? 'noindex, nofollow' : 'noindex, follow'
      );
      await expect(
        page.getByRole('link', { name: 'Ver notícias' })
      ).toHaveAttribute('href', '/noticias');
    }
  } finally {
    await context.close();
  }
});
