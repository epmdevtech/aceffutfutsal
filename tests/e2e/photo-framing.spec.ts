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

    const aboutSubjects = [
      {
        selector: '.aceff-about__founders-photo img',
        bounds: [0.34, 0.27, 0.67, 0.62]
      },
      {
        selector:
          '#sobre-pilar-integracao-familiar-painel img:not([aria-hidden])',
        bounds: [0.04, 0.33, 0.95, 0.79],
        tab: 'Integração familiar'
      },
      {
        selector:
          '#sobre-pilar-formacao-integral-painel img:not([aria-hidden])',
        bounds: [0.04, 0.035, 0.92, 0.33],
        tab: 'Formação integral'
      }
    ];
    for (const [index, { selector, bounds, tab }] of aboutSubjects.entries()) {
      if (tab) await aboutPage.getByRole('button', { name: tab }).click();
      const photo = aboutPage.locator(selector);
      await expect(photo).toBeVisible();
      const { objectFit, ratio, subjectsVisible } = await photo.evaluate(
        async (image, [left, top, right, bottom]) => {
          const element = image as HTMLImageElement;
          element.loading = 'eager';
          await element.decode();
          const box = element.getBoundingClientRect();
          const { objectFit, objectPosition } = getComputedStyle(element);
          const [x, y] = objectPosition
            .split(' ')
            .map((position) => Number.parseFloat(position) / 100);
          const scale = Math.max(
            box.width / element.naturalWidth,
            box.height / element.naturalHeight
          );
          const imageWidth = element.naturalWidth * scale;
          const imageHeight = element.naturalHeight * scale;
          const offsetX = (box.width - imageWidth) * x;
          const offsetY = (box.height - imageHeight) * y;
          return {
            objectFit,
            ratio: box.width / box.height,
            subjectsVisible:
              offsetX + left * imageWidth >= -1 &&
              offsetY + top * imageHeight >= -1 &&
              offsetX + right * imageWidth <= box.width + 1 &&
              offsetY + bottom * imageHeight <= box.height + 1
          };
        },
        bounds
      );
      expect(objectFit).toBe('cover');
      expect(subjectsVisible, `foto ${index + 1} em ${width}px`).toBe(true);
      if (index > 0) expect(ratio).toBeCloseTo(5 / 3, 2);
    }
    expect(
      await aboutPage.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth
      )
    ).toBe(true);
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
