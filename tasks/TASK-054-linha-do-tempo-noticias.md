# TASK-054 — Adaptar a linha do tempo à listagem de Notícias

```yaml
id: TASK-054
status: done
owner: EPMDEVTECH
spec: SPEC-050
profile: default
```

## Handoff — 2026-12-16 — TASK-054

```yaml
task: TASK-054
spec: SPEC-050
from: implementação e QA
to: EPMDEVTECH
state: concluída
```

### Feito

- G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH. Implementação e G4 registrados na [REV-051](../reviews/REV-051-linha-do-tempo-noticias.md).
- Builds público e de prévia verificados com os respectivos catálogos. O build público serve a [rota local](http://localhost:5219/noticias).

### Aceite

- Elessandro / EPMDEVTECH aprovou o candidato local no G5 em 16/12/2026 e autorizou o commit. [Evidências](../docs/audits/news-timeline/README.md)

### Decisões e riscos

- A SPEC-050 define ano editorial, grupo de revisão e grade. A [ADR-0005](../adr/0005-movimento-no-indicador-da-timeline.md) restringe Framer Motion ao avanço decorativo.
- Há uma publicação no catálogo público. O cenário com vários anos foi coberto com dados isolados em teste.

### Arquivos tocados

- [`src/components/ui/`](../src/components/ui/), [`src/features/blog/`](../src/features/blog/), [`src/main.tsx`](../src/main.tsx), manifestos de dependências e testes de Notícias.
- SPEC-050, ADR-0005, TASK-054, REV-051, documentação editorial, conhecimento da stack, `PROJECT.md` e evidências de QA.
