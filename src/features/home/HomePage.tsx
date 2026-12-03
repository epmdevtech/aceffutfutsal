import { achievementsPath } from '../../app/editorial-links';
import type { PostFrontmatter } from '../../content/schemas/post';
import { formatDate } from '../../lib/utils';
import { EditorialLink, EditorialReviewNotice } from '../blog/EditorialLinks';
import { HeroSection } from './HeroSection';

export function HomePage({
  featuredPost,
  hasAchievements
}: {
  featuredPost?: PostFrontmatter;
  hasAchievements: boolean;
}) {
  const date = featuredPost?.publishedAt ?? featuredPost?.updatedAt;

  return (
    <main id="main-content" tabIndex={-1} className="flex-1">
      <HeroSection />
      {(featuredPost || hasAchievements) && (
        <section
          aria-labelledby="home-editorial-title"
          className="mx-auto w-full max-w-[79.5rem] px-4 pt-8 pb-10 sm:pt-10 sm:pb-12"
        >
          <h2
            id="home-editorial-title"
            className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
          >
            {featuredPost ? 'Notícias da Aceffut' : 'Conquistas da Aceffut'}
          </h2>
          {featuredPost && (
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
          )}
          <div className="mt-2 flex flex-col items-start gap-x-6 sm:flex-row sm:flex-wrap">
            {featuredPost && (
              <EditorialLink path="/noticias" label="Ver todas as notícias" />
            )}
            {hasAchievements && (
              <EditorialLink
                path={achievementsPath}
                label="Ver conquistas por temporada"
              />
            )}
          </div>
        </section>
      )}
    </main>
  );
}
