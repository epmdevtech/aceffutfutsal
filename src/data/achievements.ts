type Achievement = {
  id: string;
  season: number;
  competition: string;
  category: number;
  place: number;
  source: { href: string; label: string };
  publication: 'review' | 'published';
};

type AchievementSeason = {
  year: number;
  results: readonly Achievement[];
};

export type AchievementsPresentation = {
  seasons: readonly AchievementSeason[];
  editorialReview: boolean;
};

const toledoSeasonReport = {
  href: 'https://www.toledo.pr.gov.br/noticias/gabinete/accefut-apresenta-trofeus-conquistados-e-avalia-acoes-na-temporada-2025',
  label: 'Balanço da temporada de 2025 — Prefeitura de Toledo'
};

const achievements: readonly Achievement[] = [
  {
    id: 'copa-nfp-escolinhas-2026-sub-10',
    season: 2026,
    competition: '3ª Copa NFP de Futsal Escolinhas',
    category: 10,
    place: 3,
    source: {
      href: 'https://novofutsalparana.com.br/noticia/176/3-copa-nfp-de-futsal-escolinhas-reune-grandes-talentos-e-define-campeoes-de-2026.html',
      label: 'Resultados da Copa NFP de 2026'
    },
    publication: 'review'
  },
  {
    id: 'estadual-nfp-2025-sub-12',
    season: 2025,
    competition: 'Estadual Novo Futsal Paraná',
    category: 12,
    place: 1,
    source: toledoSeasonReport,
    publication: 'review'
  },
  {
    id: 'estadual-nfp-2025-sub-13',
    season: 2025,
    competition: 'Estadual Novo Futsal Paraná',
    category: 13,
    place: 2,
    source: toledoSeasonReport,
    publication: 'review'
  }
];

export function getAchievementsPresentation(
  includeEditorialPreview: boolean
): AchievementsPresentation {
  const eligible = achievements.filter(
    ({ publication }) => includeEditorialPreview || publication === 'published'
  );
  const resultsBySeason = new Map<number, Achievement[]>();

  for (const result of eligible) {
    const results = resultsBySeason.get(result.season) ?? [];
    results.push(result);
    resultsBySeason.set(result.season, results);
  }

  return {
    seasons: [...resultsBySeason]
      .sort(([first], [second]) => second - first)
      .map(([year, results]) => ({
        year,
        results: results.sort(
          (first, second) =>
            first.competition.localeCompare(second.competition, 'pt-BR') ||
            first.category - second.category
        )
      })),
    editorialReview: eligible.some(
      ({ publication }) => publication === 'review'
    )
  };
}
