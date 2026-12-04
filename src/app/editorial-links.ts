import type { Post } from '../content/schemas/post';
import type { AchievementsPresentation } from '../data/achievements';
import { achievementsPath, type NavigationLink } from './site-navigation';

export const achievementsArchiveLink = {
  path: achievementsPath,
  label: 'Ver conquistas por temporada'
} as const;

export function getEditorialLinks(
  achievements: AchievementsPresentation,
  posts: readonly Post[]
) {
  const results = new Map(
    achievements.seasons.flatMap(({ results }) =>
      results.map((result) => [result.id, result] as const)
    )
  );
  const newsByResult = new Map<string, NavigationLink[]>();
  const resultsByNews = new Map<string, NavigationLink[]>();

  for (const { frontmatter } of posts) {
    const { slug, title, achievementIds = [] } = frontmatter;
    const resultLinks = achievementIds.flatMap((id) => {
      const result = results.get(id);
      if (!result) return [];

      const newsLinks = newsByResult.get(id) ?? [];
      newsLinks.push({ path: `/noticias/${slug}`, label: title });
      newsByResult.set(id, newsLinks);

      return [
        {
          path: `${achievementsPath}#${id}`,
          label: `${result.competition} · Sub-${result.category}`
        }
      ];
    });

    if (resultLinks.length > 0) resultsByNews.set(slug, resultLinks);
  }

  return { newsByResult, resultsByNews };
}
