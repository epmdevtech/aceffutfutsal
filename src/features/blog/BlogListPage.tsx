import React, { useState } from 'react';
import { publishedPosts } from '@/data/posts';
import { POST_CATEGORIES, type PostCategory } from '@/content/schemas/post';
import { BlogCard } from './BlogCard';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Search, Filter, Newspaper } from 'lucide-react';

export const BlogListPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredPosts = publishedPosts.filter((post) => {
    const matchesCategory =
      selectedCategory === 'Todas' ||
      post.frontmatter.category === selectedCategory;
    const matchesSearch =
      post.frontmatter.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      post.frontmatter.description
        .toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      post.frontmatter.tags.some((t) =>
        t.toLowerCase().includes(searchQuery.toLowerCase())
      );

    return matchesCategory && matchesSearch;
  });

  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <Header isSubpage />

      <main
        id="main-content"
        tabIndex={-1}
        className="pt-28 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1"
      >
        {/* Page Title */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold uppercase tracking-wider mb-4">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Notícias &amp; Campeonatos</span>
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-slate-100 uppercase tracking-tight">
            Acompanhe a ACEFF em Foco
          </h1>
          <p className="mt-4 text-slate-400 text-base leading-relaxed">
            Publicações semanais com resultados de jogos, preparação física,
            conquistas e eventos esportivos de Toledo – PR.
          </p>
        </div>

        {/* Search and Filters Bar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-12 shadow-xl space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                aria-label="Pesquisar notícias"
                placeholder="Pesquisar notícias, títulos ou tags..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            {/* Post count badge */}
            <div
              role="status"
              className="text-xs text-slate-400 font-semibold self-end md:self-center"
            >
              {filteredPosts.length}{' '}
              {filteredPosts.length === 1
                ? 'publicação encontrada'
                : 'publicações encontradas'}
            </div>
          </div>

          {/* Categories Buttons */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800/60">
            <span className="text-xs text-slate-500 font-bold uppercase flex items-center gap-1 mr-2">
              <Filter className="w-3 h-3" />
              <span>Categorias:</span>
            </span>

            <button
              type="button"
              aria-pressed={selectedCategory === 'Todas'}
              onClick={() => setSelectedCategory('Todas')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                selectedCategory === 'Todas'
                  ? 'bg-amber-500 text-slate-950 shadow'
                  : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              Todas
            </button>

            {POST_CATEGORIES.map((cat: PostCategory) => (
              <button
                key={cat}
                type="button"
                aria-pressed={selectedCategory === cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  selectedCategory === cat
                    ? 'bg-amber-500 text-slate-950 shadow'
                    : 'bg-slate-950 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="text-center py-20 bg-slate-900/40 rounded-2xl border border-slate-800">
            <p className="text-lg text-slate-300 font-bold">
              Nenhuma notícia encontrada.
            </p>
            <p className="text-xs text-slate-500 mt-2">
              Tente ajustar o termo de pesquisa ou selecionar outra categoria.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('Todas');
              }}
              className="mt-4 px-4 py-2 rounded-lg bg-slate-800 text-amber-400 text-xs font-bold uppercase hover:bg-slate-700"
            >
              Limpar Filtros
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Featured Post (if no search query applied) */}
            {searchQuery === '' &&
              selectedCategory === 'Todas' &&
              featuredPost && (
                <div className="mb-8">
                  <span className="text-xs font-bold text-amber-500 uppercase tracking-widest block mb-3">
                    ★ Em Destaque
                  </span>
                  <BlogCard post={featuredPost} featured />
                </div>
              )}

            {/* Grid of Other Posts */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(searchQuery === '' && selectedCategory === 'Todas'
                ? remainingPosts
                : filteredPosts
              ).map((post) => (
                <BlogCard key={post.frontmatter.slug} post={post} />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
};
