import { PhotoFrame } from '../../components/ui/PhotoFrame';
import type { GalleryPhoto } from '../../content/schemas/gallery';
import type { PostFrontmatter } from '../../content/schemas/post';
import { isBrandImage, photoDimensions } from '../../data/photo-frames';
import { formatDate } from '../../lib/utils';
import { EditorialLink, EditorialReviewNotice } from '../blog/EditorialLinks';
import { pressNavigation } from '../blog/PressCoverage';

function NewsArticle({
  post,
  featured = false,
  coverPhoto
}: {
  post: PostFrontmatter;
  featured?: boolean;
  coverPhoto?: GalleryPhoto;
}) {
  const date = post.publishedAt ?? post.updatedAt;
  const showCover = featured && !isBrandImage(post.cover);

  return (
    <article
      className={
        showCover
          ? 'grid items-center gap-4 min-[22.5rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:grid-cols-[minmax(0,12rem)_minmax(0,1fr)] sm:gap-x-7 sm:gap-y-2'
          : undefined
      }
    >
      {showCover && (
        <PhotoFrame className="w-fit max-w-full sm:row-span-2">
          <img
            src={post.cover}
            alt={post.coverAlt}
            {...(coverPhoto
              ? { width: coverPhoto.width, height: coverPhoto.height }
              : photoDimensions(post.cover))}
            srcSet={
              coverPhoto &&
              `${coverPhoto.thumbnailSmall} 320w, ${coverPhoto.thumbnail} ${coverPhoto.thumbnailWidth}w, ${coverPhoto.src} ${coverPhoto.width}w`
            }
            sizes={
              coverPhoto
                ? '(min-width: 640px) 12rem, (min-width: 360px) calc(40vw - 1.6rem), 13rem'
                : undefined
            }
            loading="lazy"
            decoding="async"
            className="block h-auto max-h-64 w-auto max-w-full object-contain"
          />
        </PhotoFrame>
      )}
      <div className={showCover ? 'sm:self-end' : undefined}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
          {date && (
            <time dateTime={date} data-reveal-item={featured ? undefined : ''}>
              {formatDate(date)}
            </time>
          )}
          {post.status === 'review' && <EditorialReviewNotice />}
        </div>
        <h3
          className={
            featured
              ? `font-[family-name:var(--font-display)] ${showCover ? 'text-2xl' : 'text-3xl'} leading-tight font-bold sm:text-4xl`
              : 'text-lg leading-snug font-bold'
          }
        >
          <a
            className="inline-flex min-h-11 items-center text-primary underline decoration-line underline-offset-4 hover:text-accent-hover hover:decoration-current"
            href={`/noticias/${post.slug}`}
          >
            {post.title}
          </a>
        </h3>
      </div>
      {featured && (
        <p
          data-reveal="fade-up"
          className={`max-w-prose leading-relaxed text-foreground ${showCover ? 'min-[22.5rem]:col-span-2 sm:col-span-1 sm:self-start' : 'mt-2'}`}
        >
          {post.description}
        </p>
      )}
    </article>
  );
}

export function HomeNews({
  posts,
  coverPhoto
}: {
  posts: readonly PostFrontmatter[];
  coverPhoto?: GalleryPhoto;
}) {
  const [featured, ...recent] = posts.slice(0, 3);
  if (!featured) return null;

  return (
    <section
      aria-labelledby="home-editorial-title"
      className="mx-auto w-[calc(100%-3rem)] max-w-[77.5rem] pt-8 pb-10 sm:pt-10 sm:pb-12"
    >
      <h2
        id="home-editorial-title"
        data-reveal="fade-up"
        className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
      >
        Notícias da Aceffut
      </h2>
      <div
        className={`mt-4 border-y border-line py-5 sm:py-6 ${recent.length ? 'grid items-start gap-5 lg:grid-cols-[3fr_2fr] lg:gap-8' : ''}`}
      >
        <NewsArticle post={featured} coverPhoto={coverPhoto} featured />
        {recent.length > 0 && (
          <ul
            role="list"
            data-reveal-group="stagger"
            className="divide-y divide-line border-t border-line lg:border-t-0 lg:border-l lg:pl-8"
          >
            {recent.map((post) => (
              <li key={post.slug} className="py-4 last:pb-0 lg:first:pt-0">
                <NewsArticle post={post} />
              </li>
            ))}
          </ul>
        )}
      </div>
      <div className="mt-2 flex flex-wrap gap-x-6">
        <EditorialLink path="/noticias" label="Ver todas as notícias" />
        <EditorialLink {...pressNavigation} />
      </div>
    </section>
  );
}
