import { expect, test } from '@playwright/test';
import { toledoSeasonReport } from '../../src/data/press';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const archiveLink = 'Ver conquistas por temporada';
const seasons = [
  {
    year: '2026',
    results: [
      {
        id: 'copa-nfp-escolinhas-2026-sub-10',
        title: '3ª Copa NFP de Futsal Escolinhas · Sub-10',
        place: '3º lugar',
        sourceLabel: 'Resultados da Copa NFP de 2026',
        source:
          'https://novofutsalparana.com.br/noticia/176/3-copa-nfp-de-futsal-escolinhas-reune-grandes-talentos-e-define-campeoes-de-2026.html'
      }
    ]
  },
  {
    year: '2025',
    results: [
      {
        id: 'estadual-nfp-2025-sub-12',
        title: 'Estadual Novo Futsal Paraná · Sub-12',
        place: '1º lugar',
        sourceLabel: 'Balanço da temporada de 2025 — Prefeitura de Toledo',
        source:
          'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025'
      },
      {
        id: 'estadual-nfp-2025-sub-13',
        title: 'Estadual Novo Futsal Paraná · Sub-13',
        place: '2º lugar',
        sourceLabel: 'Balanço da temporada de 2025 — Prefeitura de Toledo',
        source:
          'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025'
      }
    ]
  }
];

test('aplica a elegibilidade ao link em Notícias, à rota e ao sitemap', async ({
  page,
  request
}) => {
  const news = await page.goto('/noticias');
  expect(news?.status()).toBe(200);
  const link = page.getByRole('link', { name: archiveLink });
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).not.toContain('/conquistas');

  if (!preview) {
    await expect(link).toHaveCount(0);
    expect(await news?.text()).not.toContain('href="/conquistas"');

    const archive = await page.goto('/conquistas');
    expect(archive?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Página não encontrada' })
    ).toBeVisible();
    const html = await archive?.text();
    const script = page.locator('script[type="module"][src]');
    const scriptPath = await script.getAttribute('src');
    const asset = await request.get(scriptPath!);
    expect(asset.ok()).toBe(true);
    const javascript = await asset.text();
    for (const result of seasons.flatMap(({ results }) => results)) {
      expect(html).not.toContain(result.title);
      expect(javascript).not.toContain(result.id);
      if (result.source !== toledoSeasonReport.href) {
        expect(javascript).not.toContain(result.source);
      }
    }
    return;
  }

  await expect(link).toHaveAttribute('href', '/conquistas');
  await link.focus();
  await expect(link).toHaveCSS('outline-style', 'solid');
  expect((await link.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  await link.press('Enter');
  await expect(page).toHaveURL(/\/conquistas$/);
  expect((await page.reload())?.status()).toBe(200);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow'
  );
  const archive = page.getByRole('main');
  await expect(archive.getByRole('heading', { level: 1 })).toHaveText(
    'Conquistas'
  );
  await expect(
    archive.getByText('Resultados em revisão editorial')
  ).toBeVisible();
  await expect(archive.getByRole('heading', { level: 2 })).toHaveText(
    seasons.map(({ year }) => year)
  );

  await archive.getByRole('link').first().focus();
  for (const { year, results } of seasons) {
    const entries = archive
      .getByRole('region', { name: year })
      .getByRole('list');
    await expect(entries.getByRole('heading', { level: 3 })).toHaveText(
      results.map(({ title }) => title)
    );
    const columns = await entries.evaluate(
      (list) => getComputedStyle(list).gridTemplateColumns.split(' ').length
    );
    expect(columns).toBe((page.viewportSize()?.width ?? 0) >= 768 ? 2 : 1);

    for (const [index, result] of results.entries()) {
      const entry = entries.getByRole('listitem').nth(index);
      await expect(
        entry.getByText(result.place, { exact: true })
      ).toBeVisible();
      const source = entry.getByRole('link', { name: result.sourceLabel });
      await expect(source).toHaveAttribute('href', result.source);
      await expect(source).toBeFocused();
      await expect(source).toHaveCSS('outline-style', 'solid');
      expect((await source.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      await page.keyboard.press('Tab');
      await expect(entry.getByRole('link').last()).toBeFocused();
      await page.keyboard.press('Tab');
    }
  }

  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth
    )
  ).toBe(true);
});

test.describe('acervo sem JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega o link e os resultados em HTML de acordo com o ambiente', async ({
    page
  }) => {
    expect((await page.goto('/noticias'))?.status()).toBe(200);
    const link = page.getByRole('link', { name: archiveLink });

    if (!preview) {
      await expect(link).toHaveCount(0);
      expect((await page.goto('/conquistas'))?.status()).toBe(404);
      return;
    }

    await link.click();
    await expect(page).toHaveURL(/\/conquistas$/);
    await expect(page.getByRole('heading', { level: 3 })).toHaveText(
      seasons.flatMap(({ results }) => results.map(({ title }) => title))
    );
    await expect(
      page.getByRole('main').locator('a[href^="https://"]')
    ).toHaveCount(3);
  });
});
