import { describe, it, expect } from 'vitest';
import {
  GalleryInventorySchema,
  GalleryItemSchema
} from '@/content/schemas/gallery';
import { galleryItems, type GalleryItem } from '@/data/gallery';

const validGalleryItem = {
  id: 'foto-teste',
  title: 'Foto de teste',
  description: 'Descrição sintética',
  alt: 'Quadra vista da arquibancada',
  category: 'Jogos',
  src: '/images/teste.webp',
  thumbnail: '/images/thumbnails/teste.webp',
  width: 800,
  height: 600,
  featured: true,
  tags: ['teste']
} satisfies GalleryItem;

describe('Galeria de Imagens e Auditoria', () => {
  it('valida o inventário publicado com o mesmo schema usado no build', () => {
    expect(GalleryInventorySchema.parse(galleryItems)).toEqual(galleryItems);
  });

  it('aceita uma entrada sintética válida', () => {
    expect(GalleryItemSchema.parse(validGalleryItem)).toEqual(validGalleryItem);
  });

  it('rejeita um inventário vazio', () => {
    expect(GalleryInventorySchema.safeParse([]).success).toBe(false);
  });

  it.each([
    ['alt', '   '],
    ['category', 'Todos'],
    ['category', 'Categoria inválida'],
    ['src', '/scripts/teste.webp'],
    ['thumbnail', '/images/teste.webp'],
    ['width', 0],
    ['height', 600.5],
    ['featured', 'true']
  ])('rejeita %s inválido', (field, value) => {
    const result = GalleryItemSchema.safeParse({
      ...validGalleryItem,
      [field]: value
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      expect(Object.keys(result.error.flatten().fieldErrors)).toEqual([field]);
    }
  });

  it('deve ter pelo menos uma imagem marcada como featured', () => {
    const featured = galleryItems.filter((i) => i.featured);
    expect(featured.length).toBeGreaterThan(0);
  });
});
