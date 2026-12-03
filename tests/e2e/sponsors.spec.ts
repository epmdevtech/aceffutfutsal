import { expect, test } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SponsorsSection } from '../../src/features/home/SponsorsSection';
import { getSponsorWall } from '../../scripts/sponsor-wall';
import { sponsors } from '../../src/data/sponsors';

const { published } = getSponsorWall('production');
const prototype = process.env.ACEFF_PROTOTYPE === '1';
const sponsorDemo = process.env.ACEFF_SPONSOR_DEMO === '1' || prototype;
const sponsorLink = 'Fale sobre patrocínio no Instagram';
const sponsorInstagram = 'https://www.instagram.com/aceffutfutsal/';

test('renderiza somente apoios autorizados e preserva o CTA institucional', async ({
  page
}) => {
  test.skip(sponsorDemo, 'Exclusivo do build público');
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
  const response = await page.goto('/apoiadores');
  const rawHtml = await response?.text();
  const section = page.locator('#patrocinadores');
  await expect(section).toBeVisible();
  await expect(
    section.getByText('Demonstração para aprovação institucional')
  ).toHaveCount(0);
  await expect(
    section.getByRole('img', { name: 'Escudo da Aceffut' })
  ).toBeVisible();
  await expect(section).toHaveCSS('background-color', 'rgb(247, 245, 245)');
  await expect(section).toHaveCSS('background-image', 'none');
  for (const { logo } of getSponsorWall('sponsor-demo').demonstration) {
    expect(rawHtml).not.toContain(logo.src);
    expect(publicJavaScript).not.toContain(logo.src);
    expect(existsSync('dist' + logo.src)).toBe(false);
  }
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
    const picture = section.getByRole('img', { name });
    await picture.scrollIntoViewIfNeeded();
    await expect(picture).toHaveAttribute('src', logo.src);
    await expect(picture).toHaveCSS('object-fit', 'contain');
    await expect
      .poll(() =>
        picture.evaluate((img: HTMLImageElement) => [
          img.naturalWidth,
          img.naturalHeight
        ])
      )
      .toEqual([logo.width, logo.height]);
  }
  const cta = section.getByRole('link', { name: 'Seja um apoiador' });
  await expect(section.getByRole('link', { name: sponsorLink })).toHaveCount(0);
  expect(rawHtml).not.toContain(sponsorLink);
  expect(publicJavaScript).not.toContain(sponsorLink);
  await expect(cta).toHaveAttribute('href', '/matriculas');
  await expect(cta).toHaveCSS('background-color', 'rgb(112, 12, 18)');
  await expect(cta.locator('svg, img')).toHaveCount(0);
  await page.keyboard.press('Tab');
  await cta.focus();
  await expect(cta).toBeFocused();
  await expect(cta).toHaveCSS('outline-style', 'solid');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/matriculas$/);
  expect(failures).toEqual([]);
});

test('abre o contato de patrocínio por teclado em uma aba protegida @prototype', async ({
  context,
  page
}) => {
  test.skip(!prototype, 'Exclusivo da prévia combinada');
  await context.route(sponsorInstagram, (route) =>
    route.fulfill({ body: 'Perfil do Instagram simulado' })
  );
  await page.goto('/apoiadores');
  const inquiry = page.locator('#patrocinio');
  await expect(
    inquiry.getByRole('heading', {
      name: 'Apoie a formação no futsal',
      level: 2
    })
  ).toBeVisible();
  await expect(
    inquiry.getByText('Peça o contato de quem cuida dos apoios.', {
      exact: false
    })
  ).toBeVisible();

  const link = inquiry.getByRole('link', { name: sponsorLink });
  await expect(link).toHaveAttribute('href', sponsorInstagram);
  await expect(link).toHaveAttribute('target', '_blank');
  await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(link).toHaveAccessibleDescription('Abre em nova aba');
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);

  for (let tabCount = 0; tabCount < 40; tabCount++) {
    await page.keyboard.press('Tab');
    if (await link.evaluate((element) => element === document.activeElement)) {
      break;
    }
  }
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  const popup = context.waitForEvent('page');
  await page.keyboard.press('Enter');
  const instagram = await popup;
  await expect(instagram).toHaveURL(sponsorInstagram);
  expect(await instagram.evaluate(() => window.opener)).toBeNull();
  await expect(page).toHaveURL(/\/apoiadores$/);
  await instagram.close();
});

test.describe('Contato de patrocínio sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega a orientação e o link no HTML de Apoiadores @prototype', async ({
    page
  }) => {
    test.skip(!prototype, 'Exclusivo da prévia combinada');
    await page.goto('/apoiadores#patrocinio');
    const inquiry = page.locator('#patrocinio');
    await expect(inquiry.getByText('Abre em nova aba')).toBeVisible();
    await expect(
      inquiry.getByRole('link', { name: sponsorLink })
    ).toHaveAttribute('href', sponsorInstagram);
  });
});

