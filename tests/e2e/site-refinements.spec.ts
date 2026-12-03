import { expect, test } from '@playwright/test';

const article = '/noticias/metodologia-iniciacao-ao-rendimento';

test.beforeEach(async ({ page }) => {
  await page.route('https://tile.openstreetmap.org/**', (route) =>
    route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"/>'
    })
  );
});

test('carrega o brasão transparente e os ícones atuais', async ({
  page,
  request
}) => {
  await page.goto(article);
  const brand = page.getByRole('link', {
    name: /Aceffut Toledo.*Página inicial/i
  });
  await expect(brand).toHaveAttribute('href', '/');
  const crest = brand.locator('img');
  await expect(crest).toHaveAttribute(
    'src',
    '/images/brand/aceff-crest-v2.webp'
  );
  const image = await crest.evaluate(async (img: HTMLImageElement) => {
    await img.decode();
    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const context = canvas.getContext('2d')!;
    context.drawImage(img, 0, 0);
    return {
      width: img.naturalWidth,
      displayed: img.clientWidth,
      corner: context.getImageData(0, 0, 1, 1).data[3],
      center: context.getImageData(68, 68, 1, 1).data[3]
    };
  });
  expect(image.width).toBeGreaterThanOrEqual(image.displayed * 2);
  expect(image.corner).toBe(0);
  expect(image.center).toBe(255);

  const icons = page.locator(
    'head link[rel="icon"], head link[rel="apple-touch-icon"]'
  );
  await expect(icons).toHaveCount(3);
  await expect(icons.first()).toHaveAttribute('sizes', '16x16 32x32 48x48');
  for (const icon of await icons.all()) {
    const href = await icon.getAttribute('href');
    expect(href).toMatch(/-v2\.(?:ico|png)$/);
    const response = await request.get(href!);
    expect(response.ok()).toBe(true);
    expect(response.headers()['content-type']).toMatch(/^image\//);
  }
  await expect(page.locator('link[href="/favicon/favicon.png"]')).toHaveCount(
    0
  );
  await brand.click();
  await expect(page).toHaveURL(/\/$/);
});

test('remove Competições e mantém Notícias e os filtros da galeria', async ({
  page,
  request
}) => {
  const home = await request.get('/');
  expect(await home.text()).not.toContain('/campeonatos');
  expect(await (await request.get('/sitemap.xml')).text()).not.toContain(
    '/campeonatos'
  );
  expect((await request.get('/campeonatos/')).status()).toBe(404);
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
  if (await menu.isVisible()) await menu.click();
  await expect(page.getByRole('link', { name: 'Competições' })).toHaveCount(0);
  await expect(
    page.locator(
      'a[href="/campeonatos"], a[href$="#competicoes"], #competicoes'
    )
  ).toHaveCount(0);
  await expect(
    page
      .getByRole('banner')
      .getByRole('link', { name: 'Notícias', exact: true })
  ).toBeVisible();
  const close = page.getByRole('button', { name: 'Fechar menu de navegação' });
  if (await close.isVisible()) await close.click();

  await page.goto('/galeria');
  const gallery = page.locator('#galeria');
  const category = gallery.getByRole('button', { name: 'Campeonatos' });
  if (await category.count()) {
    await category.click();
    await expect(category).toHaveAttribute('aria-pressed', 'true');
    await expect(gallery.locator('img').first()).toBeVisible();
  }
  await page.goto('/noticias');
  await expect(
    page.getByRole('heading', { name: 'Notícias da Aceffut' })
  ).toBeVisible();
  await expect(
    page.locator(`article a[href="${article}"]`).first()
  ).toBeVisible();
});

test('mostra a assinatura e mantém o link livre do retorno ao topo', async ({
  page,
  context
}) => {
  const target = 'https://epmdevtech.com.br/';
  await context.route(target, (route) =>
    route.fulfill({ body: 'Destino simulado' })
  );
  await page.goto('/sobre');
  const footer = page.getByRole('contentinfo');
  const credit = footer.getByRole('link', { name: /EPM DevTech/ });
  await expect(
    footer.getByText('Desenvolvido por', { exact: false })
  ).toBeVisible();
  await expect(credit).toHaveAttribute('href', target);
  await expect(credit).toHaveAttribute('rel', 'noopener noreferrer');

  await page.evaluate(() =>
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: 'instant'
    })
  );
  const back = page.getByRole('button', { name: 'Voltar ao topo' });
  await expect(back).toBeVisible();
  const a = (await credit.boundingBox())!;
  const b = (await back.boundingBox())!;
  expect(
    a.x + a.width < b.x || a.y + a.height < b.y || b.y + b.height < a.y
  ).toBe(true);
  const popup = context.waitForEvent('page');
  await credit.click();
  const partner = await popup;
  await expect(partner).toHaveURL(target);
  expect(await partner.evaluate(() => window.opener)).toBeNull();
  await partner.close();
});

for (const route of ['/', '/noticias', article]) {
  test(`retorna ao topo com teclado sem navegar em ${route}`, async ({
    page
  }) => {
    await page.goto(route);
    {
      const { width } = page.viewportSize()!;
      await page.setViewportSize({ width, height: 500 });
    }
    const control = page.locator('.back-to-top');
    await expect(control).toBeHidden();
    await expect(control).toBeDisabled();
    await page.evaluate(() =>
      window.scrollTo({ top: innerHeight / 2, behavior: 'instant' })
    );
    await expect(control).toBeHidden();
    await page.evaluate(() =>
      window.scrollTo({ top: innerHeight + 80, behavior: 'instant' })
    );
    await expect(control).toBeVisible();
    await expect(control).toBeEnabled();
    await expect(control).toHaveCSS('width', '48px');
    await expect(control).toHaveCSS('height', '48px');

    const url = page.url();
    const historyLength = await page.evaluate(() => history.length);
    await control.focus();
    await expect(control).toBeFocused();
    await control.press('Enter');
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
    await expect(control).toBeHidden();
    await expect(page.locator('.site-brand')).toBeFocused();
    expect(page.url()).toBe(url);
    expect(await page.evaluate(() => history.length)).toBe(historyLength);
  });
}

test('respeita movimento reduzido e fica fora do menu móvel', async ({
  page
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/sobre');
  await page.evaluate(() =>
    window.scrollTo({ top: innerHeight + 80, behavior: 'instant' })
  );
  const control = page.locator('.back-to-top');
  await expect(control).toBeVisible();
  const transition = await control.evaluate((button) =>
    Number.parseFloat(getComputedStyle(button).transitionDuration)
  );
  expect(transition).toBeLessThan(0.001);

  const menu = page.getByRole('button', { name: 'Abrir menu de navegação' });
  if (await menu.isVisible()) {
    await menu.click();
    await expect(control).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(control).toBeVisible();
  }
  await control.click();
  expect(await page.evaluate(() => scrollY)).toBe(0);
  await expect(control).toBeHidden();
});
