import { expect, test } from '@playwright/test';

const preview = process.env.ACEFF_PROTOTYPE === '1';
const reviewLabel = 'Em revisão editorial';
const notes = [
  {
    title:
      'Aceffut termina em terceiro lugar no Sub-10 da Copa NFP de Escolinhas',
    path: '/noticias/sub-10-terceiro-lugar-copa-nfp-2026',
    source:
      'https://novofutsalparana.com.br/noticia/176/3-copa-nfp-de-futsal-escolinhas-reune-grandes-talentos-e-define-campeoes-de-2026.html',
    results: ['copa-nfp-escolinhas-2026-sub-10']
  },
  {
    title:
      'Aceffut conquista título Sub-12 e vice Sub-13 no Estadual NFP de 2025',
    path: '/noticias/resultados-sub-12-sub-13-estadual-nfp-2025',
    source:
      'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025',
    results: ['estadual-nfp-2025-sub-12', 'estadual-nfp-2025-sub-13']
  }
];

test('aplica a revisão editorial às notas e liga os resultados nas duas direções', async ({
  page,
  request
}) => {
  const list = await page.goto('/noticias');
  expect(list?.status()).toBe(200);
  const rawHtml = await list?.text();
  const sitemap = await (await request.get('/sitemap.xml')).text();
  const scriptPath = await page
    .locator('script[type="module"][src]')
    .getAttribute('src');
  const script = await (await request.get(scriptPath!)).text();

  for (const note of notes) {
    expect(sitemap).not.toContain(note.path);
    if (preview) {
      expect(rawHtml).toContain(note.path);
      expect(script).toContain(note.path.split('/').at(-1));
    } else {
      expect(rawHtml).not.toContain(note.path);
      expect(script).not.toContain(note.title);
      expect(script).not.toContain(note.path.split('/').at(-1));
    }
  }
  expect(rawHtml).not.toContain('conquista-titulo-regional-futsal');
  expect(script).not.toContain('conquista-titulo-regional-futsal');
  expect(
    (await request.get('/noticias/conquista-titulo-regional-futsal')).status()
  ).toBe(404);

  if (!preview) {
    for (const note of notes) {
      await expect(
        page.getByRole('link', { name: note.title, exact: true })
      ).toHaveCount(0);
      expect((await request.get(note.path)).status()).toBe(404);
    }
    return;
  }

  await page.getByRole('button', { name: 'Conquistas', exact: true }).click();
  for (const note of notes) {
    const card = page
      .getByRole('article')
      .filter({ has: page.getByRole('heading', { name: note.title }) });
    await expect(card.getByText(reviewLabel)).toBeVisible();
  }

  for (const note of notes) {
    expect((await page.goto(note.path))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      note.title
    );
    await expect(
      page.getByRole('main').locator('header').getByText(reviewLabel)
    ).toBeVisible();
    await expect(
      page.getByRole('figure').getByRole('img', {
        name: 'Brasão da Aceffut',
        exact: true
      })
    ).toBeVisible();
    await expect(page.locator('.article-content a')).toHaveAttribute(
      'href',
      note.source
    );
    await expect(page.getByRole('main').locator('header time')).toHaveCount(0);

    for (const [index, id] of note.results.entries()) {
      const resultLinks = page
        .getByRole('region', { name: 'Resultados no acervo' })
        .getByRole('link');
      await expect(resultLinks).toHaveCount(note.results.length);
      const resultLink = resultLinks.nth(index);
      await expect(resultLink).toHaveAttribute('href', `/conquistas#${id}`);
      await resultLink.focus();
      await expect(resultLink).toHaveCSS('outline-style', 'solid');
      expect((await resultLink.boundingBox())?.height).toBeGreaterThanOrEqual(
        44
      );
      await resultLink.press('Enter');
      await expect(page).toHaveURL(new RegExp(`/conquistas#${id}$`));
      const reached = page.locator(`[id="${id}"]`);
      await expect(reached).toBeInViewport();
      const articleLink = reached.getByRole('link', {
        name: note.title,
        exact: true
      });
      expect((await articleLink.boundingBox())?.height).toBeGreaterThanOrEqual(
        44
      );
      await articleLink.focus();
      await articleLink.press('Enter');
      await expect(page).toHaveURL(new RegExp(`${note.path}$`));
    }
  }
});

test.describe('links pré-renderizados', () => {
  test.use({ javaScriptEnabled: false });

  test('entrega as notas e os registros elegíveis sem JavaScript', async ({
    page
  }) => {
    expect((await page.goto('/noticias'))?.status()).toBe(200);
    for (const note of notes) {
      const link = page
        .getByRole('heading', { name: note.title })
        .getByRole('link');
      if (!preview) {
        await expect(link).toHaveCount(0);
        continue;
      }
      await link.click();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        note.title
      );
      const target = page
        .getByRole('region', { name: 'Resultados no acervo' })
        .getByRole('link')
        .first();
      await target.click();
      const result = page.locator(`[id="${note.results[0]}"]`);
      await expect(result).toBeInViewport();
      await expect(
        result.getByRole('link', { name: note.title })
      ).toHaveAttribute('href', note.path);
      await page.goto('/noticias');
    }
  });
});
