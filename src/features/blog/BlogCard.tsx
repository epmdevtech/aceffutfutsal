import React from 'react';
import { formatDate } from '@/lib/utils';
import type { Post } from '@/content/schemas/post';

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

  return (
    <article
      className={`rounded-panel bg-surface border border-line overflow-hidden flex flex-col justify-between hover:border-primary transition-colors duration-300 group ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-2 lg:items-center' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden ${featured ? 'h-64 lg:h-full' : 'h-52'}`}
      >
        <img
          src={frontmatter.cover}
          alt={frontmatter.coverAlt}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="theme-dark absolute top-3 left-3 px-3 py-1 rounded-panel bg-background text-accent text-xs font-bold uppercase border border-line">
          {frontmatter.category}
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-4 text-xs text-muted mb-3">
            <span className="flex items-center gap-1.5">
              <time dateTime={frontmatter.publishedAt}>
                {formatDate(frontmatter.publishedAt)}
              </time>
            </span>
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
