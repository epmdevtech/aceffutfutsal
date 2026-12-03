import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const route = '/transparencia';
const linkLabel = 'Consulte a transparência';
const notice = 'Conteúdo em revisão editorial';
const references = [
  {
    title: 'Lei Estadual nº 21.262/2022',
    year: '2022',
    label: 'Consultar cadastro da Assembleia do Paraná',
    url: 'https://utilidadepublica.assembleia.pr.leg.br/'
  },
  {
    title: 'Lei Municipal “R” nº 70/2021',
    year: '2021',
    label: 'Consultar norma na Câmara de Toledo',
    url: 'https://sapl.toledo.pr.leg.br/norma/1855'
  },
  {
    title: 'Comunicado do Esporte Cidadão',
    year: '2026',
    label: 'Ler comunicado da Prefeitura de Toledo',
    url: 'https://www.toledo.pr.gov.br/index.php/noticias/esportes-e-lazer/esporte-cidadao-entidades-firmam-termos-de-cooperacao-com-prefeitura-de'
  }
];

test('publica o atalho e as referências conforme o modo', async ({
  page,
  request
}) => {
  const about = await page.goto('/sobre');
  const aboutLink = page.getByRole('link', { name: linkLabel });
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain(route);
  expect(about?.status()).toBe(200);

  if (!preview) {
    await expect(aboutLink).toHaveCount(0);
    const routeHref = `href="${route}"`;
    expect(await about?.text()).not.toContain(routeHref);
    const response = await page.goto(route);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Página não encontrada'
    );
    const script = await page
      .locator('script[type="module"][src]')
      .getAttribute('src');
    const bundle = await request.get(script!);
    expect(bundle.ok()).toBe(true);
    const html = await response?.text();
    const javascript = await bundle.text();
    expect(html).not.toContain(routeHref);
    expect(javascript).not.toMatch(/['"]\/transparencia['"]/);
    for (const text of [
      linkLabel,
      notice,
      ...references.flatMap(({ title, url }) => [title, url])
    ]) {
      expect(html).not.toContain(text);
      expect(javascript).not.toContain(text);
    }
    return;
  }

  await expect(aboutLink).toHaveAttribute('href', route);
  await aboutLink.focus();
  await expect(aboutLink).toBeFocused();
  expect((await aboutLink.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/\/transparencia$/);
  expect((await page.reload())?.status()).toBe(200);
  await expect(page).toHaveTitle('Transparência | Aceffut');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toHaveText(
    'Transparência'
  );
  await expect(main.getByText(notice)).toBeVisible();
  const utility = main.getByRole('region', { name: 'Utilidade pública' });
  const partnerships = main.getByRole('region', { name: 'Parcerias públicas' });
  await expect(utility.getByRole('heading', { level: 3 })).toHaveText(
    references.slice(0, 2).map(({ title }) => title)
  );
  await expect(partnerships.getByRole('heading', { level: 3 })).toHaveText(
    references[2].title
  );
  await expect(partnerships.getByText('Ciclo 2026')).toBeVisible();
  await expect(partnerships.locator('time[datetime="2025-12-23"]')).toHaveText(
    '23/12/2025'
  );

  await main.getByRole('link').first().focus();
  for (const reference of references) {
    const item = main
      .getByRole('listitem')
      .filter({ hasText: reference.title });
    await expect(item.locator('time').first()).toHaveAttribute(
      'datetime',
      reference.year
    );
    const link = item.getByRole('link', { name: reference.label });
    await expect(link).toHaveAttribute('href', reference.url);
    await expect(link).toBeFocused();
    await expect(link).toHaveCSS('outline-style', 'solid');
    expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await page.keyboard.press('Tab');
  }
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test.describe('transparência sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega a rota e os destinos oficiais no HTML quando elegíveis', async ({
    page
  }) => {
    expect((await page.goto(route))?.status()).toBe(preview ? 200 : 404);
    await page.goto('/sobre');
    const link = page.getByRole('link', { name: linkLabel });
    if (!preview) {
      await expect(link).toHaveCount(0);
      return;
    }

    await link.focus();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/transparencia$/);
    for (const { label, url } of references) {
      await expect(page.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        url
      );
    }
  });
});
