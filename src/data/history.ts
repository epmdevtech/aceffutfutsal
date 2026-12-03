type HistoryMilestone = {
  date: string;
  dateLabel: string;
  title: string;
  description: string;
  source: { href: string; label: string };
  publication: 'review' | 'published';
};

export type HistoryPresentation = {
  milestones: readonly HistoryMilestone[];
  editorialReview: boolean;
};

const history: HistoryMilestone[] = [
  {
    date: '2021-01-27',
    dateLabel: '27 jan 2021',
    title: 'Constituição da Aceffut',
    description:
      'A assembleia de constituição realizada em Toledo aprovou o estatuto e formalizou a associação.',
    source: {
      href: 'https://sapl.toledo.pr.leg.br/media/sapl/public/materialegislativa/2021/14171/pl_112_-_utilidade_publica.pdf#page=2',
      label: 'Justificativa do projeto de lei municipal'
    },
    publication: 'published'
  },
  {
    date: '2021-08-31',
    dateLabel: '31 ago 2021',
    title: 'Utilidade pública municipal',
    description:
      'Toledo reconheceu a Aceffut como entidade de utilidade pública pela Lei “R” nº 70/2021.',
    source: {
      href: 'https://storage2.assembleia.pr.leg.br/file/public-media/ordem_dia/c7qStACO7e1ZgESXQjRrUaxZR0EgBJQbxIHSrBr9.pdf#page=37',
      label: 'Lei municipal “R” nº 70/2021'
    },
    publication: 'published'
  },
  {
    date: '2022',
    dateLabel: '2022',
    title: 'Utilidade pública estadual',
    description:
      'O Paraná concedeu à Aceffut o título de utilidade pública estadual pela Lei nº 21.262/2022.',
    source: {
      href: 'https://storage2.assembleia.pr.leg.br/file/public-media/transparencia/atividades_parlamentares/2022/Sino%CC%81pse%20-%202022.pdf#page=25',
      label: 'Sinopse legislativa da Assembleia do Paraná'
    },
    publication: 'published'
  }
];

export function getHistoryPresentation(
  includeEditorialPreview: boolean
): HistoryPresentation {
  const eligible = history.filter(
    ({ publication }) => includeEditorialPreview || publication === 'published'
  );

  if (eligible.length < 2) {
    return { milestones: [], editorialReview: false };
  }

  return {
    milestones: eligible.sort((first, second) =>
      first.date.localeCompare(second.date)
    ),
    editorialReview: eligible.some(
      ({ publication }) => publication === 'review'
    )
  };
}
