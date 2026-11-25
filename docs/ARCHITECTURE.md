# Arquitetura

O site ACEFF Futsal usa React, TypeScript e Vite. A home reúne conteúdo institucional, galeria, interesse em matrícula, FAQ e localização. As rotas `/noticias` e `/noticias/:slug` são públicas. Notícias reúne as publicações sobre competições conforme a [SPEC-014](../specs/SPEC-014-acabamentos.md). A [ADR-0002](../adr/0002-stack-frontend-ssg.md) registra a decisão de arquitetura. O [DESIGN-001](../specs/DESIGN-001-site-institucional.md) detalha os fluxos.

## Build

1. `pnpm validate:content` verifica o inventário da galeria, lê o Markdown, valida o frontmatter, verifica slugs únicos e gera `src/data/posts.ts` com os posts publicados.
2. Vite compila a interface e copia a mídia de `public/`.
3. `scripts/generate-pages.ts` gera HTML por rota em `dist/`, com metadados de compartilhamento, JSON-LD, sitemap e robots.txt. As matérias incluem o texto no HTML inicial. O React monta a interface interativa no navegador.

O formulário prepara a mensagem localmente. Com `VITE_WHATSAPP_NUMBER` configurado, o responsável abre o WhatsApp para revisar e enviar. Quando o canal estiver indisponível, a seção aponta ao Instagram institucional.

## Verificação

`pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm test` verificam código e conteúdo. Após `pnpm build`, `pnpm test:e2e` executa os fluxos em cinco resoluções na porta estrita 5219.
