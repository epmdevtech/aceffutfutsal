import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/features/home/HomePage';
import { BlogListPage } from '@/features/blog/BlogListPage';
import { BlogPostPage } from '@/features/blog/BlogPostPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { CompetitionsPage } from '@/features/competitions/CompetitionsPage';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { GallerySection } from '@/features/home/GallerySection';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/noticias" element={<BlogListPage />} />
      <Route path="/noticias/:slug" element={<BlogPostPage />} />
      <Route path="/campeonatos" element={<CompetitionsPage />} />
      {__GALLERY__.full.length > 0 && (
        <Route
          path="/galeria"
          element={
            <>
              <Header isSubpage />
              <main id="main-content" tabIndex={-1} className="pt-16">
                <GallerySection gallery={__GALLERY__} complete />
              </main>
              <Footer />
            </>
          }
        />
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
