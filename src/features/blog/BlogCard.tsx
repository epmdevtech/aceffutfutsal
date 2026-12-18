import React from 'react';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/content/schemas/post';
import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { isBrandImage, photoDimensions } from '../../data/photo-frames';
import { EditorialReviewNotice } from './EditorialLinks';

interface BlogCardProps {
  post: Post;
  featured?: boolean;
  headingLevel?: 'h2' | 'h3';
  revealSummary?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  featured = false,
  headingLevel: Heading = 'h2',
  revealSummary = false
}) => {
  const { frontmatter, readingTimeMinutes } = post;
  const { status, publishedAt } = frontmatter;
  const cover = photoDimensions(frontmatter.cover);
  const coverSize = featured &&
    cover.width &&
    cover.height && {
      width: `min(${cover.width}px, ${(25 * cover.width) / cover.height}rem)`,
      aspectRatio: `${cover.width} / ${cover.height}`
    };
  const image = (
    <img
      src={frontmatter.cover}
      alt={frontmatter.coverAlt}
      {...cover}
      style={coverSize || undefined}
      className={`block h-auto w-auto max-w-full self-start ${featured ? 'max-h-[25rem]' : 'max-h-64'}`}
      loading="lazy"
    />
  );

  return (
    <article
      className={`group flex flex-col gap-5 ${
        featured
          ? 'md:col-span-2 lg:grid lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-center lg:gap-10'
          : ''
      }`}
    >
      {isBrandImage(frontmatter.cover) ? (
        image
      ) : (
        <PhotoFrame className="w-fit max-w-full self-start">{image}</PhotoFrame>
      )}

      <div className="flex flex-1 flex-col justify-between">
        <div>
          <p className="mb-3 text-xs font-bold uppercase text-accent">
            {frontmatter.category}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted mb-3">
            {status === 'review' ? (
              <EditorialReviewNotice />
            ) : (
              <time dateTime={publishedAt}>{formatDate(publishedAt)}</time>
            )}
            <span className="flex items-center gap-1.5">
              <span>{readingTimeMinutes} min de leitura</span>
            </span>
          </div>

          <Heading
            className={`font-extrabold text-foreground group-hover:text-accent-hover transition-colors leading-snug ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
          >
            <a
              href={`/noticias/${frontmatter.slug}`}
              className="hover:underline underline-offset-4"
            >
              {frontmatter.title}
            </a>
          </Heading>

          <p
            className="mt-3 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3"
            data-reveal-item={revealSummary ? '' : undefined}
          >
            {frontmatter.description}
          </p>
        </div>

        <div className="mt-6 border-t border-line pt-4 text-xs text-muted">
          Por {frontmatter.author}
        </div>
      </div>
    </article>
  );
};
