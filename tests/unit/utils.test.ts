import { describe, it, expect } from 'vitest';
import { cn, formatDate } from '@/lib/utils';

describe('Funções Utilitárias', () => {
  it('cn() deve mesclar classes tailwind corretamente', () => {
    const result = cn('px-4 py-2', 'bg-red-500', {
      'text-white': true,
      hidden: false
    });
    expect(result).toBe('px-4 py-2 bg-red-500 text-white');
  });

  it('cn() deve resolver conflitos de classes tailwind', () => {
    const result = cn('px-4', 'px-8');
    expect(result).toBe('px-8');
  });

  it('formatDate() deve formatar datas no padrão DD/MM/AAAA', () => {
    expect(formatDate('2026-11-23')).toBe('23/11/2026');
    expect(formatDate('2026-05-01')).toBe('01/05/2026');
  });
});
