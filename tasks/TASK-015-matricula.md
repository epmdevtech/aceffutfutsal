# TASK-015 — Interesse em matrícula

```yaml
id: TASK-015
status: done
spec: SPEC-012
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] G1, G2 e G3 registrados com a referência e o brief aprovados.
- [x] Implementar e validar a seção em Playwright.
- [x] Aceite humano G5 registrado em 2026-12-03.

## Evidências

[Desktop 1440 px](/tmp/aceff-task015/matricula-1440.png) · [Tablet 1024 px](/tmp/aceff-task015/matricula-1024.png) · [Tablet 768 px](/tmp/aceff-task015/matricula-768.png) · [Celular 390 px](/tmp/aceff-task015/matricula-390.png) · [Celular 320 px](/tmp/aceff-task015/matricula-320.png) · [Medições](/tmp/aceff-task015/qa.json)

## Handoff — 2026-11-25 — TASK-015

```yaml
task: TASK-015
spec: SPEC-012
from: Codex
to: Elessandro / EPMDEVTECH
state: parcial
```

### Feito

- Painel integrado local em `#matricula` com Instagram, passos e mensagem pronta. QA direcionado registrado na [REV-014](../reviews/REV-014-matricula.md).

### Pendente

- Aceite humano G5.

### Decisões e riscos

- Quando acessado a partir de Formação, o painel mantém a indicação da categoria. A cópia usa Clipboard API e seleciona a mensagem para cópia manual em caso de falha.
- A nova seção segue o canal definido na SPEC-012. As menções a WhatsApp de outras seções ficam fora deste escopo.

### Próximo passo

Revisar a prévia e registrar o aceite na REV-014.

### Arquivos tocados

- `src/features/home/EnrollmentSection.tsx`, `src/features/home/enrollment.css`, `tests/e2e/home.spec.ts` e `tests/e2e/formation.spec.ts`.
- DISC-012, DESIGN-012, SPEC-012, TASK-015, REV-014, `PROJECT.md` e `knowledge/stack.md`.

## Encerramento de 2026-12-03

Aceite da seção de interesse em matrícula e de seu contato institucional no recorte local apresentado. [Parecer G5](../reviews/REV-014-matricula.md#aceite-de-2026-12-03).
