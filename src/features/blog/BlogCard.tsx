import React from 'react';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/content/schemas/post';
import { photoDimensions } from '../../data/photo-frames';
import { EditorialReviewNotice } from './EditorialLinks';

interface BlogCardProps {
  post: Post;
  featured?: boolean;
  headingLevel?: 'h2' | 'h3';
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  featured = false,
  headingLevel: Heading = 'h2'
}) => {
  const { frontmatter, readingTimeMinutes } = post;
  const { status, publishedAt } = frontmatter;

  return (
    <article
      className={`group flex flex-col gap-5 ${
        featured
          ? 'md:col-span-2 lg:grid lg:grid-cols-[minmax(0,24rem)_1fr] lg:items-center lg:gap-10'
          : ''
      }`}
    >
      <img
        src={frontmatter.cover}
        alt={frontmatter.coverAlt}
        {...photoDimensions(frontmatter.cover)}
        className={`block h-auto w-auto max-w-full self-start ${featured ? 'max-h-[25rem]' : 'max-h-64'}`}
        loading="lazy"
      />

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
            className={`font-black text-foreground group-hover:text-accent-hover transition-colors leading-snug ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
          >
            <a href={`/noticias/${frontmatter.slug}`}>{frontmatter.title}</a>
          </Heading>

          <p className="mt-3 text-xs sm:text-sm text-muted leading-relaxed line-clamp-3">
            {frontmatter.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-line flex items-center justify-between">
          <span className="text-xs text-muted">Por {frontmatter.author}</span>
          <a
            href={`/noticias/${frontmatter.slug}`}
            className="text-sm font-semibold text-accent underline underline-offset-4"
          >
            <span>Ler notícia</span>
          </a>
        </div>
      </div>
    </article>
  );
};
