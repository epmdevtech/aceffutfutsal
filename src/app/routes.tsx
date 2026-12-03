import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { BlogListPage } from '@/features/blog/BlogListPage';
import { BlogPostPage } from '@/features/blog/BlogPostPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { getLegacyDestination } from './site-navigation';
import { browserPageData, getSitePages } from './site-pages';

export function AppRoutes() {
  const { pathname: rawPathname, search, hash } = useLocation();
  const pathname = rawPathname.replace(/\/+$/, '') || '/';
  const { links, pages } = getSitePages(browserPageData(), search);

  useEffect(() => {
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
    <div className="site-layout">
      <Header links={links} pathname={pathname} />
      <Routes>
        {pages.map(({ path, content }) => (
          <Route key={path} path={path} element={content} />
        ))}
        <Route path="/noticias" element={<BlogListPage />} />
        <Route path="/noticias/:slug" element={<BlogPostPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer links={links} pathname={pathname} />
    </div>
  );
}
