import type { TrajectoryDemo } from '../../data/trajectory-demo';

export function TrajectoryPreview({
  title,
  notice,
  exampleTitle,
  stages
}: TrajectoryDemo) {
  return (
    <main id="main-content" tabIndex={-1} className="site-content">
      <header className="site-content__title">
        <h1>{title}</h1>
        <p className="mt-5 w-fit rounded-control bg-accent-soft px-3 py-2 text-sm font-semibold text-accent">
          {notice}
        </p>
      </header>

      <section
        aria-labelledby="trajetoria-exemplo"
        className="mx-auto w-full max-w-[79.5rem] px-4 pb-16"
      >
        <h2
          id="trajetoria-exemplo"
          data-reveal="fade-up"
          className="border-b border-line pb-4 text-2xl font-bold text-foreground md:text-3xl"
        >
          {exampleTitle}
        </h2>
        <ol
          className="mt-5 grid list-inside list-decimal gap-4 md:grid-cols-2"
          data-reveal-group="stagger"
        >
          {stages.map(({ title, description }) => (
            <li
              key={title}
              className="rounded-panel border border-line bg-surface p-5 marker:font-bold marker:text-accent"
            >
              <h3 className="inline text-lg font-bold text-foreground">
                {title}
              </h3>
              <p className="mt-2 text-muted" data-reveal-item="">
                {description}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
