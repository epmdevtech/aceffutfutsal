# REV-028 — Projetos sociais

- [SPEC-027](../specs/SPEC-027-projetos-sociais.md)
- [TASK-030](../tasks/TASK-030-projetos-sociais.md)
- [DESIGN-026](../specs/DESIGN-026-projetos-sociais.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- A [prévia de Projetos sociais](http://localhost:5219/projetos-sociais) apresenta o aviso editorial e os registros de 2023 e 2024, com acesso pela [página Sobre](http://localhost:5219/sobre). Os períodos acompanham o contexto e as fontes.
- O comunicado original da Prati-Donaduzzi retornou HTTP 404 no Chromium. O registro da data de lançamento permanece no DISC-026. O link da prévia leva ao relato de outubro publicado pela Gazeta de Toledo, que retornou HTTP 200 e confirma as atividades gratuitas nos dois bairros. A fonte de junho de 2024 também retornou HTTP 200.
- O build público isolado com aceite editorial simulado gerou a rota, o link em Sobre e a entrada no sitemap. Os registros reais da entrega continuam em revisão.
- A inspeção dos artefatos finais confirmou a ausência da rota, do link e do conteúdo em revisão no HTML, JavaScript e sitemap públicos.
- Os 25 casos Playwright de Projetos sociais e Sobre passaram em cada build. A rota respondeu 404 no build público local. TypeScript, ESLint, Prettier, auditoria de design e 53 casos Vitest também passaram.
- O Chromium confirmou a ordem cronológica, os alvos de 44 px, o foco visível e o contraste mínimo de 4,97:1 em 320, 390, 768, 1440 e 1920 px. O layout ficou sem rolagem horizontal e a rota respondeu em `localhost` e IPv6. Capturas e logs em `.sdd/evidencias/projetos-sociais/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite de Projetos sociais na prévia e da exclusão dos registros em revisão no build público. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
