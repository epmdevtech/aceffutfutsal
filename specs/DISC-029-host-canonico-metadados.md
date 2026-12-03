# DISC-029 — Host canônico e metadados

```yaml
id: DISC-029
title: Host canônico e metadados
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-03
updated: 2026-12-03
approved_at: 2026-12-03
related: [ADR-0002, SPEC-019, SPEC-030]
```

---

## 1. Problema

O gerador estático (`scripts/generate-pages.ts`), o compartilhamento de notícias (`src/features/blog/ShareButtons.tsx`), os testes (`tests/e2e/prerender.spec.ts`) e a documentação operacional ainda adotam `https://aceffutfutsal.com.br` como origem padrão, enquanto a navegação pelo React (`src/app/routes.tsx`) não sincroniza título, descrição e `<link rel="canonical">` após transições internas entre rotas. Em 2026-12-03, o responsável definiu `https://aceffut.epmdevtech.com.br/` como origem canônica da evolução.

## 2. Contexto e usuários

| Item | Descrição |
| --- | --- |
| Usuários afetados | Famílias, atletas, apoiadores e mecanismos de busca que acessam ou compartilham páginas da Aceffut |
| Contexto de uso | Acesso direto ao HTML estático gerado por `scripts/generate-pages.ts`, navegação SPA no React e compartilhamento de notícias |
| Frequência | Toda publicação estática (`pnpm build`), prévia (`prototype`) e navegação entre páginas |
| Impacto atual | Canonical, Open Graph, JSON-LD, `sitemap.xml` e `robots.txt` emitem o host antigo por padrão; transições SPA mantêm `<title>`, description e canonical da rota de entrada |

## 3. Tarefas principais (jobs to be done)

1. Quando o portal for publicado em produção, quero que `canonical`, Open Graph, JSON-LD, `sitemap.xml` e `robots.txt` apontem para `https://aceffut.epmdevtech.com.br`, para evitar indexação fragmentada em host divergente.
2. Quando um visitante navegar entre páginas ou ler uma notícia no navegador, quero que o título da aba, a descrição e o link canônico acompanhem a rota ativa e que os botões de compartilhamento utilizem a origem canônica consistente.

## 4. Restrições

- Técnicas: preservar a stack React 19 + Vite 6 + SSG em `scripts/generate-pages.ts` ([ADR-0002](../adr/0002-stack-frontend-ssg.md)) e o roteamento `drop-trailing-slash` em `wrangler.jsonc` (`/` na home e `/<rota>` sem barra final nas páginas internas).
- Regulatórias / SEO: preservar `noindex, nofollow`, `sitemap.xml` vazio e `Disallow: /` em `robots.txt` nas prévias (`demo` / `prototype`).
- Acessibilidade: manter título único e descritivo por página em `<title>` para leitores de tela durante a navegação no React.
- Escopo: não configurar DNS, Cloudflare dashboard, redirecionamentos HTTP de domínio antigo nem Search Console nesta entrega.

## 5. Métricas de sucesso

| Métrica | Baseline | Alvo | Como medir |
| --- | --- | --- | --- |
| Origem canônica padrão no build público (`dist`) | `https://aceffutfutsal.com.br` | `https://aceffut.epmdevtech.com.br` em 100% das rotas, `sitemap.xml` e `robots.txt` | Inspeção de `dist/` e suíte Playwright |
| Sincronização de metadados na navegação SPA | Estática apenas no carregamento inicial | 100% das rotas públicas sincronizam `<title>`, `description` e `canonical` | Teste E2E Playwright |

## 6. Hipóteses

> ⚠️ Hipótese: O ambiente de produção aceitará sobrescrita opcional via `VITE_SITE_URL`, mantendo `https://aceffut.epmdevtech.com.br` como padrão explícito quando a variável estiver ausente.
> Como validar: Confirmar na aprovação G1/G3 e verificar o workflow `.github/workflows/deploy.yml` e `docs/DEPLOYMENT.md`.

## 7. Desconhecidos

- [x] Confirmar se `ShareButtons.tsx` deve priorizar sempre a origem canônica (`SITE_URL`) no link compartilhado ou manter `window.location.origin` no navegador com fallback para `https://aceffut.epmdevtech.com.br`. (Decisão: Opção A — priorizar `VITE_SITE_URL || 'https://aceffut.epmdevtech.com.br'`, evitando links locais/prévia).

## 8. Escopo inicial

**Dentro:**

- Definir `https://aceffut.epmdevtech.com.br` (normalizado sem barra final para prefixo de rota, resultando em `https://aceffut.epmdevtech.com.br/` na home e `https://aceffut.epmdevtech.com.br/<rota>` nas demais páginas) como origem canônica padrão em `SITE_URL` e fallback compartilhado.
- Atualizar `scripts/generate-pages.ts`, `src/features/blog/ShareButtons.tsx`, `src/app/routes.tsx` (sincronização de `<title>`, `<meta name="description">`, `<link rel="canonical">` e `robots` em 404/client-side), documentação afetada (`docs/DEPLOYMENT.md`, `knowledge/stack.md`) e testes (`tests/e2e/prerender.spec.ts` e cobertura unitária/E2E de metadados).
- Garantir coerência de `og:url`, `og:image`, `twitter:image`, JSON-LD (`SportsClub` / `NewsArticle`), `sitemap.xml` e `robots.txt` com os ativos existentes em `public/images/`.

**Fora:**

- Configuração externa de DNS, Cloudflare Workers custom domain, Search Console ou Perfil da Empresa.
- Alteração de textos editoriais de títulos/descrições ou criação de novas rotas de conteúdo.
- Decisão editorial de publicação das entregas em revisão (`REV-019` a `REV-030`).

## 9. Aprovação (G1)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-03 |
| Observações | Aprovado G1 em 2026-12-03 com Opção A para compartilhamento canônico. |
