# SPEC-030 — Host canônico e metadados

```yaml
id: SPEC-030
title: Host canônico e metadados
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-03
updated: 2026-12-03
approved_at: 2026-12-03
discovery: DISC-029
design: DESIGN-029
adrs: [ADR-0002]
tasks: [TASK-033]
supersedes: null
```

> **Aprovação:** este documento só autoriza implementação quando
> `status: verified` e houver aprovador humano registrado na seção 12.

---

## 1. Contexto e problema

Conforme o [DISC-029](DISC-029-host-canonico-metadados.md) e o diagnóstico de SEO local, o build padrão (`scripts/generate-pages.ts`), o componente de compartilhamento (`src/features/blog/ShareButtons.tsx`), os testes (`tests/e2e/prerender.spec.ts`) e a documentação ainda usam `https://aceffutfutsal.com.br` como origem padrão. Além disso, a navegação client-side em `src/app/routes.tsx` não atualiza `<title>`, `<meta name="description">` e `<link rel="canonical">` ao trocar de rota no React.

Em 2026-12-03, o responsável indicou `https://aceffut.epmdevtech.com.br/` como novo host canônico para esta etapa (Fase 05 — Navegação, SEO e UX).

## 2. Objetivo

Padronizar `https://aceffut.epmdevtech.com.br` como origem canônica padrão do portal no SSG, no código cliente, nos testes e na documentação, garantindo paridade de `<title>`, descrição, `<link rel="canonical">`, Open Graph, JSON-LD, `sitemap.xml` e `robots.txt`, além da sincronização de metadados durante a navegação no React.

## 3. Não-objetivos

- Alterar configurações externas de DNS, painel Cloudflare Workers, Search Console ou redirecionamentos do domínio antigo.
- Alterar o texto editorial de títulos e descrições já aprovados ou publicar conteúdo em revisão das fases anteriores (`REV-019`–`REV-030`).
- Reestruturar componentes visuais ou rotas fora da camada de metadados.

## 4. Escopo

**Dentro:**

- Origem canônica padrão `https://aceffut.epmdevtech.com.br` (normalizada sem barra final como prefixo, com canonical `/` na home e `/<rota>` sem barra final nas rotas internas, respeitando `drop-trailing-slash` de `wrangler.jsonc`), sobrescrevível por `VITE_SITE_URL`.
- Atualização de `scripts/generate-pages.ts` para emitir `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD (`SportsClub` e `NewsArticle`), `sitemap.xml` e `robots.txt` com a origem configurada e ativos válidos.
- Atualização de `src/features/blog/ShareButtons.tsx` e criação de módulo compartilhado de metadados/origem entre Vite e SSG.
- Sincronização de `document.title`, `<meta name="description">` e `<link rel="canonical">` (e tratamento de `robots` para 404 no cliente quando aplicável, preservando `noindex, nofollow` em `prototype`) em `src/app/routes.tsx` durante navegação SPA.
- Atualização de `docs/DEPLOYMENT.md`, `knowledge/stack.md` e suítes unitária/E2E (`tests/e2e/prerender.spec.ts` e novos testes de sincronização de metadados).

**Fora:**

- Integrações externas, analytics, verificação de propriedade Google Search Console ou mudanças de infraestrutura Cloudflare.
- Integração de novos destinos na Home ou alteração de navegação principal.

## 5. Requisitos funcionais

| ID | Requisito | Prioridade |
| --- | --- | --- |
| RF-01 | Adotar `https://aceffut.epmdevtech.com.br` como origem canônica padrão quando `VITE_SITE_URL` não estiver definida | must |
| RF-02 | Gerar `canonical`, `og:url`, `og:image`, `twitter:image`, JSON-LD, `sitemap.xml` e `robots.txt` com a origem canônica no build padrão (`dist`) | must |
| RF-03 | Sincronizar `<title>`, `<meta name="description">` e `<link rel="canonical">` ao navegar entre rotas no React (`AppRoutes`), mantendo consistência com o SSG | must |
| RF-04 | Preservar `noindex, nofollow`, `sitemap.xml` vazio e `Disallow: /` nos modos de prévia (`prototype`, `gallery-demo`, `sponsor-demo`) | must |
| RF-05 | Atualizar `ShareButtons.tsx` para usar `VITE_SITE_URL \|\| 'https://aceffut.epmdevtech.com.br'` como origem canônica de compartilhamento | must |

## 6. Requisitos não funcionais

| ID | Requisito | Critério mensurável |
| --- | --- | --- |
| RNF-01 | Paridade SSG vs. SPA | 100% das rotas válidas produzem o mesmo `title`, `description` e `canonical` no HTML pré-renderizado e após navegação React |
| RNF-02 | Acessibilidade | `<title>` único e atualizado a cada mudança de rota; sem duplicação de `<link rel="canonical">` ou `<meta name="description">` |
| RNF-03 | Manutenibilidade | `pnpm typecheck`, `pnpm lint`, `pnpm format:check`, `pnpm audit:design`, Vitest e Playwright sem regressões |

