import { useState } from 'react';
import {
  GALLERY_CATEGORIES,
  type Gallery,
  type GalleryCategory,
  type GalleryPhoto
} from '../../content/schemas/gallery';
import { LightboxModal } from './LightboxModal';
import { GalleryMasonry } from './GalleryMasonry';

const editorialFrames = [
  'col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto',
  'aspect-[7/6]',
  'aspect-[7/6]',
  'col-span-2 aspect-[4/3] md:aspect-[3/2]',
  'aspect-[3/2] md:col-span-2',
  'aspect-[3/2] md:col-span-2'
];

const halfRow = 'w-[calc((100%_-_0.75rem)/2)]';
const thirdRow = 'md:w-[calc((100%_-_1.5rem)/3)]';
const leadRow = 'w-full md:w-[calc((100%_-_0.75rem)/2)]';
const wideLeadRow = 'w-full md:w-[calc((200%_-_0.75rem)/3)]';
const halfWidth = '(min-width: 1280px) 602px, 46vw';
const thirdWidth = '(min-width: 1280px) 397px, (min-width: 768px) 31vw, 46vw';
const editorialWide =
  '(min-width: 1280px) 602px, (min-width: 768px) 46vw, 94vw';
const editorialNarrow =
  '(min-width: 1280px) 295px, (min-width: 768px) 23vw, 46vw';
const editorialSizes = [
  editorialWide,
  editorialNarrow,
  editorialNarrow,
  editorialWide,
  halfWidth,
  halfWidth
];

function catalogFrames(count: number) {
  const thirds = count >= 4;
  const standard = thirds
    ? { width: `${halfRow} ${thirdRow}`, sizes: thirdWidth }
    : { width: halfRow, sizes: halfWidth };
  const lead =
    count === 1
      ? { width: 'w-full max-w-xl', sizes: '(min-width: 640px) 576px, 94vw' }
      : thirds
        ? {
            width: wideLeadRow,
            sizes: '(min-width: 1280px) 807px, (min-width: 768px) 64vw, 94vw'
          }
        : { width: leadRow, sizes: editorialWide };

  return { standard, lead };
}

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
    filtered.length === editorialFrames.length;
  const frames = catalogFrames(filtered.length);
  const Heading = complete ? 'h1' : 'h2';

  function changePhoto(step: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + step + filtered.length) % filtered.length
    );
  }

  function renderPhoto(photo: GalleryPhoto, index: number, sizes: string) {
    const [x, y] = photo.focalPoint ?? [50, 50];
    return (
      <button
        type="button"
        aria-label={`Ver imagem ampliada: ${photo.alt}`}
        onClick={() => setActiveIndex(index)}
        className={`block w-full cursor-zoom-in focus-visible:z-10 focus-visible:outline-offset-2 ${editorial ? 'absolute inset-0 h-full' : ''}`}
        style={
          complete
            ? { aspectRatio: `${photo.width} / ${photo.height}` }
            : undefined
        }
      >
        <img
          src={photo.thumbnail}
          srcSet={`${photo.thumbnailSmall} 320w, ${photo.thumbnail} ${photo.thumbnailWidth}w`}
          sizes={sizes}
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          aria-hidden="true"
          className={
            editorial
              ? 'block h-full w-full object-cover'
              : complete
                ? 'block h-full w-full object-contain'
                : 'block h-auto w-full'
          }
          loading="lazy"
          decoding="async"
          style={editorial ? { objectPosition: `${x}% ${y}%` } : undefined}
        />
      </button>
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
            Aceffut em imagens
          </Heading>
          <p className="mt-3 text-base leading-relaxed text-muted">
            {subtitle}
          </p>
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

        {filtered.length > 0 &&
          (complete ? (
            <GalleryMasonry photos={filtered} renderPhoto={renderPhoto} />
          ) : (
            <ul
              role="list"
              className={
                editorial
                  ? 'grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4'
                  : 'flex flex-wrap items-start justify-center gap-3'
              }
            >
              {filtered.map((photo, index) => {
                const frame = index === 0 ? frames.lead : frames.standard;
                return (
                  <li
                    key={photo.id}
                    className={
                      editorial
                        ? `relative ${editorialFrames[index]}`
                        : frame.width
                    }
                  >
                    {renderPhoto(
                      photo,
                      index,
                      editorial ? editorialSizes[index] : frame.sizes
                    )}
                  </li>
                );
              })}
            </ul>
          ))}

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
