import { useState } from 'react';
import type { SponsorTile, SponsorWall } from '../../content/schemas/sponsors';
import { sponsorInquiry } from '../../data/sponsor-inquiry';
import { EditorialLink } from '../blog/EditorialLinks';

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
  const SupportingHeading = pageHeading ? 'h2' : 'h3';
  const hasPublished = wall.published.length > 0;
  const hasDemonstration = wall.demonstration.length > 0;

  return (
    <section
      id="patrocinadores"
      aria-labelledby="sponsor-heading"
      className="bg-surface py-16 text-center text-foreground sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[84rem] px-4 sm:px-8 lg:px-12">
        <div className="relative rounded-2xl border border-line px-3 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16 lg:px-12">
          <Heading
            id="sponsor-heading"
            className="absolute inset-x-0 top-0 mx-auto w-fit max-w-[calc(100%-1rem)] -translate-y-1/2 bg-surface px-3 text-xl font-extrabold tracking-tight text-primary uppercase sm:px-6 sm:text-3xl lg:text-4xl"
          >
            Apoiadores da Aceffut
          </Heading>

          {hasPublished && (
            <>
              <p className="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-muted sm:mb-10 sm:text-base">
                Empresas e instituições que incentivam o esporte e contribuem
                para a formação de atletas.
              </p>
              <SponsorRow
                brands={wall.published}
                label="Marcas apoiadoras da Aceffut"
              />
            </>
          )}

          {hasDemonstration && (
            <div className={hasPublished ? 'mt-10' : undefined}>
              <p className="mb-6 text-sm text-muted sm:mb-8">
                Demonstração para aprovação institucional
              </p>
              <SponsorRow
                brands={wall.demonstration}
                label="Marcas da demonstração"
              />
            </div>
          )}

          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 bg-surface px-4 sm:px-6">
            <img
              src="/images/brand/logo.webp"
              alt="Escudo da Aceffut"
              width="150"
              height="150"
              loading="lazy"
              decoding="async"
              className="h-14 w-14 rounded-full sm:h-[4.5rem] sm:w-[4.5rem] lg:h-20 lg:w-20"
            />
          </div>
        </div>

        <div
          id="patrocinio"
          className="mx-auto mt-16 max-w-xl scroll-mt-24 sm:mt-20"
        >
          <SupportingHeading className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
            {sponsorInquiry.heading}
          </SupportingHeading>
          <p className="mt-3 leading-relaxed text-muted">
            {sponsorInquiry.instructions}
          </p>
          <a
            href={sponsorInquiry.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby="patrocinio-nova-aba"
            className="action-primary mt-6 px-6 py-3 text-sm uppercase"
          >
            {sponsorInquiry.label}
          </a>
          <p id="patrocinio-nova-aba" className="mt-2 text-sm text-muted">
            Abre em nova aba
          </p>
        </div>
      </div>
    </section>
  );
}
