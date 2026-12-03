import type { Post } from '../content/schemas/post';

export const DEFAULT_SITE_URL = 'https://aceffut.epmdevtech.com.br';

export const BLOG_LIST_METADATA = {
  title: 'Notícias e Atualizações | Aceffut',
  description:
    'Notícias e artigos sobre a Aceffut, formação esportiva e competições em Toledo.'
} as const;

export const NOT_FOUND_TITLE = 'Página não encontrada | Aceffut';

export interface RoutePageSummary {
  path: string;
  title: string;
  description: string;
}

export interface ResolvedRouteMetadata {
  title: string;
  description?: string;
  canonical?: string;
  isNotFound: boolean;
}

/** Normalize the canonical site origin, stripping trailing slashes. */
export function normalizeSiteUrl(url?: string): string {
  const trimmed = url?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;
  return trimmed.replace(/\/+$/, '') || DEFAULT_SITE_URL;
}

/** Read VITE_SITE_URL from Vite runtime when available, falling back to DEFAULT_SITE_URL. */
export function getRuntimeSiteUrl(): string {
  const envUrl =
    typeof import.meta !== 'undefined'
      ? import.meta.env?.VITE_SITE_URL
      : undefined;
  return normalizeSiteUrl(envUrl);
}

/** Build a canonical URL matching drop-trailing-slash routing ('/' on root, no trailing slash on subroutes). */
export function buildCanonicalUrl(siteUrl: string, pathname: string): string {
  const origin = normalizeSiteUrl(siteUrl);
  const trimmedPath = pathname.replace(/^\/+|\/+$/g, '');
  return trimmedPath ? `${origin}/${trimmedPath}` : `${origin}/`;
}

/** Resolve document metadata for any portal route, blog listing, article, or 404 fallback. */
export function resolveRouteMetadata({
  pathname,
  siteUrl,
  pages,
  posts
}: {
  pathname: string;
  siteUrl: string;
  pages: readonly RoutePageSummary[];
  posts: readonly Post[];
}): ResolvedRouteMetadata {
  const normalizedPath = pathname.replace(/\/+$/, '') || '/';
  const matchedPage = pages.find((page) => page.path === normalizedPath);
  if (matchedPage) {
    return {
      title: matchedPage.title,
      description: matchedPage.description,
      canonical: buildCanonicalUrl(siteUrl, matchedPage.path),
      isNotFound: false
    };
  }

  if (normalizedPath === '/noticias') {
    return {
      title: BLOG_LIST_METADATA.title,
      description: BLOG_LIST_METADATA.description,
      canonical: buildCanonicalUrl(siteUrl, '/noticias'),
      isNotFound: false
    };
  }

  if (normalizedPath.startsWith('/noticias/')) {
    const slug = normalizedPath.slice('/noticias/'.length);
    if (slug && !slug.includes('/')) {
      const post = posts.find((item) => item.frontmatter.slug === slug);
      if (post) {
        return {
          title: `${post.frontmatter.title} | Aceffut`,
          description: post.frontmatter.description,
          canonical: buildCanonicalUrl(siteUrl, `/noticias/${slug}`),
          isNotFound: false
        };
      }
    }
  }

  return {
    title: NOT_FOUND_TITLE,
    isNotFound: true
  };
}

function upsertHeadTag(
  doc: Document,
  selector: string,
  createElement: () => HTMLElement,
  updateElement: (el: HTMLElement) => void
) {
  const existing = Array.from(doc.head.querySelectorAll(selector));
  const target = (existing[0] as HTMLElement | undefined) ?? createElement();
  updateElement(target);
  if (!target.parentNode) {
    doc.head.appendChild(target);
  }
  for (const duplicate of existing.slice(1)) {
    duplicate.remove();
  }
}

/** Synchronize head metadata on client-side navigation without duplicating tags or overriding demo noindex. */
export function applyDocumentMetadata(
  doc: Document,
  metadata: ResolvedRouteMetadata,
  preserveNoIndex = false
): void {
  doc.title = metadata.title;

  if (metadata.description) {
    upsertHeadTag(
      doc,
      'meta[name="description"]',
      () => {
        const meta = doc.createElement('meta');
        meta.setAttribute('name', 'description');
        return meta;
      },
      (el) => el.setAttribute('content', metadata.description!)
    );
  } else {
    for (const el of Array.from(
      doc.head.querySelectorAll('meta[name="description"]')
    )) {
      el.remove();
    }
  }

  if (metadata.canonical) {
    upsertHeadTag(
      doc,
      'link[rel="canonical"]',
      () => {
        const link = doc.createElement('link');
        link.setAttribute('rel', 'canonical');
        return link;
      },
      (el) => el.setAttribute('href', metadata.canonical!)
    );
  } else {
    for (const el of Array.from(
      doc.head.querySelectorAll('link[rel="canonical"]')
    )) {
      el.remove();
    }
  }

  const ogUrl = doc.head.querySelector('meta[property="og:url"]');
  if (ogUrl && metadata.canonical) {
    ogUrl.setAttribute('content', metadata.canonical);
  }
  const ogTitle = doc.head.querySelector('meta[property="og:title"]');
  if (ogTitle) {
    ogTitle.setAttribute('content', metadata.title);
  }
  const ogDescription = doc.head.querySelector(
    'meta[property="og:description"]'
  );
  if (ogDescription && metadata.description) {
    ogDescription.setAttribute('content', metadata.description);
  }

  if (preserveNoIndex) {
    return;
  }

  if (metadata.isNotFound) {
    upsertHeadTag(
      doc,
      'meta[name="robots"]',
      () => {
        const meta = doc.createElement('meta');
        meta.setAttribute('name', 'robots');
        return meta;
      },
      (el) => el.setAttribute('content', 'noindex, follow')
    );
  } else {
    for (const el of Array.from(
      doc.head.querySelectorAll('meta[name="robots"]')
    )) {
      if (el.getAttribute('content') === 'noindex, follow') {
        el.remove();
      }
    }
  }
}
