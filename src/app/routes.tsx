import { useEffect, useRef } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { BlogListPage } from '@/features/blog/BlogListPage';
import { BlogPostPage } from '@/features/blog/BlogPostPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { startScrollReveal } from '@/lib/scroll-reveal';
import { onBrandIntroSettled } from '@/lib/brand-intro';
import { getLegacyDestination } from './site-navigation';
import {
  applyDocumentMetadata,
  getRuntimeSiteUrl,
  resolveRouteMetadata
} from './site-metadata';
import { browserPageData, getSitePages } from './site-pages';

export function AppRoutes() {
  const { pathname: rawPathname, search, hash } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, '') || '/';
  const data = browserPageData();
  const { links, pages, hasAchievements, resultsByNews, transparencyLink } =
    getSitePages(data, search);
  const preserveNoIndexRef = useRef<boolean | null>(null);
  const scrollReveal = useRef<ReturnType<typeof startScrollReveal>>(undefined);

  useEffect(() => {
    if (preserveNoIndexRef.current === null) {
      const robots =
        document
          .querySelector('meta[name="robots"]')
          ?.getAttribute('content') ?? '';
      preserveNoIndexRef.current =
        robots.includes('noindex') && robots.includes('nofollow');
    }

    const metadata = resolveRouteMetadata({
      pathname,
      siteUrl: getRuntimeSiteUrl(),
      pages,
      posts: data.posts
    });
    applyDocumentMetadata(document, metadata, preserveNoIndexRef.current);
  }, [data.posts, pages, pathname]);

  useEffect(() => {
    const main = document.getElementById('main-content');
    if (!main || main.hasAttribute('data-not-found')) return;
    const footer = document.getElementById('site-footer');
    let disposed = false;
    let reveal: ReturnType<typeof startScrollReveal>;
    const start = () => {
      if (disposed) return;
      reveal = startScrollReveal(main, footer ? [footer] : []);
      scrollReveal.current = reveal;
    };
    const cancelWait = onBrandIntroSettled(start);
    return () => {
      disposed = true;
      cancelWait();
      reveal?.dispose();
      scrollReveal.current = undefined;
    };
  }, [pathname]);

  useEffect(() => {
    scrollReveal.current?.revealFragment(hash);
    if (!hash) return;
    if (hash === '#main-content') {
      document.getElementById('main-content')?.focus();
      return;
    }
    const destination = pathname === '/' && getLegacyDestination(hash, links);
    if (destination) {
      window.location.replace(destination);
      return;
    }

    const frame = requestAnimationFrame(() => {
      document
        .getElementById(hash.slice(1))
        ?.scrollIntoView({ behavior: 'instant' });
    });
    return () => cancelAnimationFrame(frame);
  }, [hash, links, pathname]);

  return (
    <div className="site-layout" data-home={pathname === '/' ? '' : undefined}>
      <Header links={links} pathname={pathname} />
      <Routes>
        {pages.map(({ path, content }) => (
          <Route key={path} path={path} element={content} />
        ))}
        <Route
          path="/noticias"
          element={
            <BlogListPage
              hasAchievements={hasAchievements}
              posts={data.posts}
            />
          }
        />
        <Route
          path="/noticias/:slug"
          element={
            <BlogPostPage posts={data.posts} resultsByNews={resultsByNews} />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer
        links={links}
        pathname={pathname}
        transparencyLink={transparencyLink}
        preview={__SITE_PREVIEW__}
      />
    </div>
  );
}
