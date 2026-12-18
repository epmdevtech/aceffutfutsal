import { expect, test } from '@playwright/test';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { getFormationMedia, getGallery } from '../../scripts/gallery';
import { galleryItems } from '../../src/data/gallery';
import { GALLERY_CATEGORIES } from '../../src/content/schemas/gallery';

const prototype = process.env.ACEFF_PROTOTYPE === '1';
const demo = process.env.ACEFF_GALLERY_DEMO === '1' || prototype;
const photos = getGallery(
  prototype ? 'prototype' : demo ? 'gallery-demo' : 'production'
);

test('build público filtra o acervo da página de galeria', async ({
  page,
  request
}) => {
  test.skip(demo, 'Contrato do build público');
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const response = await page.goto('/galeria');
  if (photos.full.length === 0) {
    expect(response?.status()).toBe(404);
    expect(sitemap).not.toContain('/galeria</loc>');
    return;
  }
  expect(sitemap).toContain('/galeria</loc>');
  const section = page.getByRole('region', { name: 'Aceffut em imagens' });
  await expect(section).toHaveAttribute('id', 'galeria');
  await expect(
    section.getByRole('link', { name: /^Ver imagem ampliada:/ })
  ).toHaveCount(photos.full.length);
  const html = await response?.text();
  const bundle = readdirSync('dist/assets')
    .filter((file) => file.endsWith('.js'))
    .map((file) => readFileSync(`dist/assets/${file}`, 'utf-8'))
    .join('\n');
  const formation = new Set(
    getFormationMedia('production').photos.map(({ id }) => id)
  );
  for (const photo of galleryItems.filter(
    ({ publicationApproved }) => !publicationApproved
  )) {
    await expect(section.getByAltText(photo.alt, { exact: true })).toHaveCount(
      0
    );
    const usedInFormation = formation.has(photo.id);
    if (!usedInFormation) {
      expect(html).not.toContain(photo.alt);
      expect(bundle).not.toContain(photo.alt);
    }
    expect(existsSync('dist' + photo.thumbnailSmall)).toBe(usedInFormation);
    expect(
      existsSync(
        'dist' + photo.thumbnailSmall.replace(/-320\.webp$/, '-432.webp')
      )
    ).toBe(false);
    for (const field of ['src', 'thumbnail'] as const) {
      const shared = photo.sharedAssets?.includes(field) ?? false;
      expect(existsSync('dist' + photo[field])).toBe(
        shared || (usedInFormation && field === 'thumbnail')
      );
    }
  }
});

test('prévia editorial carrega o acervo e mantém os filtros @gallery-demo', async ({
  page
}, testInfo) => {
  test.skip(
    !demo || testInfo.project.use.viewport?.width !== 1366,
    'Matriz executada uma vez na prévia'
  );
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('response', (response) => {
    if (response.url().includes('/images/') && !response.ok())
      failures.push(response.url());
  });
  await page.goto('/galeria');
  const section = page.getByRole('region', { name: 'Aceffut em imagens' });
  const assets = section.getByRole('list').locator('img');
  await expect(assets).toHaveCount(photos.full.length);
  const sources = await assets.evaluateAll(async (images) =>
    Promise.all(
      images.map(async (item) => {
        const image = item as HTMLImageElement;
        image.loading = 'eager';
        await image.decode();
        return image.src;
      })
    )
  );
  expect(new Set(sources).size).toBe(photos.full.length);
  expect(failures).toEqual([]);
  const filters = section.getByRole('group', { name: 'Filtros da Galeria' });
  for (const category of GALLERY_CATEGORIES) {
    await filters.getByRole('button', { name: category, exact: true }).click();
    const expected = photos.full.filter(
      (photo) => category === 'Todos' || photo.categories.includes(category)
    );
    await expect(assets).toHaveCount(expected.length);
  }
});

