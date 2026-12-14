import type { Transparency } from '../../data/transparency';
import { formatDate } from '../../lib/utils';
import { EditorialLink } from '../blog/EditorialLinks';

export function TransparencyPage({
  title,
  description,
  notice,
  groups
}: Transparency) {
  return (
    <main id="main-content" tabIndex={-1} className="site-content">
      <header className="site-content__title">
        <h1>{title}</h1>
        <p className="mt-3 max-w-prose text-muted">{description}</p>
        {notice && (
          <p className="mt-5 w-fit rounded-control bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
            {notice}
          </p>
        )}
      </header>

      <div className="mx-auto w-full max-w-[79.5rem] space-y-10 px-4 pb-16">
        {groups.map(({ id, title, references }) => (
          <section key={id} aria-labelledby={id}>
            <h2
              id={id}
              data-reveal="fade-up"
              className="text-2xl font-bold text-foreground md:text-3xl"
            >
              {title}
            </h2>
            <ul
              role="list"
              data-reveal-group="stagger"
              className="mt-4 divide-y divide-line border-y border-line"
            >
              {references.map(
                ({ title, period, description, issuedOn, source }) => (
                  <li
                    key={`${period.year}-${title}`}
                    className="grid items-start gap-2 px-1 py-4 md:grid-cols-[8rem_minmax(0,1fr)] md:gap-5"
                  >
                    <time
                      dateTime={String(period.year)}
                      className="text-sm font-semibold text-muted md:pt-1"
                    >
                      {period.label}
                    </time>
                    <div>
                      <h3 className="text-lg font-bold text-primary">
                        {title}
                      </h3>
                      {issuedOn && (
                        <p className="mt-1 text-sm text-muted">
                          Publicado em{' '}
                          <time dateTime={issuedOn}>
                            {formatDate(issuedOn)}
                          </time>
                        </p>
                      )}
                      <p
                        className="mt-2 max-w-prose text-muted"
                        data-reveal-item=""
                      >
                        {description}
                      </p>
                      <EditorialLink {...source} />
                    </div>
                  </li>
                )
              )}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
