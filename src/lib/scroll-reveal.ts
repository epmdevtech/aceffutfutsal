const targetsSelector = [
  '[data-reveal="fade-up"]',
  '[data-reveal="fade-in"]',
  '[data-reveal="scale"]',
  '[data-reveal="scale-down"]',
  '[data-reveal="image-mask"]',
  '[data-reveal-group="stagger"] [data-reveal-item]:not([data-reveal])',
  '[data-reveal-group="gallery"] [data-reveal-item]:not([data-reveal])'
].join(',');

type RevealTarget = HTMLElement | SVGElement;

const gallerySelector = '[data-reveal-group="gallery"]';
const settleEvent = 'aceffut:reveal-settle';
const settledSelector = '[data-reveal-settled]';

export function settleScrollReveal(collection: HTMLElement | null) {
  if (!collection) return;
  collection.setAttribute('data-reveal-settled', '');
  collection.dispatchEvent(new Event(settleEvent, { bubbles: true }));
}

function getFragmentTarget(hash: string) {
  if (!hash) return null;
  const fragment = hash.slice(1);
  try {
    return document.getElementById(decodeURIComponent(fragment));
  } catch {
    return document.getElementById(fragment);
  }
}

function getFocusLabels(element: Element | null) {
  const ids = element
    ?.closest('section[aria-labelledby], [role="region"][aria-labelledby]')
    ?.getAttribute('aria-labelledby')
    ?.trim();
  return ids ? ids.split(/\s+/).map((id) => document.getElementById(id)) : [];
}

function resetTarget(target: RevealTarget) {
  delete target.dataset.revealState;
  target.style.removeProperty('--motion-stagger-index');
}

