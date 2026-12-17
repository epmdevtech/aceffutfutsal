const maxTilt = 3;
const tileSelector = '[data-photo-tilt]';

export function startPhotoTilt(root: HTMLElement) {
  if (typeof window.matchMedia !== 'function') return;
  const finePointer = window.matchMedia(
    '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
  );
  const listeners = new AbortController();
  const options = { signal: listeners.signal, passive: true };
  let tile: HTMLElement | undefined;
  let bounds: DOMRect | undefined;
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  function reset() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    if (tile) {
      delete tile.dataset.photoTiltActive;
      tile.style.removeProperty('--photo-tilt-x');
      tile.style.removeProperty('--photo-tilt-y');
    }
    tile = undefined;
    bounds = undefined;
  }

  function draw() {
    frame = 0;
    if (!tile || !bounds) return;
    const x = Math.max(0, Math.min(1, (pointerX - bounds.left) / bounds.width));
    const y = Math.max(0, Math.min(1, (pointerY - bounds.top) / bounds.height));
    tile.style.setProperty('--photo-tilt-x', `${(1 - y * 2) * maxTilt}deg`);
    tile.style.setProperty('--photo-tilt-y', `${(x * 2 - 1) * maxTilt}deg`);
    tile.dataset.photoTiltActive = '';
  }

  root.addEventListener(
    'pointermove',
    (event) => {
      if (event.pointerType !== 'mouse' || !finePointer.matches) return;
      const target =
        event.target instanceof Element
          ? event.target.closest<HTMLElement>(tileSelector)
          : null;
      if (!target) return;
      if (target !== tile) {
        reset();
        const rect = target.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        tile = target;
        bounds = rect;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = window.requestAnimationFrame(draw);
    },
    options
  );

  root.addEventListener(
    'pointerout',
    ({ relatedTarget }) => {
      if (
        tile &&
        (!(relatedTarget instanceof Node) || !tile.contains(relatedTarget))
      )
        reset();
    },
    options
  );
  root.addEventListener('pointercancel', reset, options);
  window.addEventListener('scroll', reset, options);
  window.addEventListener('resize', reset, options);
  finePointer.addEventListener('change', reset, options);

  return () => {
    reset();
    listeners.abort();
  };
}
