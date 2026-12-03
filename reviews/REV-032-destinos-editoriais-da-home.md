# REV-032 — Destinos editoriais da Home

- [DISC-030](../specs/DISC-030-destinos-editoriais-da-home.md)
- [DESIGN-030](../specs/DESIGN-030-destinos-editoriais-da-home.md)
- [SPEC-031](../specs/SPEC-031-destinos-editoriais-da-home.md)
- [TASK-034](../tasks/TASK-034-destinos-editoriais-da-home.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- `pnpm validate:content`, `pnpm audit:design`, `pnpm lint`, `pnpm format:check`, `pnpm typecheck` e `pnpm test` passaram. O Vitest aprovou 62 testes, incluindo catálogo vazio, somente acervo e notícia em revisão sem data.
- `pnpm build` gerou oito páginas estáticas e oito URLs no sitemap. A Home oferece acesso à matéria publicada e à listagem de Notícias. `pnpm build:prototype` gerou quinze páginas, sitemap vazio e bloqueio de rastreamento. O destaque em revisão e o atalho para Conquistas têm destinos no HTML da prévia.
- O Playwright aprovou 115 casos em cada build nas suítes de Home, SSR/SSG, integração editorial e Conquistas. A verificação incluiu retorno no histórico React, ordem de Tab, foco visível, destinos HTTP e abertura dos links com JavaScript desativado. [Relatório do build público](../.sdd/evidencias/home-editorial/publico/relatorio/index.html) · [Relatório da prévia](../.sdd/evidencias/home-editorial/prototype/relatorio/index.html)
- A inspeção em Chromium cobriu 320, 375, 390, 768, 1366 e 1920 px nos dois builds. O menor contraste do bloco foi 5,4:1, a menor altura de link foi 44 px e nenhum dos tamanhos apresentou rolagem horizontal.
- Capturas do build público em [390 px](../.sdd/evidencias/home-editorial/publico/home-390.png) e [1366 px](../.sdd/evidencias/home-editorial/publico/home-1366.png). Capturas da prévia em [390 px](../.sdd/evidencias/home-editorial/prototype/home-390.png) e [1366 px](../.sdd/evidencias/home-editorial/prototype/home-1366.png). As medições e os relatórios ficam em `.sdd/evidencias/home-editorial/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite dos destinos editoriais da Home e das condições de visibilidade nos dois builds locais. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
