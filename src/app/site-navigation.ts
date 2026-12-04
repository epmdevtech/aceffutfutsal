export const achievementsPath = '/conquistas';

export const siteNavigation = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'Sobre' },
  { path: '/formacao', label: 'Formação' },
  { path: '/equipe', label: 'Equipe' },
  { path: achievementsPath, label: 'Conquistas' },
  { path: '/noticias', label: 'Notícias' },
  { path: '/galeria', label: 'Galeria' },
  { path: '/apoiadores', label: 'Apoiadores' }
] as const;

export const enrollmentLink = {
  path: '/matriculas',
  label: 'Matrículas'
} as const;

export const polesLink = {
  path: '/matriculas#localizacao',
  label: 'Ver polos e rotas'
} as const;

export type NavigationLink = { path: string; label: string };

export type NavigationProps = {
  links: readonly NavigationLink[];
  pathname: string;
};

export function getSiteNavigation({
  hasTeam,
  hasGallery,
  hasAchievements
}: {
  hasTeam: boolean;
  hasGallery: boolean;
  hasAchievements: boolean;
}) {
  return siteNavigation.filter(({ path }) => {
    if (path === '/equipe') return hasTeam;
    if (path === '/galeria') return hasGallery;
    if (path === achievementsPath) return hasAchievements;
    return true;
  });
}

export function getNavigationCurrent(pathname: string, path: string) {
  if (pathname === path) return 'page';
  if (path === '/noticias' && pathname.startsWith('/noticias/')) {
    return 'location';
  }
}

export function getLegacyDestination(
  hash: string,
  links: NavigationProps['links']
) {
  const destinations = new Map([
    ['#hero', '/'],
    ['#sobre', '/sobre'],
    ['#formacao', '/formacao'],
    ['#categorias', '/formacao#categorias'],
    [
      '#equipe',
      links.some(({ path }) => path === '/equipe') ? '/equipe' : '/sobre'
    ],
    [
      '#galeria',
      links.some(({ path }) => path === '/galeria') ? '/galeria' : '/'
    ],
    ['#patrocinadores', '/apoiadores'],
    ['#matricula', '/matriculas'],
    ['#localizacao', polesLink.path],
    ['#faq', '/matriculas#faq']
  ]);
  return destinations.get(hash);
}
