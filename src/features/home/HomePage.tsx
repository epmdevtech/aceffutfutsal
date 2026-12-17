import { PhotoFrame } from '../../components/ui/PhotoFrame';
import type { Gallery, GalleryPhoto } from '../../content/schemas/gallery';
import type { PostFrontmatter } from '../../content/schemas/post';
import type { SponsorTile } from '../../content/schemas/sponsors';
import type { AchievementsPresentation } from '../../data/achievements';
import { institutionalPhotos } from '../../data/photo-frames';
import type { SocialProgram } from '../../data/social-program';
import { EditorialLink } from '../blog/EditorialLinks';
import { GallerySection } from './GallerySection';
import { HeroSection } from './HeroSection';
import { HomeAchievements } from './HomeAchievements';
import { HomeLocations } from './HomeLocations';
import { HomeNews } from './HomeNews';
import { HomeSponsors } from './SponsorsSection';

function selectHomeGallery(gallery: Gallery, usedSources: Set<string>) {
  const unique = new Map(
    [...gallery.home, ...gallery.full].map((photo) => [photo.src, photo])
  );
  const alternatives = [...unique.values()].filter(
    ({ src }) => !usedSources.has(src)
  );
  return {
    ...gallery,
    home: alternatives.length > 0 ? alternatives.slice(0, 6) : gallery.home
  };
}

export function HomePage({
  achievements,
  posts = [],
  socialProgram,
  sportsPhoto,
  gallery,
  sponsors = []
}: {
  achievements: AchievementsPresentation;
  posts?: readonly PostFrontmatter[];
  socialProgram?: SocialProgram | null;
  sportsPhoto?: GalleryPhoto;
  gallery?: Gallery;
  sponsors?: SponsorTile[];
}) {
  const socialRecord = socialProgram?.records.at(-1);
  const leadCover = posts[0]?.cover;
  const coverPhoto =
    gallery &&
    (gallery.home.find(({ src }) => src === leadCover) ??
      gallery.full.find(({ src }) => src === leadCover));
  const homeGallery =
    gallery &&
    selectHomeGallery(
      gallery,
      new Set([
        institutionalPhotos.hero.src,
        institutionalPhotos.community.src,
        achievements.seasons.length ? (sportsPhoto?.src ?? '') : '',
        leadCover ?? ''
      ])
    );

  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <HeroSection />
      <section
        aria-labelledby="home-institutional-title"
        className="mx-auto grid w-[calc(100%-3rem)] max-w-[77.5rem] gap-6 py-12 md:grid-cols-2 md:items-center md:gap-8 md:py-16 lg:gap-12"
      >
        <div>
          <div data-reveal="fade-up">
            <h2
              id="home-institutional-title"
              className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
            >
              Futsal que aproxima atletas e famílias
            </h2>
            <p className="mt-4 text-base leading-relaxed text-foreground">
              Na Aceffut, crianças e adolescentes aprendem os fundamentos do
              futsal e a jogar em equipe. Pais e responsáveis podem acompanhar
              as atividades e participar da vida esportiva dos atletas.
            </p>
            <p className="mt-3 text-base leading-relaxed text-foreground">
              A aprendizagem progride pelas fases de iniciação, desenvolvimento
              e rendimento. As categorias organizam os grupos por idade.
            </p>
          </div>
          <div className="mt-2">
            <EditorialLink path="/sobre" label="Conheça a Aceffut" />
          </div>
        </div>
        <PhotoFrame className="md:order-first">
          <img
            {...institutionalPhotos.community}
            data-reveal="image-mask"
            sizes="(min-width: 1288px) 600px, (min-width: 768px) 50vw, calc(100vw - 3rem)"
            alt="Atletas e famílias da Aceffut reunidos em frente ao gol do ginásio"
            loading="lazy"
            decoding="async"
            className="block h-auto w-full"
          />
        </PhotoFrame>
      </section>
      <HomeAchievements {...achievements} photo={sportsPhoto} />
      {socialProgram && socialRecord && (
        <section
          aria-labelledby="home-social-title"
          className="mx-auto w-[calc(100%-3rem)] max-w-[77.5rem] border-y border-line py-8 sm:py-10"
        >
          <h2
            id="home-social-title"
            className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
          >
            {socialProgram.title}
          </h2>
          {socialProgram.publication === 'review' && (
            <p className="mt-3 inline-block rounded-control bg-accent-soft px-3 py-2 text-xs font-semibold text-accent">
              {socialProgram.notice}
            </p>
          )}
          <p
            className="mt-3 max-w-prose text-base text-foreground"
            data-reveal="fade-up"
          >
            {socialProgram.description}
          </p>
          <p className="mt-2 max-w-prose text-base text-foreground">
            <time
              className="font-semibold"
              dateTime={socialRecord.period.dateTime}
            >
              {socialRecord.period.label}
            </time>
            {' · '}
            {socialRecord.description}
          </p>
          <div className="mt-2">
            <EditorialLink
              path={socialProgram.path}
              label={socialProgram.linkLabel}
            />
          </div>
        </section>
      )}
      <HomeNews posts={posts} coverPhoto={coverPhoto} />
      {homeGallery && homeGallery.home.length > 0 && (
        <GallerySection gallery={homeGallery} homePreview />
      )}
      <HomeSponsors brands={sponsors} />
      <HomeLocations />
    </main>
  );
}