## 7. Regras de negócio

| ID | Regra | Exceções |
| --- | --- | --- |
| RN-01 | A home tem canonical `${SITE_URL}/` e as rotas internas têm canonical `${SITE_URL}${pathname}` sem barra final | Se `VITE_SITE_URL` for informada com `/` final, normaliza antes de compor URLs |
| RN-02 | Nenhuma prévia (`demo !== false`) pode ser marcada como indexável nem listar rotas em `sitemap.xml` | Nenhuma |

## 8. Estados e erros

| Situação | Comportamento esperado |
| --- | --- |
| `VITE_SITE_URL` ausente | Usa `https://aceffut.epmdevtech.com.br` |
| `VITE_SITE_URL` definida com barra final | Remove barra(s) final(is) antes de montar URLs canônicas, sitemap e `robots.txt` |
| Navegação client-side para rota inexistente | Renderiza `NotFoundPage` e define `<title>` `Página não encontrada \| Aceffut` |
| Build em modo `prototype` / `demo` | Injeta `noindex, nofollow`, gera `sitemap.xml` vazio e `robots.txt` com `Disallow: /` |

## 9. Critérios de aceite

| ID | Critério | Verificação |
| --- | --- | --- |
| CA-SEO-01 | No build padrão (`pnpm build`), `dist/index.html`, páginas internas, `dist/noticias/*.html`, `dist/sitemap.xml` e `dist/robots.txt` usam `https://aceffut.epmdevtech.com.br` (sem referências residuais a `aceffutfutsal.com.br` em `dist/`), mantendo `/` na home e ausência de barra final nas rotas internas. | teste automatizado (Playwright + unitário) e inspeção de `dist/` |
| CA-SEO-02 | Ao sobrescrever `VITE_SITE_URL`, o gerador normaliza a URL e aplica a origem informada em canonical, OG, JSON-LD, `sitemap.xml` e `robots.txt`. | teste automatizado unitário |
| CA-SEO-03 | Ao navegar pelo React (client-side) entre Home, página institucional (`/sobre` ou `/matriculas`), `/noticias`, `/noticias/<slug>` e rota inexistente, `document.title`, `<meta name="description">` e `<link rel="canonical">` atualizam de forma única (sem duplicar tags) e coerente com o SSG. | teste automatizado (Playwright) |
| CA-SEO-04 | Nos builds de prévia (`pnpm build:prototype`), `meta[name="robots"]` permanece `noindex, nofollow`, `sitemap.xml` permanece sem URLs e `robots.txt` mantém `Disallow: /`. | teste automatizado (Playwright) |
| CA-SEO-05 | `ShareButtons.tsx`, `docs/DEPLOYMENT.md` e `knowledge/stack.md` refletem a origem `https://aceffut.epmdevtech.com.br` e todos os checks (`validate:content`, `audit:design`, `lint`, `format:check`, `typecheck`, `test`, `test:e2e`) passam. | comando CI local |

## 10. Contratos (se aplicável)

```ts
// Helper compartilhado proposto (src/app/site-metadata.ts)
export const DEFAULT_SITE_URL = 'https://aceffut.epmdevtech.com.br';
export function normalizeSiteUrl(url?: string): string;
export function buildCanonicalUrl(siteUrl: string, pathname: string): string;
```

## 11. Riscos e dependências

| Item | Tipo | Mitigação |
| --- | --- | --- |
| Testes E2E existentes em `tests/e2e/prerender.spec.ts` verificam `https://aceffutfutsal.com.br` | dependência | Atualizar a asserção para `https://aceffut.epmdevtech.com.br` dentro do escopo da `TASK-033` |
| `ShareButtons` em navegador local (`localhost:5219`) vs produção | risco | Resolvido na aprovação G3 (Opção A): `ShareButtons.tsx` usa `VITE_SITE_URL \|\| 'https://aceffut.epmdevtech.com.br'` como origem canônica |
| Aprovação humana dos gates G1, G2 e G3 | dependência | Bloquear qualquer alteração de código até registro da aprovação em `DISC-029`, `DESIGN-029` e `SPEC-030` |

## 12. Aprovação (G3)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-03 |
| Observações | Aprovado G3 em 2026-12-03 com Opção A (`ShareButtons` usa origem canônica `VITE_SITE_URL \|\| 'https://aceffut.epmdevtech.com.br'`). |

## 13. Rastreabilidade

| Relação | ID |
| --- | --- |
| Discovery | `DISC-029` |
| Design | `DESIGN-029` |
| ADRs | `ADR-0002` |
| TASKs | `TASK-033` |
