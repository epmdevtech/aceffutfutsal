import { describe, it, expect } from 'vitest';
import { formatDate } from '@/lib/utils';

describe('formatDate', () => {
  it('formata datas no padrão DD/MM/AAAA', () => {
    expect(formatDate('2026-11-23')).toBe('23/11/2026');
    expect(formatDate('2026-05-01')).toBe('01/05/2026');
  });

  it('preserva entradas sem os três componentes', () => {
    expect(formatDate('2026')).toBe('2026');
  });
});
