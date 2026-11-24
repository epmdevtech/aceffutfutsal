import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { institutionalPhotos, photoDimensions } from '@/data/photo-frames';

describe('enquadramentos institucionais', () => {
  it('referencia arquivos locais com dimensões positivas e variantes crescentes', () => {
    for (const photo of Object.values(institutionalPhotos)) {
      expect(existsSync(join('public', photo.src))).toBe(true);
      expect(photoDimensions(photo.src)).toEqual({
        width: photo.width,
        height: photo.height
      });
      expect(photo.width).toBeGreaterThan(0);
      expect(photo.height).toBeGreaterThan(0);
      if (!('srcSet' in photo)) continue;
      let previousWidth = 0;
      for (const candidate of photo.srcSet.split(', ')) {
        const [src, descriptor] = candidate.split(' ');
        const width = Number(descriptor.slice(0, -1));
        expect(existsSync(join('public', src))).toBe(true);
        expect(width).toBeGreaterThan(previousWidth);
        previousWidth = width;
      }
      expect(previousWidth).toBe(photo.width);
    }
  });

  it('permite que futuras capas usem a proporção intrínseca do arquivo', () => {
    expect(photoDimensions('/images/futura-capa.webp')).toEqual({});
  });
});
