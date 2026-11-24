# REV-004 — Refinamento visual e de engenharia da ACEFF

```yaml
id: REV-004
task: TASK-005
spec: SPEC-002
type: design+code
reviewer: pending
author: Codex
date: 2026-11-24
result: pending
```

## Escopo para revisão

O diff local da `develop` parte de `c18880f`. O [design aprovado](../specs/DESIGN-002-refinamento-identidade-aceff.md) define a paleta bordô, a direção editorial e os ajustes localizados. O [relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md) registra os achados, as verificações e as limitações. [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md) · [SPEC-002](../specs/SPEC-002-auditoria-identidade-aceff.md)

## Evidências e pendências

- Playwright validou 71 testes em cada cenário de matrícula e verificou as quatro rotas em nove larguras. Vitest, comandos estáticos, build, Docker e dry-run do Wrangler passaram localmente.
- O Orca confirmou menu, FAQ, galeria e validação da matrícula sintética. O acervo original foi preservado e o hero recebeu uma derivada móvel.
- LCP móvel simulado de 2,98 s permanece acima da meta de 2 s. O detalhe da medição, as capturas e os limites da matriz estão no [relatório](../docs/audits/VISUAL_AND_CODE_QUALITY_AUDIT.md).

## Parecer independente G5

- [ ] Comparar as quatro rotas antes e depois, verificando ordem, fotos, contraste, legibilidade, CTAs e composição responsiva.
- [ ] Revisar veracidade do texto público, sinalização do protótipo, categorias demonstrativas e vínculos de apoiadores.
- [ ] Conferir tokens CSS, controles nativos, nomes acessíveis e separação de cores semânticas.
- [ ] Revisar o fluxo estático, os metadados, a resposta 404, os testes e o tratamento de dependências.
- [ ] Registrar decisão, revisor, data e eventuais pendências.
