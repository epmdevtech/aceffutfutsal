# TASK-016 — Onde fica a ACEFF

```yaml
id: TASK-016
status: done
spec: SPEC-013
owner: EPMDEVTECH
profile: default
created: 2026-11-25
```

- [x] G1, G2 e G3 registrados com a referência e o brief aprovados.
- [x] Verificar as posições de ambos os polos.
- [x] Implementar e validar a seção em Playwright.
- [x] Aceite humano G5 registrado em 2026-12-03.

## Evidências

[Desktop 1440 px](/tmp/aceff-task016/localizacao-1440.png) · [Tablet 1024 px](/tmp/aceff-task016/localizacao-1024.png) · [Tablet 768 px](/tmp/aceff-task016/localizacao-768.png) · [Celular 390 px](/tmp/aceff-task016/localizacao-390.png) · [Celular 320 px](/tmp/aceff-task016/localizacao-320.png) · [Medições](/tmp/aceff-task016/qa.json)

## Handoff — 2026-11-25 — TASK-016

```yaml
task: TASK-016
spec: SPEC-013
from: Codex
to: Elessandro / EPMDEVTECH
state: parcial
```

### Feito

- Dois polos integrados ao mapa, rotas por identificador e cópia de endereço. Prévia atualizada na porta 5219. Evidências na [REV-015](../reviews/REV-015-localizacao.md).

### Pendente

- Aceite humano G5.

### Decisões e riscos

- O mapa usa coordenadas dos resultados identificados, atribuição visível e mosaicos solicitados sob demanda. O serviço cartográfico funciona em regime de melhor esforço. [ADR-0003](../adr/0003-mapa-dos-polos.md)
- O resultado genérico do endereço principal no iframe anterior apontava para outro trecho da avenida. A rota agora usa também o identificador da Academia AER Sadia com o endereço e CEP do brief.

### Próximo passo

Revisar a prévia e registrar o aceite na REV-015.

### Arquivos tocados

- `src/data/location.ts`, `src/features/home/LocationSection.tsx`, `src/features/home/LocationMap.tsx`, `src/features/home/location.css` e `tests/e2e/home.spec.ts`.
- DISC-013, DESIGN-013, SPEC-013, TASK-016, REV-015, ADR-0003, `PROJECT.md` e `knowledge/stack.md`.

## Encerramento de 2026-12-03

Aceite da implementação de polos, mapa e ações de localização no recorte local apresentado. [Parecer G5](../reviews/REV-015-localizacao.md#aceite-de-2026-12-03).
