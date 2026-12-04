import type { GalleryPhoto } from '../../content/schemas/gallery';
import type { PostFrontmatter } from '../../content/schemas/post';
import type { AchievementsPresentation } from '../../data/achievements';
import { institutionalPhotos } from '../../data/photo-frames';
import type { SocialProgram } from '../../data/social-program';
import { formatDate } from '../../lib/utils';
import { EditorialLink, EditorialReviewNotice } from '../blog/EditorialLinks';
import { HeroSection } from './HeroSection';
import { HomeAchievements } from './HomeAchievements';

export function HomePage({
  achievements,
  featuredPost,
  socialProgram,
  sportsPhoto
}: {
  achievements: AchievementsPresentation;
  featuredPost?: PostFrontmatter;
  socialProgram?: SocialProgram | null;
  sportsPhoto?: GalleryPhoto;
}) {
  const date = featuredPost?.publishedAt ?? featuredPost?.updatedAt;
  const socialRecord = socialProgram?.records.at(-1);

  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <HeroSection />
      <section
        aria-labelledby="home-institutional-title"
        className="mx-auto grid w-[calc(100%-3rem)] max-w-[77.5rem] gap-6 py-12 md:grid-cols-2 md:items-center md:gap-8 md:py-16 lg:gap-12"
      >
        <div>
          <h2
            id="home-institutional-title"
            className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
          >
            Futsal que aproxima atletas e famílias
          </h2>
          <p className="mt-4 text-base leading-relaxed text-foreground">
            Na Aceffut, crianças e adolescentes aprendem os fundamentos do
            futsal e a jogar em equipe. Pais e responsáveis podem acompanhar as
            atividades e participar da vida esportiva dos atletas.
          </p>
          <p className="mt-3 text-base leading-relaxed text-foreground">
            A aprendizagem progride pelas fases de iniciação, desenvolvimento e
            rendimento. As categorias organizam os grupos por idade.
          </p>
          <div className="mt-2">
            <EditorialLink path="/sobre" label="Conheça a Aceffut" />
          </div>
        </div>
        <img
          {...institutionalPhotos.community}
          sizes="(min-width: 1288px) 600px, (min-width: 768px) 50vw, calc(100vw - 3rem)"
          alt="Atletas e famílias da Aceffut reunidos em frente ao gol do ginásio"
          loading="lazy"
          decoding="async"
          className="block h-auto w-full md:order-first"
        />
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
          <p className="mt-3 max-w-prose text-base text-foreground">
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
      {featuredPost && (
        <section
          aria-labelledby="home-editorial-title"
          className="mx-auto w-full max-w-[79.5rem] px-4 pt-8 pb-10 sm:pt-10 sm:pb-12"
        >
          <h2
            id="home-editorial-title"
            className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
          >
            Notícias da Aceffut
          </h2>
          <article className="mt-4 max-w-3xl border-b border-line pb-4">
            <h3 className="text-xl leading-snug font-bold">
              <a
                className="inline-flex min-h-11 items-center text-accent underline underline-offset-4 hover:text-accent-hover"
                href={`/noticias/${featuredPost.slug}`}
              >
                {featuredPost.title}
              </a>
            </h3>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              {date && <time dateTime={date}>{formatDate(date)}</time>}
              {featuredPost.status === 'review' && <EditorialReviewNotice />}
            </div>
          </article>
          <div className="mt-2">
            <EditorialLink path="/noticias" label="Ver todas as notícias" />
          </div>
        </section>
      )}
    </main>
  );
}
