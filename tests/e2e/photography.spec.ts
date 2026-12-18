import { expect, test } from '@playwright/test';

const tile = '#galeria .photo-action';
const activeTilt = 'data-photo-tilt-active';

test('o HTML inicial oferece o original e reserva o recorte de 8 px', async ({
  browser,
  baseURL
}) => {
  const page = await browser.newPage({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 }
  });
  try {
    await page.goto('/galeria');
    const link = page.locator(tile).first();
    await expect(link).toBeVisible();
    await expect(page.locator('.gallery-masonry')).toHaveCSS('gap', '12px');
    await expect(link.locator('.photo-frame')).toHaveCSS(
      'border-radius',
      '8px'
    );
    const original = await link.getAttribute('href');
    expect(original).toMatch(/^\/images\//);
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${original}$`));
  } finally {
    await page.close();
  }
});

test('Zoom sem tilt preserva a miniatura e o foco do lightbox', async ({
  page
}) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/galeria');
  const link = page.locator(tile).first();
  await link.scrollIntoViewIfNeeded();
  const box = (await link.boundingBox())!;
  const photo = link.locator('img');
  await page.mouse.move(box.x + box.width * 0.75, box.y + box.height * 0.25);
  await expect(link).not.toHaveAttribute(activeTilt);
  await expect(link.locator('.photo-frame')).toHaveCSS('transform', 'none');
  await expect(photo).toHaveCSS('transform', 'matrix(1.03, 0, 0, 1.03, 0, 0)');
  expect(await link.boundingBox()).toEqual(box);
  await link.dispatchEvent('pointercancel', { pointerType: 'mouse' });
  await expect(link).not.toHaveAttribute(activeTilt);
  await expect(link.locator('.photo-frame')).toHaveCSS('transform', 'none');
  await page.mouse.move(box.x + box.width * 0.45, box.y + box.height * 0.5);
  await expect(link).not.toHaveAttribute(activeTilt);
  await page.mouse.click(box.x + box.width * 0.45, box.y + box.height * 0.5);
  await expect(page.getByRole('dialog')).toBeVisible();
  await expect(link).not.toHaveAttribute(activeTilt);
  await page.keyboard.press('Escape');
  await expect(link).toBeFocused();
  expect(await link.boundingBox()).toEqual(box);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await link.hover();
  await expect(link).not.toHaveAttribute(activeTilt);
  await expect(photo).toHaveCSS('transform', 'none');
});

test('toque abre a foto com Tilt desativado', async ({ browser, baseURL }) => {
  const page = await browser.newPage({
    baseURL,
    hasTouch: true,
    viewport: { width: 390, height: 844 }
  });
  try {
    await page.goto('/galeria');
    await page.locator(tile).first().tap();
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator(`[${activeTilt}]`)).toHaveCount(0);
  } finally {
    await page.close();
  }
});

test('exibe o original quando o navegador rejeita abrir o diálogo', async ({
  page
}) => {
  await page.addInitScript(() => {
    HTMLDialogElement.prototype.showModal = () => {
      throw new Error('Diálogo indisponível');
    };
  });
  await page.goto('/galeria');
  const link = page.locator(tile).first();
  const original = await link.getAttribute('href');
  await link.click();
  await expect(page).toHaveURL(new RegExp(`${original}$`));
});

test('aplica o recorte às fotos elegíveis e mantém as exceções', async ({
  page
}) => {
  const photosByRoute = [
    ['/', 'img[data-reveal="image-mask"], #galeria .photo-frame img'],
    [
      '/sobre',
      '.aceff-about__founders-photo img, .aceff-about__pillar-photo img'
    ],
    ['/formacao', '.aceff-methodology__photo, .formation-panel__image img'],
    ['/noticias', '.news-cover:not([data-crest]) img'],
    [
      '/noticias/metodologia-iniciacao-ao-rendimento',
      'main > figure .photo-frame img'
    ]
  ] as const;

  for (const [path, selector] of photosByRoute) {
    await page.goto(path);
    const photos = page.locator(selector);
    expect(await photos.count(), path).toBeGreaterThan(0);
    for (const photo of await photos.all()) {
      expect(
        await photo.evaluate((image) => {
          const crop = image.closest('.photo-frame');
          return crop && getComputedStyle(crop).borderRadius;
        }),
        path
      ).toBe('8px');
    }
  }

  await page.goto('/');
  await expect(page.locator('.hero__image')).toHaveCSS('border-radius', '8px');
  await expect(page.locator('.photo-frame .hero__image')).toHaveCount(0);
  await expect(
    page.locator('header .photo-frame, footer .photo-frame')
  ).toHaveCount(0);
  await page.goto('/apoiadores');
  const supporterPhoto = page.locator('main .photo-frame');
  await expect(supporterPhoto).toHaveCount(1);
  await expect(supporterPhoto).toHaveCSS('border-radius', '8px');
});
