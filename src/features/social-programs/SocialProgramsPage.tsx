import type { SocialProgram } from '../../data/social-program';
import { EditorialLink } from '../blog/EditorialLinks';

export function SocialProgramsPage({
  title,
  notice,
  programTitle,
  introduction,
  publication,
  records
}: SocialProgram) {
  return (
    <main id="main-content" tabIndex={-1} className="site-content">
      <header className="site-content__title">
        <h1>{title}</h1>
        {publication === 'review' && (
          <p className="mt-5 w-fit rounded-control bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
            {notice}
          </p>
        )}
      </header>

      <section
        aria-labelledby="futsal-contraturno"
        className="mx-auto w-full max-w-[79.5rem] px-4 pb-16"
      >
        <h2
          id="futsal-contraturno"
          data-reveal="fade-up"
          className="text-2xl font-bold text-foreground md:text-3xl"
        >
          {programTitle}
        </h2>
        <p className="mt-3 border-b border-line pb-5 text-base text-muted">
          {introduction}
        </p>

        <ol
          role="list"
          className="mt-5 grid gap-4 md:grid-cols-2"
          data-reveal-group="stagger"
        >
          {records.map(({ period, description, source }) => (
            <li
              key={period.dateTime}
              className="rounded-panel border border-line bg-surface p-5"
            >
              <h3 className="text-lg font-bold text-primary">
                <time dateTime={period.dateTime}>{period.label}</time>
              </h3>
              <p className="mt-2 max-w-prose text-muted" data-reveal-item="">
                {description}
              </p>
              <div className="mt-2">
                <EditorialLink path={source.href} label={source.label} />
              </div>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
