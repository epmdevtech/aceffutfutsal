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

  test('o sitemap.xml e o robots.txt públicos usam a origem canônica oficial e excluem rascunhos', async () => {
    const sitemapPath = path.resolve(process.cwd(), 'dist/sitemap.xml');
    const robotsPath = path.resolve(process.cwd(), 'dist/robots.txt');
    const homeHtmlPath = path.resolve(process.cwd(), 'dist/index.html');
    expect(fs.existsSync(sitemapPath)).toBe(true);
    expect(fs.existsSync(robotsPath)).toBe(true);
    expect(fs.existsSync(homeHtmlPath)).toBe(true);

    const sitemapContent = fs.readFileSync(sitemapPath, 'utf-8');
    const robotsContent = fs.readFileSync(robotsPath, 'utf-8');
    const homeHtml = fs.readFileSync(homeHtmlPath, 'utf-8');
    expect(sitemapContent).toContain('https://aceffut.epmdevtech.com.br/');
    expect(sitemapContent).toContain(
      'https://aceffut.epmdevtech.com.br/noticias/metodologia-iniciacao-ao-rendimento'
    );
    expect(sitemapContent).not.toContain('aceffutfutsal.com.br');
    expect(robotsContent).toContain(
      'Sitemap: https://aceffut.epmdevtech.com.br/sitemap.xml'
    );
    expect(homeHtml).toContain(
      '<link rel="canonical" href="https://aceffut.epmdevtech.com.br/" />'
    );
    expect(homeHtml).not.toContain('aceffutfutsal.com.br');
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

  test('sincroniza título, descrição e canonical na navegação React mantendo paridade com o SSG', async ({
    page
  }) => {
    const preview = process.env.ACEFF_PROTOTYPE === '1';
    await page.goto('/');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://aceffut.epmdevtech.com.br/'
    );

    const navigateSpa = async (targetPath: string) => {
      await page.evaluate((nextPath) => {
        window.history.pushState({}, '', nextPath);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }, targetPath);
    };

    await navigateSpa('/sobre');
    await expect(page).toHaveTitle('Sobre a Aceffut | Aceffut');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://aceffut.epmdevtech.com.br/sobre'
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      /Conheça a Aceffut/
    );

    await navigateSpa('/noticias/metodologia-iniciacao-ao-rendimento');
    await expect(page).toHaveTitle(
      /Da iniciação ao rendimento no futsal de base/
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://aceffut.epmdevtech.com.br/noticias/metodologia-iniciacao-ao-rendimento'
    );

    await navigateSpa('/rota-inexistente');
    await expect(page).toHaveTitle('Página não encontrada | Aceffut');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      preview ? 'noindex, nofollow' : 'noindex, follow'
    );
  });

  test('serve sitemap.xml e robots.txt coerentes com o modo do build', async ({
    request
  }) => {
    const preview = process.env.ACEFF_PROTOTYPE === '1';
    const sitemapResponse = await request.get('/sitemap.xml');
    expect(sitemapResponse.ok()).toBe(true);
    const sitemapText = await sitemapResponse.text();

    const robotsResponse = await request.get('/robots.txt');
    expect(robotsResponse.ok()).toBe(true);
    const robotsText = await robotsResponse.text();

    if (preview) {
      expect(sitemapText).not.toContain('<loc>');
      expect(robotsText).toContain('Disallow: /');
    } else {
      expect(sitemapText).toContain('https://aceffut.epmdevtech.com.br/');
      expect(sitemapText).not.toContain('aceffutfutsal.com.br');
      expect(robotsText).toContain(
        'Sitemap: https://aceffut.epmdevtech.com.br/sitemap.xml'
      );
    }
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
    const description = page.locator('head meta[name="description"]');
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
      await expect(description, `meta description de ${path}`).toHaveCount(1);
      if (path === '/sobre')
        await expect(description).toHaveAttribute(
          'content',
          'Conheça a Aceffut, seus idealizadores e a formação esportiva pelo futsal em Toledo.'
        );
      if (preview)
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
          'content',
          'noindex, nofollow'
        );
    }
    await page.goto('/noticias/metodologia-iniciacao-ao-rendimento');
    await expect(description).toHaveCount(1);
    await expect(description).toHaveAttribute(
      'content',
      /Conheça como brincadeiras/
    );

    const missing = await page.goto('/rota-inexistente');
    expect(missing?.status()).toBe(404);
    await expect(description).toHaveCount(0);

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
