import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import {
  DEFAULT_SITE_URL,
  BLOG_LIST_METADATA,
  NOT_FOUND_TITLE,
  normalizeSiteUrl,
  buildCanonicalUrl,
  resolveRouteMetadata,
  applyDocumentMetadata
} from '@/app/site-metadata';
import { ShareButtons } from '@/features/blog/ShareButtons';
import { publishedPosts } from '@/data/posts';

describe('Metadados e URL canônica', () => {
  it('usa https://aceffut.epmdevtech.com.br como origem canônica padrão', () => {
    expect(DEFAULT_SITE_URL).toBe('https://aceffut.epmdevtech.com.br');
    expect(normalizeSiteUrl()).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl('')).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl('https://aceffut.epmdevtech.com.br/')).toBe(
      DEFAULT_SITE_URL
    );
    expect(normalizeSiteUrl('https://exemplo.com.br///')).toBe(
      'https://exemplo.com.br'
    );
  });

  it('monta URLs canônicas sem barra final nas rotas internas e com barra na raiz', () => {
    expect(buildCanonicalUrl('https://aceffut.epmdevtech.com.br/', '/')).toBe(
      'https://aceffut.epmdevtech.com.br/'
    );
    expect(
      buildCanonicalUrl('https://aceffut.epmdevtech.com.br/', '/sobre')
    ).toBe('https://aceffut.epmdevtech.com.br/sobre');
    expect(
      buildCanonicalUrl('https://aceffut.epmdevtech.com.br', '/sobre/')
    ).toBe('https://aceffut.epmdevtech.com.br/sobre');
    expect(
      buildCanonicalUrl(
        'https://aceffut.epmdevtech.com.br',
        '/noticias/metodologia-iniciacao-ao-rendimento'
      )
    ).toBe(
      'https://aceffut.epmdevtech.com.br/noticias/metodologia-iniciacao-ao-rendimento'
    );
  });

  it('resolve metadados de páginas institucionais, listagem, artigo e 404', () => {
    const pages = [
      {
        path: '/',
        title: 'Aceffut | Formação no futsal em Toledo',
        description: 'Descrição da home'
      },
      {
        path: '/sobre',
        title: 'Sobre a Aceffut | Aceffut',
        description: 'Descrição de sobre'
      }
    ];

    expect(
      resolveRouteMetadata({
        pathname: '/sobre/',
        siteUrl: DEFAULT_SITE_URL,
        pages,
        posts: publishedPosts
      })
    ).toEqual({
      title: 'Sobre a Aceffut | Aceffut',
      description: 'Descrição de sobre',
      canonical: 'https://aceffut.epmdevtech.com.br/sobre',
      isNotFound: false
    });

    expect(
      resolveRouteMetadata({
        pathname: '/noticias',
        siteUrl: DEFAULT_SITE_URL,
        pages,
        posts: publishedPosts
      })
    ).toEqual({
      title: BLOG_LIST_METADATA.title,
      description: BLOG_LIST_METADATA.description,
      canonical: 'https://aceffut.epmdevtech.com.br/noticias',
      isNotFound: false
    });

    const firstPost = publishedPosts[0];
    expect(
      resolveRouteMetadata({
        pathname: `/noticias/${firstPost.frontmatter.slug}`,
        siteUrl: DEFAULT_SITE_URL,
        pages,
        posts: publishedPosts
      })
    ).toEqual({
      title: `${firstPost.frontmatter.title} | Aceffut`,
      description: firstPost.frontmatter.description,
      canonical: `https://aceffut.epmdevtech.com.br/noticias/${firstPost.frontmatter.slug}`,
      isNotFound: false
    });

    expect(
      resolveRouteMetadata({
        pathname: '/rota-inexistente',
        siteUrl: DEFAULT_SITE_URL,
        pages,
        posts: publishedPosts
      })
    ).toEqual({
      title: NOT_FOUND_TITLE,
      isNotFound: true
    });
  });

  describe('applyDocumentMetadata', () => {
    let doc: Document;

    beforeEach(() => {
      doc = document.implementation.createHTMLDocument('Inicial');
      const dup1 = doc.createElement('link');
      dup1.setAttribute('rel', 'canonical');
      dup1.setAttribute('href', 'https://aceffutfutsal.com.br/');
      const dup2 = doc.createElement('link');
      dup2.setAttribute('rel', 'canonical');
      dup2.setAttribute('href', 'https://aceffutfutsal.com.br/outra');
      doc.head.append(dup1, dup2);
    });

    it('atualiza título, description e canonical sem duplicar tags e gerencia robots em 404', () => {
      applyDocumentMetadata(doc, {
        title: 'Sobre a Aceffut | Aceffut',
        description: 'Resumo sobre a instituição',
        canonical: 'https://aceffut.epmdevtech.com.br/sobre',
        isNotFound: false
      });

      expect(doc.title).toBe('Sobre a Aceffut | Aceffut');
      expect(doc.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(
        1
      );
      expect(
        doc.head.querySelector('link[rel="canonical"]')?.getAttribute('href')
      ).toBe('https://aceffut.epmdevtech.com.br/sobre');
      expect(
        doc.head
          .querySelector('meta[name="description"]')
          ?.getAttribute('content')
      ).toBe('Resumo sobre a instituição');
      expect(doc.head.querySelector('meta[name="robots"]')).toBeNull();

      applyDocumentMetadata(doc, {
        title: NOT_FOUND_TITLE,
        isNotFound: true
      });
      expect(doc.title).toBe(NOT_FOUND_TITLE);
      expect(doc.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(
        0
      );
      expect(doc.head.querySelector('meta[name="description"]')).toBeNull();
      expect(
        doc.head.querySelector('meta[name="robots"]')?.getAttribute('content')
      ).toBe('noindex, follow');

      applyDocumentMetadata(doc, {
        title: 'Aceffut | Formação no futsal em Toledo',
        description: 'Home',
        canonical: 'https://aceffut.epmdevtech.com.br/',
        isNotFound: false
      });
      expect(doc.head.querySelector('meta[name="robots"]')).toBeNull();
    });

    it('preserva noindex, nofollow em builds de prévia', () => {
      const robots = doc.createElement('meta');
      robots.setAttribute('name', 'robots');
      robots.setAttribute('content', 'noindex, nofollow');
      doc.head.appendChild(robots);

      applyDocumentMetadata(
        doc,
        {
          title: NOT_FOUND_TITLE,
          isNotFound: true
        },
        true
      );
      expect(
        doc.head.querySelector('meta[name="robots"]')?.getAttribute('content')
      ).toBe('noindex, nofollow');
    });
  });

  it('ShareButtons copia a URL canônica da notícia', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.assign(navigator, { clipboard: { writeText } });

    render(
      <ShareButtons
        title="Metodologia"
        slug="metodologia-iniciacao-ao-rendimento"
      />
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Copiar link da notícia' })
    );

    await waitFor(() =>
      expect(writeText).toHaveBeenCalledWith(
        'https://aceffut.epmdevtech.com.br/noticias/metodologia-iniciacao-ao-rendimento'
      )
    );
  });
});
