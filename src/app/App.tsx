import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { BackToTop } from '@/components/layout/BackToTop';
import { BrandPreloader } from '@/components/layout/BrandPreloader';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <BrandPreloader />
      <AppRoutes />
      <BackToTop />
    </BrowserRouter>
  );
};
