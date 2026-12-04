import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const route = '/projetos-sociais';
const linkLabel = 'Conheça os projetos sociais';
const pageTitle = 'Projetos sociais';
const programTitle = 'Futsal no contraturno escolar';
const notice = 'Registro histórico em revisão';
const records = [
  {
    heading: 'Agosto de 2023',
    date: '2023-08',
    details: ['atividades gratuitas', 'Jardim Europa', 'Jardim Coopagro'],
    sourceLabel: 'Relato da Aceffut à Gazeta de Toledo',
    source:
      'https://gazetadetoledo.com.br/aceffut-aer-sadia-helte-participa-de-competicao-em-curitiba/'
  },
  {
    heading: 'Junho de 2024',
    date: '2024-06',
    details: [
      'meninos de 7 a 15 anos',
      'mais de 150 inscritos',
      'Jardim Europa',
      'Jardim Coopagro'
    ],
    sourceLabel: 'Registro de junho de 2024 da Prati-Donaduzzi',
    source:
      'https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar'
  }
];

test('aplica a elegibilidade em Sobre, na rota e no sitemap', async ({
  page,
  request
}) => {
  const about = await page.goto('/sobre');
  expect(about?.status()).toBe(200);
  const link = page.getByRole('link', { name: linkLabel });
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain(route);

  if (!preview) {
    await expect(link).toHaveCount(0);
    expect(await about?.text()).not.toContain(route);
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
    const html = await response?.text();
    const previewOnly = [
      route,
      linkLabel,
      notice,
      ...records.map(({ sourceLabel }) => sourceLabel)
    ];
    for (const text of previewOnly) {
      expect(javascript).not.toContain(text);
      expect(html).not.toContain(text);
    }
    return;
  }

  await expect(link).toHaveAttribute('href', route);
  await link.focus();
  await expect(link).toBeFocused();
  await expect(link).toHaveCSS('outline-style', 'solid');
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await link.press('Enter');
  await expect(page).toHaveURL(new RegExp(`${route}$`));
  expect((await page.reload())?.status()).toBe(200);
  await expect(page).toHaveTitle(`${pageTitle} | Aceffut`);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );

  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(pageTitle);
  await expect(main.getByText(notice)).toBeVisible();
  await expect(main).not.toContainText('850');
  const section = main.getByRole('region', { name: programTitle });
  const list = section.getByRole('list');
  await expect(list.getByRole('heading', { level: 3 })).toHaveText(
    records.map(({ heading }) => heading)
  );
  await list.getByRole('link').first().focus();
  for (const [index, record] of records.entries()) {
    const item = list.getByRole('listitem').nth(index);
    await expect(item.locator('time')).toHaveAttribute('datetime', record.date);
    for (const detail of record.details)
      await expect(item).toContainText(detail);
    const source = item.getByRole('link', { name: record.sourceLabel });
    await expect(source).toHaveAttribute('href', record.source);
    await expect(source).toBeFocused();
    await expect(source).toHaveCSS('outline-style', 'solid');
    expect((await source.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await page.keyboard.press('Tab');
  }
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

test.describe('projetos sociais sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega acesso por Sobre e o registro histórico elegível', async ({
    page
  }) => {
    expect((await page.goto('/sobre'))?.status()).toBe(200);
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
    await expect(
      page.getByRole('heading', { name: programTitle, level: 2 })
    ).toBeVisible();
    for (const { sourceLabel, source } of records) {
      await expect(
        page.getByRole('link', { name: sourceLabel })
      ).toHaveAttribute('href', source);
    }
  });
});
