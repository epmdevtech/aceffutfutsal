import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode
} from 'react';
import type { GalleryPhoto } from '../../content/schemas/gallery';
import { observeResize } from '../../lib/observe-resize';

const gap = 10;
const breakpoints = [
  { query: 390, columns: 2, gutter: 32, fallback: 560 },
  { query: 640, columns: 2, gutter: 48, fallback: 720 },
  { query: 1024, columns: 3, gutter: 64, fallback: 1088 },
  { query: 1280, columns: 4, gutter: 64, fallback: 1216 }
] as const;

type MasonryStyle = CSSProperties &
  Partial<Record<`--masonry-${string}`, string | number>>;

function placePhotos(photos: GalleryPhoto[], columns: number, width: number) {
  const columnWidth = (width - gap * (columns - 1)) / columns;
  const heights = Array.from({ length: columns }, () => ({
    ratio: 0,
    gaps: 0,
    pixels: 0
  }));

  return photos.map(({ width, height }) => {
    // In a tie the left column wins, preserving left-to-right reading order.
    const column = heights.reduce(
      (shortest, position, index) =>
        position.pixels < heights[shortest].pixels ? index : shortest,
      0
    );
    const { ratio, gaps } = heights[column];
    heights[column].ratio += height / width;
    heights[column].gaps += 1;
    heights[column].pixels =
      heights[column].ratio * columnWidth + heights[column].gaps * gap;
    return {
      column: column + 1,
      offset: `calc(${ratio * 100}% + ${gaps * gap}px)`
    };
  });
}

function photoSizes(count: number) {
  if (count === 1) return '(min-width: 608px) 576px, calc(100vw - 32px)';

  const sizes = [...breakpoints].reverse().map(({ query, columns, gutter }) => {
    const countAtWidth = Math.min(columns, count);
    const spacing = gap * (countAtWidth - 1);
    const length =
      query === 1280
        ? `${Math.ceil((1216 - spacing) / countAtWidth)}px`
        : `calc((100vw - ${gutter + spacing}px) / ${countAtWidth})`;
    return `(min-width: ${query}px) ${length}`;
  });
  return [...sizes, 'calc(100vw - 32px)'].join(', ');
}

export function GalleryMasonry({
  photos,
  renderPhoto
}: {
  photos: GalleryPhoto[];
  renderPhoto: (photo: GalleryPhoto, index: number, sizes: string) => ReactNode;
}) {
  const list = useRef<HTMLUListElement>(null);
  const [width, setWidth] = useState<number | null>(null);

  useEffect(() => {
    const element = list.current;
    if (!element) return;
    const stopObserving = observeResize(element, ([entry]) => {
      if (entry.contentRect.width > 0) setWidth(entry.contentRect.width);
    });
    if (stopObserving) return stopObserving;

    const measure = () => {
      const { width } = element.getBoundingClientRect();
      if (width > 0) setWidth(width);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // Provide CSS-ready positions in the prerendered HTML, then use the exact
  // width to choose columns without depending on when images decode.
  const layouts = breakpoints
    .filter(({ query }) => query !== 640)
    .map(({ columns, fallback }) => {
      const count = Math.min(columns, photos.length);
      return {
        columns,
        count,
        positions: placePhotos(photos, count, width ?? fallback)
      };
    });
  const style: MasonryStyle = { '--masonry-gap': `${gap}px` };
  for (const { columns, count } of layouts)
    style[`--masonry-columns-${columns}`] = count;

  const sizes = photoSizes(photos.length);
  return (
    <ul
      ref={list}
      role="list"
      className={`gallery-masonry${photos.length === 1 ? ' mx-auto max-w-xl' : ''}`}
      style={style}
    >
      {photos.map((photo, index) => {
        const tileStyle: MasonryStyle = {};
        for (const { columns, positions } of layouts) {
          const position = positions[index];
          tileStyle[`--masonry-column-${columns}`] = position.column;
          tileStyle[`--masonry-offset-${columns}`] = position.offset;
        }
        return (
          <li key={photo.id} style={tileStyle}>
            {renderPhoto(photo, index, sizes)}
          </li>
        );
      })}
    </ul>
  );
}
