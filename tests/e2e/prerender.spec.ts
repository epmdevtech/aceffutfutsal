import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.describe('Validação de Geração Estática Real (SSG)', () => {
  test('o arquivo HTML em dist/noticias/metodologia-iniciacao-ao-rendimento/index.html deve conter texto e metadados no HTML bruto', async () => {
    const htmlPath = path.resolve(
      process.cwd(),
      'dist/noticias/metodologia-iniciacao-ao-rendimento/index.html'
    );
    expect(fs.existsSync(htmlPath)).toBe(true);

    const rawHtml = fs.readFileSync(htmlPath, 'utf-8');

    // Title & meta description
    expect(rawHtml).toContain(
      '<title>Da iniciação ao rendimento no futsal de base'
    );
    expect(rawHtml).toContain('<meta name="description"');
    expect(rawHtml).toContain('Conheça como brincadeiras');

    // Open Graph
    expect(rawHtml).toContain('<meta property="og:title"');
    expect(rawHtml).toContain('<meta property="og:image"');

    // Schema.org
    expect(rawHtml).toContain('"@type": "NewsArticle"');

    // Body content rendered before JS
    expect(rawHtml).toContain('Fundamentos e trabalho em equipe');
    expect(rawHtml).toContain('Passe, domínio e finalização');
  });

  test('o sitemap.xml deve conter somente URLs públicas e excluir rascunhos', async () => {
    const sitemapPath = path.resolve(process.cwd(), 'dist/sitemap.xml');
    expect(fs.existsSync(sitemapPath)).toBe(true);

    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
    expect(sitemapContent).toContain(
      'https://aceffutfutsal.com.br/noticias/metodologia-iniciacao-ao-rendimento'
    );
    expect(sitemapContent).not.toContain('rascunho-planejamento-temporada');
    expect(sitemapContent).not.toContain('conquista-titulo-regional-futsal');
    expect(
      fs.existsSync(
        path.resolve(
          'dist/noticias/conquista-titulo-regional-futsal/index.html'
        )
      )
    ).toBe(false);
  });
});

test('entrega o conteúdo e a navegação de cada área sem JavaScript', async ({
  browser,
  baseURL,
  request
}) => {
  const preview = process.env.ACEFF_PROTOTYPE === '1';
  const context = await browser.newContext({
    baseURL,
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 }
  });
  try {
    const page = await context.newPage();
    const routes = [
      '/',
      '/sobre',
      '/formacao',
      '/matriculas',
      '/apoiadores',
      '/galeria',
      '/noticias'
    ];
    if (preview) routes.push('/equipe');
    for (const path of routes) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(
        page.getByRole('main').getByRole('heading', { level: 1 })
      ).toHaveCount(1);
      await expect(
        page
          .getByRole('contentinfo')
          .getByRole('link', { name: 'Formação', exact: true })
      ).toHaveAttribute('href', '/formacao');
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        new RegExp(path + '$')
      );
      if (preview)
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
          'content',
          'noindex, nofollow'
        );
    }
    await page.goto('/matriculas');
    await expect(
      page.getByRole('link', { name: /Fale com a Aceffut pelo Instagram/ })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: 'Consultar categorias' })
    ).toHaveAttribute('href', '/formacao#categorias');
    await expect(
      page.getByRole('link', { name: /Traçar rota/ }).first()
    ).toBeVisible();
    const response = await request.get('/equipe');
    expect(response.status()).toBe(preview ? 200 : 404);
  } finally {
    await context.close();
  }
});
