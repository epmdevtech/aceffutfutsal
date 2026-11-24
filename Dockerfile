FROM node:22-bookworm-slim AS development

WORKDIR /app
RUN npm install --global pnpm@10.33.0
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile
COPY . .
EXPOSE 5219
CMD ["pnpm", "dev"]

FROM development AS preview
ARG VITE_SITE_URL
ARG VITE_WHATSAPP_NUMBER
RUN pnpm build
CMD ["pnpm", "preview"]

FROM preview AS e2e
RUN pnpm exec playwright install --with-deps chromium
CMD ["pnpm", "test:e2e"]
