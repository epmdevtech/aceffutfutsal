import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const route = '/atletas-revelados';
const linkLabel = 'Conheça as trajetórias esportivas';
const notice = 'Exemplo fictício para apresentação';
const title = 'Trajetórias esportivas';
const exampleTitle = 'Trajetória ilustrativa';
const stages = ['Formação de base', 'Nova etapa competitiva'];

test('aplica a elegibilidade da trajetória em Formação, na rota e no sitemap', async ({
  page,
  request
}) => {
  const formation = await page.goto('/formacao');
  expect(formation?.status()).toBe(200);
  const link = page.getByRole('link', { name: linkLabel });
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain(route);

  if (!preview) {
    await expect(link).toHaveCount(0);
    expect(await formation?.text()).not.toContain(route);

    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Página não encontrada' })
    ).toBeVisible();
    const script = await page
      .locator('script[type="module"][src]')
      .getAttribute('src');
    const asset = await request.get(script!);
    expect(asset.ok()).toBe(true);
    const javascript = await asset.text();
    for (const text of [route, notice, exampleTitle, stages[1]]) {
      expect(javascript).not.toContain(text);
      expect(await response?.text()).not.toContain(text);
    }
    return;
  }

  await expect(
    page.locator('#formacao + div').getByRole('link', { name: linkLabel })
  ).toBeVisible();
  await expect(link).toHaveAttribute('href', route);
  await link.focus();
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await link.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${route}$`));
  expect((await page.reload())?.status()).toBe(200);
  await expect(page).toHaveTitle(`${title} | Aceffut`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(title);
  await expect(main.getByText(notice)).toBeVisible();
  await expect(main.getByRole('img')).toHaveCount(0);
  const list = main.getByRole('region', { name: exampleTitle }).locator('ol');
  await expect(list.getByRole('heading', { level: 3 })).toHaveText(stages);
  const columns = await list.evaluate(
    (element) => getComputedStyle(element).gridTemplateColumns.split(' ').length
  );
  expect(columns).toBe((page.viewportSize()?.width ?? 0) >= 768 ? 2 : 1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test.describe('trajetória sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega o link e a página de acordo com o ambiente', async ({
    page
  }) => {
    expect((await page.goto('/formacao'))?.status()).toBe(200);
    const link = page.getByRole('link', { name: linkLabel });
    if (!preview) {
      await expect(link).toHaveCount(0);
      expect((await page.goto(route))?.status()).toBe(404);
      return;
    }

    await link.focus();
    await link.press('Enter');
    await expect(page).toHaveURL(new RegExp(`${route}$`));
    expect((await page.reload())?.status()).toBe(200);
    await expect(page.getByText(notice)).toBeVisible();
    await expect(page.getByRole('heading', { level: 3 })).toHaveText(stages);
  });
});
