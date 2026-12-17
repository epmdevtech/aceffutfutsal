import { useState } from 'react';
import type { Post } from '../../content/schemas/post';
import { institutionalPhotos, isBrandImage } from '../../data/photo-frames';
import { formatDate } from '../../lib/utils';

const editorialDate = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'long',
  timeZone: 'UTC'
});

function formatPublicationDate(value: string) {
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().startsWith(value)
    ? editorialDate.format(date)
    : formatDate(value);
}

const coverSizes =
  '(min-width: 1288px) 342px, (min-width: 1024px) calc((100vw - 16.5rem) / 3), (min-width: 768px) calc((100vw - 6.25rem) / 2), calc(100vw - 4.75rem)';

interface NewsCardProps {
  post: Post;
  priority: boolean;
  revealSummary: boolean;
}

export function NewsCard({ post, priority, revealSummary }: NewsCardProps) {
  const {
    title,
    slug,
    description,
    category,
    publishedAt,
    status,
    cover,
    coverAlt
  } = post.frontmatter;
  const [imageFailed, setImageFailed] = useState(false);
  const fallback = post.coverMissing || imageFailed;
  const source = fallback ? institutionalPhotos.crest.src : cover;
  const isCrest = source === institutionalPhotos.crest.src;
  const isPhoto = !isBrandImage(source);
  const photo = Object.values(institutionalPhotos).find(
    (item) => item.src === source
  );
  const srcSet = photo && 'srcSet' in photo ? photo.srcSet : undefined;
  const titleId = `news-${slug}`;

  return (
    <article>
      <a
        className={isPhoto ? 'news-card photo-action' : 'news-card'}
        href={`/noticias/${slug}`}
        aria-labelledby={titleId}
      >
        <div
          className={isPhoto ? 'news-cover photo-frame' : 'news-cover'}
          data-crest={isCrest ? '' : undefined}
          data-coaching={
            photo === institutionalPhotos.coaching ? '' : undefined
          }
        >
          <img
            src={source}
            alt={fallback ? '' : coverAlt}
            width={photo?.width}
            height={photo?.height}
            srcSet={srcSet}
            sizes={srcSet ? coverSizes : undefined}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority && !isCrest ? 'high' : undefined}
            decoding="async"
            onError={isCrest ? undefined : () => setImageFailed(true)}
          />
        </div>
        <div className="news-meta">
          {status === 'review' ? (
            <span>Em revisão editorial</span>
          ) : (
            <time dateTime={publishedAt}>
              {formatPublicationDate(publishedAt)}
            </time>
          )}
          <span aria-hidden="true">·</span>
          <span className="news-card-category">{category}</span>
        </div>
        <h3 id={titleId}>{title}</h3>
        <p data-reveal-item={revealSummary ? '' : undefined}>{description}</p>
      </a>
    </article>
  );
}
