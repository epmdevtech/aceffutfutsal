import { useState } from 'react';
import {
  GALLERY_CATEGORIES,
  type Gallery,
  type GalleryCategory
} from '../../content/schemas/gallery';
import { LightboxModal } from './LightboxModal';

const editorialSlots = [
  'col-span-2 aspect-[4/3] sm:aspect-[2/1] lg:row-span-2 lg:aspect-auto',
  'aspect-square lg:aspect-auto',
  'aspect-square lg:aspect-auto',
  'col-span-2 aspect-[16/10] lg:aspect-auto',
  'aspect-[4/3] lg:col-span-2 lg:aspect-auto',
  'aspect-[4/3] lg:col-span-2 lg:aspect-auto'
];

const subtitle =
  'Jogos, conquistas e momentos que fazem parte da nossa trajetória.';

export function GallerySection({
  gallery,
  complete = false
}: {
  gallery: Gallery;
  complete?: boolean;
}) {
  const [category, setCategory] = useState<GalleryCategory>('Todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = complete ? gallery.full : gallery.home;
  const filtered =
    category === 'Todos'
      ? photos
      : photos.filter((photo) => photo.categories.includes(category));
  const editorial =
    !complete &&
    category === 'Todos' &&
    filtered.length === editorialSlots.length;
  const Heading = complete ? 'h1' : 'h2';

  function changePhoto(step: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + step + filtered.length) % filtered.length
    );
  }

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      className="border-t border-line bg-background py-16 md:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-7 max-w-3xl text-center">
          <Heading
            id="galeria-title"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl"
          >
            ACEFF em imagens
          </Heading>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {subtitle}
          </p>
          {gallery.demo && (
            <p className="mt-2 text-sm text-muted">
              Prévia editorial para aprovação
            </p>
          )}
        </div>

        {photos.length > 0 && (
          <div
            role="group"
            aria-label="Filtros da Galeria"
            className="mb-6 flex flex-wrap justify-center gap-x-2 gap-y-1 sm:gap-x-5"
          >
            {GALLERY_CATEGORIES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === category}
                onClick={() => {
                  setCategory(option);
                  setActiveIndex(null);
                }}
                className="min-h-11 border-b-2 border-transparent px-2 text-sm font-medium text-muted hover:text-primary aria-pressed:border-primary aria-pressed:font-bold aria-pressed:text-primary"
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {filtered.length === 0 && (
          <p role="status" className="text-center text-muted">
            {photos.length > 0
              ? 'Nenhuma foto nesta categoria. Selecione Todos para ver as fotos disponíveis.'
              : 'Nenhuma foto disponível na galeria no momento.'}
          </p>
        )}

        {filtered.length > 0 && (
          <ul
            role="list"
            className={
              editorial
                ? 'grid grid-cols-2 gap-2 sm:gap-3 lg:aspect-[5/3] lg:grid-cols-4 lg:grid-rows-[minmax(0,1.15fr)_minmax(0,1.14fr)_minmax(0,0.91fr)]'
                : 'grid grid-cols-1 gap-3 min-[360px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4'
            }
          >
            {filtered.map((photo, index) => {
              const focalPoint = photo.focalPoint;
              const wide = editorial && [0, 3, 4, 5].includes(index);
              const sizes = editorial
                ? wide
                  ? '(min-width: 1024px) 50vw, (min-width: 640px) 96vw, 94vw'
                  : '(min-width: 1024px) 25vw, 46vw'
                : '(min-width: 1280px) 25vw, (min-width: 768px) 32vw, (min-width: 360px) 48vw, 94vw';
              return (
                <li
                  key={photo.id}
                  className={editorial ? editorialSlots[index] : 'aspect-[4/3]'}
                >
                  <button
                    type="button"
                    aria-label={`Ver imagem ampliada: ${photo.alt}`}
                    onClick={() => setActiveIndex(index)}
                    className="block h-full w-full cursor-zoom-in overflow-hidden focus-visible:z-10 focus-visible:outline-offset-2"
                  >
                    <img
                      src={photo.thumbnail}
                      srcSet={`${photo.thumbnailSmall} 320w, ${photo.thumbnail} ${photo.thumbnailWidth}w`}
                      sizes={sizes}
                      width={photo.width}
                      height={photo.height}
                      alt={photo.alt}
                      aria-hidden="true"
                      className="h-full w-full object-cover"
                      loading="lazy"
                      decoding="async"
                      style={
                        focalPoint
                          ? {
                              objectPosition: `${focalPoint[0]}% ${focalPoint[1]}%`
                            }
                          : undefined
                      }
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        {!complete && gallery.full.length > 0 && (
          <div className="mt-8 text-center">
            <a
              href="/galeria"
              className="action-primary px-6 py-3 text-sm uppercase"
            >
              Ver galeria completa
            </a>
          </div>
        )}
      </div>

      {activeIndex !== null && filtered[activeIndex] && (
        <LightboxModal
          item={filtered[activeIndex]}
          position={activeIndex + 1}
          total={filtered.length}
          onClose={() => setActiveIndex(null)}
          onPrev={() => changePhoto(-1)}
          onNext={() => changePhoto(1)}
        />
      )}
    </section>
  );
}