test('filtra Atletas e amplia com teclado, proporção e retorno de foco @gallery-demo', async ({
  page
}) => {
  test.skip(!demo, 'Interações com fotos reais ocorrem na prévia');
  await page.goto('/galeria');
  const section = page.getByRole('region', { name: 'Aceffut em imagens' });
  const group = section.getByRole('group', { name: 'Filtros da Galeria' });
  const athletes = group.getByRole('button', { name: 'Atletas' });
  await athletes.focus();
  await page.keyboard.press('Enter');
  await expect(athletes).toHaveAttribute('aria-pressed', 'true');
  await expect(athletes).toHaveCSS('color', 'rgb(112, 12, 18)');
  await expect(athletes).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  const action = section.getByRole('link', { name: /^Ver imagem ampliada:/ });
  await expect(action).toHaveCount(
    photos.full.filter(({ categories }) => categories.includes('Atletas'))
      .length
  );
  const first = action.first();
  const expected = photos.full.find(({ categories }) =>
    categories.includes('Atletas')
  )!;
  const requests: string[] = [];
  page.on('request', (request) =>
    requests.push(new URL(request.url()).pathname)
  );
  expect(
    await page.evaluate(
      (src) =>
        performance.getEntriesByName(new URL(src, location.href).href).length,
      expected.src
    )
  ).toBe(0);
  await first.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  const close = dialog.getByRole('button', {
    name: 'Fechar visualização ampliada'
  });
  await expect(close).toBeFocused();
  const picture = dialog.getByRole('img');
  await picture.evaluate((image: HTMLImageElement) => image.decode());
  expect(requests).toContain(expected.src);
  await expect(picture).toHaveCSS('object-fit', 'contain');
  const ratios = await picture.evaluate((image: HTMLImageElement) => ({
    rendered: image.clientWidth / image.clientHeight,
    original: image.naturalWidth / image.naturalHeight
  }));
  expect(ratios.rendered).toBeCloseTo(ratios.original, 2);
  await page.keyboard.press('Shift+Tab');
  await expect(
    dialog.getByRole('button', { name: 'Próxima imagem' })
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(close).toBeFocused();
  const original = await picture.getAttribute('src');
  await page.keyboard.press('ArrowRight');
  await expect(picture).not.toHaveAttribute('src', original ?? '');
  await expect(dialog.getByRole('status')).toContainText('2 de');
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(first).toBeFocused();
  await group.getByRole('button', { name: 'Jogos' }).click();
  await expect(action.first()).toHaveAccessibleName(
    `Ver imagem ampliada: ${expected.alt}`
  );
});

test('galeria completa abre pelo menu, preserva rotas e entrega HTML estático @gallery-demo', async ({
  page,
  request
}) => {
  test.skip(!demo, 'Acervo completo disponível na prévia');
  await page.goto('/');
  const trigger = page.getByRole('button', { name: 'Abrir menu de navegação' });
  if (await trigger.isVisible()) await trigger.click();
  await page
    .getByRole('navigation', { name: /Navegação (Principal|Mobile)/ })
    .getByRole('link', { name: 'Galeria', exact: true })
    .click();
  await expect(page).toHaveURL(/\/galeria$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'Aceffut em imagens' })
  ).toBeVisible();
  await expect(
    page
      .locator('#galeria')
      .getByRole('link', { name: /^Ver imagem ampliada:/ })
  ).toHaveCount(photos.full.length);
  const ratios = await page
    .locator('#galeria img')
    .evaluateAll(async (images) =>
      Promise.all(
        images.map(async (image) => {
          const photo = image as HTMLImageElement;
          photo.loading = 'eager';
          await photo.decode();
          return Math.abs(
            photo.clientWidth / photo.clientHeight -
              photo.naturalWidth / photo.naturalHeight
          );
        })
      )
    );
  for (const ratio of ratios) expect(ratio).toBeLessThan(0.02);
  const response = await request.get('/galeria');
  expect(response.ok()).toBe(true);
  const html = await response.text();
  expect(html).toContain(
    '<title>Aceffut em imagens | Galeria de fotos</title>'
  );
  expect(html).toContain('noindex, nofollow');
  expect(html).toContain('/galeria"');
  expect(html).toContain(photos.full[0].thumbnail);
  await expect(
    page.locator('header nav a[href="/galeria"]').first()
  ).toHaveText('Galeria');
});

