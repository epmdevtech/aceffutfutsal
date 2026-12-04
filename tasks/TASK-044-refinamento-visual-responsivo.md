# TASK-044 — Refinamento visual e responsividade

```yaml
id: TASK-044
title: Refinamento visual e responsividade
status: done
owner: EPMDEVTECH
spec: SPEC-041
profile: default
created: 2026-12-04
updated: 2026-12-04
```

Corrigir o destaque esportivo em tablet, o destaque com capa da Home em mobile e as áreas de interação de Notícias. [SPEC-041](../specs/SPEC-041-refinamento-visual-responsivo.md)

## Definition of Ready

- [x] Discovery, design AA e SPEC aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Três pontos reproduzidos e capturados no build local.
- [x] Design system, imagens, ambiente e porta estrita disponíveis.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Medir o título esportivo em 768 px na prévia e conferir o enquadramento da foto. |
| CA-02 | Conferir posição da capa, título e resumo em 390, 768 e 1440 px. Verificar a composição em coluna a 320 px. |
| CA-03 | Medir a altura, o foco e o contraste de busca, filtros e limpeza de Notícias. |
| CA-04 | Comparar as capturas dos dois builds e rodar somente os testes direcionados aos ajustes. |

## Handoff — 2026-12-04 — TASK-044

```yaml
task: TASK-044
spec: SPEC-041
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: concluída
```

### Feito

- Ajustados o destaque esportivo, o destaque com capa da Home e os alvos de Notícias.
- Builds público e de prévia validados com quatro testes unitários e quatro casos Playwright aprovados no total. Capturas e medições locais anexadas à revisão. [REV-042](../reviews/REV-042-refinamento-visual-responsivo.md)
- G5 de design e código aprovado por Elessandro / EPMDEVTECH em 2026-12-04 para `1578e2a`. [Parecer G5](../reviews/REV-042-refinamento-visual-responsivo.md#parecer-g5)

### Decisões tomadas

- Composição fotográfica em duas colunas a partir de 360 px. Inspeção adicional a 320 px restrita ao destaque com capa. [DESIGN-038](../specs/DESIGN-038-refinamento-visual-responsivo.md)

### Riscos e decisões abertas

- O teste da capa exige o catálogo público atual e o teste de Conquistas exige a prévia com resultados elegíveis. Cada caso foi executado no build aplicável.

### Próximo passo

Aguardar a solicitação da T11.

### Arquivos tocados

- `HomeAchievements.tsx`, `HomeNews.tsx` e `BlogListPage.tsx`.
- Testes direcionados em `tests/e2e/home-editorial.spec.ts` e `tests/e2e/blog.spec.ts`.
- Registros em `specs/`, `reviews/`, `PROJECT.md`, `knowledge/stack.md` e `PROGRESSO.md` local.
