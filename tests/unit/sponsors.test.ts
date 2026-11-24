import { describe, it, expect } from 'vitest';
import { sponsors } from '@/data/sponsors';

describe('Patrocinadores e Apoiadores', () => {
  it('deve conter a lista de apoiadores identificados', () => {
    expect(sponsors.length).toBeGreaterThan(0);
  });

  it('todos os apoiadores devem ter nomes, handles e categorias definidas', () => {
    for (const sp of sponsors) {
      expect(sp.id).toBeTruthy();
      expect(sp.name).toBeTruthy();
      expect(sp.handle).toMatch(/^@/);
      expect(sp.role).toBeTruthy();
      expect(sp.category).toBeTruthy();
      expect(sp.statusNote).toBeTruthy();
    }
  });

  it('deve incluir patrocinadores de destaque nos uniformes', () => {
    const names = sponsors.map((s) => s.name);
    expect(names.some((n) => n.includes('Sicredi'))).toBe(true);
    expect(names.some((n) => n.includes('Primato'))).toBe(true);
    expect(names.some((n) => n.includes('Vertys'))).toBe(true);
  });
});
