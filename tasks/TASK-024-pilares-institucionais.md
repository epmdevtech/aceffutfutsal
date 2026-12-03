# TASK-024 — Pilares institucionais da Aceffut

```yaml
id: TASK-024
owner: EPMDEVTECH
created: 2026-12-02
status: done
spec: SPEC-021
profile: default
```

Aplicar a hierarquia, os títulos e os textos do [DESIGN-020](../specs/DESIGN-020-pilares-institucionais.md) a `/sobre`. Reaproveitar o grid atual e validar os critérios da [SPEC-021](../specs/SPEC-021-pilares-institucionais.md) no React, no HTML estático e nos contêineres de prévia e build público.

## Handoff — 2026-12-02 — TASK-024

```yaml
task: TASK-024
spec: SPEC-021
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** títulos e textos aprovados organizados em `/sobre#pilares` no build público e na prévia. [REV-022](../reviews/REV-022-pilares-institucionais.md)
- **Pendente:** revisão G5 de design e código.
- **Decisão:** aplicar os três pilares aprovados em Sobre, com três colunas a partir de 768 px e uma em telas menores.
- **Próximo passo:** conferir a seção no Docker e registrar o parecer na REV-022.
- **Arquivos tocados:** componente Sobre, CSS, Playwright e artefatos de descoberta, design, especificação e revisão.

## Encerramento de 2026-12-03

Aceite da implementação dos pilares no recorte local apresentado. [Parecer G5](../reviews/REV-022-pilares-institucionais.md#aceite-de-2026-12-03).