test('isola a demonstração e carrega as artes locais disponíveis @sponsor-demo', async ({
  page
}, testInfo) => {
  test.skip(
    !sponsorDemo || testInfo.project.use.viewport?.width !== 1366,
    'Executado uma vez apenas no build demonstrativo'
  );
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('response', (res) => {
    if (
      new URL(res.url()).pathname.startsWith('/images/sponsors/') &&
      res.status() >= 400
    )
      errors.push(res.url());
  });
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  const response = await page.goto('/apoiadores');
  const section = page.locator('#patrocinadores');
  const preview = getSponsorWall(
    prototype ? 'prototype' : 'sponsor-demo'
  ).demonstration;
  if (prototype) {
    expect((await page.request.get('/galeria')).ok()).toBe(true);
    expect(preview.map(({ id }) => id)).toEqual(
      getSponsorWall('sponsor-demo').demonstration.map(({ id }) => id)
    );
  }
  await expect(page.locator('meta[name=robots]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );
  const list = section.getByRole('list', { name: 'Marcas da demonstração' });
  await expect(list).toHaveCount(preview.length ? 1 : 0);
  await expect(
    section.getByText('Demonstração para aprovação institucional')
  ).toHaveCount(preview.length ? 1 : 0);
  for (const { name, logo } of preview) {
    expect(await response?.text()).toContain(logo.src);
    const picture = list.getByRole('img', { name });
    await picture.scrollIntoViewIfNeeded();
    await expect(picture).toHaveCSS('object-fit', 'contain');
    await expect
      .poll(() =>
        picture.evaluate((img: HTMLImageElement) => [
          img.naturalWidth,
          img.naturalHeight
        ])
      )
      .toEqual([logo.width, logo.height]);
  }
  await expect(list.getByRole('link')).toHaveCount(0);
  expect(errors).toEqual([]);
});

test('centraliza as linhas e mantém a superfície única em oito larguras @sponsor-demo', async ({
  page
}, testInfo) => {
  test.skip(
    !sponsorDemo || testInfo.project.use.viewport?.width !== 1366,
    'Executado uma vez apenas no build demonstrativo'
  );
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  await page.goto('/apoiadores');
  const stylesheet = await page
    .locator('link[rel=stylesheet]')
    .first()
    .getAttribute('href');
  const brands = Array.from({ length: 14 }, (_, i) => ({
    id: 'fixture-' + i,
    name: 'Marca de teste ' + i,
    logo: { src: '/fixture.svg', width: 240, height: 80 }
  }));
  await page.route('**/fixture.svg', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80"><path d="M0 0H240V80H0Z"/></svg>'
    })
  );
  const markup = renderToStaticMarkup(
    createElement(SponsorsSection, {
      wall: { published: brands, demonstration: [] }
    })
  );
  await page.setContent(
    `<!doctype html><link rel="stylesheet" href="${stylesheet}">${markup}`
  );
  const section = page.getByRole('region', { name: 'Apoiadores da Aceffut' });
  const list = section.getByRole('list');
  await expect(list.getByRole('img')).toHaveCount(14);
  for (const [width, columns] of [
    [320, 2],
    [375, 2],
    [390, 2],
    [768, 3],
    [1024, 4],
    [1366, 5],
    [1440, 5],
    [1920, 5]
  ]) {
    await page.setViewportSize({ width, height: 900 });
    const layout = await list.evaluate((element) => {
      const bounds = element.getBoundingClientRect();
      const rows = new Map<number, Element[]>();
      for (const item of element.querySelectorAll('li')) {
        const top = item.getBoundingClientRect().top;
        const row = rows.get(top) ?? [];
        row.push(item);
        rows.set(top, row);
      }
      return {
        rows: [...rows.values()].map((row) => {
          const { left } = row[0].getBoundingClientRect();
          const { right } = row[row.length - 1].getBoundingClientRect();
          return {
            count: row.length,
            skew: Math.abs(
              (left + right) / 2 - (bounds.left + bounds.right) / 2
            )
          };
        }),
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        decorations: [
          element,
          ...element.querySelectorAll('li, li > span')
        ].some((node) => {
          const style = getComputedStyle(node);
          return (
            style.backgroundColor !== 'rgba(0, 0, 0, 0)' ||
            style.backgroundImage !== 'none' ||
            style.borderTopWidth !== '0px' ||
            style.boxShadow !== 'none'
          );
        })
      };
    });
    const sizes = Array.from({ length: Math.ceil(14 / columns) }, (_, row) =>
      Math.min(columns, 14 - columns * row)
    );
    expect(
      layout.rows.map(({ count }) => count),
      `largura ${width}`
    ).toEqual(sizes);
    expect(layout.rows.every(({ skew }) => skew < 1)).toBe(true);
    expect(layout.overflow).toBe(false);
    expect(layout.decorations).toBe(false);
  }
});

test('carrega SVG sintético com proporção e navegação por teclado', async ({
  page
}) => {
  await page.route('https://www.google.com/maps/**', (route) => route.abort());
  await page.goto('/apoiadores');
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
