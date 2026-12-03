import type { NavigationLink } from '../app/site-navigation';

type TransparencyReference = {
  title: string;
  period: { year: number; label: string };
  description: string;
  issuedOn?: string;
  source: NavigationLink;
  publication: 'review' | 'published';
};

type TransparencyGroup = {
  id: string;
  title: string;
  references: readonly TransparencyReference[];
};

const transparencyGroups: readonly TransparencyGroup[] = [
  {
    id: 'utilidade-publica',
    title: 'Utilidade pública',
    references: [
      {
        title: 'Lei Estadual nº 21.262/2022',
        period: { year: 2022, label: '2022' },
        description:
          'A Assembleia Legislativa do Paraná registra o reconhecimento de utilidade pública estadual da Aceffut.',
        source: {
          path: 'https://utilidadepublica.assembleia.pr.leg.br/',
          label: 'Consultar cadastro da Assembleia do Paraná'
        },
        publication: 'review'
      },
      {
        title: 'Lei Municipal “R” nº 70/2021',
        period: { year: 2021, label: '2021' },
        description:
          'A lei de 31 de agosto de 2021 declara a Aceffut de utilidade pública no Município de Toledo.',
        source: {
          path: 'https://sapl.toledo.pr.leg.br/norma/1855',
          label: 'Consultar norma na Câmara de Toledo'
        },
        publication: 'review'
      }
    ]
  },
  {
    id: 'parcerias-publicas',
    title: 'Parcerias públicas',
    references: [
      {
        title: 'Comunicado do Esporte Cidadão',
        period: { year: 2026, label: 'Ciclo 2026' },
        description:
          'A Prefeitura de Toledo incluiu a Aceffut entre as entidades contempladas pelo programa no ciclo de 2026.',
        issuedOn: '2025-12-23',
        source: {
          path: 'https://www.toledo.pr.gov.br/index.php/noticias/esportes-e-lazer/esporte-cidadao-entidades-firmam-termos-de-cooperacao-com-prefeitura-de',
          label: 'Ler comunicado da Prefeitura de Toledo'
        },
        publication: 'review'
      }
    ]
  }
];

export function getTransparency(includeReview: boolean) {
  const groups = transparencyGroups
    .map(({ references, ...group }) => ({
      ...group,
      references: references
        .filter(
          ({ publication }) => includeReview || publication === 'published'
        )
        .sort((first, second) => second.period.year - first.period.year)
    }))
    .filter(({ references }) => references.length > 0);

  if (groups.length === 0) return null;

  return {
    path: '/transparencia',
    title: 'Transparência',
    description:
      'Consulte referências oficiais sobre o reconhecimento institucional e as parcerias públicas da Aceffut',
    linkLabel: 'Consulte a transparência',
    notice: groups.some(({ references }) =>
      references.some(({ publication }) => publication === 'review')
    )
      ? 'Conteúdo em revisão editorial'
      : null,
    groups
  };
}

export type Transparency = NonNullable<ReturnType<typeof getTransparency>>;
