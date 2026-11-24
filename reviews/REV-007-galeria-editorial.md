# REV-007 — ACEFF em imagens

```yaml
id: REV-007
task: TASK-008
spec: SPEC-005
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-24
result: approved
```

O diff local parte de `2c2aee5` e consolida as duas seções fotográficas. A prévia tem seis fotos na seleção editorial e 12 em `/galeria`. As autorizações por foto permanecem pendentes. [TASK-008](../tasks/TASK-008-galeria-editorial.md) · [Auditoria e capturas](../docs/audits/GALLERY_EDITORIAL_REFACTOR.md)

G4 local registra 48 testes Vitest, 86 casos Playwright em cada cenário público e três casos da prévia editorial. As capturas cobrem as oito larguras previstas.

Elessandro / EPMDEVTECH aprovou o G5 da composição demonstrada no servidor local em 2026-11-24. Autorizou o commit, o push na `develop` e a integração na `main` após os checks verdes da `develop`. A autorização institucional das fotografias e a validação do catálogo público permanecem pendentes.
