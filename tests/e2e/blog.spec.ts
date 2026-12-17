import { test, expect } from '@playwright/test';

test.describe('Blog e Notícias Estáticas', () => {
  test('mantém busca, categorias e limpeza com alvos de 44 px', async ({
    page
  }) => {
    await page.goto('/noticias');
    const main = page.getByRole('main');
    const search = main.getByRole('searchbox', { name: 'Pesquisar notícias' });
    const category = main.getByRole('combobox', { name: 'Categoria' });
    await expect(category).toBeEnabled();
    const targets = [search, category];

    for (const width of [390, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      for (const target of targets) {
        expect((await target.boundingBox())?.height).toBeGreaterThanOrEqual(44);
      }
    }

    await search.focus();
    await page.keyboard.press('Tab');
    await expect(category).toBeFocused();
    await expect(category).toHaveCSS('outline-style', 'solid');
    await category.selectOption('Formação esportiva');
    await expect(main.getByRole('status')).toContainText('1 publicação');
    await search.fill('consulta visual sem publicações');
    const clear = main.getByRole('button', { name: 'Limpar filtros' });
    await expect(clear).toBeVisible();
    expect((await clear.boundingBox())?.height).toBeGreaterThanOrEqual(44);
    await clear.click();
    await expect(search).toBeFocused();
    await expect(search).toHaveValue('');
    await expect(category).toHaveValue('');
  });

  test('abre a matéria pelo título e retorna pela trilha sem duplicar ações', async ({
    page
  }) => {
    const post = '/noticias/metodologia-iniciacao-ao-rendimento';
    await page.goto('/noticias');
    await expect(page.getByRole('searchbox')).toBeVisible();

    const articleLinks = page.locator(`main article a[href="${post}"]`);
    await expect(articleLinks).toHaveCount(1);
    await page
      .getByRole('link', {
        name: 'Da iniciação ao rendimento no futsal de base'
      })
      .click();
    await expect(page).toHaveURL(new RegExp(`${post}$`));
    await expect(
      page.getByRole('button', { name: 'Copiar link da notícia' })
    ).toBeVisible();

    const main = page.getByRole('main');
    await expect(main.locator('a[href="/noticias"]')).toHaveCount(1);
    await main
      .getByRole('navigation', { name: 'Breadcrumb' })
      .getByRole('link', { name: 'Notícias' })
      .click();
    await expect(page).toHaveURL(/\/noticias$/);
  });

  test('deve listar notícias e permitir filtro de pesquisa', async ({
    page
  }) => {
    await page.goto('/noticias', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Notícias e Atualizações \| Aceffut/i);

    await expect(page.locator('article').first()).toBeVisible();

    // Search for a keyword
    const searchInput = page.getByRole('searchbox', {
      name: 'Pesquisar notícias'
    });
    await searchInput.fill('rendimento');

    // Should still show matching post
    await expect(
      page.locator('text=Da iniciação ao rendimento no futsal de base')
    ).toBeVisible();

    // Draft post should NOT be present
    await searchInput.fill('rascunho');
    await expect(page.locator('text=Nenhuma notícia encontrada')).toBeVisible();
  });

  test('deve acessar diretamente uma notícia individual por URL e exibir conteúdo completo', async ({
    page
  }) => {
    await page.goto('/noticias/metodologia-iniciacao-ao-rendimento', {
      waitUntil: 'domcontentloaded'
    });

    // Check title
    await expect(page).toHaveTitle(
      /Da iniciação ao rendimento no futsal de base/i
    );

    // Check h1
    const h1 = page.locator('h1');
    await expect(h1).toContainText(
      'Da iniciação ao rendimento no futsal de base'
    );

    // Check cover image
    const cover = page.locator('figure img');
    await expect(cover).toBeVisible();

    // Check share buttons
    await expect(
      page.getByRole('button', { name: 'Compartilhar no WhatsApp' })
    ).toBeVisible();
    const copy = page.getByRole('button', { name: 'Copiar link da notícia' });
    await expect(copy).toBeVisible();
    await page
      .context()
      .grantPermissions(['clipboard-read', 'clipboard-write']);
    await copy.click();
    await expect(
      page.getByRole('button', { name: /^Link copiado/ })
    ).toBeVisible();

    // Check breadcrumbs
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).toBeVisible();
  });
});
