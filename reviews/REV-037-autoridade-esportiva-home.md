# REV-037 — Conquistas e impacto social na Home

```yaml
id: REV-037
task: TASK-039
spec: SPEC-036
type: [design, code]
status: approved
date: 2026-12-04
reviewer: Elessandro / EPMDEVTECH
scope: prévia local
commit: 66ee24e
```

| Critério | Evidência |
| --- | --- |
| CA-01 | A prévia destaca o título estadual Sub-12 de 2025 e lista o terceiro lugar Sub-10 de 2026 e o vice Sub-13 de 2025. O link abre Conquistas por teclado, com JavaScript desativado. Notícias entrega o destaque do catálogo. |
| CA-02 | A prévia mostra o período de 2023–2024 e identifica o dado de inscritos como registro de junho de 2024. O link abre a página histórica de Projetos sociais. |
| CA-03 | Playwright conferiu a omissão dos dois blocos e dos links na Home pública, a disponibilidade das rotas e a seleção no React e no HTML estático. |
| CA-04 | Os dois builds passaram na verificação de ausência do link de Trajetórias e do exemplo fictício no conteúdo principal da Home. |
| CA-05 | A foto real do acervo manteve os dois atletas no quadro em 390 e 1366 px. O Chromium decodificou a foto em 320 e 1920 px sem rolagem horizontal. Os links foram acionados por teclado, com foco visível e 44 px de altura. O menor contraste entre os textos medidos foi 4,97:1. |

- Playwright no Docker com a porta 5219 isolada. 22 casos no build público e 22 na prévia em 390 e 1366 px, nas suítes de Home editorial, Conquistas, Trajetórias e Projetos sociais.
- Três casos unitários de Home editorial passaram. Validação de conteúdo, builds Vite + SSG, TypeScript, ESLint e Prettier dos arquivos de código alterados passaram.
- Capturas da prévia. [Conquistas mobile](../.sdd/ux-refinement-v2/evidencias/t05-conquistas-mobile.jpg) · [Conquistas desktop](../.sdd/ux-refinement-v2/evidencias/t05-conquistas-desktop.jpg) · [Projetos sociais mobile](../.sdd/ux-refinement-v2/evidencias/t05-projetos-sociais-mobile.jpg) · [Projetos sociais desktop](../.sdd/ux-refinement-v2/evidencias/t05-projetos-sociais-desktop.jpg)

## Parecer G5

Elessandro / EPMDEVTECH aprovou o design e o código da prévia local em 2026-12-04, com base nas evidências da REV-037 para `66ee24e`. O aceite cobre o recorte de prévia definido pela SPEC-036.
