type Indicator = {
  id: string;
  title: string;
  minimum: number;
  scope: string;
  period: { dateTime: string; label: string };
  source: { href: string; label: string };
  publication: 'review' | 'published';
};

export type IndicatorPresentation = {
  items: readonly Indicator[];
  editorialReview: boolean;
};

const indicators: Indicator[] = [
  {
    id: 'criancas-atendidas-2025',
    title: 'Crianças atendidas',
    minimum: 850,
    scope:
      'O balanço da Aceffut reúne o atendimento em projetos sociais e escolinhas.',
    period: { dateTime: '2025-12', label: 'dezembro de 2025' },
    source: {
      href: 'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025',
      label: 'Prefeitura de Toledo'
    },
    publication: 'review'
  },
  {
    id: 'inscritos-projeto-social-2024',
    title: 'Inscritos no projeto social de futsal',
    minimum: 150,
    scope:
      'O registro da Prati-Donaduzzi se refere ao projeto atendido no Jardim Europa e no Coopagro.',
    period: { dateTime: '2024-06', label: 'junho de 2024' },
    source: {
      href: 'https://sindusfarma.org.br/noticias/empresas-foco/exibir/22848-esporte-transforma-a-realidade-de-quase-3-mil-criancas-no-contraturno-escolar',
      label: 'Prati-Donaduzzi, via Sindusfarma'
    },
    publication: 'review'
  }
];

export function getIndicatorPresentation(
  includeEditorialPreview: boolean
): IndicatorPresentation {
  const items = indicators.filter(
    ({ publication }) => includeEditorialPreview || publication === 'published'
  );

  return {
    items,
    editorialReview: items.some(({ publication }) => publication === 'review')
  };
}
