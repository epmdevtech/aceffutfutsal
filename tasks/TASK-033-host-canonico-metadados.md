# TASK-033 — Host canônico e metadados

```yaml
id: TASK-033
title: Host canônico e metadados
status: done
owner: EPMDEVTECH
spec: SPEC-030
profile: default
created: 2026-12-03
updated: 2026-12-03
```

---

## 1. Objetivo

Atualizar o host canônico padrão para `https://aceffut.epmdevtech.com.br` em todo o pipeline de geração estática e código cliente, sincronizar metadados (`<title>`, `description`, `canonical`) durante a navegação SPA no React e validar ambos os builds (`dist` e `prototype`).

## 2. Escopo

**Arquivos/áreas afetadas:**

- `src/app/site-metadata.ts` (novo helper compartilhado)
- `src/app/routes.tsx` e `src/app/site-pages.tsx`
- `src/features/blog/ShareButtons.tsx`
- `scripts/generate-pages.ts`
- `tests/unit/` e `tests/e2e/prerender.spec.ts`
- `docs/DEPLOYMENT.md` e `knowledge/stack.md`

**Fora do escopo:**

- Configuração de DNS, Worker no painel Cloudflare, Search Console ou redirecionamentos externos
- Aprovação de G5 ou publicação de conteúdos em revisão de tarefas anteriores (`REV-019`–`REV-030`)

## 3. Passos

1. Confirmar aprovação humana de G1 (`DISC-029`), G2 (`DESIGN-029`) e G3 (`SPEC-030`).
2. Criar helper compartilhado de normalização de origem canônica (`DEFAULT_SITE_URL = 'https://aceffut.epmdevtech.com.br'`) e resolução de metadados por rota.
3. Atualizar `scripts/generate-pages.ts` e `src/features/blog/ShareButtons.tsx` para reutilizar o helper e eliminar referências residuais a `aceffutfutsal.com.br`.
4. Atualizar `src/app/routes.tsx` para sincronizar `<title>`, `<meta name="description">` e `<link rel="canonical">` na navegação client-side sem duplicar tags.
5. Atualizar `docs/DEPLOYMENT.md`, `knowledge/stack.md` e adicionar testes unitários + E2E em `tests/e2e/prerender.spec.ts`.
6. Executar `pnpm build`, `pnpm build:prototype`, checagens estáticas, Vitest e Playwright nos dois modos e registrar evidências em `REV-031`.

## 4. Critérios de aceite (herdados da SPEC)

- [x] CA-SEO-01 — Build padrão (`dist`) emite `https://aceffut.epmdevtech.com.br` em todas as páginas, `sitemap.xml` e `robots.txt`, sem referências residuais a `aceffutfutsal.com.br`.
- [x] CA-SEO-02 — Sobrescrita via `VITE_SITE_URL` normaliza barra final e propaga para todas as URLs geradas.
- [x] CA-SEO-03 — Navegação React atualiza `<title>`, `description` e `canonical` sem duplicar tags e com paridade ao SSG.
- [x] CA-SEO-04 — Prévia `prototype` preserva `noindex, nofollow`, `sitemap.xml` vazio e `robots.txt` bloqueado.
- [x] CA-SEO-05 — `ShareButtons.tsx`, docs atualizadas e suíte completa (estática, unitária e E2E) aprovadas.

## 5. Plano de verificação

| Critério | Como verificar | Comando/evidência |
| --- | --- | --- |
| CA-SEO-01, CA-SEO-02 | Teste unitário do helper + build `pnpm build` + busca em `dist/` | `pnpm test`, `pnpm build`, `grep -rn "aceffutfutsal.com.br" dist/` |
| CA-SEO-03, CA-SEO-04 | Playwright em `dist` e `prototype` (acesso direto + navegação SPA + `sitemap.xml` + `robots.txt`) | `pnpm test:e2e tests/e2e/prerender.spec.ts` e com `ACEFF_PROTOTYPE=1` |
| CA-SEO-05 | Checagem completa do repositório | `pnpm validate:content && pnpm audit:design && pnpm lint && pnpm format:check && pnpm typecheck` |

