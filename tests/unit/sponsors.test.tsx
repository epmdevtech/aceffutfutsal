import { afterEach, describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { prepareSponsorWall } from '../../scripts/sponsor-wall';
import { sponsors } from '@/data/sponsors';
import type { SponsorRecord } from '@/content/schemas/sponsors';
import { SponsorsSection } from '@/features/home/SponsorsSection';

const localLogo = {
  src: '/images/sponsors/marca-teste.svg',
  width: 240,
  height: 80,
  approved: true
};
const fixture: SponsorRecord = {
  id: 'marca-teste',
  name: 'Marca sintética',
  status: 'confirmed',
  publicationApproved: true,
  officialUrl: 'https://example.com/',
  logo: localLogo
};
const dirs: string[] = [];

function publicFixture() {
  const dir = mkdtempSync(join(tmpdir(), 'aceff-sponsors-'));
  dirs.push(dir);
  mkdirSync(join(dir, 'images', 'sponsors'), { recursive: true });
  return dir;
}

afterEach(() => {
  for (const dir of dirs.splice(0))
    rmSync(dir, { force: true, recursive: true });
});

describe('mural de apoiadores', () => {
  it('mantém o inventário histórico privado e só inclui nomes na demonstração explícita', () => {
    const dir = publicFixture();
    const publicWall = prepareSponsorWall(sponsors, dir);
    const demoWall = prepareSponsorWall(sponsors, dir, true);
    expect(publicWall.demonstration).toEqual([]);
    expect(demoWall.published).toEqual(publicWall.published);
    expect(demoWall.demonstration).toEqual(
      sponsors
        .filter(({ status }) => status === 'pending')
        .map(({ id, name }) => ({ id, name }))
    );
  });

  it('só publica registros confirmados e autorizados, sem vínculos inativos', () => {
    const wall = prepareSponsorWall(
      [
        fixture,
        { ...fixture, id: 'pendente', status: 'pending' },
        { ...fixture, id: 'sem-aceite', publicationApproved: false },
        { ...fixture, id: 'inativa', status: 'inactive' }
      ],
      publicFixture()
    );
    expect(wall.published.map(({ id }) => id)).toEqual([fixture.id]);
    expect(wall.published[0].logo).toBeUndefined();
  });

  it('rejeita destinos inseguros, ids duplicados e arquivos sem aprovação', () => {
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

  it('mantém proporções e nome acessível com imagem aprovada e usa texto em erro de mídia', () => {
    const dir = publicFixture();
    writeFileSync(
      join(dir, localLogo.src),
      '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80"/>'
    );
    const wall = prepareSponsorWall([fixture], dir);
    render(<SponsorsSection wall={wall} />);
    const link = screen.getByRole('link', { name: fixture.name });
    expect(link).toHaveAttribute('href', fixture.officialUrl);
    const image = screen.getByRole('img', { name: fixture.name });
    expect(image).toHaveAttribute('width', '240');
    expect(image).toHaveAttribute('height', '80');
    expect(image).toHaveAttribute('loading', 'lazy');
    expect(image).toHaveClass('object-contain');
    fireEvent.error(image);
    expect(screen.queryByRole('img')).toBeNull();
    expect(link).toHaveAccessibleName(fixture.name);
  });

  it('muda para um nome neutro sem link se não houver destino validado', () => {
    render(
      <SponsorsSection
        wall={prepareSponsorWall(
          [{ ...fixture, officialUrl: undefined }],
          publicFixture()
        )}
      />
    );
    expect(screen.getByText(fixture.name)).toBeVisible();
    expect(screen.queryByRole('link', { name: fixture.name })).toBeNull();
  });

  it('mantém o CTA e evita afirmação de apoio quando a lista pública está vazia', () => {
    render(<SponsorsSection wall={prepareSponsorWall([], publicFixture())} />);
    expect(
      screen.getByRole('heading', { name: 'Apoiadores da ACEFF' })
    ).toBeVisible();
    expect(
      screen.queryByText(/empresas e instituições que acreditam/i)
    ).toBeNull();
    expect(
      screen.getByRole('link', { name: 'Seja um apoiador' })
    ).toHaveAttribute('href', '#matricula');
  });
});
