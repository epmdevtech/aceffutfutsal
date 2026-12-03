import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { PostFrontmatterSchema } from '../../src/content/schemas/post';
import { HomePage } from '../../src/features/home/HomePage';

describe('Destinos editoriais da Home', () => {
  it('omite o bloco quando não há notícia nem acervo elegível', () => {
    render(<HomePage hasAchievements={false} />);

    expect(screen.queryByRole('region', { name: /da Aceffut/ })).toBeNull();
    expect(
      screen.getByRole('link', { name: 'Conheça a Aceffut' })
    ).toBeVisible();
  });

  it('oferece somente acesso ao acervo quando não há notícia elegível', () => {
    render(<HomePage hasAchievements />);

    const section = screen.getByRole('region', {
      name: 'Conquistas da Aceffut'
    });
    const links = within(section).getAllByRole('link');
    expect(links).toHaveLength(1);
    expect(links[0]).toHaveAttribute('href', '/conquistas');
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
    render(<HomePage featuredPost={featuredPost} hasAchievements={false} />);

    const section = screen.getByRole('region', { name: 'Notícias da Aceffut' });
    expect(within(section).getByText('Em revisão editorial')).toBeVisible();
    expect(section.querySelector('time')).toBeNull();
    expect(within(section).getAllByRole('link')).toHaveLength(2);
  });
});