## 6. Evidências

- `pnpm validate:content && pnpm audit:design && pnpm lint && pnpm format:check && pnpm typecheck && pnpm test` → aprovado (8 arquivos, 59 testes Vitest).
- `pnpm build` + `grep -rn "aceffutfutsal.com.br" dist/` → aprovado (`ZERO_RESIDUAL_OK`, 8 URLs no sitemap).
- `pnpm build:prototype` → aprovado (0 URLs no sitemap, `Disallow: /`, `noindex, nofollow`).
- `docker compose run --build --rm e2e pnpm test:e2e tests/e2e/prerender.spec.ts tests/e2e/blog.spec.ts tests/e2e/design.spec.ts` → 51 aprovados, 4 pulados de viewport, 0 falhas.
- `docker compose run --rm -e ACEFF_PROTOTYPE=1 e2e sh -c "pnpm build:prototype && pnpm test:e2e tests/e2e/prerender.spec.ts"` → 25 aprovados, 0 falhas.
- Registro completo na [REV-031](../reviews/REV-031-host-canonico-metadados.md).

## 7. Dependências

- [x] Aprovação G1 em `specs/DISC-029-host-canonico-metadados.md`
- [x] Aprovação G2 em `specs/DESIGN-029-host-canonico-metadados.md`
- [x] Aprovação G3 (`status: approved`) em `specs/SPEC-030-host-canonico-metadados.md`

## 8. Suposições

Decisão confirmada em G3 (Opção A): `ShareButtons.tsx` utiliza `VITE_SITE_URL || 'https://aceffut.epmdevtech.com.br'` como origem canônica de compartilhamento.

## 9. Exceção de gate (se houver)

Não aplicável (G3 não admite exceção).

## 10. Handoff

## Handoff — 2026-12-03 — TASK-033

```yaml
task: TASK-033
spec: SPEC-030
from: implementação
to: revisão independente
state: concluída
```

- **Feito:** origem canônica `https://aceffut.epmdevtech.com.br` centralizada em `src/app/site-metadata.ts`, aplicada em `scripts/generate-pages.ts`, `ShareButtons.tsx`, `src/app/routes.tsx`, `docs/DEPLOYMENT.md`, `knowledge/stack.md`, `tests/unit/site-metadata.test.tsx` e `tests/e2e/prerender.spec.ts`. Evidências G4 na [REV-031](../reviews/REV-031-host-canonico-metadados.md).
- **Pendente:** nenhum item na TASK-033 (revisão G5 aprovada em 2026-12-03).
- **Decisão:** `ShareButtons.tsx` usa a origem canônica (`VITE_SITE_URL || 'https://aceffut.epmdevtech.com.br'`) conforme Opção A aprovada em G1–G3; navegação SPA sincroniza `<title>`, `description`, `canonical` e `robots` sem sobrescrever `noindex, nofollow` das prévias.
- **Risco:** os contêineres Docker da prévia anterior (`aceffutfutsal-acervo-previa` e `aceffutfutsal-acervo-publico`) seguem ativos na porta `5219` do host; a verificação E2E desta entrega rodou no contêiner isolado `e2e`.
- **Próximo passo:** prosseguir na Fase 05 (integrar destinos com conteúdo e validar Home) após nova SPEC aprovada.
- **Arquivos tocados:** `src/app/site-metadata.ts`, `src/app/routes.tsx`, `src/features/blog/ShareButtons.tsx`, `scripts/generate-pages.ts`, `tests/unit/site-metadata.test.tsx`, `tests/e2e/prerender.spec.ts`, `docs/DEPLOYMENT.md`, `knowledge/stack.md`, `PROJECT.md`, `specs/DISC-029-host-canonico-metadados.md`, `specs/DESIGN-029-host-canonico-metadados.md`, `specs/SPEC-030-host-canonico-metadados.md`, `tasks/TASK-033-host-canonico-metadados.md`, `reviews/REV-031-host-canonico-metadados.md`.
