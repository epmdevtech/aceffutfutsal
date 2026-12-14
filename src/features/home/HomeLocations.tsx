import { enrollmentLink } from '../../app/site-navigation';
import { locationPoints } from '../../data/location';

export function HomeLocations() {
  return (
    <section
      aria-labelledby="home-locations-title"
      className="border-t border-line bg-background py-10 sm:py-12"
    >
      <div className="mx-auto w-[calc(100%-3rem)] max-w-[77.5rem]">
        <h2
          id="home-locations-title"
          className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
        >
          Polos de treinamento em Toledo
        </h2>
        <div className="mt-4 border-y border-line py-5 lg:flex lg:items-center lg:justify-between lg:gap-8">
          <ul
            role="list"
            data-reveal-group="stagger"
            className="grid gap-4 sm:grid-cols-2 sm:gap-8"
          >
            {locationPoints.map(({ id, title, street }) => (
              <li key={id} data-reveal-item="">
                <h3 className="font-bold text-foreground">{title}</h3>
                <p className="mt-1 text-sm text-muted">{street}</p>
              </li>
            ))}
          </ul>
          <a
            href={enrollmentLink.path}
            className="action-primary mt-5 px-5 py-2.5 text-sm lg:mt-0"
          >
            Saiba como se matricular
          </a>
        </div>
      </div>
    </section>
  );
}
