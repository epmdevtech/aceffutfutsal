import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import type { Post } from '../../src/content/schemas/post';
import { BlogListPage } from '../../src/features/blog/BlogListPage';

function samplePost(index: number): Post {
  return {
    frontmatter: {
      title: `Publicação de teste ${index}`,
      slug: `publicacao-teste-${index}`,
      description: 'Resumo usado para verificar a disposição do catálogo.',
      category: 'Formação esportiva',
      publishedAt: '2026-11-15',
      author: 'Aceffut',
      cover: '/images/institutional/treinador-orientacao.webp',
      coverAlt: 'Capa institucional usada no teste',
      tags: ['formação'],
      status: 'published'
    },
    content: '',
    htmlContent: '',
    readingTimeMinutes: 1
  };
}

describe('catálogo editorial', () => {
  it('mostra a mensagem institucional quando o catálogo está vazio', () => {
    render(<BlogListPage hasAchievements={false} posts={[]} />);
    expect(
      screen.getByText('As próximas notícias da Aceffut serão publicadas aqui.')
    ).toBeInTheDocument();
    expect(screen.queryByRole('article')).not.toBeInTheDocument();
  });

  it.each([1, 2, 24])('renderiza %i cards com um link por artigo', (count) => {
    const posts = Array.from({ length: count }, (_, index) =>
      samplePost(index)
    );
    render(<BlogListPage hasAchievements={false} posts={posts} />);
    const cards = screen.getAllByRole('article');
    expect(cards).toHaveLength(count);
    cards.forEach((card, index) => {
      expect(within(card).getAllByRole('link')).toHaveLength(1);
      expect(within(card).getByRole('link')).toHaveAttribute(
        'href',
        '/noticias/' + posts[index].frontmatter.slug
      );
    });
  });

  it('usa o escudo no HTML inicial quando a capa está ausente no build', () => {
    const post = { ...samplePost(0), coverMissing: true as const };
    const { container } = render(
      <BlogListPage
        hasAchievements={false}
        interactive={false}
        posts={[post]}
      />
    );
    expect(container.querySelector('.news-cover img')).toHaveAttribute(
      'src',
      '/images/brand/aceff-crest-v2.webp'
    );
  });

  it('agrupa anos em ordem decrescente e mantém as notas em revisão separadas', () => {
    const early = samplePost(0);
    early.frontmatter.publishedAt = '2024-06-10';
    const late = samplePost(1);
    const second = samplePost(2);
    second.frontmatter.publishedAt = '2026-06-12';
    const review = samplePost(3);
    review.frontmatter = {
      ...review.frontmatter,
      status: 'review',
      publishedAt: undefined
    };

    render(
      <BlogListPage
        hasAchievements={false}
        interactive={false}
        posts={[early, review, late, second]}
      />
    );
    const periods = ['2026', '2024', 'Em revisão editorial'];
    expect(
      screen
        .getAllByRole('heading', { level: 2 })
        .slice(0, 3)
        .map((heading) => heading.textContent)
    ).toEqual(periods);
    const current = screen.getByRole('region', { name: '2026', exact: true });
    expect(
      within(current)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'))
    ).toEqual(['/noticias/publicacao-teste-1', '/noticias/publicacao-teste-2']);
    expect(
      within(
        screen.getByRole('region', { name: 'Em revisão editorial' })
      ).getByRole('article')
    ).toBeInTheDocument();
  });
});
