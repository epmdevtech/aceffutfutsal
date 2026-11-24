import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { existsSync, readFileSync } from 'node:fs';

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(),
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
    host: true
  },
  preview: {
    port: 5219,
    strictPort: true,
    host: true
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});
