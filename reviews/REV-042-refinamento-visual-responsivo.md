# REV-042 — Refinamento visual e responsividade

```yaml
id: REV-042
task: TASK-044
spec: SPEC-041
type: [design, code]
status: approved
date: 2026-12-04
reviewer: Elessandro / EPMDEVTECH
scope: build público local e prévia prototype
commit: 1578e2a
```

[Discovery](../specs/DISC-038-refinamento-visual-responsivo.md) · [Design](../specs/DESIGN-038-refinamento-visual-responsivo.md) · [Critérios de aceite](../specs/SPEC-041-refinamento-visual-responsivo.md)

| Critério | Resultado |
| --- | --- |
| CA-01 | Na prévia a 768 px, “Campeã Sub-12” passou de duas linhas para uma. A foto manteve o enquadramento e a área de 344 × 258 px. A seção passou de 576 para 504 px. |
| CA-02 | Na Home pública a 390 px, capa, data e título aparecem juntos, com o resumo abaixo. A seção passou de 673 para 476 px. A proporção de 4:5 foi verificada entre 320 e 1440 px. A 320 px, a composição empilha. A 768 e 1440 px, a capa manteve a área de 192 × 240 px e o texto aparece ao lado. |
| CA-03 | Os oito filtros passaram de 30 para 44 px e a busca de 42 para 44 px. A ação de limpar mediu pelo menos 44 px. O teste conferiu foco visível por teclado nos dois builds. Os contrastes calculados dos textos da busca e dos controles vão de 5,40:1 a 15,92:1 nas cores atuais. |
| CA-04 | A comparação cobriu sete rotas em 390, 768 e 1440 px nos dois builds, sem rolagem horizontal nas 42 combinações. A checagem adicional a 320 px exercitou a composição da notícia. |

## Evidências locais

| Ajuste | Antes | Depois |
| --- | --- | --- |
| Conquistas na prévia, 768 px | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/previa-conquistas-768.jpg) | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/depois/previa-conquistas-768.jpg) |
| Notícia na Home pública, 390 px | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/publico-noticia-home-390.jpg) | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/depois/publico-noticia-home-390.jpg) |
| Filtros de Notícias, 390 px | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/antes/publico-noticias-filtros-390.jpg) | [Captura](../.sdd/ux-refinement-v2/evidencias/t10/depois/publico-noticias-filtros-390.jpg) |

- Playwright com dois aprovados no público e dois na prévia. Cada build teve um caso fora do catálogo aplicável. [Público](../.sdd/ux-refinement-v2/evidencias/t10/depois/publico-testes.json) · [Prévia](../.sdd/ux-refinement-v2/evidencias/t10/depois/previa-testes.json)
- Vitest com quatro aprovados em `tests/unit/home-editorial.test.tsx`. Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos alterados passaram.
- [Capturas e medições antes](../.sdd/ux-refinement-v2/evidencias/t10/antes/) · [Capturas e medições depois](../.sdd/ux-refinement-v2/evidencias/t10/depois/)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o design e o código da T10 em 2026-12-04 para o commit `1578e2a`. O aceite cobre os builds público local e de prévia da SPEC-041.
