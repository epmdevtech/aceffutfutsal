# REV-006 — Vitrine institucional de apoiadores

```yaml
id: REV-006
task: TASK-007
spec: SPEC-004
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-24
result: approved
```

A versão clara está implementada localmente sobre `3335a08`. A demonstração tem três artes oficiais para revisão. O build público exibe o escudo e a captação enquanto o inventário aguarda os vínculos e artes aprovados. [TASK-007](../tasks/TASK-007-vitrine-de-apoiadores.md) · [SPEC-004](../specs/SPEC-004-vitrine-de-apoiadores.md)

- Passaram 44 testes Vitest, 81 Playwright em cada cenário público e dois casos dedicados à demonstração. As capturas antes e depois cobrem oito larguras.
- A matriz de 14 posições 5/5/4 foi conferida com mídia sintética. A avaliação com todas as artes reais depende da ACEFF. [Inventário, evidências e critérios](../docs/audits/SPONSORS_VISUAL_REFACTOR.md)
- Prévia G5 disponibilizada em `http://localhost:5219/#patrocinadores` no modo `sponsor-demo`. Chromium confirmou HTTP 200, as três artes carregadas, o CTA por teclado e ausência de erros de página a 390 e 1366 px.
- Elessandro / EPMDEVTECH aprovou o G5 da versão demonstrada em 2026-11-24 e autorizou o commit e o push na `develop`. A validação visual com o inventário completo e a aprovação de vínculos e artes seguem pendentes.

## Aceite de 2026-12-03

Elessandro / EPMDEVTECH aprovou em conversa o escopo apresentado para a revisão do candidato local 1.0.0. Aceite adicional da composição pública da vitrine com as três artes autorizadas pela SPEC-017. O inventário elegível da entrega é o apresentado no build público local. [Registro do lote](../.sdd/28-pareceres-candidato-publico.md) · [QA integrado](REV-033-regressao-integrada.md)
