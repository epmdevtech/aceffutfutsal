import { expect, test } from '@playwright/test';

const title = 'Da iniciação ao rendimento no futsal de base';
const url = '/noticias/metodologia-iniciacao-ao-rendimento';
const desktop = 'Desktop Standard (1366px)';
const preview = process.env.ACEFF_PROTOTYPE === '1';

test('entrega a grade editorial responsiva e o catálogo publicado', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  const errors: string[] = [];
  const images: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('request', (request) => {
    if (request.resourceType() === 'image') images.push(request.url());
  });

  const response = await page.goto('/noticias');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Notícias');
  await expect(page.locator('.site-header')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
  const timeline = page.locator('.timeline');
  const grid = timeline.locator('.news-grid').first();
  await expect(timeline.getByRole('heading', { level: 2 })).toHaveText(
    preview ? ['2026', 'Em revisão editorial'] : ['2026']
  );
  await expect(timeline.getByRole('article')).toHaveCount(preview ? 3 : 1);
  const paths = await timeline
    .getByRole('link')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  expect(paths).toEqual(
    preview
      ? [
          url,
          '/noticias/resultados-sub-12-sub-13-estadual-nfp-2025',
          '/noticias/sub-10-terceiro-lugar-copa-nfp-2026'
        ]
      : [url]
  );
  const firstCard = grid.getByRole('link', { name: title, exact: true });
  await expect(firstCard.locator('time')).toHaveAttribute(
    'datetime',
    '2026-11-15'
  );
  await expect(firstCard.locator('time')).toHaveText('15 de novembro de 2026');

  for (const [width, height, columns] of [
    [320, 568, 1],
    [390, 844, 1],
    [768, 1024, 2],
    [1024, 768, 3],
    [1440, 900, 3],
    [1920, 1080, 3]
  ]) {
    await page.setViewportSize({ width, height });
    expect(
      await grid.evaluate(
        (element) =>
          getComputedStyle(element).gridTemplateColumns.split(' ').length
      )
    ).toBe(columns);
    const cover = firstCard.locator('.news-cover');
    const box = (await cover.boundingBox())!;
    expect(box.height).toBeCloseTo((box.width * 9) / 16, 1);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
  }

  const photo = firstCard.getByRole('img');
  await photo.scrollIntoViewIfNeeded();
  expect(
    await photo.evaluate((element: HTMLImageElement) => element.naturalWidth)
  ).toBeGreaterThan(0);
  for (const path of paths)
    expect((await page.request.get(path!)).status()).toBe(200);
  expect(
    images.every((src) => new URL(src).origin === new URL(page.url()).origin)
  ).toBe(true);
  expect(errors).toEqual([]);
});

test('mantém o recorte e permite foco e hover sem deslocar a capa', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  await page.goto('/noticias');
  const card = page.getByRole('link', { name: title, exact: true });
  const photo = card.getByRole('img');
  await page.evaluate(() => document.fonts.ready);
  await card.focus();
  await expect(card).toBeFocused();
  await expect(card).toHaveCSS('outline-style', 'solid');
  const cover = card.locator('.news-cover');
  const coverGeometry = () =>
    cover.evaluate((element) => {
      const { width, height, x, y } = element.getBoundingClientRect();
      return { width, height, x: x + scrollX, y: y + scrollY };
    });
  const before = await coverGeometry();
  await card.hover();
  await expect(photo).toHaveCSS(
    'transform',
    'matrix(1.035, 0, 0, 1.035, 0, 0)'
  );
  expect(await coverGeometry()).toEqual(before);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(photo).toHaveCSS('transform', 'none');
  await card.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${url}$`));
});

test('apresenta o escudo local se a foto estiver indisponível', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  await page.route(/\/treinador-orientacao(?:-320|-thumb)?\.webp$/, (route) =>
    route.abort()
  );
  await page.goto('/noticias');
  const card = page.getByRole('link', { name: title, exact: true });
  await card.scrollIntoViewIfNeeded();
  await expect(card.locator('img')).toHaveAttribute(
    'src',
    '/images/brand/aceff-crest-v2.webp'
  );
  await expect(card.locator('.news-cover')).toHaveCSS('aspect-ratio', '16 / 9');
});

test('abre a matéria pelo card em um dispositivo com toque', async ({
  browser,
  baseURL
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  const context = await browser.newContext({
    baseURL,
    viewport: { width: 390, height: 844 },
    hasTouch: true
  });
  try {
    const page = await context.newPage();
    await page.goto('/noticias');
    const card = page.getByRole('link', { name: title, exact: true });
    await expect(card.getByRole('img')).toHaveCSS('transform', 'none');
    await card.tap();
    await expect(page).toHaveURL(new RegExp(`${url}$`));
  } finally {
    await context.close();
  }
});

test('carrega o avanço decorativo apenas na timeline com movimento habilitado', async ({
  page
}, testInfo) => {
  test.skip(testInfo.project.name !== desktop);
  const motionFiles: string[] = [];
  page.on('request', (request) => {
    if (/\/assets\/timeline-progress-.*\.js$/.test(request.url())) {
      motionFiles.push(request.url());
    }
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(motionFiles).toHaveLength(0);
  await page.setViewportSize({ width: 390, height: 640 });
  await page.goto('/noticias');
  await expect(page.getByRole('combobox', { name: 'Categoria' })).toBeEnabled();
  const track = page.locator('.timeline-track');
  await expect(track).toHaveAttribute('aria-hidden', 'true');
  const progress = track.locator('.timeline-progress');
  await expect(progress).toHaveCount(0);
  expect(motionFiles).toHaveLength(0);

  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect(progress).toHaveCount(1);
  expect(motionFiles).toHaveLength(1);
  const readProgress = () =>
    progress.evaluate(
      (node) => new DOMMatrix(getComputedStyle(node).transform).d
    );
  const start = await readProgress();
  await page.evaluate(() => window.scrollTo({ top: 560, behavior: 'instant' }));
  await expect.poll(readProgress).toBeGreaterThan(start);
  await page
    .getByRole('combobox', { name: 'Categoria' })
    .selectOption('Formação esportiva');
  await page.setViewportSize({ width: 1440, height: 900 });
  await expect(page.locator('.timeline-period')).toHaveCount(1);
  await expect(progress).toHaveCount(1);
  expect((await track.boundingBox())?.height).toBeCloseTo(
    (await page.locator('.timeline').boundingBox())!.height,
    1
  );
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(progress).toHaveCount(0);
});

test.describe('HTML inicial', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega a grade e seus links antes do JavaScript', async ({
    page
  }, testInfo) => {
    test.skip(testInfo.project.name !== desktop);
    await page.goto('/noticias');
    await expect(page).toHaveTitle('Notícias e Atualizações | Aceffut');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://aceffut.epmdevtech.com.br/noticias'
    );
    await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
      'content',
      'website'
    );
    await expect(page.getByRole('searchbox')).toHaveCount(0);
    const grid = page.locator('.timeline');
    await expect(grid.getByRole('article')).toHaveCount(preview ? 3 : 1);
    await expect(
      grid.getByRole('heading', { name: '2026', level: 2 })
    ).toBeVisible();
    await expect(grid.locator('.timeline-progress')).toHaveCount(0);
    const link = grid.getByRole('link', { name: title, exact: true });
    await expect(link.getByRole('img')).toBeVisible();
    await expect(link.locator('time')).toHaveAttribute(
      'datetime',
      '2026-11-15'
    );
    await expect(page.locator('#aceffut-na-midia')).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(new RegExp(`${url}$`));
  });
});
