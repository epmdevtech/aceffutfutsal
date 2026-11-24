import React from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Trophy, ChevronLeft } from 'lucide-react';
import { publishedPosts } from '@/data/posts';
import { BlogCard } from '@/features/blog/BlogCard';

export const CompetitionsPage: React.FC = () => {
  const tournamentPosts = publishedPosts.filter(
    ({ frontmatter }) =>
      frontmatter.category === 'Campeonatos' ||
      frontmatter.category === 'Conquistas'
  );

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <Header isSubpage />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        {/* Back navigation */}
        <div className="mb-6">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-amber-400 uppercase tracking-wider transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Voltar ao Início</span>
          </a>
        </div>

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Trophy className="w-3.5 h-3.5" />
            <span>Futsal em Toledo</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Competições da ACEFF
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            O histórico de participação em campeonatos regionais e estaduais,
            valorizando o esforço dos atletas, a dedicação dos técnicos e a
            torcida das famílias.
          </p>
        </div>

        {tournamentPosts.length ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {tournamentPosts.map((post) => (
              <BlogCard key={post.frontmatter.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
            <p className="text-slate-300">
              As informações sobre competições serão publicadas após
              confirmação.
            </p>
            <a
              href="/noticias"
              className="mt-4 inline-block font-bold text-amber-400 underline"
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
