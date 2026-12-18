import { expect, test, type Page } from '@playwright/test';

async function waitForFonts(page: Page) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

test('carrega as duas famílias locais e aplica o sistema tipográfico no desktop', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await waitForFonts(page);

  const fontState = await page.evaluate(() => ({
    display700: document.fonts.check('700 16px "Barlow Condensed"'),
    display800: document.fonts.check('800 16px "Barlow Condensed"'),
    body: document.fonts.check('400 16px "Source Sans 3"'),
    bodyBold: document.fonts.check('700 16px "Source Sans 3"'),
    preloads: [
      ...document.head.querySelectorAll<HTMLLinkElement>('link[rel="preload"]')
    ]
      .map((link) => link.getAttribute('href'))
      .filter((href) => href?.startsWith('/fonts/'))
  }));
  expect(fontState).toEqual({
    display700: true,
    display800: true,
    body: true,
    bodyBold: true,
    preloads: expect.arrayContaining([
      '/fonts/barlow-condensed-700.woff2',
      '/fonts/barlow-condensed-800.woff2',
      '/fonts/source-sans-3-variable.woff2'
    ])
  });

  const body = page.locator('body');
  await expect(body).toHaveCSS('font-size', '17px');
  expect(await body.evaluate((el) => getComputedStyle(el).fontFamily)).toMatch(
    /^"Source Sans 3"/
  );

  const heroTitle = page.locator('.hero__title');
  await expect(heroTitle).toHaveCSS('font-weight', '800');
  await expect(heroTitle).toHaveCSS('text-transform', 'uppercase');
  expect(
    await heroTitle.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Barlow Condensed"/);

  const navLink = page.locator('.site-nav__link').first();
  await expect(navLink).toHaveCSS('font-size', '19px');
  expect(
    await navLink.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Barlow Condensed"/);

  const headerCta = page.locator('.site-header__cta');
  await expect(headerCta).toHaveCSS('font-size', '16px');
  await expect(headerCta).toHaveCSS('font-weight', '600');
  expect(
    await headerCta.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Source Sans 3"/);

  const footer = page.locator('.site-footer');
  await expect(footer).toHaveCSS('font-size', '15px');
  await expect(page.locator('.site-footer__bottom')).toHaveCSS(
    'font-size',
    '13px'
  );

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    1440
  );
});

test('aplica Barlow Condensed e Source Sans 3 nos componentes e no menu mobile', async ({
  page
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/sobre');
  await waitForFonts(page);

  const bodyFontSize = await page
    .locator('body')
    .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(bodyFontSize).toBeGreaterThanOrEqual(16);
  expect(bodyFontSize).toBeLessThan(17);

  const pillarMarker = page
    .locator('.aceff-about__pillars button span')
    .first();
  const markerFamily = await pillarMarker.evaluate(
    (el) => getComputedStyle(el).fontFamily
  );
  expect(markerFamily).toMatch(/^"Source Sans 3"/);

  await page.getByRole('button', { name: 'Abrir menu de navegação' }).click();
  const mobileLink = page.locator('.site-mobile__link').first();
  await expect(mobileLink).toBeVisible();
  await expect(mobileLink).toHaveCSS('font-size', '34px');
  await expect(mobileLink).toHaveCSS('font-weight', '700');
  expect(
    await mobileLink.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Barlow Condensed"/);

  const mobileCta = page.locator('.site-mobile__cta');
  await expect(mobileCta).toHaveCSS('font-size', '16px');
  await expect(mobileCta).toHaveCSS('font-weight', '600');
  expect(
    await mobileCta.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Source Sans 3"/);

  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390
  );
});

test('mantém a leitura do artigo entre 60 e 75 caracteres com títulos em Barlow Condensed', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/noticias/metodologia-iniciacao-ao-rendimento');
  await waitForFonts(page);

  const article = page.locator('.article-content');
  await expect(article).toBeVisible();
  const metrics = await article.evaluate((el) => {
    const style = getComputedStyle(el);
    const measure = (chars: number) => {
      const probe = document.createElement('span');
      probe.style.position = 'absolute';
      probe.style.visibility = 'hidden';
      probe.style.whiteSpace = 'pre';
      probe.style.fontFamily = style.fontFamily;
      probe.style.fontSize = style.fontSize;
      probe.textContent = '0'.repeat(chars);
      el.appendChild(probe);
      const width = probe.getBoundingClientRect().width;
      probe.remove();
      return width;
    };
    return {
      width: el.getBoundingClientRect().width,
      minWidth: measure(60),
      maxWidth: measure(75),
      family: style.fontFamily,
      fontSize: style.fontSize
    };
  });
  expect(metrics.family).toMatch(/^"Source Sans 3"/);
  expect(metrics.fontSize).toBe('17px');
  expect(metrics.width).toBeGreaterThanOrEqual(metrics.minWidth - 1);
  expect(metrics.width).toBeLessThanOrEqual(metrics.maxWidth + 1);

  const heading = article.locator('h2').first();
  await expect(heading).toBeVisible();
  await expect(heading).toHaveCSS('font-weight', '700');
  expect(
    await heading.evaluate((el) => getComputedStyle(el).fontFamily)
  ).toMatch(/^"Barlow Condensed"/);
});
