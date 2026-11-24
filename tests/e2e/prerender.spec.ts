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
