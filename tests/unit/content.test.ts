import { describe, it, expect } from 'vitest';
import { publishedPosts, getPostBySlug, getRelatedPosts } from '@/data/posts';
import { getSitePosts, loadAndValidatePosts } from '../../scripts/post-content';

describe('Gerenciamento e Validação de Conteúdo do Blog', () => {
  it('deve carregar os posts compilados', () => {
    expect(publishedPosts.length).toBeGreaterThan(0);
  });

  it('inclui apenas artigos publicados na lista pública', () => {
    expect(
      publishedPosts.every(
        ({ frontmatter }) => frontmatter.status === 'published'
      )
    ).toBe(true);
  });

  it('deve ordenar os posts publicados por data decrescente', () => {
    const dates = publishedPosts.map(
      ({ frontmatter }) => frontmatter.publishedAt
    );
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('inclui as notas em revisão somente na prévia combinada', () => {
    const posts = loadAndValidatePosts();
    const notes = posts.filter(
      ({ frontmatter }) => frontmatter.status === 'review'
    );
    expect(notes).toHaveLength(2);
    expect(getSitePosts('prototype', posts)).toEqual(
      expect.arrayContaining(notes)
    );
    expect(getSitePosts('production', posts)).toEqual(publishedPosts);
    expect(getSitePosts('gallery-demo', posts)).toEqual(publishedPosts);
    expect(
      notes.every(({ frontmatter }) => frontmatter.publishedAt === undefined)
    ).toBe(true);
  });

  it('retém uma nota publicada enquanto um dos resultados ainda estiver em revisão', () => {
    const posts = loadAndValidatePosts();
    const note = getPostBySlug(
      'resultados-sub-12-sub-13-estadual-nfp-2025',
      posts
    )!;
    const releasedNote = {
      ...note,
      frontmatter: {
        ...note.frontmatter,
        status: 'published' as const,
        publishedAt: '2026-12-03'
      }
    };
    expect(getSitePosts('production', [releasedNote])).toEqual([]);
    expect(getSitePosts('prototype', [releasedNote])).toEqual([releasedNote]);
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
