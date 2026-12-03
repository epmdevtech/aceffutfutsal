# REV-026 — Integração editorial do acervo esportivo

- [SPEC-025](../specs/SPEC-025-integracao-editorial.md)
- [TASK-028](../tasks/TASK-028-integracao-editorial.md)
- [DESIGN-024](../specs/DESIGN-024-integracao-editorial.md)
- G5 aprovado por Elessandro / EPMDEVTECH em 2026-12-03.

## Evidências de QA

- A [prévia de Notícias](http://localhost:5219/noticias) mostra as duas notas em revisão. Os três resultados em [Conquistas](http://localhost:5219/conquistas) levam às notas e cada link de volta aponta ao resultado correspondente. A matriz cobre o acesso com e sem JavaScript.
- O build público local retorna 404 para as duas notas. A inspeção dos artefatos confirmou a ausência das notas no HTML, no JavaScript e no sitemap. Os rascunhos internos ficam fora da prévia e do build público.
- A validação rejeitou exemplos com ID desconhecido e com ID repetido. Em um build isolado de teste, a nota de 2025 entrou na listagem e no sitemap somente após a liberação da nota e dos dois resultados citados. Os links foram gerados em ambas as direções.
- Os 30 casos Playwright de integração editorial, Conquistas e Notícias passaram em cada build. TypeScript, ESLint, Prettier, auditoria de design e 53 casos Vitest também passaram.
- A revisão no Chromium cobriu 320, 390, 768, 1440 e 1920 px. Os novos links tiveram alvos de pelo menos 44 px, foco visível, contraste mínimo de 11,05:1 e ausência de rolagem horizontal. A prévia também respondeu em IPv6. Capturas móvel e desktop e logs em `.sdd/evidencias/integracao-editorial/`.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite da integração editorial na prévia e da exclusão dos artigos em revisão no build público. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
