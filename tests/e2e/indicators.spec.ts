import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const records = [
  {
    id: 'criancas-atendidas-2025',
    title: 'Crianças atendidas',
    value: 'Mais de 850',
    period: '2025-12',
    scope: /projetos sociais e escolinhas/,
    source:
      'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025'
  },
  {
    id: 'inscritos-projeto-social-2024',
    title: 'Inscritos no projeto social de futsal',
    value: 'Mais de 150',
    period: '2024-06',
    scope: /Jardim Europa e no Coopagro/,
    source:
      'https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar'
  }
];

test('exibe os dois indicadores contextualizados somente na prévia', async ({
  page,
  request,
  browser,
  baseURL
}) => {
  const response = await page.goto('/sobre#indicadores');
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
  await expect(page.locator('#historia, #pilares')).toHaveCount(2);
  const section = page.getByRole('region', { name: 'Aceffut em números' });

  if (!preview) {
    await expect(section).toHaveCount(0);
    const staticHtml = await response?.text();
    const script = await page
      .locator('script[type="module"][src]')
      .getAttribute('src');
    const asset = await request.get(script!);
    expect(asset.ok()).toBe(true);
    const javascript = await asset.text();
    for (const { id, title, value, scope, source } of records) {
      expect(staticHtml).not.toContain(value);
      expect(staticHtml).not.toContain(source);
      expect(javascript).not.toContain(id);
      expect(javascript).not.toContain(title);
      expect(javascript).not.toMatch(scope);
    }
    return;
  }

  await expect(page.locator('#pilares + #indicadores')).toHaveCount(1);
  await expect(
    section.getByText('Indicadores em revisão editorial')
  ).toBeVisible();
  const items = section.getByRole('listitem');
  await expect(items).toHaveCount(records.length);
  await section.getByRole('link').first().focus();
  for (const [index, record] of records.entries()) {
    const item = items.nth(index);
    await expect(item.getByRole('heading', { level: 3 })).toHaveText(
      record.title
    );
    await expect(item.getByText(record.value, { exact: true })).toBeVisible();
    await expect(item.getByText(record.scope)).toBeVisible();
    await expect(item.locator('time')).toHaveAttribute(
      'datetime',
      record.period
    );
    const source = item.getByRole('link');
    await expect(source).toHaveAttribute('href', record.source);
    await expect(source).toBeFocused();
    await expect(source).toHaveCSS('outline-style', 'solid');
    await page.keyboard.press('Tab');
  }
  const columns = await section
    .getByRole('list')
    .evaluate(
      (list) => getComputedStyle(list).gridTemplateColumns.split(' ').length
    );
  expect(columns).toBe((page.viewportSize()?.width ?? 0) >= 768 ? 2 : 1);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);

  const noScript = await browser.newContext({
    baseURL,
    javaScriptEnabled: false
  });
  try {
    const staticPage = await noScript.newPage();
    await staticPage.goto('/sobre');
    const staticSection = staticPage.getByRole('region', {
      name: 'Aceffut em números'
    });
    await expect(staticSection.getByRole('heading', { level: 3 })).toHaveText(
      records.map(({ title }) => title)
    );
    await expect(
      staticSection.locator('.aceff-about__indicator-value')
    ).toHaveText(records.map(({ value }) => value));
  } finally {
    await noScript.close();
  }
});
