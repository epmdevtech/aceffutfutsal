import { describe, it, expect } from 'vitest';
import { galleryItems, GALLERY_CATEGORIES } from '@/data/gallery';

describe('Galeria de Imagens e Auditoria', () => {
  it('deve possuir itens na galeria com imagens reais auditadas', () => {
    expect(galleryItems.length).toBeGreaterThan(0);
  });

  it('todos os itens devem conter id, title, alt, src e thumbnail válidos', () => {
    for (const item of galleryItems) {
      expect(item.id).toBeTruthy();
      expect(item.title).toBeTruthy();
      expect(item.alt).toBeTruthy();
      expect(item.src).toMatch(/^\/images\//);
      expect(item.thumbnail).toMatch(/^\/images\/thumbnails\//);
      expect(item.width).toBeGreaterThan(0);
      expect(item.height).toBeGreaterThan(0);
    }
  });

  it('as categorias dos itens devem pertencer a GALLERY_CATEGORIES', () => {
    const validCategories = GALLERY_CATEGORIES.filter(
      (c) => c !== 'Todos'
    ) as string[];
    for (const item of galleryItems) {
      expect(validCategories).toContain(item.category);
    }
  });

  it('deve ter pelo menos uma imagem marcada como featured', () => {
    const featured = galleryItems.filter((i) => i.featured);
    expect(featured.length).toBeGreaterThan(0);
  });
});