export function startScrollReveal(
  root: HTMLElement,
  extraRoots: HTMLElement[] = []
) {
  const roots = [root, ...extraRoots];
  const targets = roots.flatMap((scope) => [
    ...scope.querySelectorAll<HTMLElement>(targetsSelector)
  ]);
  const line = root.querySelector<SVGPathElement>(
    '[data-reveal="line"]:not([data-reveal-on-scroll])'
  );
  const inContentLines = [
    ...root.querySelectorAll<SVGPathElement>(
      '[data-reveal="line"][data-reveal-on-scroll]'
    )
  ];
  const scrollLines = extraRoots.flatMap((scope) => [
    ...scope.querySelectorAll<SVGPathElement>('[data-reveal="line"]')
  ]);
  if (
    (!targets.length &&
      !line &&
      !inContentLines.length &&
      !scrollLines.length) ||
    typeof window.IntersectionObserver !== 'function'
  ) {
    return;
  }

  let reduced: MediaQueryList;
  let desktop: MediaQueryList;
  let listeners: AbortController;
  try {
    reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    desktop = window.matchMedia('(min-width: 1024px)');
    listeners = new AbortController();
  } catch {
    return;
  }
  const { signal } = listeners;
  const pending = new Set<RevealTarget>();
  const running = new Set<RevealTarget>();
  const candidates: RevealTarget[] = [
    ...targets,
    ...inContentLines,
    ...scrollLines
  ];
  let observer: IntersectionObserver | undefined;
  let frame = 0;
  let initialScrollY = window.scrollY;
  let fragment = window.location.hash;

  function dispose() {
    window.cancelAnimationFrame(frame);
    listeners.abort();
    pending.forEach(resetTarget);
    running.forEach(resetTarget);
    pending.clear();
    running.clear();
    observer?.disconnect();
  }

  function finish(target: RevealTarget) {
    resetTarget(target);
    running.delete(target);
    if (!pending.delete(target)) return;
    try {
      observer?.unobserve(target);
    } catch {
      dispose();
    }
  }

  function revealRelated(element: Element | null, includeDescendants = false) {
    if (!element) return;
    for (const target of [...pending, ...running]) {
      if (
        target.contains(element) ||
        (includeDescendants && element.contains(target))
      ) {
        finish(target);
      }
    }
  }

  function revealFragment(hash: string) {
    fragment = hash;
    revealRelated(getFragmentTarget(hash), true);
  }

  function revealFocus(element: Element | null) {
    const control = element?.closest('a[href], button');
    revealRelated(control ?? element, Boolean(control));
    for (const label of getFocusLabels(element)) revealRelated(label);
  }

  function enter(target: RevealTarget) {
    target.dataset.revealState = 'entering';
    running.add(target);
  }

  function intersect(entries: IntersectionObserverEntry[]) {
    const visible = new Set(
      entries
        .filter(({ isIntersecting }) => isIntersecting)
        .map(({ target }) => target)
    );
    if (window.scrollY === initialScrollY) {
      // Late fonts and images can bring a target into the opening viewport.
      for (const target of pending) {
        if (visible.has(target)) finish(target);
      }
      return;
    }

    const groupCounts = new Map<Element, number>();
    const galleryCounts = new Map<Element, number>();
    for (const target of running) {
      const gallery = target.closest(gallerySelector);
      if (gallery)
        galleryCounts.set(gallery, (galleryCounts.get(gallery) ?? 0) + 1);
    }

    // Pending follows DOM order, independent of the observer's entry order.
    for (const target of pending) {
      if (!visible.has(target)) continue;
      const gallery = target.closest(gallerySelector);
      if (gallery) {
        const count = galleryCounts.get(gallery) ?? 0;
        if (count >= 4) {
          finish(target);
          continue;
        }
        galleryCounts.set(gallery, count + 1);
      }
      const group = target.hasAttribute('data-reveal-item')
        ? target.closest(
            '[data-reveal-group="stagger"], [data-reveal-group="gallery"]'
          )
        : null;
      if (group) {
        const index = groupCounts.get(group) ?? 0;
        groupCounts.set(group, index + 1);
        if (index)
          target.style.setProperty('--motion-stagger-index', String(index));
      }
      enter(target);
      pending.delete(target);
      try {
        observer?.unobserve(target);
      } catch {
        dispose();
        return;
      }
    }
  }

  function settleReachedTargets() {
    for (const target of pending) {
      if (target.getBoundingClientRect().top < window.innerHeight)
        finish(target);
    }
  }

  function initialize() {
    initialScrollY = window.scrollY;
    const destination = getFragmentTarget(fragment);
    const active = document.activeElement;
    const labels = getFocusLabels(active);
    const control = active?.closest('a[href], button');
    const belowViewport = candidates.filter((target) => {
      if (!roots.some((scope) => scope.contains(target))) return false;
      if (scrollLines.includes(target as SVGPathElement) && !desktop.matches)
        return false;
      if (target.closest(settledSelector)) return false;
      const { top, height } = target.getBoundingClientRect();
      return (
        height > 0 &&
        top >= window.innerHeight &&
        !target.contains(active) &&
        !control?.contains(target) &&
        !labels.some((label) => target.contains(label)) &&
        !target.contains(destination) &&
        !destination?.contains(target)
      );
    });

    try {
      if (belowViewport.length) {
        observer = new IntersectionObserver(intersect, { threshold: 0 });
        for (const target of belowViewport) {
          observer.observe(target);
          pending.add(target);
        }
        for (const target of pending) target.dataset.revealState = 'prepared';
      }
      if (line && desktop.matches && !fragment && window.scrollY === 0)
        enter(line);
    } catch {
      dispose();
    }
  }

  try {
    const options = { signal };
    for (const scope of roots) {
      scope.addEventListener(
        'focusin',
        ({ target }) => {
          if (target instanceof Element) revealFocus(target);
        },
        options
      );
      scope.addEventListener(
        settleEvent,
        ({ target }) => {
          if (target instanceof Element) revealRelated(target, true);
        },
        options
      );
      for (const event of ['animationend', 'animationcancel'] as const) {
        scope.addEventListener(
          event,
          ({ target, animationName }) => {
            if (
              (target instanceof HTMLElement || target instanceof SVGElement) &&
              running.has(target) &&
              animationName.startsWith('aceff-reveal-')
            ) {
              finish(target);
            }
          },
          options
        );
      }
    }
    reduced.addEventListener(
      'change',
      ({ matches }) => {
        if (matches) dispose();
      },
      options
    );
    desktop.addEventListener(
      'change',
      ({ matches }) => {
        if (!matches) scrollLines.forEach(finish);
        running.forEach(finish);
      },
      options
    );
    window.addEventListener('resize', settleReachedTargets, options);
    window.addEventListener(
      'hashchange',
      () => revealFragment(window.location.hash),
      options
    );
    window.addEventListener(
      'pageshow',
      ({ persisted }) => {
        if (!persisted) return;
        running.forEach(finish);
        settleReachedTargets();
        revealFragment(window.location.hash);
        revealFocus(document.activeElement);
      },
      options
    );
    frame = window.requestAnimationFrame(initialize);
  } catch {
    dispose();
    return;
  }

  return { dispose, revealFragment };
}
