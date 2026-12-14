export function getMediaQuery(query: string) {
  try {
    return window.matchMedia(query);
  } catch {
    return undefined;
  }
}

export function getScrollBehavior(): ScrollBehavior {
  const preference = getMediaQuery('(prefers-reduced-motion: reduce)');
  return preference?.matches === false ? 'smooth' : 'instant';
}
