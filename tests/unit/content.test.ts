import { describe, it, expect } from 'vitest';
import { publishedPosts, getPostBySlug, getRelatedPosts } from '@/data/posts';

describe('Gerenciamento e Validação de Conteúdo do Blog', () => {
  it('deve carregar os posts compilados', () => {
    expect(publishedPosts.length).toBeGreaterThan(0);
  });

  it('não deve incluir posts em draft na lista de publishedPosts', () => {
    const hasDraft = publishedPosts.some(
      (p) => p.frontmatter.status === 'draft'
    );
    expect(hasDraft).toBe(false);
  });

  it('deve ordenar os posts publicados por data decrescente', () => {
    for (let i = 0; i < publishedPosts.length - 1; i++) {
      const current = new Date(
        publishedPosts[i].frontmatter.publishedAt
      ).getTime();
      const next = new Date(
        publishedPosts[i + 1].frontmatter.publishedAt
      ).getTime();
      expect(current).toBeGreaterThanOrEqual(next);
    }
  });

  it('deve recuperar post individual por slug', () => {
    const post = getPostBySlug('metodologia-iniciacao-ao-rendimento');
    expect(post).toBeDefined();
    expect(post?.frontmatter.title).toContain('futsal de base');
    expect(post?.htmlContent).toContain('<p>');
  });

  it('deve retornar undefined para slug inexistente', () => {
    const post = getPostBySlug('slug-que-nao-existe');
    expect(post).toBeUndefined();
  });

  it('deve recuperar posts relacionados da mesma categoria excluindo o post atual', () => {
    const related = getRelatedPosts(
      'metodologia-iniciacao-ao-rendimento',
      'Campeonatos',
      2
    );
    expect(Array.isArray(related)).toBe(true);
    const selfIncluded = related.some(
      (p) => p.frontmatter.slug === 'metodologia-iniciacao-ao-rendimento'
    );
    expect(selfIncluded).toBe(false);
  });
});
