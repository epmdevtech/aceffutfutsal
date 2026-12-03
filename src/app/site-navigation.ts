export const siteNavigation = [
  { path: '/', label: 'Início' },
  { path: '/sobre', label: 'A Aceffut' },
  { path: '/formacao', label: 'Formação' },
  { path: '/equipe', label: 'Equipe' },
  { path: '/noticias', label: 'Notícias' },
  { path: '/galeria', label: 'Galeria' },
  { path: '/apoiadores', label: 'Apoiadores' }
] as const;

export const enrollmentLink = {
  path: '/matriculas',
  label: 'Matrículas'
} as const;

export type NavigationLink = { path: string; label: string };

export type NavigationProps = {
  links: readonly NavigationLink[];
  pathname: string;
};

export function getSiteNavigation({
  hasTeam,
  hasGallery
}: {
  hasTeam: boolean;
  hasGallery: boolean;
}) {
  return siteNavigation.filter(({ path }) => {
    if (path === '/equipe') return hasTeam;
    if (path === '/galeria') return hasGallery;
    return true;
  });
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
    ['#localizacao', '/matriculas#localizacao'],
    ['#faq', '/matriculas#faq']
  ]);
  return destinations.get(hash);
}
