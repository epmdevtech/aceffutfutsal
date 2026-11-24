import React from 'react';
import { formatDate } from '@/lib/utils';
import { useParams } from 'react-router-dom';
import { getPostBySlug, getRelatedPosts } from '@/data/posts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ShareButtons } from './ShareButtons';
import { BlogCard } from './BlogCard';
import { NotFoundPage } from '@/features/NotFoundPage';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  const post = slug ? getPostBySlug(slug) : undefined;
  if (!post) return <NotFoundPage />;

  const { frontmatter, htmlContent, readingTimeMinutes } = post;
  const relatedPosts = getRelatedPosts(
    frontmatter.slug,
    frontmatter.category,
    3
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Header isSubpage />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-muted"
        >
          <a href="/" className="hover:text-accent-hover transition-colors">
            Início
          </a>
          <span>/</span>
          <a
            href="/noticias"
            className="hover:text-accent-hover transition-colors"
          >
            Notícias
          </a>
          <span>/</span>
          <span className="text-foreground truncate">
            {frontmatter.category}
          </span>
        </nav>

        <div className="mb-8">
          <a
            href="/noticias"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-accent-hover uppercase tracking-wider transition-colors"
          >
            <span>Todas as notícias</span>
          </a>
        </div>

        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-panel bg-accent-soft border border-line text-accent text-xs font-bold uppercase tracking-wider">
            {frontmatter.category}
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight leading-tight">
            {frontmatter.title}
          </h1>

          <p className="text-base sm:text-lg text-muted leading-relaxed font-normal">
            {frontmatter.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-muted pt-2 border-b border-line pb-6">
            <span className="flex items-center gap-1.5">
              <span>
                Por <strong>{frontmatter.author}</strong>
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <time dateTime={frontmatter.publishedAt}>
                {formatDate(frontmatter.publishedAt)}
              </time>
            </span>
            <span className="flex items-center gap-1.5">
              <span>{readingTimeMinutes} min de leitura</span>
            </span>
          </div>
        </header>

        <figure className="my-8 rounded-panel overflow-hidden border border-line bg-surface">
          <img
            src={frontmatter.cover}
            alt={frontmatter.coverAlt}
            className="w-full h-auto object-cover max-h-[520px]"
          />
          <figcaption className="p-3 text-xs text-muted bg-surface text-center border-t border-line">
            {frontmatter.coverAlt}
          </figcaption>
        </figure>

        <div
          className="article-content"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        {/* Tags */}
        <div className="mt-10 pt-6 border-t border-line flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-muted uppercase flex items-center gap-1 mr-2">
            <span>Tags:</span>
          </span>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-surface border border-line text-xs text-muted font-medium"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Social Sharing */}
        <div className="mt-8">
          <ShareButtons title={frontmatter.title} slug={frontmatter.slug} />
        </div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="mt-16 pt-12 border-t border-line">
            <h2 className="text-2xl font-black text-foreground tracking-tight mb-8">
              Notícias Relacionadas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <BlogCard
                  key={rel.frontmatter.slug}
                  post={rel}
                  headingLevel="h3"
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};
