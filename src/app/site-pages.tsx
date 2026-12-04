import type { Gallery } from '../content/schemas/gallery';
import type { Post } from '../content/schemas/post';
import type { SponsorWall } from '../content/schemas/sponsors';
import type { AchievementsPresentation } from '../data/achievements';
import { sportCategories, type FormationMedia } from '../data/categories';
import type { HistoryPresentation } from '../data/history';
import type { IndicatorPresentation } from '../data/indicators';
import { institutionalPhotos } from '../data/photo-frames';
import { publishedPosts } from '../data/posts';
import type { SocialProgram } from '../data/social-program';
import type { TeamPresentation } from '../data/team';
import type { TrajectoryDemo } from '../data/trajectory-demo';
import type { Transparency } from '../data/transparency';
import { AchievementsArchive } from '../features/achievements/AchievementsArchive';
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
import { SocialProgramsPage } from '../features/social-programs/SocialProgramsPage';
import { TrajectoryPreview } from '../features/trajectories/TrajectoryPreview';
import { TransparencyPage } from '../features/transparency/TransparencyPage';
import { achievementsPath, getEditorialLinks } from './editorial-links';
import { enrollmentLink, getSiteNavigation } from './site-navigation';

export type SitePageData = {
  achievements: AchievementsPresentation;
  gallery: Gallery;
  formation: FormationMedia;
  history: HistoryPresentation;
  indicators: IndicatorPresentation;
  posts: readonly Post[];
  socialProgram: SocialProgram | null;
  sponsors: SponsorWall;
  team: TeamPresentation;
  trajectoryDemo: TrajectoryDemo | null;
  transparency: Transparency | null;
};

export const browserPageData = () => ({
  achievements: __ACHIEVEMENTS_PRESENTATION__,
  gallery: __GALLERY__,
  formation: __FORMATION_MEDIA__,
  history: __HISTORY_PRESENTATION__,
  indicators: __INDICATOR_PRESENTATION__,
  posts: __EDITORIAL_POSTS__ ?? publishedPosts,
  socialProgram: __SOCIAL_PROGRAM__,
  sponsors: __SPONSOR_WALL__,
  team: __TEAM_PRESENTATION__,
  trajectoryDemo: __TRAJECTORY_DEMO__,
  transparency: __TRANSPARENCY__
});

export function getSitePages(data: SitePageData, search = '') {
  const {
    achievements,
    gallery,
    formation,
    history,
    indicators,
    posts,
    socialProgram,
    sponsors,
    team,
    trajectoryDemo,
    transparency
  } = data;
  const hasAchievements = achievements.seasons.length > 0;
  const { newsByResult, resultsByNews } = getEditorialLinks(
    achievements,
    posts
  );
  const links = getSiteNavigation({
    hasTeam: team.profiles.length > 0,
    hasGallery: gallery.full.length > 0
  });
  const categoryIds = new URLSearchParams(search).getAll('categoria');
  const category =
    categoryIds.length === 1
      ? sportCategories.find(({ id }) => id === categoryIds[0])
      : undefined;
  const galleryCover = gallery.home[0] ?? gallery.full[0];
  const pages = {
    '/': {
      title: 'Aceffut | Formação no futsal em Toledo',
      description:
        'Conheça a Aceffut em Toledo, veja fotos e notícias e saiba como consultar as turmas de futsal.',
      content: (
        <HomePage
          achievements={achievements}
          posts={posts.map(({ frontmatter }) => frontmatter)}
          gallery={gallery}
          sponsors={sponsors.published}
          socialProgram={socialProgram}
          sportsPhoto={gallery.full.find(
            ({ id }) => id === 'comemoracao-atleta'
          )}
        />
      )
    },
    '/sobre': {
      title: 'Sobre a Aceffut | Aceffut',
      description:
        'Conheça a Aceffut, seus idealizadores e a formação esportiva pelo futsal em Toledo.',
      content: (
        <main id="main-content" tabIndex={-1} className="site-content">
          <AboutSection history={history} indicators={indicators} />
          <div className="site-content__action flex-wrap gap-3">
            <a className="action-secondary px-5 py-2" href="/formacao">
              Conheça a formação
            </a>
            {socialProgram && (
              <a
                className="action-secondary px-5 py-2"
                href={socialProgram.path}
              >
                {socialProgram.linkLabel}
              </a>
            )}
            {transparency && (
              <a
                className="action-secondary px-5 py-2"
                href={transparency.path}
              >
                {transparency.linkLabel}
              </a>
            )}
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
          {trajectoryDemo && (
            <div className="site-content__action">
              <a
                className="action-secondary px-5 py-2"
                href={trajectoryDemo.path}
              >
                {trajectoryDemo.linkLabel}
              </a>
            </div>
          )}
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
          <EnrollmentSection
            key={category?.id ?? 'matriculas'}
            consultation={category && { category }}
          />
          <LocationSection />
          <FAQSection />
        </main>
      )
    },
    [achievementsPath]: {
      title: 'Conquistas por temporada | Aceffut',
      description:
        'Resultados da Aceffut em competições de futsal, organizados por temporada.',
      content: (
        <AchievementsArchive {...achievements} newsByResult={newsByResult} />
      )
    }
  };

  const pageLinks = [...links, enrollmentLink];
  const sitePages = pageLinks.flatMap(({ path }) => {
    if (path === '/noticias') return [];
    return [{ path, ...pages[path] }];
  });

  return {
    links,
    hasAchievements,
    resultsByNews,
    pages: [
      ...sitePages,
      ...(hasAchievements
        ? [{ path: achievementsPath, ...pages[achievementsPath] }]
        : []),
      ...(socialProgram
        ? [
            {
              path: socialProgram.path,
              title: `${socialProgram.title} | Aceffut`,
              description: socialProgram.description,
              cover: {
                src: institutionalPhotos.crest.src,
                alt: 'Brasão da Aceffut'
              },
              content: <SocialProgramsPage {...socialProgram} />
            }
          ]
        : []),
      ...(trajectoryDemo
        ? [
            {
              path: trajectoryDemo.path,
              title: `${trajectoryDemo.title} | Aceffut`,
              description: trajectoryDemo.description,
              cover: {
                src: institutionalPhotos.crest.src,
                alt: 'Brasão da Aceffut'
              },
              content: <TrajectoryPreview {...trajectoryDemo} />
            }
          ]
        : []),
      ...(transparency
        ? [
            {
              path: transparency.path,
              title: `${transparency.title} | Aceffut`,
              description: transparency.description,
              cover: {
                src: institutionalPhotos.crest.src,
                alt: 'Brasão da Aceffut'
              },
              content: <TransparencyPage {...transparency} />
            }
          ]
        : [])
    ]
  };
}
