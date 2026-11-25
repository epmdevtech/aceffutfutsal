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
      // Normalized bounds marked on the About sources: faces and trophy,
      // the assembled community, and the heads around the coach.
      const aboutSubjects = [
        [0.34, 0.27, 0.67, 0.62],
        [0.04, 0.33, 0.95, 0.79],
        [0.04, 0.035, 0.92, 0.33]
      ];
      const aboutPhotos = [
        ...document.querySelectorAll<HTMLImageElement>('#sobre img')
      ].map((photo, index) => {
        const box = photo.getBoundingClientRect();
        const { objectFit, objectPosition } = getComputedStyle(photo);
        const [x, y] = objectPosition
          .split(' ')
          .map((position) => Number.parseFloat(position) / 100);
        const scale = Math.max(
          box.width / photo.naturalWidth,
          box.height / photo.naturalHeight
        );
        const width = photo.naturalWidth * scale;
        const height = photo.naturalHeight * scale;
        const offsetX = (box.width - width) * x;
        const offsetY = (box.height - height) * y;
        const [left, top, right, bottom] = aboutSubjects[index];
        return {
          objectFit,
          ratio: box.width / box.height,
          subjectsVisible:
            offsetX + left * width >= -1 &&
            offsetY + top * height >= -1 &&
            offsetX + right * width <= box.width + 1 &&
            offsetY + bottom * height <= box.height + 1
        };
      });
      return {
        count: photos.length,
        overlapsFaces,
        subjectsVisible,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        aboutPhotos,
        ratios: photos
          .slice(1)
          .filter((photo) => !photo.closest('#sobre'))
          .map((image) => {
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
    expect(layout.aboutPhotos, `viewport ${width}`).toHaveLength(3);
    for (const [index, photo] of layout.aboutPhotos.entries()) {
      expect(photo.objectFit).toBe('cover');
      expect(photo.subjectsVisible, `foto ${index + 1} em ${width}px`).toBe(
        true
      );
      if (index > 0) expect(photo.ratio).toBeCloseTo(5 / 3, 2);
    }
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
