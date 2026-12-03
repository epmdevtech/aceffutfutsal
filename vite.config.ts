import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { existsSync, readFileSync } from 'node:fs';
import { getSponsorWall } from './scripts/sponsor-wall';
import {
  getFormationMedia,
  getGallery,
  removeUnapprovedGalleryAssets
} from './scripts/gallery';
import {
  includesGalleryPreview,
  previewModes,
  PROTOTYPE_MODE
} from './scripts/preview-modes';
import { getTeamPresentation } from './src/data/team';
import { getHistoryPresentation } from './src/data/history';
import { getIndicatorPresentation } from './src/data/indicators';
import { getAchievementsPresentation } from './src/data/achievements';
import { getSocialProgram } from './src/data/social-program';
import { getSponsorInquiry } from './src/data/sponsor-inquiry';
import { getTrajectoryDemo } from './src/data/trajectory-demo';
import { getTransparency } from './src/data/transparency';
import { getSitePosts } from './scripts/post-content';

export default defineConfig(({ mode }) => ({
  define: {
    __EDITORIAL_POSTS__: JSON.stringify(
      mode === PROTOTYPE_MODE ? getSitePosts(mode) : null
    ),
    __ACHIEVEMENTS_PRESENTATION__: JSON.stringify(
      getAchievementsPresentation(mode === PROTOTYPE_MODE)
    ),
    __SPONSOR_WALL__: JSON.stringify(getSponsorWall(mode)),
    __SPONSOR_INQUIRY__: JSON.stringify(
      getSponsorInquiry(mode === PROTOTYPE_MODE)
    ),
    __GALLERY__: JSON.stringify(getGallery(mode)),
    __FORMATION_MEDIA__: JSON.stringify(getFormationMedia(mode)),
    __HISTORY_PRESENTATION__: JSON.stringify(
      getHistoryPresentation(mode === PROTOTYPE_MODE)
    ),
    __INDICATOR_PRESENTATION__: JSON.stringify(
      getIndicatorPresentation(mode === PROTOTYPE_MODE)
    ),
    __SOCIAL_PROGRAM__: JSON.stringify(
      getSocialProgram(mode === PROTOTYPE_MODE)
    ),
    __TEAM_PRESENTATION__: JSON.stringify(
      getTeamPresentation(mode === PROTOTYPE_MODE)
    ),
    __TRAJECTORY_DEMO__: JSON.stringify(
      getTrajectoryDemo(mode === PROTOTYPE_MODE)
    ),
    __TRANSPARENCY__: JSON.stringify(getTransparency(mode === PROTOTYPE_MODE))
  },
  build: { outDir: previewModes.includes(mode) ? `build/${mode}` : 'dist' },
  plugins: [
    tailwindcss(),
    react(),
    {
      name: 'gallery-publication-assets',
      apply: 'build',
      writeBundle(options) {
        if (!includesGalleryPreview(mode) && options.dir) {
          removeUnapprovedGalleryAssets(options.dir);
        }
      }
    },
    {
      name: 'preview-prerendered-pages',
      configurePreviewServer(server) {
        const outputDir = path.resolve(
          server.config.root,
          server.config.build.outDir
        );
        const notFoundPath = path.join(outputDir, '404.html');
        server.middlewares.use((request, response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost');
          const pathname = url.pathname.replace(/\/$/, '');
          const accept = request.headers.accept ?? '*/*';
          if (
            pathname &&
            existsSync(path.join(outputDir, pathname, 'index.html'))
          ) {
            request.url = `${pathname}/index.html${url.search}`;
          } else if (
            pathname &&
            (request.method === 'GET' || request.method === 'HEAD') &&
            (accept.includes('text/html') || accept.includes('*/*')) &&
            !existsSync(path.join(outputDir, pathname)) &&
            existsSync(notFoundPath)
          ) {
            response.statusCode = 404;
            response.setHeader('Content-Type', 'text/html; charset=utf-8');
            response.end(
              request.method === 'HEAD' ? undefined : readFileSync(notFoundPath)
            );
            return;
          }
          next();
        });
      }
    }
  ],
  server: {
    port: 5219,
    strictPort: true,
    host: previewModes.includes(mode) ? '127.0.0.1' : true
  },
  preview: {
    port: 5219,
    strictPort: true,
    host: previewModes.includes(mode) ? '127.0.0.1' : true
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
}));
