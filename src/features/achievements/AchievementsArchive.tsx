import type { AchievementsPresentation } from '../../data/achievements';
import { achievementsArchiveLink } from '../../app/editorial-links';
import type { NavigationLink } from '../../app/site-navigation';
import { EditorialLink } from '../blog/EditorialLinks';

export function AchievementsLink() {
  return (
    <a
      className="action-secondary mt-4 px-4 py-2"
      href={achievementsArchiveLink.path}
    >
      {achievementsArchiveLink.label}
    </a>
  );
}

export function AchievementsArchive({
  seasons,
  editorialReview,
  newsByResult
}: AchievementsPresentation & {
  newsByResult: ReadonlyMap<string, readonly NavigationLink[]>;
}) {
  return (
    <main id="main-content" tabIndex={-1} className="site-content">
      <div className="site-content__title">
        <h1>Conquistas</h1>
        <p className="mt-4 text-base text-muted">
          Resultados da Aceffut em competições de futsal, organizados por
          temporada.
        </p>
        {editorialReview && (
          <p className="mt-4 w-fit rounded-control bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
            Resultados em revisão editorial
          </p>
        )}
      </div>

      <div className="mx-auto grid w-full max-w-[79.5rem] gap-10 px-4 pb-16">
        {seasons.map(({ year, results }) => (
          <section key={year} aria-labelledby={`temporada-${year}`}>
            <h2
              id={`temporada-${year}`}
              data-reveal="fade-up"
              className="border-b border-line pb-3 text-3xl font-bold text-primary"
            >
              {year}
            </h2>
            <ul
              role="list"
              className="mt-4 grid gap-4 md:grid-cols-2"
              data-reveal-group="stagger"
            >
              {results.map(({ id, competition, category, place, source }) => (
                <li
                  key={id}
                  id={id}
                  className="rounded-panel border border-line bg-surface p-5"
                >
                  <h3 className="text-lg font-bold text-foreground">
                    {competition}{' '}
                    <span className="whitespace-nowrap">· Sub-{category}</span>
                  </h3>
                  <p
                    className="mt-2 font-semibold text-primary"
                    data-reveal-item=""
                  >
                    {place}º lugar
                  </p>
                  <a
                    className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
                    href={source.href}
                  >
                    {source.label}
                  </a>
                  {newsByResult.get(id)?.map((link) => (
                    <div key={link.path}>
                      <EditorialLink {...link} />
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
