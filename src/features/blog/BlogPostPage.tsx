import React from 'react';
import { useParams } from 'react-router-dom';
import { getPostBySlug, getRelatedPosts } from '@/data/posts';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ShareButtons } from './ShareButtons';
import { BlogCard } from './BlogCard';
import {
  Calendar,
  Clock,
  User,
  ChevronLeft,
  ArrowLeft,
  Tag
} from 'lucide-react';

export const BlogPostPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();

  // If slug is not in URL, try extracting from pathname
  const currentSlug =
    slug ||
    (typeof window !== 'undefined'
      ? window.location.pathname.split('/').filter(Boolean).pop()
      : '');

  const post = currentSlug ? getPostBySlug(currentSlug) : undefined;

  if (!post) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
        <Header isSubpage />
        <main
          id="main-content"
          tabIndex={-1}
          className="pt-32 pb-20 max-w-xl mx-auto px-4 text-center"
        >
          <h1 className="text-3xl font-black text-amber-500 uppercase">
            Notícia Não Encontrada
          </h1>
          <p className="mt-4 text-slate-400 text-sm">
            O artigo solicitado não existe ou ainda não foi publicado
            oficialmente.
          </p>
          <div className="mt-8">
            <a
              href="/noticias"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-slate-900 border border-slate-800 text-amber-400 font-bold text-xs uppercase hover:bg-slate-800"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Voltar para as Notícias</span>
            </a>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const { frontmatter, htmlContent, readingTimeMinutes } = post;
  const relatedPosts = getRelatedPosts(
    frontmatter.slug,
    frontmatter.category,
    3
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <Header isSubpage />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        {/* Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-xs text-slate-400"
        >
          <a href="/" className="hover:text-amber-400 transition-colors">
            Início
          </a>
          <span>/</span>
          <a
            href="/noticias"
            className="hover:text-amber-400 transition-colors"
          >
            Notícias
          </a>
          <span>/</span>
          <span className="text-slate-200 truncate">
            {frontmatter.category}
          </span>
        </nav>

        {/* Back Button */}
        <div className="mb-8">
          <a
            href="/noticias"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-amber-400 uppercase tracking-wider transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Todas as notícias</span>
          </a>
        </div>

        {/* Article Header */}
        <header className="space-y-4">
          <span className="inline-block px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider">
            {frontmatter.category}
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-100 uppercase tracking-tight leading-tight">
            {frontmatter.title}
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            {frontmatter.description}
          </p>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-slate-400 pt-2 border-b border-slate-900 pb-6">
            <span className="flex items-center gap-1.5">
              <User className="w-4 h-4 text-amber-500" />
              <span>
                Por <strong>{frontmatter.author}</strong>
              </span>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-amber-500" />
              <time dateTime={frontmatter.publishedAt}>
                {frontmatter.publishedAt}
              </time>
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-amber-500" />
              <span>~{readingTimeMinutes} min de leitura</span>
            </span>
          </div>
        </header>

        {/* Featured Image */}
        <figure className="my-8 rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-2xl">
          <img
            src={frontmatter.cover}
            alt={frontmatter.coverAlt}
            className="w-full h-auto object-cover max-h-[520px]"
          />
          <figcaption className="p-3 text-xs text-slate-400 bg-slate-900/90 text-center border-t border-slate-800">
            {frontmatter.coverAlt}
          </figcaption>
        </figure>

        {/* Article Body Content */}
        <div
          className="prose prose-invert prose-slate max-w-none text-slate-300 text-base sm:text-lg leading-relaxed space-y-6 [&>h2]:text-2xl [&>h2]:font-black [&>h2]:text-slate-100 [&>h2]:uppercase [&>h2]:mt-10 [&>h2]:pt-4 [&>h2]:border-t [&>h2]:border-slate-900 [&>p]:leading-relaxed [&>blockquote]:border-l-4 [&>blockquote]:border-amber-500 [&>blockquote]:bg-slate-900/60 [&>blockquote]:p-4 [&>blockquote]:rounded-r-xl [&>blockquote]:italic [&>blockquote]:text-slate-200"
          dangerouslySetInnerHTML={{ __html: htmlContent }}
        />

        {/* Tags */}
        <div className="mt-10 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-slate-400 uppercase flex items-center gap-1 mr-2">
            <Tag className="w-3.5 h-3.5 text-amber-500" />
            <span>Tags:</span>
          </span>
          {frontmatter.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-xs text-slate-300 font-medium"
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
          <section className="mt-16 pt-12 border-t border-slate-900">
            <h2 className="text-2xl font-black text-slate-100 uppercase tracking-tight mb-8">
              Notícias Relacionadas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((rel) => (
                <BlogCard key={rel.frontmatter.slug} post={rel} />
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
};
