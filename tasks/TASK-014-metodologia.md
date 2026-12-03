# TASK-014 — Como se aprende futsal

```yaml
id: TASK-014
status: done
spec: SPEC-011
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] G1, G2 e G3 registrados com referência e brief aprovados.
- [x] Acervo inspecionado e autorização da fotografia confirmada pelo responsável.
- [x] Implementar e validar em Playwright.
- [x] Aceite humano G5 registrado em 2026-12-03.

## Evidências

[Desktop 1440 px](/tmp/aceff-task014/metodologia-1440.png) · [Desktop 1366 px](/tmp/aceff-task014/metodologia-1366.png) · [Tablet 1024 px](/tmp/aceff-task014/metodologia-1024.png) · [Tablet 768 px](/tmp/aceff-task014/metodologia-768.png) · [Celular 390 px](/tmp/aceff-task014/metodologia-390.png) · [Celular 320 px](/tmp/aceff-task014/metodologia-320.png) · [Medições](/tmp/aceff-task014/qa.json)

## Handoff — 2026-11-25 — TASK-014

```yaml
task: TASK-014
spec: SPEC-011
from: Codex
to: Elessandro / EPMDEVTECH
state: parcial
```

### Feito

- Implementação isolada da seção e QA da prévia local pela porta 5219.
- Autorização de uso da foto nesta seção registrada na [REV-013](../reviews/REV-013-metodologia.md).

### Pendente

- Aceite humano G5 da implementação.

### Decisões e riscos

- Reuso de `treino-quadra.webp` porque a alternativa do acervo é arte promocional. A autorização confirmada cobre esta composição. O recorte vertical usa o ponto focal horizontal de 49%.

### Próximo passo

Revisar a seção na prévia e registrar o aceite na REV-013.

### Arquivos tocados

- `src/features/home/MethodologySection.tsx`, `src/features/home/methodology.css` e `tests/e2e/photo-framing.spec.ts`.
- DISC-011, DESIGN-011, SPEC-011, TASK-014, REV-013, `PROJECT.md` e `knowledge/stack.md`.

## Encerramento de 2026-12-03

Aceite da seção de Metodologia no recorte local apresentado. [Parecer G5](../reviews/REV-013-metodologia.md#aceite-de-2026-12-03).
