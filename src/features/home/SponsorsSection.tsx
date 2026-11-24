import { useState } from 'react';
import type { SponsorTile, SponsorWall } from '../../content/schemas/sponsors';

interface SponsorGridProps {
  brands: SponsorTile[];
  label: string;
}

function BrandArtwork({ brand }: { brand: SponsorTile }) {
  const [failedSource, setFailedSource] = useState<string>();
  const { name, logo } = brand;

  return logo && failedSource !== logo.src ? (
    <img
      src={logo.src}
      alt={name}
      width={logo.width}
      height={logo.height}
      loading="lazy"
      decoding="async"
      className="h-full w-full object-contain"
      onError={() => setFailedSource(logo.src)}
    />
  ) : (
    <span className="mx-auto min-w-0 max-w-full text-center text-sm font-semibold wrap-anywhere sm:text-base">
      {name}
    </span>
  );
}

function SponsorGrid({ brands, label }: SponsorGridProps) {
  const slotClasses =
    'flex h-28 items-center justify-center bg-background p-4 sm:h-32 sm:p-6';
  return (
    <ul
      aria-label={label}
      className="grid grid-cols-2 gap-px border border-line bg-line md:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5"
    >
      {brands.map((brand) => (
        <li key={brand.id} className="min-w-0 bg-background">
          {brand.url ? (
            <a
              href={brand.url}
              className={`${slotClasses} relative hover:bg-surface focus-visible:z-10 focus-visible:outline-offset-[-3px]`}
            >
              <BrandArtwork brand={brand} />
            </a>
          ) : (
            <div className={slotClasses}>
              <BrandArtwork brand={brand} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

export function SponsorsSection({ wall }: { wall: SponsorWall }) {
  return (
    <section
      id="patrocinadores"
      aria-labelledby="sponsor-heading"
      className="border-t border-line bg-surface py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <h2
            id="sponsor-heading"
            className="text-3xl font-black tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            {wall.published.length
              ? 'Quem fortalece o nosso futsal'
              : 'Apoiadores da ACEFF'}
          </h2>
          {wall.published.length > 0 && (
            <p className="mt-4 text-base leading-relaxed text-muted">
              Empresas e instituições que acreditam no esporte e contribuem para
              a formação de atletas.
            </p>
          )}
        </div>

        {wall.published.length > 0 && (
          <SponsorGrid
            brands={wall.published}
            label="Marcas apoiadoras da ACEFF"
          />
        )}

        {wall.demonstration.length > 0 && (
          <section aria-labelledby="sponsor-demo-heading" className="mt-10">
            <div className="mb-5">
              <h3
                id="sponsor-demo-heading"
                className="text-lg font-bold text-foreground"
              >
                Demonstração do mural de marcas
              </h3>
              <p className="mt-1 text-sm text-muted">
                Nomes de referência para revisão visual. Os vínculos aguardam
                confirmação da ACEFF.
              </p>
            </div>
            <SponsorGrid
              brands={wall.demonstration}
              label="Marcas de referência da demonstração"
            />
          </section>
        )}

        <div className="mx-auto mt-10 max-w-3xl border-t border-line pt-8 text-center">
          <h3 className="text-xl font-bold text-foreground sm:text-2xl">
            Sua marca também pode fazer parte dessa história.
          </h3>
          <p className="mt-3 text-base text-muted">
            Apoie a formação esportiva e aproxime sua empresa da comunidade do
            futsal de Toledo.
          </p>
          <a
            href="#matricula"
            className="action-primary mt-6 px-6 py-3 text-sm uppercase"
          >
            Seja um apoiador
          </a>
        </div>
      </div>
    </section>
  );
}
