# REV-031 — Host canônico e metadados

- [SPEC-030](../specs/SPEC-030-host-canonico-metadados.md)
- [TASK-033](../tasks/TASK-033-host-canonico-metadados.md)
- [DISC-029](../specs/DISC-029-host-canonico-metadados.md)
- [DESIGN-029](../specs/DESIGN-029-host-canonico-metadados.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- **Helper compartilhado e origem canônica:** [site-metadata.ts](../src/app/site-metadata.ts) centraliza `DEFAULT_SITE_URL = 'https://aceffut.epmdevtech.com.br'`, normalização de `VITE_SITE_URL` (`normalizeSiteUrl`), geração de canonical compatível com `drop-trailing-slash` (`buildCanonicalUrl`) e sincronização de `<title>`, `<meta name="description">`, `<link rel="canonical">` e `meta[name="robots"]` em [routes.tsx](../src/app/routes.tsx) e [ShareButtons.tsx](../src/features/blog/ShareButtons.tsx).
- **Build público (`pnpm build`):** gerou 8 páginas estáticas, `dist/sitemap.xml` (8 URLs em `https://aceffut.epmdevtech.com.br`), `dist/robots.txt` (`Sitemap: https://aceffut.epmdevtech.com.br/sitemap.xml`) e `dist/404.html` (`noindex, follow`). Busca recursiva `grep -rn "aceffutfutsal.com.br" dist/` retornou zero ocorrências.
- **Build de prévia (`pnpm build:prototype`):** gerou `build/prototype/sitemap.xml` com 0 URLs, `build/prototype/robots.txt` com `Disallow: /` e `<meta name="robots" content="noindex, nofollow" />` em `build/prototype/index.html`.
- **Checagens estáticas e Vitest:** `pnpm validate:content`, `pnpm audit:design`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm test` passaram (8 arquivos, 59 testes aprovados, incluindo 6 casos em [site-metadata.test.tsx](../tests/unit/site-metadata.test.tsx)).
- **Playwright E2E em contêiner `e2e` isolado (porta 5219 do host ocupada pelos contêineres da prévia anterior):**
  - Build público (`prerender.spec.ts`, `blog.spec.ts`, `design.spec.ts`): 51 aprovados, 4 pulados (testes condicionais de viewport em `design.spec.ts`), 0 falhas.
  - Build `prototype` (`ACEFF_PROTOTYPE=1`, `prerender.spec.ts`): 25 aprovados, 0 falhas, confirmando preservação de `noindex, nofollow`, `sitemap.xml` vazio e `robots.txt` bloqueado.
