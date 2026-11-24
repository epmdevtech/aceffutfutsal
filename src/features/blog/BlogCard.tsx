import React from 'react';
import type { Post } from '@/content/schemas/post';
import { Calendar, Clock, ChevronRight } from 'lucide-react';

interface BlogCardProps {
  post: Post;
  featured?: boolean;
}

export const BlogCard: React.FC<BlogCardProps> = ({
  post,
  featured = false
}) => {
  const { frontmatter, readingTimeMinutes } = post;

  return (
    <article
      className={`rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-amber-500/50 transition-all duration-300 group shadow-xl hover:-translate-y-1 ${
        featured ? 'md:col-span-2 lg:grid lg:grid-cols-2 lg:items-center' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden ${featured ? 'h-64 lg:h-full' : 'h-52'}`}
      >
        <img
          src={frontmatter.cover}
          alt={frontmatter.coverAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-slate-950/85 text-amber-400 text-xs font-bold uppercase backdrop-blur-md border border-slate-800">
          {frontmatter.category}
        </div>
      </div>

      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex items-center gap-4 text-xs text-slate-400 mb-3">
            <span className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-500" />
              <time dateTime={frontmatter.publishedAt}>
                {frontmatter.publishedAt}
              </time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-500" />
              <span>{readingTimeMinutes} min de leitura</span>
            </span>
          </div>

          <h3
            className={`font-black text-slate-100 group-hover:text-amber-400 transition-colors leading-snug ${featured ? 'text-2xl sm:text-3xl' : 'text-lg'}`}
          >
            <a href={`/noticias/${frontmatter.slug}`}>{frontmatter.title}</a>
          </h3>

          <p className="mt-3 text-xs sm:text-sm text-slate-400 leading-relaxed line-clamp-3">
            {frontmatter.description}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between">
          <span className="text-xs text-slate-500">
            Por {frontmatter.author}
          </span>
          <a
            href={`/noticias/${frontmatter.slug}`}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400 hover:text-amber-300 uppercase tracking-wider group-hover:translate-x-1 transition-transform"
          >
            <span>Ler notícia</span>
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </article>
  );
};
