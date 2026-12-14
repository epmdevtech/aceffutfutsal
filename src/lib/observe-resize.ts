export function observeResize(
  element: Element,
  callback: ResizeObserverCallback
) {
  if (typeof ResizeObserver !== 'function') return;
  let observer: ResizeObserver | undefined;
  try {
    observer = new ResizeObserver(callback);
    observer.observe(element);
  } catch {
    observer?.disconnect();
    return;
  }
  return () => observer?.disconnect();
}
