import { expect, test } from '@playwright/test';

const viewports = [
  [320, 568],
  [375, 667],
  [390, 844],
  [430, 932],
  [768, 1024],
  [1024, 768],
  [1366, 768],
  [1440, 900],
  [1920, 1080]
];

test('preserva os rostos, a taça e as proporções institucionais em nove viewports', async ({
  page
}, testInfo) => {
  test.skip(
    testInfo.project.use.viewport?.width !== 1366,
    'Matriz sem repetição por projeto'
  );
  await page.route('https://www.google.com/maps/**', (route) =>
    route.fulfill({ contentType: 'text/html', body: '' })
  );
  await page.goto('/');
  for (const [width, height] of viewports) {
    await page.setViewportSize({ width, height });
    const layout = await page.evaluate(async () => {
      const selector =
        'main #hero img, main #sobre img, main img[src$="treinador-orientacao.webp"]';
      const photos = [...document.querySelectorAll<HTMLImageElement>(selector)];
      await Promise.all(
        photos.map((image) => {
          image.loading = 'eager';
          return image.decode();
        })
      );
      const image = photos[0].getBoundingClientRect();
      const hero = document.querySelector('#hero')!.getBoundingClientRect();
      const header = document.querySelector('header')!.getBoundingClientRect();
      // Regions marked on the 1170 × 780 source.
      const scale = Math.max(image.width / 1170, image.height / 780);
      const positionX =
        Number.parseFloat(getComputedStyle(photos[0]).objectPosition) / 100;
      const imageLeft = image.left + (image.width - 1170 * scale) * positionX;
      const project = (
        left: number,
        top: number,
        right: number,
        bottom: number
      ) => ({
        left: imageLeft + left * scale,
        top: image.top + top * scale,
        right: imageLeft + right * scale,
        bottom: image.top + bottom * scale
      });
      const faces = project(270, 90, 1012, 373);
      const trophy = project(724, 365, 842, 725);
      const subjectsVisible = [faces, trophy].every(
        ({ left, top, right, bottom }) =>
          left >= hero.left &&
          right <= hero.right &&
          top >= header.bottom &&
          bottom <= hero.bottom
      );
      const labels = [
        ...document.querySelectorAll(
          '#hero h1, #hero p, #hero a, #hero dt, #hero dd'
        )
      ];
      const overlapsFaces = labels.some((element) => {
        const range = document.createRange();
        range.selectNodeContents(element);
        return [...range.getClientRects()].some(
          (rect) =>
            faces.left < rect.right &&
            faces.right > rect.left &&
            faces.top < rect.bottom &&
            faces.bottom > rect.top
        );
      });
      return {
        count: photos.length,
        overlapsFaces,
        subjectsVisible,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        ratios: photos.slice(1).map((image) => {
          const box = image.getBoundingClientRect();
          return Math.abs(
            box.width / box.height - image.naturalWidth / image.naturalHeight
          );
        })
      };
    });
    expect(layout.count, `viewport ${width}`).toBe(5);
    expect(layout.overlapsFaces, `viewport ${width}`).toBe(false);
    expect(layout.subjectsVisible, `viewport ${width}`).toBe(true);
    expect(layout.overflow, `viewport ${width}`).toBe(false);
    for (const ratio of layout.ratios) expect(ratio).toBeLessThan(0.02);
  }
});

test('a capa da notícia preserva a foto no React e no HTML estático', async ({
  page,
  request
}) => {
  await page.goto('/noticias');
  const thumbnail = page.getByRole('main').locator('article img').first();
  await expect(thumbnail).toHaveCSS('border-radius', '0px');
  await expect(thumbnail.locator('..')).toHaveCSS('border-top-width', '0px');
  const route = '/noticias/metodologia-iniciacao-ao-rendimento';
  await page.goto(route);
  const cover = page.getByRole('main').locator('figure img').first();
  await expect(cover.locator('..')).toHaveCSS('border-top-width', '0px');
  await expect(cover.locator('..').locator('figcaption')).toHaveCount(0);
  await expect(cover).toHaveAttribute('width', '1080');
  await expect(cover).toHaveAttribute('height', '1350');
  const html = await (await request.get(route)).text();
  expect(html).toMatch(
    /<img[^>]*treinador-orientacao\.webp[^>]*width="1080"[^>]*height="1350"/
  );
});
