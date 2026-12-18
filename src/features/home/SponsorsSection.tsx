import { useState } from 'react';
import type { SponsorTile, SponsorWall } from '../../content/schemas/sponsors';
import { EditorialLink } from '../blog/EditorialLinks';
import { SponsorContact } from './SponsorContact';
import { SponsorImpact } from './SponsorImpact';

function SponsorLogo({
  brand,
  homePreview
}: {
  brand: SponsorTile;
  homePreview: boolean;
}) {
  const [failedSource, setFailedSource] = useState<string>();
  const { src, width, height, visualWidth } = brand.logo;
  if (failedSource === src) return null;

  const picture = (
    <img
      data-reveal={homePreview ? 'scale-down' : 'fade-in'}
      src={src}
      alt={brand.name}
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      className="h-auto max-h-16 w-auto max-w-full object-contain sm:max-h-[4.5rem] xl:max-h-20"
      style={
        visualWidth === undefined ? undefined : { maxWidth: `${visualWidth}%` }
      }
      onError={() => setFailedSource(src)}
    />
  );
  const alignment =
    'flex min-h-16 w-full max-w-40 items-center justify-center xl:min-h-20';

  return (
    <li
      className={`flex w-1/2 items-center justify-center px-2 sm:px-3 md:w-1/3 xl:px-5 ${homePreview ? '' : 'lg:w-1/4 xl:w-1/5'}`}
    >
      {brand.url ? (
        <a
          href={brand.url}
          className={`${alignment} rounded-control hover:opacity-80`}
        >
          {picture}
        </a>
      ) : (
        <span className={alignment}>{picture}</span>
      )}
    </li>
  );
}

function SponsorRow({
  brands,
  label,
  homePreview = false
}: {
  brands: SponsorTile[];
  label: string;
  homePreview?: boolean;
}) {
  return (
    <ul
      aria-label={label}
      className="mx-auto flex w-full max-w-6xl flex-wrap justify-center gap-y-6 md:gap-y-9 xl:gap-y-11"
    >
      {brands.map((brand) => (
        <SponsorLogo key={brand.id} brand={brand} homePreview={homePreview} />
      ))}
    </ul>
  );
}

export function HomeSponsors({ brands }: { brands: SponsorTile[] }) {
  if (brands.length === 0) return null;

  return (
    <section
      aria-labelledby="home-sponsors-title"
      className="border-t border-line bg-surface py-10 sm:py-12"
    >
      <div className="mx-auto w-[calc(100%-3rem)] max-w-[77.5rem]">
        <h2
          id="home-sponsors-title"
          data-reveal="fade-up"
          className="font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl"
        >
          Apoiadores da Aceffut
        </h2>
        <div className="mt-4 border-y border-line py-6">
          <SponsorRow
            brands={brands}
            label="Marcas apoiadoras da Aceffut"
            homePreview
          />
        </div>
        <div className="mt-2">
          <EditorialLink path="/apoiadores" label="Conheça os apoiadores" />
        </div>
      </div>
    </section>
  );
}

export function SponsorsSection({
  wall,
  pageHeading = false
}: {
  wall: SponsorWall;
  pageHeading?: boolean;
}) {
  const Heading = pageHeading ? 'h1' : 'h2';
  const hasPublished = wall.published.length > 0;
  const hasDemonstration = wall.demonstration.length > 0;

  return (
    <section
      id="patrocinadores"
      aria-labelledby="sponsor-heading"
      className="bg-surface py-16 text-center text-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-8 lg:px-12">
        <div className="relative px-3 pb-8 sm:px-8 sm:pb-12 lg:px-12">
          <Heading
            id="sponsor-heading"
            className="text-left text-primary text-h1 font-bold"
          >
            Apoiadores da Aceffut
          </Heading>

          <p className="mt-4 max-w-2xl text-left text-base leading-relaxed text-muted">
            A Aceffut forma atletas de 5 a 17 anos em seis categorias de futsal
            em Toledo. Agradecemos às empresas e instituições que apoiam esse
            trabalho.
          </p>
          {hasPublished && (
            <div className="mt-8 sm:mt-10">
              <SponsorRow
                brands={wall.published}
                label="Marcas apoiadoras da Aceffut"
              />
            </div>
          )}

          {hasDemonstration && (
            <div className="mt-8 sm:mt-10">
              <p className="mb-6 text-sm text-muted sm:mb-8">
                Demonstração para aprovação institucional
              </p>
              <SponsorRow
                brands={wall.demonstration}
                label="Marcas da demonstração"
              />
            </div>
          )}
        </div>
      </div>
      <SponsorImpact pageHeading={pageHeading} />
      <SponsorContact pageHeading={pageHeading} />
    </section>
  );
}