test('galeria completa compacta as colunas e preserva a ordem do lightbox @gallery-demo', async ({
  page
}, testInfo) => {
  test.skip(
    !demo || testInfo.project.use.viewport?.width !== 1366,
    'Matriz executada uma vez na prévia da galeria completa'
  );
  test.setTimeout(90000);
  const failures: string[] = [];
  page.on('pageerror', (error) => failures.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') failures.push(message.text());
  });
  let releaseThumbnails = () => {};
  const thumbnailsReady = new Promise<void>((resolve) => {
    releaseThumbnails = resolve;
  });
  await page.route('**/images/thumbnails/**', async (route) => {
    await thumbnailsReady;
    await route.continue();
  });

  try {
    await page.goto('/galeria', { waitUntil: 'domcontentloaded' });
    const gallery = page.getByRole('region', { name: 'Aceffut em imagens' });
    const list = gallery.getByRole('list');
    const filters = gallery.getByRole('group', { name: 'Filtros da Galeria' });
    const photosOnPage = list.locator('img');
    await expect(photosOnPage).toHaveCount(photos.full.length);

    const readLayout = () =>
      list.evaluate((element) => {
        const frame = element.getBoundingClientRect();
        return {
          height: frame.height,
          overflow: document.documentElement.scrollWidth > innerWidth,
          tiles: [...element.children].map((tile) => {
            const image = tile.querySelector('img')!;
            const box = tile.getBoundingClientRect();
            return {
              x: box.x - frame.x,
              y: box.y - frame.y,
              width: box.width,
              height: box.height,
              intrinsicRatio:
                Number(image.getAttribute('width')) /
                Number(image.getAttribute('height'))
            };
          })
        };
      });

    const settleLayout = () =>
      page.evaluate(
        () =>
          new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve))
          )
      );

    const viewports = [
      [320, 568, 1],
      [390, 844, 1],
      [430, 932, 1],
      [768, 1024, 2],
      [1024, 768, 3],
      [1366, 768, 3],
      [1440, 900, 4],
      [1920, 1080, 4],
      [2560, 1080, 4]
    ];
    const reservedLayouts = new Map<
      number,
      Awaited<ReturnType<typeof readLayout>>
    >();
    for (const [width, height, columns] of viewports) {
      await page.setViewportSize({ width, height });
      for (const category of GALLERY_CATEGORIES) {
        const expected = photos.full.filter(
          (photo) => category === 'Todos' || photo.categories.includes(category)
        );
        await filters
          .getByRole('button', { name: category, exact: true })
          .click();
        await expect(photosOnPage).toHaveCount(expected.length);
        if (expected.length === 0) continue;
        await settleLayout();
        const layout = await readLayout();
        if (category === 'Todos') reservedLayouts.set(width, layout);
        expect(layout.overflow, `${width} / ${category}`).toBe(false);
        const bottoms = new Map<number, number>();
        let lastY = 0;
        for (const tile of layout.tiles) {
          const key = Math.round(tile.x);
          const precedingBottom = bottoms.get(key);
          const expectedY =
            precedingBottom === undefined
              ? 0
              : precedingBottom + (width >= 1024 ? 16 : 12);
          expect(
            Math.abs(tile.y - expectedY),
            `${width} / ${category}`
          ).toBeLessThan(1.5);
          expect(tile.y + 0.5).toBeGreaterThanOrEqual(lastY);
          expect(tile.width / tile.height).toBeCloseTo(tile.intrinsicRatio, 2);
          bottoms.set(key, tile.y + tile.height);
          lastY = tile.y;
        }
        expect(bottoms.size).toBe(Math.min(columns, expected.length));
        expect(
          Math.abs(layout.height - Math.max(...bottoms.values()))
        ).toBeLessThan(1.5);
      }
    }

    releaseThumbnails();
    await filters.getByRole('button', { name: 'Todos', exact: true }).click();
    for (const [width, height] of viewports) {
      await page.setViewportSize({ width, height });
      await photosOnPage.evaluateAll(async (images) => {
        await Promise.all(
          images.map((element) => {
            const image = element as HTMLImageElement;
            image.loading = 'eager';
            return image.decode();
          })
        );
      });
      await settleLayout();
      expect(await readLayout()).toEqual(reservedLayouts.get(width));
    }
    await filters.getByRole('button', { name: 'Atletas', exact: true }).click();
    const tiles = list.getByRole('link');
    await expect(tiles.first().locator('img')).toHaveCSS(
      'object-fit',
      'contain'
    );
    await tiles.first().focus();
    await page.keyboard.press('Tab');
    await expect(tiles.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    const dialog = page.getByRole('dialog');
    const athletes = photos.full.filter(({ categories }) =>
      categories.includes('Atletas')
    );
    await expect(dialog.getByRole('img')).toHaveAttribute(
      'src',
      athletes[1].src
    );
    await page.keyboard.press('ArrowRight');
    await expect(dialog.getByRole('img')).toHaveAttribute(
      'src',
      athletes[2].src
    );
    await page.keyboard.press('Escape');
    await expect(tiles.nth(1)).toBeFocused();
    expect(failures).toEqual([]);
  } finally {
    releaseThumbnails();
  }
});
