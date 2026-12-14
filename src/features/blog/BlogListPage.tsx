import React, { useRef, useState } from 'react';
import {
  POST_CATEGORIES,
  type Post,
  type PostCategory
} from '@/content/schemas/post';
import { BlogCard } from './BlogCard';
import { PressCoverage } from './PressCoverage';
import { Search, Filter } from 'lucide-react';
import { AchievementsLink } from '../achievements/AchievementsArchive';
import { settleScrollReveal } from '../../lib/scroll-reveal';

export const BlogListPage: React.FC<{
  hasAchievements: boolean;
  posts: readonly Post[];
}> = ({ hasAchievements, posts }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const results = useRef<HTMLDivElement>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const unfiltered = normalizedQuery === '' && selectedCategory === 'Todas';
  const filteredPosts = posts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'Todas' ||
      post.frontmatter.category === selectedCategory;
    const matchesSearch =
      post.frontmatter.title.toLowerCase().includes(normalizedQuery) ||
      post.frontmatter.description.toLowerCase().includes(normalizedQuery) ||
      post.frontmatter.tags.some((t) =>
        t.toLowerCase().includes(normalizedQuery)
      );

    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  function changeCategory(category: string) {
    if (category !== selectedCategory) settleScrollReveal(results.current);
    setSelectedCategory(category);
  }

  return (
    <>
      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h1 className="text-4xl sm:text-5xl font-black text-foreground tracking-tight">
            Notícias da Aceffut
          </h1>
          <p className="mt-4 text-muted text-base leading-relaxed">
            Notícias sobre formação, atividades e competições da Aceffut.
          </p>
          {hasAchievements && <AchievementsLink />}
        </div>

        <div className="bg-surface border border-line rounded-panel p-4 sm:p-6 mb-12 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Pesquisar notícias"
                placeholder="Buscar por título, texto ou assunto"
                value={searchQuery}
                onChange={(event) => {
                  settleScrollReveal(results.current);
                  setSearchQuery(event.target.value);
                }}
                className="min-h-11 w-full pl-10 pr-4 py-2.5 rounded-panel bg-background border border-field text-foreground placeholder-muted text-sm"
              />
            </div>

            {/* Post count badge */}
            <div
              role="status"
              className="text-xs text-muted font-semibold self-end md:self-center"
            >
              {filteredPosts.length}{' '}
              {filteredPosts.length === 1
                ? 'publicação encontrada'
                : 'publicações encontradas'}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-line">
            <span className="text-xs text-muted font-bold uppercase flex items-center gap-1 mr-2">
              <Filter className="w-3 h-3" />
              <span>Categorias:</span>
            </span>

            <button
              type="button"
              aria-pressed={selectedCategory === 'Todas'}
              onClick={() => changeCategory('Todas')}
              className={`min-h-11 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCategory === 'Todas'
                  ? 'border border-primary bg-primary text-primary-foreground hover:bg-deep'
                  : 'border border-field bg-background text-foreground hover:bg-accent-soft'
              }`}
            >
              Todas
            </button>

            {POST_CATEGORIES.map((cat: PostCategory) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => changeCategory(cat)}
                className={`min-h-11 px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  selectedCategory === cat
                    ? 'border border-primary bg-primary text-primary-foreground hover:bg-deep'
                    : 'border border-field bg-background text-foreground hover:bg-accent-soft'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-surface rounded-panel border border-line">
            <p className="text-lg text-muted font-bold">
              Nenhuma notícia encontrada.
            </p>
            <p className="text-xs text-muted mt-2">
              Tente ajustar o termo de pesquisa ou selecionar outra categoria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todas');
              }}
              className="mt-4 min-h-11 px-4 py-2 rounded-lg bg-accent-soft text-accent text-xs font-bold uppercase hover:bg-accent-soft"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Post (if no search query applied) */}
            {unfiltered && featuredPost && (
              <div className="mb-8">
                <span className="text-xs font-bold text-accent uppercase tracking-widest block mb-3">
                  Em destaque
                </span>
                <BlogCard post={featuredPost} featured />
              </div>
            )}

            {/* Grid of Other Posts */}
            <div
              ref={results}
              data-reveal-group="stagger"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {(unfiltered ? remainingPosts : filteredPosts).map((post) => (
                <BlogCard
                  key={post.frontmatter.slug}
                  post={post}
                  revealSummary={unfiltered}
                />
              ))}
            </div>
          </div>
        )}
        <PressCoverage />
      </main>
    </>
  );
};
