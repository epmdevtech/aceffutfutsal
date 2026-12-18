export const BRAND_INTRO_STORAGE_KEY = 'aceffut:brand-intro:v1';
export const BRAND_INTRO_EVENT = 'aceffut:brand-intro-complete';
export const BRAND_INTRO_ATTR = 'data-brand-intro';
export const BRAND_INTRO_SAFETY_MS = 3600;

let cachedDecision: boolean | null = null;

function normalizePathname(pathname: string) {
  return pathname.replace(/\/+$/, '') || '/';
}

function decideBrandIntro() {
  try {
    if (normalizePathname(window.location.pathname) !== '/') return false;
    if (window.location.hash) return false;
    if (document.documentElement.hasAttribute(BRAND_INTRO_ATTR)) return false;

    const navigation = performance.getEntriesByType?.('navigation')[0] as
      PerformanceNavigationTiming | undefined;
    if (navigation?.type === 'back_forward') return false;

    if (!window.matchMedia) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return false;
    }

    const storage = window.sessionStorage;
    if (storage.getItem(BRAND_INTRO_STORAGE_KEY) === '1') return false;
    storage.setItem(BRAND_INTRO_STORAGE_KEY, '1');
    return true;
  } catch {
    return false;
  }
}

export function claimBrandIntro() {
  if (cachedDecision === null) cachedDecision = decideBrandIntro();
  return cachedDecision;
}

export function markBrandIntroRunning() {
  document.documentElement.setAttribute(BRAND_INTRO_ATTR, 'running');
}

export function isBrandIntroRunning() {
  return document.documentElement.getAttribute(BRAND_INTRO_ATTR) === 'running';
}

export function releaseBrandIntro() {
  document.documentElement.removeAttribute(BRAND_INTRO_ATTR);
  window.dispatchEvent(new Event(BRAND_INTRO_EVENT));
}

export function onBrandIntroSettled(callback: () => void) {
  if (!isBrandIntroRunning()) {
    callback();
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener(BRAND_INTRO_EVENT, handler, { once: true });
  return () => window.removeEventListener(BRAND_INTRO_EVENT, handler);
}
