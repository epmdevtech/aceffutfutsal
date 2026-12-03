import type { NavigationLink } from '../../app/site-navigation';

export function EditorialLink({ path, label }: NavigationLink) {
  return (
    <a
      className="inline-flex min-h-11 items-center text-sm font-semibold text-accent underline underline-offset-4 hover:text-accent-hover"
      href={path}
    >
      {label}
    </a>
  );
}

export function EditorialReviewNotice() {
  return (
    <span className="inline-block rounded-control bg-accent-soft px-3 py-2 text-xs font-semibold text-accent">
      Em revisão editorial
    </span>
  );
}

export function EditorialResults({
  links
}: {
  links?: readonly NavigationLink[];
}) {
  if (!links?.length) return null;

  return (
    <section
      aria-labelledby="resultados-no-acervo"
      className="mt-8 border-t border-line pt-6"
    >
      <h2
        id="resultados-no-acervo"
        className="text-xl font-bold text-foreground"
      >
        Resultados no acervo
      </h2>
      <ul role="list" className="mt-2">
        {links.map((link) => (
          <li key={link.path}>
            <EditorialLink {...link} />
          </li>
        ))}
      </ul>
    </section>
  );
}
