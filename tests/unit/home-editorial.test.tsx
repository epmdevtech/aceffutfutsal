import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PostFrontmatterSchema } from '../../src/content/schemas/post';
import type { AchievementsPresentation } from '../../src/data/achievements';
import { HomePage } from '../../src/features/home/HomePage';

const emptyAchievements = { seasons: [], editorialReview: false };

describe('Destinos editoriais da Home', () => {
  it('omite o bloco quando não há notícia nem acervo elegível', () => {
    render(<HomePage achievements={emptyAchievements} />);

    expect(screen.queryByRole('region', { name: /da Aceffut/ })).toBeNull();
    expect(
      screen.queryByRole('region', { name: 'Projetos sociais' })
    ).toBeNull();
    expect(
      screen.getByRole('link', { name: 'Conheça a Aceffut' })
    ).toBeVisible();
  });

  it('destaca uma colocação elegível mesmo sem título, notícia ou foto', () => {
    const achievements: AchievementsPresentation = {
      editorialReview: false,
      seasons: [
        {
          year: 2026,
          results: [
            {
              id: 'resultado-de-teste',
              season: 2026,
              competition: 'Competição de teste',
              category: 11,
              place: 3,
              source: { href: 'https://example.com', label: 'Fonte de teste' },
              publication: 'published'
            }
          ]
        }
      ]
    };
    render(<HomePage achievements={achievements} />);

    const section = screen.getByRole('region', {
      name: 'Conquistas da Aceffut'
    });
    const links = within(section).getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/conquistas');
    expect(
      within(section).getByRole('heading', { level: 3 })
    ).toHaveTextContent('3º lugar · Sub-11');
    expect(within(section).queryByRole('list')).toBeNull();
    expect(within(section).queryByRole('img')).toBeNull();
    expect(within(section).queryByText('Em revisão editorial')).toBeNull();
  });

  it('identifica a notícia em revisão quando a data ainda não foi cadastrada', () => {
    const featuredPost = PostFrontmatterSchema.parse({
      title: 'Notícia de exemplo',
      slug: 'noticia-de-exemplo',
      description: 'Descrição de exemplo para o catálogo.',
      category: 'Conquistas',
      cover: '/images/brand/aceff-crest-v2.webp',
      coverAlt: 'Brasão da Aceffut',
      tags: ['conquistas'],
      status: 'review'
    });
    render(
      <HomePage posts={[featuredPost]} achievements={emptyAchievements} />
    );

    const section = screen.getByRole('region', { name: 'Notícias da Aceffut' });
    expect(within(section).getByText('Em revisão editorial')).toBeVisible();
    expect(section.querySelector('time')).toBeNull();
    expect(within(section).getAllByRole('link')).toHaveLength(3);
    expect(within(section).queryByRole('img')).toBeNull();
    expect(within(section).queryByRole('list')).toBeNull();
    expect(section).toHaveTextContent(featuredPost.description);
  });

  it('limita a composição às três primeiras notícias e mostra só a capa do destaque', () => {
    const posts = Array.from({ length: 4 }, (_, index) =>
      PostFrontmatterSchema.parse({
        title: `Notícia de exemplo ${index + 1}`,
        slug: `noticia-de-exemplo-${index + 1}`,
        description: 'Descrição de exemplo para o catálogo.',
        category: 'Conquistas',
        cover: '/images/championships/conquista-trofeu.webp',
        coverAlt: 'Equipe com troféu',
        tags: ['conquistas'],
        status: 'review'
      })
    );
    render(<HomePage posts={posts} achievements={emptyAchievements} />);

    const news = within(
      screen.getByRole('region', { name: 'Notícias da Aceffut' })
    );
    expect(
      news
        .getAllByRole('heading', { level: 3 })
        .map(({ textContent }) => textContent)
    ).toEqual(posts.slice(0, 3).map(({ title }) => title));
    expect(news.getAllByRole('img')).toHaveLength(1);
    expect(news.getAllByText(posts[0].description)).toHaveLength(1);
  });
});
