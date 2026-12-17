import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { PhotoFrame } from '../../components/ui/PhotoFrame';
import {
  GALLERY_CATEGORIES,
  galleryMediumThumbnailWidth,
  type Gallery,
  type GalleryCategory,
  type GalleryPhoto
} from '../../content/schemas/gallery';
import { LightboxModal } from './LightboxModal';
import { GalleryMasonry } from './GalleryMasonry';
import { EditorialLink } from '../blog/EditorialLinks';
import { settleScrollReveal } from '../../lib/scroll-reveal';
import { startPhotoTilt } from '../../lib/photo-tilt';

const editorialFrames = [
  'col-span-2 aspect-[3/2] md:col-span-10 md:row-span-2 md:aspect-auto',
  'aspect-[7/6] md:col-span-3',
  'aspect-[7/6] md:col-span-3',
  'col-span-2 aspect-[4/3] md:col-span-6 md:aspect-[3/2]',
  'aspect-[3/2] md:col-span-8',
  'aspect-[3/2] md:col-span-8'
];

const halfRow = 'w-[calc((100%_-_0.75rem)/2)]';
const thirdRow = 'md:w-[calc((100%_-_1.5rem)/3)]';
const leadRow = 'w-full md:w-[calc((100%_-_0.75rem)/2)]';
const wideLeadRow = 'w-full md:w-[calc((200%_-_0.75rem)/3)]';
const halfWidth = '(min-width: 1280px) 602px, 46vw';
const thirdWidth = '(min-width: 1280px) 397px, (min-width: 768px) 31vw, 46vw';
const editorialWide =
  '(min-width: 1280px) 602px, (min-width: 768px) 46vw, 94vw';
const editorialLead =
  '(min-width: 1288px) 771px, (min-width: 768px) 61vw, calc(100vw - 3rem)';
const editorialNarrow =
  '(min-width: 1288px) 223px, (min-width: 768px) 18vw, 46vw';
const editorialSizes = [
  editorialLead,
  editorialNarrow,
  editorialNarrow,
  '(min-width: 1288px) 458px, (min-width: 768px) 37vw, calc(100vw - 3rem)',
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
  complete = false,
  homePreview = false
}: {
  gallery: Gallery;
  complete?: boolean;
  homePreview?: boolean;
}) {
  const [category, setCategory] = useState<GalleryCategory>('Todos');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const collection = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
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

  useEffect(() => {
    if (!complete || activeIndex !== null || !collection.current) return;
    return startPhotoTilt(collection.current);
  }, [activeIndex, category, complete]);

  function openPhoto(event: MouseEvent<HTMLAnchorElement>, index: number) {
    if (
      event.button !== 0 ||
      event.altKey ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      typeof window.HTMLDialogElement?.prototype.showModal !== 'function'
    )
      return;
    event.preventDefault();
    trigger.current = event.currentTarget;
    setActiveIndex(index);
  }

  function changePhoto(step: number) {
    setActiveIndex((index) =>
      index === null ? null : (index + step + filtered.length) % filtered.length
    );
  }

  function renderPhoto(photo: GalleryPhoto, index: number, sizes: string) {
    const [x, y] = photo.focalPoint ?? [50, 50];
    const thumbnails = [
      `${photo.thumbnailSmall} 320w`,
      ...(photo.thumbnailMedium
        ? [`${photo.thumbnailMedium} ${galleryMediumThumbnailWidth}w`]
        : []),
      `${photo.thumbnail} ${photo.thumbnailWidth}w`
    ].join(', ');
    return (
      <a
        href={photo.src}
        aria-label={`Ver imagem ampliada: ${photo.alt}`}
        onClick={(event) => openPhoto(event, index)}
        className={`photo-action block w-full cursor-zoom-in ${editorial ? 'absolute inset-0 h-full' : 'relative'}`}
        data-photo-tilt={complete ? '' : undefined}
        data-reveal-item={complete && category === 'Todos' ? '' : undefined}
      >
        <PhotoFrame
          className={`gallery-photo__frame ${editorial ? 'h-full' : ''}`}
          style={
            complete
              ? { aspectRatio: `${photo.width} / ${photo.height}` }
              : undefined
          }
        >
          <img
            src={photo.thumbnail}
            srcSet={
              homePreview && editorial && index === 0
                ? `${thumbnails}, ${photo.src} ${photo.width}w`
                : thumbnails
            }
            sizes={sizes}
            width={photo.width}
            height={photo.height}
            alt={photo.alt}
            aria-hidden="true"
            data-reveal={
              !complete && index > 0 && category === 'Todos'
                ? homePreview
                  ? 'scale-down'
                  : 'scale'
                : undefined
            }
            className={
              editorial
                ? 'block h-full w-full object-cover'
                : complete
                  ? 'block h-full w-full object-contain'
                  : 'block h-auto w-full'
            }
            loading={complete && index === 0 ? 'eager' : 'lazy'}
            decoding="async"
            style={editorial ? { objectPosition: `${x}% ${y}%` } : undefined}
            onError={({ currentTarget }) => {
              currentTarget.dataset.photoUnavailable = '';
            }}
            onLoad={({ currentTarget }) => {
              delete currentTarget.dataset.photoUnavailable;
            }}
          />
          <span className="gallery-photo__fallback" aria-hidden="true">
            Prévia indisponível. Abrir foto original.
          </span>
        </PhotoFrame>
      </a>
    );
  }

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-title"
      ref={collection}
      data-reveal-group="gallery"
      className={
        homePreview
          ? 'border-t border-line bg-background py-10 sm:py-12'
          : 'border-t border-line bg-background py-16 md:py-20'
      }
    >
      <div
        className={
          homePreview
            ? 'mx-auto w-[calc(100%-3rem)] max-w-[77.5rem]'
            : 'mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'
        }
      >
        <div
          className={
            homePreview ? 'mb-5' : 'mx-auto mb-7 max-w-3xl text-center'
          }
        >
          <Heading
            id="galeria-title"
            data-reveal={homePreview ? 'fade-up' : undefined}
            className={
              homePreview
                ? 'font-[family-name:var(--font-display)] text-3xl leading-tight font-bold text-primary sm:text-4xl'
                : 'text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl md:text-5xl'
            }
          >
            Aceffut em imagens
          </Heading>
          {!homePreview && (
            <p className="mt-3 text-base leading-relaxed text-muted">
              {subtitle}
            </p>
          )}
        </div>

        {!homePreview && photos.length > 0 && (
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
                  if (option !== category)
                    settleScrollReveal(collection.current);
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
                  ? 'grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-[repeat(16,minmax(0,1fr))]'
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
          <div className={homePreview ? 'mt-3' : 'mt-8 text-center'}>
            {homePreview ? (
              <EditorialLink path="/galeria" label="Ver galeria completa" />
            ) : (
              <a
                href="/galeria"
                className="action-primary px-6 py-3 text-sm uppercase"
              >
                Ver galeria completa
              </a>
            )}
          </div>
        )}
      </div>

      {activeIndex !== null && filtered[activeIndex] && (
        <LightboxModal
          item={filtered[activeIndex]}
          trigger={trigger.current!}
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
