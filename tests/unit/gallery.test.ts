import { describe, it, expect } from 'vitest';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { fireEvent, render, screen } from '@testing-library/react';
import {
  GalleryInventorySchema,
  GalleryItemSchema,
  type GalleryItem
} from '@/content/schemas/gallery';
import { galleryItems } from '@/data/gallery';
import { GallerySection } from '@/features/home/GallerySection';
import { selectGallery, validateGallery } from '../../scripts/gallery';

const item = {
  id: 'foto-teste',
  alt: 'Quadra vista da arquibancada',
  categories: ['Jogos', 'Atletas'],
  src: '/images/matches/teste.webp',
  thumbnail: '/images/thumbnails/teste.webp',
  thumbnailSmall: '/images/thumbnails/teste-320.webp',
  width: 800,
  height: 600,
  thumbnailWidth: 600,
  homeOrder: 1,
  publicationApproved: true
} satisfies GalleryItem;

describe('Galeria editorial', () => {
  it.each([1, 6, 12, 30, 50])(
    'pré-renderiza %s fotos de teste na ordem do catálogo',
    (count) => {
      const full = Array.from({ length: count }, (_, index) => ({
        ...item,
        id: `foto-teste-${index}`,
        height: [530, 610, 780][index % 3],
        src: `/images/matches/teste-${index}.webp`
      }));
      const html = renderToStaticMarkup(
        createElement(GallerySection, {
          complete: true,
          gallery: { full, home: [] }
        })
      );
      const document = new DOMParser().parseFromString(html, 'text/html');
      const list = document.querySelector<HTMLElement>('.gallery-masonry')!;
      expect(list.style.getPropertyValue('--masonry-columns-4')).toBe(
        String(Math.min(4, count))
      );
      const links = [...list.querySelectorAll<HTMLAnchorElement>('a')];
      expect(links.map((link) => link.getAttribute('href'))).toEqual(
        full.map(({ src }) => src)
      );
      expect(
        links.every((link) => link.querySelector('img[sizes][width][height]'))
      ).toBe(true);
    }
  );

  it('valida o inventário e os arquivos usados no build', () => {
    expect(GalleryInventorySchema.parse(galleryItems)).toEqual(galleryItems);
    expect(() => validateGallery()).not.toThrow();
    expect(
      galleryItems.filter((photo) => photo.homeOrder !== undefined)
    ).toHaveLength(6);
  });

  it('aceita mais de uma categoria e legenda opcional', () => {
    expect(GalleryItemSchema.parse(item)).toEqual(item);
  });

  it('rejeita um inventário vazio ou fotos repetidas', () => {
    expect(GalleryInventorySchema.safeParse([]).success).toBe(false);
    expect(GalleryInventorySchema.safeParse([item, item]).success).toBe(false);
  });

  it.each([
    ['alt', '   '],
    ['categories', ['Todos']],
    ['categories', ['Jogos', 'Jogos']],
    ['categories', []],
    ['src', '/images/galeria/../foto.webp'],
    ['src', '/scripts/teste.webp'],
    ['thumbnail', '/images/matches/teste.webp'],
    ['width', 0],
    ['height', 600.5],
    ['homeOrder', 0],
    ['publicationApproved', 'true'],
    ['focalPoint', [50, 101]]
  ])('rejeita %s inválido', (field, value) => {
    const result = GalleryItemSchema.safeParse({ ...item, [field]: value });
    expect(result.success).toBe(false);
    if (!result.success)
      expect(Object.keys(result.error.flatten().fieldErrors)).toEqual([field]);
  });

  it('filtra autorização, mantém ordenação editorial e só oferece acervo adicional', () => {
    const more = Array.from({ length: 7 }, (_, index) => ({
      ...item,
      id: `foto-${index}`,
      homeOrder: 8 - index
    }));
    const pending = { ...item, publicationApproved: false };
    expect(selectGallery([pending])).toEqual({
      home: [],
      full: [],
      demo: false
    });
    expect(selectGallery([pending], true).home.map(({ id }) => id)).toEqual([
      item.id
    ]);
    expect(selectGallery([pending, more[0]]).full).toEqual([]);
    const curated = selectGallery([pending, ...more]);
    expect(curated.home.map(({ id }) => id)).toEqual(
      more
        .slice(1)
        .reverse()
        .map(({ id }) => id)
    );
    expect(curated.full).toHaveLength(7);
    expect(curated.full.some(({ id }) => id === item.id)).toBe(false);
  });

  it('permite voltar a Todos após selecionar uma categoria vazia', () => {
    render(createElement(GallerySection, { gallery: selectGallery([item]) }));

    fireEvent.click(screen.getByRole('button', { name: 'Institucional' }));
    expect(screen.getByRole('status')).toHaveTextContent(
      'Nenhuma foto nesta categoria'
    );
    expect(
      screen.queryByRole('link', { name: /^Ver imagem ampliada:/ })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Todos' }));
    expect(
      screen.getByRole('link', { name: `Ver imagem ampliada: ${item.alt}` })
    ).toBeInTheDocument();
  });
});
