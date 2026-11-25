import { describe, it, expect } from 'vitest';
import { PostFrontmatterSchema, POST_CATEGORIES } from '@/content/schemas/post';

describe('PostFrontmatterSchema', () => {
  it('deve validar um frontmatter completo e válido', () => {
    const validData = {
      title: 'Título Válido da Notícia Aceffut',
      slug: 'titulo-valido-da-noticia-aceff',
      description: 'Esta é uma descrição válida com mais de dez caracteres.',
      category: 'Campeonatos',
      publishedAt: '2026-11-23',
      author: 'Comunicação Aceffut',
      cover: '/images/championships/campeao-equipe.webp',
      coverAlt: 'Descrição da fotografia da equipe',
      tags: ['futsal', 'campeonato'],
      status: 'published'
    };

    const result = PostFrontmatterSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('deve rejeitar slugs com caracteres maiúsculos ou espaços', () => {
    const invalidSlug = {
      title: 'Título Válido',
      slug: 'Slug Invalido Com Espaço',
      description: 'Descrição válida de teste.',
      category: 'Campeonatos',
      publishedAt: '2026-11-23',
      cover: '/images/cover.webp',
      coverAlt: 'Foto válida',
      tags: ['futsal']
    };

    const result = PostFrontmatterSchema.safeParse(invalidSlug);
    expect(result.success).toBe(false);
  });

  it('deve rejeitar categorias que não fazem parte do enum oficial', () => {
    const invalidCat = {
      title: 'Título Válido',
      slug: 'slug-valido',
      description: 'Descrição válida de teste.',
      category: 'Categoria Inexistente',
      publishedAt: '2026-11-23',
      cover: '/images/cover.webp',
      coverAlt: 'Foto válida',
      tags: ['futsal']
    };

    const result = PostFrontmatterSchema.safeParse(invalidCat);
    expect(result.success).toBe(false);
  });

  it('deve conter as 7 categorias oficiais', () => {
    expect(POST_CATEGORIES).toContain('Campeonatos');
    expect(POST_CATEGORIES).toContain('Jogos e resultados');
    expect(POST_CATEGORIES).toContain('Conquistas');
    expect(POST_CATEGORIES).toContain('Atletas em destaque');
    expect(POST_CATEGORIES).toContain('Eventos');
    expect(POST_CATEGORIES).toContain('Formação esportiva');
    expect(POST_CATEGORIES).toContain('Notícias institucionais');
    expect(POST_CATEGORIES.length).toBe(7);
  });
});
