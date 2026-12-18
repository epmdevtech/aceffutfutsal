import { expect, test } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { SponsorsSection } from '../../src/features/home/SponsorsSection';
import { getSponsorWall } from '../../scripts/sponsor-wall';
import { sponsors } from '../../src/data/sponsors';
import { getAchievementsPresentation } from '../../src/data/achievements';
import { getSocialProgram } from '../../src/data/social-program';

const { published } = getSponsorWall('production');
const prototype = process.env.ACEFF_PROTOTYPE === '1';
const sponsorDemo = process.env.ACEFF_SPONSOR_DEMO === '1' || prototype;
const sponsorLink = 'Abrir Instagram';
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
    section.getByRole('heading', { name: 'Apoiadores da Aceffut' })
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
  const cta = section.getByRole('link', { name: sponsorLink });
  await expect(cta).toHaveAttribute('href', sponsorInstagram);
  await expect(section.locator('a[href="/matriculas"]')).toHaveCount(0);
  await expect(cta).toHaveCSS('background-color', 'rgb(112, 12, 18)');
  await expect(cta.locator('svg, img')).toHaveCount(1);
  await page.keyboard.press('Tab');
  await cta.focus();
  await expect(cta).toBeFocused();
  await expect(cta).toHaveCSS('outline-style', 'solid');
  expect(failures).toEqual([]);
});

test('vai da Home ao contato de patrocínio por teclado em uma aba protegida', async ({
  context,
  page,
  request
}) => {
  await context.route(sponsorInstagram, (route) =>
    route.fulfill({ body: 'Perfil do Instagram simulado' })
  );
  await page.goto('/');
  const homeSponsors = page.getByRole('region', {
    name: 'Apoiadores da Aceffut'
  });
  const entry = homeSponsors.getByRole('link', {
    name: 'Conheça os apoiadores'
  });
  await expect(entry).toHaveAttribute('href', '/apoiadores');
  await entry.focus();
  await expect(entry).toHaveCSS('outline-style', 'solid');
  await entry.press('Enter');
  await expect(page).toHaveURL(/\/apoiadores$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Apoiadores da Aceffut'
  );
  const content = page.getByRole('main');
  await expect(content.locator('a[href^="/matriculas"]')).toHaveCount(0);
  await expect(
    content
      .getByRole('list', { name: 'Marcas apoiadoras da Aceffut' })
      .getByRole('img')
  ).toHaveCount(published.length);
  expect((await request.get('/patrocinadores')).status()).toBe(404);
  const inquiry = page.locator('#patrocinio');
  await expect(
    inquiry.getByRole('heading', {
      name: 'Apoie a formação no futsal',
      level: 2
    })
  ).toBeVisible();
  await expect(
    inquiry.getByText('Apresente sua empresa e sua ideia de apoio.', {
      exact: false
    })
  ).toBeVisible();

  const link = inquiry.getByRole('link', { name: sponsorLink });
  await expect(content.locator(`a[href="${sponsorInstagram}"]`)).toHaveCount(1);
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

test('apresenta os recortes autorizados com data e fonte', async ({
  page,
  request
}) => {
  await page.goto('/apoiadores');
  const impact = page.getByRole('region', {
    name: 'Atuação esportiva e social'
  });
  await expect(impact.getByRole('article')).toHaveCount(2);
  const photo = impact.getByRole('img', {
    name: 'Equipe da Aceffut caminha na quadra com um troféu'
  });
  await expect(photo).toHaveAttribute(
    'src',
    '/images/championships/volta-olimpica.webp'
  );
  const photoBox = (await photo.boundingBox())!;
  const headingBox = (await impact
    .getByRole('heading', { level: 2 })
    .boundingBox())!;
  if ((page.viewportSize()?.width ?? 0) >= 1024) {
    expect(photoBox.x + photoBox.width).toBeLessThan(headingBox.x);
  } else {
    expect(photoBox.y + photoBox.height).toBeLessThan(headingBox.y);
  }
  const sport = impact
    .getByRole('article')
    .filter({ hasText: 'Título Sub-12' });
  await expect(sport.locator('time')).toHaveAttribute('datetime', '2025');
  await expect(sport).toContainText(
    'título Sub-12 do Estadual Novo Futsal Paraná'
  );
  await expect(
    sport.getByRole('link', { name: 'Prefeitura de Toledo' })
  ).toHaveAttribute(
    'href',
    'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025'
  );
  const social = impact
    .getByRole('article')
    .filter({ hasText: 'Mais de 150 inscritos' });
  await expect(social.locator('time')).toHaveAttribute('datetime', '2024-06');
  await expect(social).toContainText('mais de 150 inscritos');
  await expect(social).toContainText('Jardim Europa e do Coopagro');
  await expect(
    social.getByRole('link', { name: 'Prati-Donaduzzi via Sindusfarma' })
  ).toHaveAttribute(
    'href',
    'https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar'
  );
  expect((await request.get('/conquistas')).status()).toBe(
    getAchievementsPresentation(prototype).seasons.length > 0 ? 200 : 404
  );
  expect((await request.get('/projetos-sociais')).status()).toBe(
    getSocialProgram(prototype) ? 200 : 404
  );
});

test('copia a mensagem de patrocínio e permite a seleção manual', async ({
  page,
  context
}) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/apoiadores#patrocinio');
  const inquiry = page.locator('#patrocinio');
  const message = inquiry.getByText(/^Olá! Falo pela/);
  await expect(message).toContainText('[empresa]');
  await expect(message).toContainText('pessoa responsável pelas parcerias');
  const copy = inquiry.getByRole('button');
  const status = inquiry.getByRole('status');
  await copy.focus();
  await expect(copy).toHaveCSS('outline-style', 'solid');
  expect((await copy.boundingBox())?.height).toBeGreaterThanOrEqual(48);
  const initial = (await copy.boundingBox())!;
  const text = await message.textContent();

  await page.evaluate(() => {
    const clipboard = navigator.clipboard;
    const write = clipboard.writeText.bind(clipboard);
    clipboard.writeText = (value) =>
      new Promise<void>((resolve) => {
        window.addEventListener('release-sponsor-copy-test', () => resolve(), {
          once: true
        });
      }).then(() => write(value));
  });

  await copy.press('Enter');
  await expect(copy).toHaveAccessibleName('Copiar mensagem');
  await expect(status).toBeEmpty();
  await page.evaluate(() =>
    window.dispatchEvent(new Event('release-sponsor-copy-test'))
  );
  await expect(copy).toHaveAccessibleName('Mensagem copiada');
  await expect(status).toHaveText('Mensagem copiada');
  await expect(copy).toBeFocused();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(text);
  expect((await copy.boundingBox())?.width).toBe(initial.width);
  await expect(copy).toHaveAccessibleName('Copiar mensagem', { timeout: 4500 });

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined
    });
  });
  await copy.press('Enter');
  await expect(copy).toHaveAccessibleName('Não foi possível copiar');
  await expect(status).toContainText('Copie a mensagem manualmente.');
  await expect(copy).toBeFocused();
  expect((await copy.boundingBox())?.width).toBe(initial.width);
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
    text
  );

  await page.evaluate(() => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: () => Promise.reject(new DOMException('Cópia bloqueada'))
      }
    });
  });
  await copy.press('Enter');
  await expect(copy).toHaveAccessibleName('Não foi possível copiar');
  await expect(copy).toBeEnabled();
  expect(await page.evaluate(() => window.getSelection()?.toString())).toBe(
    text
  );
});

