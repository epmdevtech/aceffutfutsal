# REV-027 — Trajetórias esportivas

- [SPEC-026](../specs/SPEC-026-trajetorias-esportivas.md)
- [TASK-029](../tasks/TASK-029-trajetorias-esportivas.md)
- [DESIGN-025](../specs/DESIGN-025-trajetorias-esportivas.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- A [prévia de Trajetórias](http://localhost:5219/atletas-revelados) tem duas etapas em lista ordenada e o aviso de exemplo fictício. O link aparece na [página Formação](http://localhost:5219/formacao) após a consulta de categorias.
- A inspeção de `dist` confirmou a ausência da rota e do conteúdo demonstrativo no HTML, JavaScript e sitemap públicos. O conteúdo vem do seletor compartilhado pelo Vite e pelo SSG.
- Os 20 casos Playwright de Trajetórias e Formação passaram em cada build. O percurso por teclado e sem JavaScript passou na prévia, e a rota respondeu 404 no build público local. TypeScript, ESLint, Prettier, auditoria de design e 53 casos Vitest também passaram.
- No Chromium, a página apresentou uma coluna em 320 e 390 px e duas em 768, 1440 e 1920 px. O contraste mínimo do texto foi 4,97:1, o link em Formação teve pelo menos 44 px e foco visível, e nenhuma largura apresentou rolagem horizontal. A prévia também respondeu via IPv6. Capturas e logs em `.sdd/evidencias/trajetorias/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da demonstração de trajetórias na prévia e de sua exclusão no build público. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
