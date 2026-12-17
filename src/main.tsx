import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/App';
import './features/home/about.css';
import './features/home/enrollment.css';
import './features/home/formation.css';
import './features/home/gallery-masonry.css';
import './features/home/hero.css';
import './features/home/location.css';
import './features/home/sponsors.css';
import './features/home/methodology.css';
import './features/home/team.css';
import './styles/globals.css';
import './components/layout/footer.css';
import './components/ui/timeline.css';
import './features/blog/news.css';
import './styles/scroll-reveal.css';
import './styles/photography.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