test('preserva o fluxo de patrocínio a 320px com movimento reduzido', async ({
  page
}, testInfo) => {
  test.skip(
    testInfo.project.use.viewport?.width !== 390,
    'Reflow sem repetição por projeto'
  );
  await page.setViewportSize({ width: 320, height: 568 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/apoiadores#patrocinio');
  const inquiry = page.locator('#patrocinio');
  const copy = inquiry.getByRole('button', { name: 'Copiar mensagem' });
  const instagram = inquiry.getByRole('link', { name: sponsorLink });
  await expect(inquiry.locator('[data-reveal-state]')).toHaveCount(0);
  await expect(copy).toBeVisible();
  await expect(instagram).toBeVisible();
  const copyBox = (await copy.boundingBox())!;
  const instagramBox = (await instagram.boundingBox())!;
  expect(instagramBox.y).toBeGreaterThan(copyBox.y + copyBox.height);
  expect(instagramBox.width).toBe(copyBox.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320
  );
});

test.describe('Contato de patrocínio sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega a orientação e o link no HTML de Apoiadores', async ({
    page
  }) => {
    await page.goto('/apoiadores#patrocinio');
    const inquiry = page.locator('#patrocinio');
    await expect(
      inquiry.getByText('Selecione o texto para copiar a mensagem manualmente.')
    ).toBeVisible();
    await expect(
      inquiry.getByRole('button', { name: 'Copiar mensagem' })
    ).toHaveCount(0);
    await expect(inquiry.getByText(/^Olá! Falo pela/)).toBeVisible();
    await expect(
      page
        .getByRole('region', { name: 'Atuação esportiva e social' })
        .getByRole('article')
    ).toHaveCount(2);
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
