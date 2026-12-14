import React, { useEffect, useRef, useState } from 'react';
import { Hand, MapPin, Minus, Plus } from 'lucide-react';
import { locationPoints, type LocationPoint } from '@/data/location';

const tileSize = 256;
const minZoom = 11;
const maxZoom = 18;

type Pixel = { x: number; y: number };
type Size = { width: number; height: number };
type View = { center: Pixel; zoom: number };

function project([latitude, longitude]: LocationPoint['coordinates']): Pixel {
  const latitudeRadians = (latitude * Math.PI) / 180;
  return {
    x: ((longitude + 180) / 360) * tileSize,
    y: ((1 - Math.asinh(Math.tan(latitudeRadians)) / Math.PI) / 2) * tileSize
  };
}

const markers = locationPoints.map((point) => ({
  ...point,
  position: project(point.coordinates)
}));

function fitPoles(size: Size, activeId: string): View {
  const [first, second] = markers.map(({ position }) => position);
  const horizontalFit = (size.width - 156) / Math.abs(first.x - second.x);
  const topPadding = 90;
  const bottomPadding = 30;
  const verticalSpace = size.height - topPadding - bottomPadding;
  const verticalFit = verticalSpace / Math.abs(first.y - second.y);
  const zoom = Math.max(
    minZoom,
    Math.min(
      maxZoom,
      Math.floor(Math.log2(Math.min(horizontalFit, verticalFit)))
    )
  );
  const scale = 2 ** zoom;
  const active = activeId === markers[0].id ? first : second;
  const midpoint = { x: (first.x + second.x) / 2, y: (first.y + second.y) / 2 };
  const roomX = Math.max(
    0,
    (size.width - 156 - Math.abs(first.x - second.x) * scale) / 2
  );
  const roomY = Math.max(
    0,
    (verticalSpace - Math.abs(first.y - second.y) * scale) / 2
  );
  return {
    zoom,
    center: {
      x:
        midpoint.x +
        (Math.sign(active.x - midpoint.x) * Math.min(16, roomX)) / scale,
      y:
        midpoint.y +
        (Math.sign(active.y - midpoint.y) * Math.min(40, roomY) -
          (topPadding - bottomPadding) / 2) /
          scale
    }
  };
}

function viewportTiles(size: Size, view: View) {
  const scale = 2 ** view.zoom;
  const left = view.center.x * scale - size.width / 2;
  const top = view.center.y * scale - size.height / 2;
  const tiles = [];
  for (
    let y = Math.floor(top / tileSize);
    y < (top + size.height) / tileSize;
    y++
  ) {
    if (y < 0 || y >= scale) continue;
    for (
      let x = Math.floor(left / tileSize);
      x < (left + size.width) / tileSize;
      x++
    ) {
      const column = ((x % scale) + scale) % scale;
      tiles.push({
        key: `${view.zoom}/${x}/${y}`,
        path: `${view.zoom}/${column}/${y}.png`,
        left: x * tileSize - left,
        top: y * tileSize - top
      });
    }
  }
  return { tiles, left, top, scale };
}

const panDirections = {
  ArrowLeft: [-80, 0],
  ArrowRight: [80, 0],
  ArrowUp: [0, -80],
  ArrowDown: [0, 80]
} as const;

type LocationMapProps = {
  activeId: string;
  onSelect: (id: string) => void;
};

