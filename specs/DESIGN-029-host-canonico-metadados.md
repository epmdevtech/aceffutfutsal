# DESIGN-029 — Host canônico e metadados

```yaml
id: DESIGN-029
title: Host canônico e metadados
status: approved
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-029
created: 2026-12-03
updated: 2026-12-03
approved_at: 2026-12-03
level: AA
```

---

## 1. Fluxo principal

```
Acesso direto (SSG) → HTML já traz <title>, description, canonical, OG/Twitter e JSON-LD em https://aceffut.epmdevtech.com.br
Navegação interna (React Router) → AppRoutes identifica rota ativa (página, /noticias, /noticias/:slug ou 404) → Atualiza document.title, meta[name="description"] e link[rel="canonical"]
```

## 2. Fluxos alternativos e de erro

- **Rota inexistente (`*` ou artigo não elegível):** exibe `NotFoundPage`, define `<title>` como `Página não encontrada | Aceffut`, limpa ou ajusta descrição e aplica `<meta name="robots" content="noindex, follow">` (no build público) ou mantém `noindex, nofollow` (na prévia).
- **Prévia (`prototype` / `gallery-demo` / `sponsor-demo`):** preserva `<meta name="robots" content="noindex, nofollow" />`, `sitemap.xml` vazio e `robots.txt` com `Disallow: /`.
- **Variável `VITE_SITE_URL` definida:** normaliza removendo barras finais (`/+$`) e usa essa origem em vez do padrão `https://aceffut.epmdevtech.com.br`.

## 3. Inventário de telas

| Tela | Propósito | Componentes | Tokens |
| --- | --- | --- | --- |
| Todas as rotas públicas e prévia (`/`, `/sobre`, `/formacao`, `/galeria`, `/apoiadores`, `/matriculas`, `/noticias`, `/noticias/:slug`, rotas condicionais e `404`) | Exibir metadados coerentes no HTML estático e durante navegação no React sem alteração visual | `AppRoutes`, `BlogListPage`, `BlogPostPage`, `ShareButtons`, `generate-pages.ts` | Sem novos tokens |

## 4. Estados obrigatórios

| Tela | Vazio | Carregando | Erro | Sem permissão | Sucesso |
| --- | --- | --- | --- | --- | --- |
| Metadados de rota | Descrição padrão quando omitida | N/A (síncrono no efeito de rota) | Rota desconhecida cai em `404` com `noindex` | Prévia bloqueada de indexação (`noindex, nofollow`) | `<title>`, `description` e `canonical` alinhados à rota |

## 5. Componentes

| Componente | Existente? | Ficha | Observações |
| --- | --- | --- | --- |
| `AppRoutes` | sim | `src/app/routes.tsx` | Passa a sincronizar metadados do documento conforme rota ativa |
| `ShareButtons` | sim | `src/features/blog/ShareButtons.tsx` | Usa helper/constante compartilhada com fallback `https://aceffut.epmdevtech.com.br` |
| Helper de metadados / origem | não | `src/app/site-metadata.ts` (proposto) | Centraliza origem canônica padrão e metadados de `/noticias` e `/noticias/:slug` para Vite e SSG |

## 6. Conteúdo

| Local | Texto | Observação i18n |
| --- | --- | --- |
| Origem canônica padrão | `https://aceffut.epmdevtech.com.br` | Sem barra final nas rotas internas; `/` na raiz |
| Título de `/noticias` | `Notícias e Atualizações \| Aceffut` | Unificado entre SSG e React |
| Título de `/noticias/:slug` | `<titulo do post> \| Aceffut` | Unificado entre SSG e React |
| Título de 404 | `Página não encontrada \| Aceffut` | Unificado entre SSG e React |

## 7. Responsividade

| Breakpoint | Comportamento |
| --- | --- |
| 320–1920 px | Sem impacto visual no layout existente; preserva estrutura e alvos já validados |

## 8. Acessibilidade

| Requisito | Como atende |
| --- | --- |
| Teclado | Mantém foco e skip link (`#main-content`) existentes em `AppRoutes` |
| Foco | Sem regressão no fluxo de foco ao navegar entre rotas |
| Contraste | Sem alterações de cor ou tipografia |
| Semântica | `<title>` único e descritivo atualizado a cada mudança de rota no React para anúncio coerente em leitores de tela |
| Leitor de tela | Título da página reflete a rota corrente após navegação client-side |
| Movimento reduzido | Sem novas animações |

## 9. Critérios de aceite visual

- [ ] CA-V01: Nenhuma regressão visual nas páginas públicas entre 320 px e 1920 px.
- [ ] CA-V02: `<title>`, `<meta name="description">` e `<link rel="canonical">` atualizam de forma determinística na navegação SPA entre rotas, sem duplicar tags no `<head>`.

## 10. Aprovação (G2)

| Campo | Valor |
| --- | --- |
| Aprovado por | Elessandro / EPMDEVTECH |
| Data | 2026-12-03 |
| Observações | Aprovado G2 em 2026-12-03. |
