# ADR-0002 — Stack Front-end, SSG e Deploy na Cloudflare

```yaml
id: ADR-0002
title: Stack Front-end, SSG e Deploy na Cloudflare
status: accepted
date: 2026-11-23
deciders: [EPMDEVTECH]
supersedes: null
superseded_by: null
```

---

## 1. Contexto

O projeto ACEFF Futsal necessita de uma plataforma institucional com blog estático de alta velocidade, SEO avançado (com metadados e conteúdo diretamente no HTML antes do JavaScript para motores de busca e compartilhamento em redes sociais) e hospedagem econômica, segura e global sem dependência de servidores dinâmicos ou bancos de dados.

## 2. Decisão

Adotamos a seguinte stack técnica:
1. **Core Front-end**:
   - **React 19** e **TypeScript** em modo estrito (`strict: true`).
   - **Vite 6** como bundler e servidor de desenvolvimento.
   - **Tailwind CSS 4** para estilização utilitária moderna e alto desempenho.
   - **Lucide React** para iconografia semântica.
   - **Motion** para micro-animações respeitando `prefers-reduced-motion`.
   - **React Hook Form** + **Zod** para validação robusta de formulários clientside.
2. **Blog & SSG (Static Site Generation)**:
   - Notícias armazenadas em Markdown com frontmatter validado via Zod.
   - Processamento em tempo de build (`scripts/prerender.ts` / build pipeline) gerando arquivos HTML estáticos individuais para cada página institucional e para cada notícia (`dist/noticias/:slug/index.html`).
   - Metadados individuais: Title, Meta Description, Open Graph, Twitter Cards, Canonical URL e Schema.org (`NewsArticle`, `BreadcrumbList`, `SportsClub`).
3. **Qualidade & Testes**:
   - **Vitest** + Testing Library para testes unitários de schemas, utilitários e renderização.
   - **Playwright** para testes E2E cobrindo viewports móveis e desktops, e validação de HTML pré-renderizado.
   - **ESLint** e **Prettier**.
4. **Infraestrutura & Deploy**:
   - **Cloudflare Workers** + **Cloudflare Static Assets** gerenciados via **Wrangler** (`wrangler.jsonc`).
   - **Docker** + **Docker Compose** para ambientes reproduzíveis (`web`, `e2e`, `preview`).
   - **GitHub Actions** (`ci.yml`, `quality.yml`, `deploy.yml`) para CI/CD automatizado.
   - **Porta Local**: `5219` estrita (registrada em `PORTS.md` e roteada no `Caddyfile`).

## 3. Alternativas Consideradas

| Alternativa | Prós | Contras | Decisão |
| --- | --- | --- | --- |
| Next.js / Nuxt | SSG nativo | Complexidade de runtime e custos de deploy caso haja SSR | Descartado em favor de Vite + SSG puro sem runtime node em produção |
| SPA Tradicional sem SSG | Desenvolvimento simples | SEO frágil, crawlers de redes sociais falham na prévia de notícias | Descartado pela exigência inegociável de HTML pré-renderizado |
| Astro | Excelente SSG | Requer aprendizado de sintaxe `.astro` fora do padrão React padrão do time | Descartado pela preferência por React 19 + TypeScript unificado |

## 4. Consequências

- **Positivas**: Custo de hospedagem praticamente zero na Cloudflare, entrega ultra-rápida via CDN global, SEO perfeito, segurança absoluta (sem banco de dados ou painel invasível).
- **Compromisso**: As atualizações de notícias dependem de commit/build estático (atendido pelo fluxo editorial da EPM DevTech documentado em `docs/EDITORIAL_WORKFLOW.md`).

## 5. Referências

- [`DISC-001`](../specs/DISC-001-site-institucional.md)
- [`PROJECT.md`](../PROJECT.md)
- [`AGENTS.md`](../AGENTS.md)