export function LocationMap({ activeId, onSelect }: LocationMapProps) {
  const viewport = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    pointerId: number;
    point: Pixel;
    center: Pixel;
  } | null>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [adjustment, setAdjustment] = useState<{
    activeId: string;
    size: Size;
    view: View;
  } | null>(null);
  const [touchPan, setTouchPan] = useState(false);
  const [failedTile, setFailedTile] = useState<string | null>(null);

  useEffect(() => {
    const element = viewport.current;
    if (!element || typeof ResizeObserver !== 'function') return;
    let resize: ResizeObserver;
    try {
      resize = new ResizeObserver(([entry]) => {
        const { width, height } = entry.contentRect;
        if (width && height) {
          setSize((current) =>
            current?.width === width && current.height === height
              ? current
              : { width, height }
          );
        }
      });
    } catch {
      return;
    }
    const startMeasurement = () => {
      try {
        resize.observe(element);
      } catch {
        resize.disconnect();
      }
    };
    let visibility: IntersectionObserver | undefined;
    if (typeof IntersectionObserver === 'function') {
      try {
        visibility = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;
            visibility?.disconnect();
            startMeasurement();
          },
          { rootMargin: '200px' }
        );
        visibility.observe(element);
      } catch {
        visibility?.disconnect();
        visibility = undefined;
      }
    }
    if (!visibility) startMeasurement();
    return () => {
      visibility?.disconnect();
      resize.disconnect();
    };
  }, []);

  const current = size
    ? adjustment && adjustment.activeId === activeId && adjustment.size === size
      ? adjustment.view
      : fitPoles(size, activeId)
    : null;
  const frame = size && current ? viewportTiles(size, current) : null;

  function setView(view: View) {
    if (size) setAdjustment({ activeId, size, view });
  }

  function zoomBy(step: number) {
    if (!current) return;
    const zoom = Math.max(minZoom, Math.min(maxZoom, current.zoom + step));
    setView({ ...current, zoom });
  }

  function move(center: Pixel, dx: number, dy: number) {
    if (!current) return;
    const scale = 2 ** current.zoom;
    setView({
      ...current,
      center: {
        x: Math.min(tileSize, Math.max(0, center.x + dx / scale)),
        y: Math.min(tileSize, Math.max(0, center.y + dy / scale))
      }
    });
  }

  function handleKey(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget || !current) return;
    if (event.key === '+' || event.key === '-') {
      event.preventDefault();
      zoomBy(event.key === '+' ? 1 : -1);
      return;
    }
    const direction = panDirections[event.key as keyof typeof panDirections];
    if (!direction) return;
    event.preventDefault();
    move(current.center, direction[0], direction[1]);
  }

  function startDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!current || drag.current || event.button !== 0) return;
    if (event.pointerType === 'touch' && !touchPan) return;
    if ((event.target as HTMLElement).closest('button, a')) return;
    drag.current = {
      pointerId: event.pointerId,
      point: { x: event.clientX, y: event.clientY },
      center: current.center
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function dragMap(event: React.PointerEvent<HTMLDivElement>) {
    const start = drag.current;
    if (!start || start.pointerId !== event.pointerId) return;
    move(
      start.center,
      start.point.x - event.clientX,
      start.point.y - event.clientY
    );
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  return (
    <div className="aceff-location-map">
      <div
        id="aceff-location-map"
        className="aceff-location-map__viewport"
        role="region"
        aria-label="Mapa interativo dos polos da Aceffut"
        aria-describedby="aceff-map-keyboard"
        tabIndex={0}
        ref={viewport}
        data-touch-pan={touchPan}
        onKeyDown={handleKey}
        onPointerDown={startDrag}
        onPointerMove={dragMap}
        onLostPointerCapture={endDrag}
      >
        <span id="aceff-map-keyboard" className="sr-only">
          Use as setas para mover o mapa e as teclas mais e menos para ajustar o
          zoom.
        </span>
        {frame && (
          <>
            <div className="aceff-location-map__tiles" aria-hidden="true">
              {frame.tiles.map((tile) => (
                <img
                  key={tile.key}
                  src={`https://tile.openstreetmap.org/${tile.path}`}
                  alt=""
                  width={tileSize}
                  height={tileSize}
                  draggable={false}
                  style={{ left: tile.left, top: tile.top }}
                  onError={() => setFailedTile(tile.key)}
                  onLoad={() =>
                    setFailedTile((key) => (key === tile.key ? null : key))
                  }
                />
              ))}
            </div>
            {markers.map(({ id, marker, position }) => (
              <button
                key={id}
                type="button"
                className="aceff-location-map__marker"
                aria-pressed={id === activeId}
                onClick={() => onSelect(id)}
                style={{
                  left: position.x * frame.scale - frame.left,
                  top: position.y * frame.scale - frame.top
                }}
              >
                <span>{marker}</span>
                <MapPin size={45} aria-hidden="true" strokeWidth={1.65} />
              </button>
            ))}
          </>
        )}

        <div className="aceff-location-map__controls">
          <button
            type="button"
            aria-label="Aproximar mapa"
            disabled={!current || current.zoom >= maxZoom}
            onClick={() => zoomBy(1)}
          >
            <Plus size={19} aria-hidden="true" />
          </button>
          <button
            type="button"
            aria-label="Afastar mapa"
            disabled={!current || current.zoom <= minZoom}
            onClick={() => zoomBy(-1)}
          >
            <Minus size={19} aria-hidden="true" />
          </button>
          <button
            className="aceff-location-map__touch"
            type="button"
            aria-label="Mover mapa com toque"
            aria-pressed={touchPan}
            onClick={() => setTouchPan((enabled) => !enabled)}
          >
            <Hand size={17} aria-hidden="true" />
          </button>
        </div>
        <p className="aceff-location-map__credit">
          © <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>
        </p>
        <p className="aceff-location-map__status" role="status">
          {frame?.tiles.some(({ key }) => key === failedTile) &&
            'Parte do mapa está indisponível. Os endereços e as rotas estão disponíveis acima.'}
        </p>
      </div>
    </div>
  );
}
