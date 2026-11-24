import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { publishedPosts } from '@/data/posts';
import { BlogCard } from '@/features/blog/BlogCard';

export const CompetitionsPage: React.FC = () => {
  const tournamentPosts = publishedPosts.filter(
    ({ frontmatter }) =>
      frontmatter.category === 'Campeonatos' ||
      frontmatter.category === 'Conquistas'
  );

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between">
      <Header isSubpage />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        <div className="mb-6">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-muted hover:text-accent-hover uppercase tracking-wider transition-colors"
          >
            <span>Voltar ao início</span>
          </a>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight">
            Competições da ACEFF
          </h1>
          <p className="mt-4 text-muted text-base leading-relaxed">
            Acompanhe as informações sobre campeonatos da ACEFF.
          </p>
        </div>

        {tournamentPosts.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tournamentPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-panel border border-line bg-surface p-8 text-center">
            <p className="text-muted">
              As informações sobre competições serão publicadas após
              confirmação.
            </p>
            <a
              href="/noticias"
              className="mt-4 inline-block font-bold text-accent underline"
            >
              Ver notícias
            </a>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
