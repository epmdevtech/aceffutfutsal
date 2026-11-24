import { expect, test } from '@playwright/test';
import { readFileSync, readdirSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SponsorsSection } from '../../src/features/home/SponsorsSection';
import { getSponsorWall } from '../../scripts/sponsor-wall';
import { sponsors } from '../../src/data/sponsors';

const { published } = getSponsorWall('production');

test('renderiza somente apoios autorizados e preserva o CTA institucional', async ({
  page
}) => {
  const bundles = readdirSync('dist/assets').filter((file) =>
    file.endsWith('.js')
  );
  const publicJavaScript = bundles
    .map((file) => readFileSync(`dist/assets/${file}`, 'utf-8'))
    .join('\n');
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('response', (response) => {
    if (
      new URL(response.url()).pathname.startsWith('/images/sponsors/') &&
      response.status() >= 400
    ) {
      failures.push(`${response.status()} ${response.url()}`);
    }
  });
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  const response = await page.goto('/');
  const rawHtml = await response?.text();
  const section = page.locator('#patrocinadores');
  await expect(section).toBeVisible();
  await expect(
    section.getByRole('heading', { name: 'Demonstração do mural de marcas' })
  ).toHaveCount(0);
  const approvedNames = new Set(published.map(({ name }) => name));
  for (const { name } of sponsors) {
    if (approvedNames.has(name)) continue;
    await expect(section.getByText(name, { exact: true })).toHaveCount(0);
    expect(rawHtml).not.toContain(name);
    expect(publicJavaScript).not.toContain(name);
  }
  for (const { name, url, logo } of published) {
    if (url)
      await expect(section.getByRole('link', { name })).toHaveAttribute(
        'href',
        url
      );
    if (logo) {
      const picture = section.getByRole('img', { name });
      await picture.scrollIntoViewIfNeeded();
      await expect(picture).toHaveCSS('object-fit', 'contain');
      await expect
        .poll(() =>
          picture.evaluate((img: HTMLImageElement) => img.naturalWidth)
        )
        .toBeGreaterThan(0);
    } else {
      await expect(section.getByText(name, { exact: true })).toBeVisible();
    }
  }
  const cta = section.getByRole('link', { name: 'Seja um apoiador' });
  await expect(cta).toHaveAttribute('href', '#matricula');
  await expect(cta).toHaveCSS('background-color', 'rgb(112, 12, 18)');
  await expect(cta.locator('svg, img')).toHaveCount(0);
  await page.keyboard.press('Tab');
  await cta.focus();
  await expect(cta).toBeFocused();
  await expect(cta).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#matricula$/);
  expect(failures).toEqual([]);
});

test('mede a grade responsiva da demonstração isolada @sponsor-demo', async ({
  page
}, testInfo) => {
  test.skip(
    process.env.ACEFF_SPONSOR_DEMO !== '1' ||
      testInfo.project.use.viewport?.width !== 1366,
    'Executado uma vez apenas no build demonstrativo'
  );
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  const response = await page.goto('/');
  const section = page.locator('#patrocinadores');
  const grid = section.getByRole('list', {
    name: 'Marcas de referência da demonstração'
  });
  await expect(grid).toBeVisible();
  await expect(grid.getByRole('listitem')).toHaveCount(
    getSponsorWall('sponsor-demo').demonstration.length
  );
  await expect(grid.getByRole('link')).toHaveCount(0);
  await expect(grid.getByRole('img')).toHaveCount(0);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );
  expect(await response?.text()).toContain('Demonstração do mural de marcas');
  for (const [width, columns] of [
    [375, 2],
    [390, 2],
    [768, 3],
    [1024, 4],
    [1366, 4],
    [1920, 5]
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await grid.evaluate((element) => ({
      columns: getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/)
        .length,
      overflow: element.scrollWidth > element.clientWidth,
      gradients: [element, ...element.querySelectorAll('li, li > div')].some(
        (node) => getComputedStyle(node).backgroundImage.includes('gradient(')
      )
    }));
    expect(layout).toEqual({ columns, overflow: false, gradients: false });
  }
});

test('carrega SVG sintético com proporção e navegação por teclado', async ({
  page
}) => {
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  await page.goto('/');
  const stylesheet = await page
    .locator('link[rel=stylesheet]')
    .first()
    .getAttribute('href');
  const brand = {
    id: 'marca-teste',
    name: 'Marca sintética',
    url: 'https://example.com/',
    logo: { src: '/images/sponsors/marca-teste.svg', width: 240, height: 80 }
  };
  const markup = renderToStaticMarkup(
    createElement(SponsorsSection, {
      wall: { published: [brand], demonstration: [] }
    })
  );
  await page.route('**/images/sponsors/marca-teste.svg', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80"><rect width="240" height="80" fill="currentColor"/></svg>'
    })
  );
  await page.route(brand.url, (route) =>
    route.fulfill({
      contentType: 'text/html',
      body: '<title>Destino sintético</title>'
    })
  );
  await page.setContent(
    `<!doctype html><link rel="stylesheet" href="${stylesheet}">${markup}`
  );
  const logo = page.getByRole('img', { name: brand.name });
  await expect(logo).toHaveCSS('object-fit', 'contain');
  await expect
    .poll(() =>
      logo.evaluate((img: HTMLImageElement) => [
        img.naturalWidth,
        img.naturalHeight
      ])
    )
    .toEqual([240, 80]);
  const link = page.getByRole('link', { name: brand.name });
  await page.keyboard.press('Tab');
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(brand.url);
});
