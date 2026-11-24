import { test, expect } from '@playwright/test';

test.describe('Blog e Notícias Estáticas', () => {
  test('deve listar notícias e permitir filtro de pesquisa', async ({
    page
  }) => {
    await page.goto('/noticias', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/Notícias e Atualizações \| ACEFF Futsal/i);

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
