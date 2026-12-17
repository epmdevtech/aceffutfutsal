import { useRef, useState } from 'react';
import { POST_CATEGORIES, type Post } from '../../content/schemas/post';
import { Timeline } from '../../components/ui/timeline';
import { settleScrollReveal } from '../../lib/scroll-reveal';
import { AchievementsLink } from '../achievements/AchievementsArchive';
import { NewsCard } from './NewsCard';
import { PressCoverage } from './PressCoverage';

interface BlogListPageProps {
  hasAchievements: boolean;
  posts: readonly Post[];
  interactive?: boolean;
}

function groupPosts(posts: readonly Post[]) {
  const years = new Map<string, Post[]>();
  const review: Post[] = [];

  for (const post of posts) {
    const { status, publishedAt } = post.frontmatter;
    if (status === 'review') {
      review.push(post);
      continue;
    }

    const year = publishedAt.slice(0, 4);
    const yearPosts = years.get(year) ?? [];
    yearPosts.push(post);
    years.set(year, yearPosts);
  }

  const groups = [...years].sort(([yearA], [yearB]) =>
    yearB.localeCompare(yearA)
  );
  if (review.length) groups.push(['Em revisão editorial', review]);
  return groups;
}

export function BlogListPage({
  hasAchievements,
  posts,
  interactive = true
}: BlogListPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const searchField = useRef<HTMLInputElement>(null);
  const results = useRef<HTMLDivElement>(null);
  const query = search.trim().toLowerCase();
  const isFiltered = Boolean(query || category);
  const visiblePosts = isFiltered
    ? posts.filter(({ frontmatter }) => {
        const { title, description, tags } = frontmatter;
        return (
          (!category || frontmatter.category === category) &&
          [title, description, ...tags].some((text) =>
            text.toLowerCase().includes(query)
          )
        );
      })
    : posts;
  const groups = groupPosts(visiblePosts);
  const firstPost = groups[0]?.[1][0];

  function clearFilters() {
    settleScrollReveal(results.current);
    setSearch('');
    setCategory('');
    searchField.current?.focus();
  }

  return (
    <main id="main-content" className="news-page" tabIndex={-1}>
      <header className="news-heading">
        <h1>Notícias</h1>
        <p>Acompanhe as competições, conquistas e acontecimentos da Aceffut.</p>
      </header>

      <div className="news-tools">
        <div
          className="news-filters"
          role="search"
          aria-label="Buscar notícias"
        >
          <label>
            Buscar notícias
            <input
              ref={searchField}
              type="search"
              aria-label="Pesquisar notícias"
              placeholder="Título, assunto ou palavra-chave"
              value={search}
              disabled={!interactive}
              onChange={(event) => {
                settleScrollReveal(results.current);
                setSearch(event.currentTarget.value);
              }}
            />
          </label>
          <label>
            Categoria
            <select
              value={category}
              disabled={!interactive}
              onChange={(event) => {
                settleScrollReveal(results.current);
                setCategory(event.currentTarget.value);
              }}
            >
              <option value="">Todas as categorias</option>
              {POST_CATEGORIES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        </div>
        {hasAchievements && <AchievementsLink />}
      </div>

      <div role="status" className={isFiltered ? 'news-count' : 'sr-only'}>
        {visiblePosts.length}{' '}
        {visiblePosts.length === 1
          ? 'publicação encontrada'
          : 'publicações encontradas'}
      </div>
      {isFiltered && (
        <button
          type="button"
          className="news-clear action-secondary"
          onClick={clearFilters}
        >
          Limpar filtros
        </button>
      )}

      {visiblePosts.length ? (
        <div ref={results} data-reveal-group="stagger">
          <Timeline
            data={groups.map(([title, periodPosts]) => ({
              title,
              content: (
                <div className="news-grid">
                  {periodPosts.map((post) => (
                    <NewsCard
                      key={post.frontmatter.slug}
                      post={post}
                      priority={post === firstPost}
                      revealSummary={!isFiltered && post !== firstPost}
                    />
                  ))}
                </div>
              )
            }))}
          />
        </div>
      ) : (
        <p className="news-empty">
          {isFiltered
            ? 'Nenhuma notícia encontrada.'
            : 'As próximas notícias da Aceffut serão publicadas aqui.'}
        </p>
      )}
      <PressCoverage />
    </main>
  );
}
