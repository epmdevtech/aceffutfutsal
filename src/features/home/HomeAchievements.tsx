import { PhotoFrame } from '../../components/ui/PhotoFrame';
import { achievementsArchiveLink } from '../../app/editorial-links';
import type { GalleryPhoto } from '../../content/schemas/gallery';
import type { AchievementsPresentation } from '../../data/achievements';
import { EditorialLink, EditorialReviewNotice } from '../blog/EditorialLinks';

export function HomeAchievements({
  seasons,
  editorialReview,
  photo
}: AchievementsPresentation & { photo?: GalleryPhoto }) {
  const results = seasons.flatMap(({ results }) => results);
  const featured = results.find(({ place }) => place === 1) ?? results[0];
  if (!featured) return null;

  const recent = results.filter(({ id }) => id !== featured.id).slice(0, 2);
  const [photoX, photoY] = photo?.focalPoint ?? [50, 50];

  return (
    <section
      aria-labelledby="home-achievements-title"
      className="bg-surface py-10 sm:py-14"
    >
      <div
        className={`mx-auto grid w-[calc(100%-3rem)] max-w-[77.5rem] gap-8 md:items-center lg:gap-12 ${photo ? 'md:grid-cols-2' : ''}`}
      >
        <div>
          <h2
            id="home-achievements-title"
            className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
          >
            Conquistas da Aceffut
          </h2>
          {editorialReview && (
            <div className="mt-3">
              <EditorialReviewNotice />
            </div>
          )}
          <div
            className="mt-5 border-l-4 border-[var(--hero-gold)] pl-4"
            data-reveal="fade-up"
          >
            <h3 className="font-[family-name:var(--font-display)] text-4xl leading-none font-bold text-primary sm:text-5xl lg:text-6xl">
              {featured.place === 1 ? 'Campeã ' : `${featured.place}º lugar · `}
              <span className="whitespace-nowrap">Sub-{featured.category}</span>
            </h3>
            <p className="mt-2 font-semibold text-foreground">
              {featured.competition} · {featured.season}
            </p>
          </div>
          {recent.length > 0 && (
            <ul
              role="list"
              className="mt-5 divide-y divide-line border-y border-line"
              data-reveal-group="stagger"
            >
              {recent.map(({ id, competition, season, category, place }) => (
                <li key={id} className="py-2.5" data-reveal-item="">
                  <p className="font-semibold text-foreground">
                    {place === 2 ? 'Vice-campeã' : `${place}º lugar`} · Sub-
                    {category}
                  </p>
                  <p className="text-sm text-muted">
                    {competition} · {season}
                  </p>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-2">
            <EditorialLink {...achievementsArchiveLink} />
          </div>
        </div>
        {photo && (
          <figure>
            <PhotoFrame>
              <img
                src={photo.src}
                srcSet={`${photo.thumbnailSmall} 320w, ${photo.thumbnail} ${photo.thumbnailWidth}w, ${photo.src} ${photo.width}w`}
                sizes="(min-width: 1288px) 600px, (min-width: 768px) 50vw, calc(100vw - 3rem)"
                alt={photo.alt}
                width={photo.width}
                height={photo.height}
                loading="lazy"
                decoding="async"
                className="block aspect-[4/3] w-full object-cover"
                style={{ objectPosition: `${photoX}% ${photoY}%` }}
              />
            </PhotoFrame>
            <figcaption className="mt-2 text-sm text-muted">
              Foto do acervo da Aceffut.
            </figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
