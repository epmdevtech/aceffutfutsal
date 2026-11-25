import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppRoutes } from './routes';
import { BackToTop } from '@/components/layout/BackToTop';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppRoutes />
      <BackToTop />
    </BrowserRouter>
  );
};
