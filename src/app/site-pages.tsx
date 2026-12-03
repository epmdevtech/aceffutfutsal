import type { Gallery } from '../content/schemas/gallery';
import type { SponsorWall } from '../content/schemas/sponsors';
import { sportCategories, type FormationMedia } from '../data/categories';
import type { HistoryPresentation } from '../data/history';
import type { IndicatorPresentation } from '../data/indicators';
import type { TeamPresentation } from '../data/team';
import { AboutSection } from '../features/home/AboutSection';
import { EnrollmentSection } from '../features/home/EnrollmentSection';
import { FAQSection } from '../features/home/FAQSection';
import { FormationSection } from '../features/home/FormationSection';
import { GallerySection } from '../features/home/GallerySection';
import { HomePage } from '../features/home/HomePage';
import { LocationSection } from '../features/home/LocationSection';
import { MethodologySection } from '../features/home/MethodologySection';
import { SponsorsSection } from '../features/home/SponsorsSection';
import { TeamSection } from '../features/home/TeamSection';
import { enrollmentLink, getSiteNavigation } from './site-navigation';

export type SitePageData = {
  gallery: Gallery;
  formation: FormationMedia;
  history: HistoryPresentation;
  indicators: IndicatorPresentation;
  sponsors: SponsorWall;
  team: TeamPresentation;
};

export const browserPageData = () => ({
  gallery: __GALLERY__,
  formation: __FORMATION_MEDIA__,
  history: __HISTORY_PRESENTATION__,
  indicators: __INDICATOR_PRESENTATION__,
  sponsors: __SPONSOR_WALL__,
  team: __TEAM_PRESENTATION__
});

export function getSitePages(data: SitePageData, search = '') {
  const { gallery, formation, history, indicators, sponsors, team } = data;
  const links = getSiteNavigation({
    hasTeam: team.profiles.length > 0,
    hasGallery: gallery.full.length > 0
  });
  const categoryId = new URLSearchParams(search).get('categoria');
  const category = sportCategories.find(({ id }) => id === categoryId);
  const galleryCover = gallery.home[0] ?? gallery.full[0];
  const pages = {
    '/': {
      title: 'Aceffut | Formação no futsal em Toledo',
      description:
        'Conheça a Aceffut em Toledo, veja fotos e notícias e saiba como consultar as turmas de futsal.',
      content: <HomePage />
    },
    '/sobre': {
      title: 'Sobre a Aceffut | Aceffut',
      description:
        'Conheça a Aceffut, seus idealizadores e a formação esportiva pelo futsal em Toledo.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <AboutSection history={history} indicators={indicators} />
          <div className="site-content__action">
            <a className="action-secondary px-5 py-2" href="/formacao">
              Conheça a formação
            </a>
          </div>
        </main>
      )
    },
    '/formacao': {
      title: 'Formação no futsal | Aceffut',
      description:
        'Conheça a metodologia, as etapas e as categorias da formação esportiva no futsal.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <div className="site-content__title">
            <h1>Formação no futsal</h1>
          </div>
          <MethodologySection />
          <FormationSection media={formation} />
        </main>
      )
    },
    '/equipe': {
      title: 'Equipe | Aceffut',
      description:
        'Conheça a equipe que faz a formação esportiva acontecer na Aceffut.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <TeamSection {...team} />
        </main>
      )
    },
    '/galeria': {
      title: 'Aceffut em imagens | Galeria de fotos',
      description:
        'Jogos, conquistas e momentos que fazem parte da nossa trajetória.',
      cover: galleryCover && { src: galleryCover.src, alt: galleryCover.alt },
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <GallerySection gallery={gallery} complete />
        </main>
      )
    },
    '/apoiadores': {
      title: 'Apoiadores | Aceffut',
      description:
        'Conheça as marcas que apoiam a formação no futsal em Toledo e saiba como ajudar.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <SponsorsSection wall={sponsors} pageHeading />
        </main>
      )
    },
    '/matriculas': {
      title: 'Matrículas e polos | Aceffut',
      description:
        'Conheça os polos de futsal em Toledo e entre em contato sobre turmas e aulas experimentais.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <EnrollmentSection consultation={category && { category }} />
          <LocationSection />
          <FAQSection />
        </main>
      )
    }
  };

  return {
    links,
    pages: [...links, enrollmentLink].flatMap(({ path }) => {
      if (path === '/noticias') return [];
      return [{ path, ...pages[path] }];
    })
  };
}
