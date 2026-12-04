import { afterEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepareSponsorWall } from '../../scripts/sponsor-wall';
import type { SponsorRecord } from '@/content/schemas/sponsors';
import { SponsorsSection } from '@/features/home/SponsorsSection';

const artwork = {
  src: '/images/sponsors/marca-teste.svg',
  width: 240,
  height: 80,
  source: 'https://example.com/brand',
  variant: 'original' as const
};
const fixture: SponsorRecord = {
  id: 'marca-teste',
  name: 'Marca sintética',
  status: 'confirmed',
  publicationApproved: true,
  officialUrl: 'https://example.com/',
  logo: { ...artwork, approved: true }
};
const svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80"><path d="M0 0H240V80H0Z"/></svg>';
const dirs: string[] = [];

function publicFixture(content?: string) {
  const dir = mkdtempSync(join(tmpdir(), 'aceff-sponsors-'));
  dirs.push(dir);
  mkdirSync(join(dir, 'images', 'sponsors'), { recursive: true });
  if (content) writeFileSync(join(dir, artwork.src), content);
  return dir;
}

afterEach(() => {
  for (const dir of dirs.splice(0))
    rmSync(dir, { force: true, recursive: true });
});

describe('mural de apoiadores', () => {
  it('publica somente vínculos confirmados com autorização e arte disponível', () => {
    const publicDir = publicFixture(svg);
    const wall = prepareSponsorWall(
      [
        fixture,
        { ...fixture, id: 'pendente', status: 'pending' },
        { ...fixture, id: 'sem-aceite', publicationApproved: false },
        { ...fixture, id: 'inativa', status: 'inactive' },
        { ...fixture, id: 'sem-arte', logo: undefined },
        {
          ...fixture,
          id: 'sem-arquivo',
          logo: {
            ...artwork,
            src: '/images/sponsors/faltante.png',
            approved: true
          }
        }
      ],
      publicDir
    );
    expect(wall.published.map(({ id }) => id)).toEqual([fixture.id]);
    expect(wall.demonstration).toEqual([]);
  });

  it('isola arquivos demonstrativos e omite links de vínculos pendentes', () => {
    const records = [{ ...fixture, status: 'pending' }];
    const publicDir = publicFixture();
    const preview = {
      directory: publicFixture(svg),
      inventory: [{ ...artwork, id: fixture.id }]
    };
    expect(prepareSponsorWall(records, publicDir)).toEqual({
      published: [],
      demonstration: []
    });
    const wall = prepareSponsorWall(records, publicDir, preview);
    expect(wall.published).toEqual([]);
    expect(wall.demonstration.map(({ name, url }) => [name, url])).toEqual([
      [fixture.name, undefined]
    ]);
    render(<SponsorsSection wall={wall} />);
    expect(
      screen.getByText('Demonstração para aprovação institucional')
    ).toBeVisible();
    expect(screen.getByRole('img', { name: fixture.name })).toBeVisible();
    expect(
      screen.queryByRole('link', { name: fixture.name })
    ).not.toBeInTheDocument();
  });

  it('rejeita destinos inseguros, ids duplicados e arquivos órfãos', () => {
    const dir = publicFixture();
    expect(() =>
      prepareSponsorWall(
        [{ ...fixture, officialUrl: 'http://example.com' }],
        dir
      )
    ).toThrow();
    expect(() => prepareSponsorWall([fixture, fixture], dir)).toThrow(
      /duplicado/
    );
    writeFileSync(join(dir, 'images/sponsors/sem-aprovacao.svg'), '<svg/>');
    expect(() => prepareSponsorWall([fixture], dir)).toThrow(/sem aprovação/);
  });

  it.each([
    [svg.replace('width="240"', 'width="241"'), /dimensões divergentes/],
    [svg.replace('<path', '<path onload="alert(1)"'), /conteúdo não permitido/],
    [
      svg.replace(
        '<path',
        '<use href="https://example.com/imagem.svg" /><path'
      ),
      /conteúdo não permitido/
    ]
  ])(
    'rejeita arte com metadados divergentes ou conteúdo ativo',
    (content, error) => {
      expect(() =>
        prepareSponsorWall([fixture], publicFixture(content))
      ).toThrow(error);
    }
  );

  it('nomeia o link pela arte e retira o item quando a mídia falha', () => {
    const wall = prepareSponsorWall([fixture], publicFixture(svg));
    render(<SponsorsSection wall={wall} />);
    const link = screen.getByRole('link', { name: fixture.name });
    expect(link).toHaveAttribute('href', fixture.officialUrl);
    const image = screen.getByRole('img', { name: fixture.name });
    expect(image).toHaveAttribute('width', '240');
    expect(image).toHaveAttribute('height', '80');
    expect(image).toHaveAttribute('loading', 'lazy');
    fireEvent.error(image);
    expect(
      screen.queryByRole('img', { name: fixture.name })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: fixture.name })
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('img', { name: 'Escudo da Aceffut' })
    ).toBeVisible();
  });

  it('conserva escudo e captação no estado sem marcas', () => {
    render(<SponsorsSection wall={prepareSponsorWall([], publicFixture())} />);
    expect(
      screen.getByRole('heading', { name: 'Apoiadores da Aceffut' })
    ).toBeVisible();
    expect(screen.queryByRole('list')).not.toBeInTheDocument();
    expect(
      screen.queryByText(/empresas e instituições que incentivam/i)
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: 'Fale sobre patrocínio no Instagram' })
    ).toHaveAttribute('href', 'https://www.instagram.com/aceffutfutsal/');
  });
});
