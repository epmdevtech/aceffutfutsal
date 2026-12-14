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
  [1920, 1080],
  [2560, 1080]
];

test('preserva os rostos, a taça e as proporções institucionais em dez viewports', async ({
  page
}, testInfo) => {
  test.skip(
    testInfo.project.use.viewport?.width !== 1366,
    'Matriz sem repetição por projeto'
  );
  const aboutPage = await page.context().newPage();
  const formationPage = await page.context().newPage();
  await Promise.all([
    page.goto('/'),
    aboutPage.goto('/sobre'),
    formationPage.goto('/formacao')
  ]);
  for (const [width, height] of viewports) {
    await Promise.all(
      [page, aboutPage, formationPage].map((currentPage) =>
        currentPage.setViewportSize({ width, height })
      )
    );
    const heroLayout = await page
      .locator('#hero img')
      .evaluate(async (photo: HTMLImageElement) => {
        await photo.decode();
        const image = photo.getBoundingClientRect();
        const hero = document.querySelector('#hero')!.getBoundingClientRect();
        const panel = document.querySelector('.hero__panel')!;
        const header = document
          .querySelector('header')!
          .getBoundingClientRect();

        function polygonTest(rect: DOMRect, clipPath: string) {
          const vertices = clipPath
            .slice('polygon('.length, -1)
            .split(',')
            .map((pair) =>
              pair
                .trim()
                .split(/\s+/)
                .map((coordinate) => Number.parseFloat(coordinate) / 100)
            );
          return (left: number, top: number) => {
            const x = (left - rect.left) / rect.width;
            const y = (top - rect.top) / rect.height;
            let inside = false;
            for (
              let i = 0, j = vertices.length - 1;
              i < vertices.length;
              j = i++
            ) {
              const [xi, yi] = vertices[i];
              const [xj, yj] = vertices[j];
              if (
                yi > y !== yj > y &&
                x < xi + ((xj - xi) * (y - yi)) / (yj - yi)
              ) {
                inside = !inside;
              }
            }
            return inside;
          };
        }

        // Regions marked on the 1170 × 780 source.
        const { objectFit, objectPosition, clipPath } = getComputedStyle(photo);
        const fit = objectFit === 'contain' ? Math.min : Math.max;
        const scale = fit(image.width / 1170, image.height / 780);
        const [positionX, positionY] = objectPosition
          .split(' ')
          .map((position) => Number.parseFloat(position) / 100);
        const imageLeft = image.left + (image.width - 1170 * scale) * positionX;
        const imageTop = image.top + (image.height - 780 * scale) * positionY;
        const project = (
          left: number,
          top: number,
          right: number,
          bottom: number
        ) => ({
          left: imageLeft + left * scale,
          top: imageTop + top * scale,
          right: imageLeft + right * scale,
          bottom: imageTop + bottom * scale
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
        const insidePhoto = polygonTest(image, clipPath);
        const underPanel = polygonTest(
          panel.getBoundingClientRect(),
          getComputedStyle(panel, '::before').clipPath
        );
        const subjectsClear = [faces, trophy].every(
          ({ left, top, right, bottom }) => {
            const centerX = (left + right) / 2;
            const centerY = (top + bottom) / 2;
            return [left, centerX, right].every((x) =>
              [top, centerY, bottom].every(
                (y) => insidePhoto(x, y) && !underPanel(x, y)
              )
            );
          }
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
          overlapsFaces,
          subjectsVisible,
          subjectsClear,
          overflow: document.documentElement.scrollWidth > innerWidth
        };
      });
    expect(heroLayout).toEqual({
      overlapsFaces: false,
      subjectsVisible: true,
      subjectsClear: true,
      overflow: false
    });

    const aboutPhotos = await aboutPage
      .locator('#sobre img')
      .evaluateAll(async (images) => {
        // Normalized bounds marked on the About sources: faces and trophy,
        // the assembled community, and the heads around the coach.
        const aboutSubjects = [
          [0.34, 0.27, 0.67, 0.62],
          [0.04, 0.33, 0.95, 0.79],
          [0.04, 0.035, 0.92, 0.33]
        ];
        return Promise.all(
          images.map(async (item, index) => {
            const photo = item as HTMLImageElement;
            photo.loading = 'eager';
            await photo.decode();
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
          })
        );
      });
    expect(aboutPhotos, `viewport ${width}`).toHaveLength(3);
    expect(
      await aboutPage.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
    for (const [index, photo] of aboutPhotos.entries()) {
      expect(photo.objectFit).toBe('cover');
      expect(photo.subjectsVisible, `foto ${index + 1} em ${width}px`).toBe(
        true
      );
      if (index > 0) expect(photo.ratio).toBeCloseTo(5 / 3, 2);
    }
    const training = formationPage.locator('.aceff-methodology__photo');
    const box = (await training.boundingBox())!;
    expect(box.width / box.height).toBeCloseTo(22 / 27, 2);
    await expect(training).toHaveCSS('object-fit', 'cover');
    await training.evaluate((img: HTMLImageElement) => {
      img.loading = 'eager';
      return img.decode();
    });
    expect(
      await formationPage.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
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
