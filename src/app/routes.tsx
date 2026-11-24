import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { HomePage } from '@/features/home/HomePage';
import { BlogListPage } from '@/features/blog/BlogListPage';
import { BlogPostPage } from '@/features/blog/BlogPostPage';
import { NotFoundPage } from '@/features/NotFoundPage';
import { CompetitionsPage } from '@/features/competitions/CompetitionsPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/noticias" element={<BlogListPage />} />
      <Route path="/noticias/:slug" element={<BlogPostPage />} />
      <Route path="/campeonatos" element={<CompetitionsPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
