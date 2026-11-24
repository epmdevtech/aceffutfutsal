import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { existsSync } from 'node:fs';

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
        server.middlewares.use((request, _response, next) => {
          const url = new URL(request.url ?? '/', 'http://localhost');
          const pathname = url.pathname.replace(/\/$/, '');
          if (
            pathname &&
            existsSync(path.join(outputDir, pathname, 'index.html'))
          ) {
            request.url = `${pathname}/index.html${url.search}`;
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
