# REV-012 — Sobre a ACEFF e idealizadores

```yaml
id: REV-012
task: TASK-013
spec: SPEC-010
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-25
result: approved
```

- [x] A composição de 1440 px foi comparada à referência. O bloco começou em y=351 px nos dois casos e ficou com 1240 × 605 px, ante 1240 × 600 px na imagem. As fotografias inferiores começaram em y=1263 px, ante y=1260 px na imagem.
- [x] Desktop, tablet e celular conferidos. A partir de 768 px, retrato e painel ficam lado a lado. Abaixo disso, as colunas são empilhadas.
- [x] Três fotos do acervo atual reutilizadas com os originais preservados. Cabeças, troféu e a área do grupo foram conferidos nos recortes.
- [x] Build, tipagem, lint e formatação dos arquivos pertinentes passaram. Cinco capturas em Chromium sem erro de console, falha de imagem ou overflow. A checagem axe restrita a `#sobre` retornou zero violações nas cinco capturas.
- [x] Caso Playwright de enquadramento passou em nove larguras (320 a 1920 px), com as regiões de interesse das três fotos dentro dos respectivos quadros.
- [ ] Confirmação da ACEFF sobre os direitos de publicação das três fotos desta composição.
- [x] Elessandro / EPMDEVTECH aprovou o G5 da entrega integrada no commit `b374c59`.

As capturas e os dados de QA estão registrados na [TASK-013](../tasks/TASK-013-sobre-aceff.md).
