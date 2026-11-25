# REV-016 — Quatro ajustes pontuais na ACEFF

```yaml
id: REV-016
task: TASK-017
spec: SPEC-014
type: design+code
reviewer: Elessandro / EPMDEVTECH
author: Codex
date: 2026-11-25
result: approved
```

- [x] Brasão de navegação com alfa real. O JPEG original foi preservado e os canais RGB dos pixels internos correspondem ao original. Centro vertical do brasão e texto alinhados com diferença inferior a 1 px a 320, 768 e 1440 px.
- [x] Ícone ICO com 16, 32 e 48 px, PNG de 32 px e ícone Apple opaco de 180 px com área segura. Arquivos e referências versionados. O projeto não continha manifesto.
- [x] Competições removida dos menus, do rodapé, do HTML estático e do sitemap. A rota antiga retornou 404 na prévia. Notícias carregou e o filtro Campeonatos na galeria de revisão manteve suas fotos.
- [x] Assinatura abre o domínio EPM DevTech em nova aba com proteção de contexto. A abertura foi testada com destino interceptado. Controles da faixa de créditos livres de sobreposição nos três tamanhos.
- [x] Voltar ao topo conferido na home, em Notícias e no artigo. Visibilidade após uma viewport, foco devolvido ao brasão, URL e histórico preservados. Rolagem suave com posições intermediárias medidas, comportamento imediato com movimento reduzido e ocultação no menu móvel e no modal da galeria.
- [x] 21 casos direcionados em Chromium. Capturas de cabeçalho e rodapé sem erros de console ou overflow. Builds público e de prévia, tipagem, ESLint e Prettier pertinentes verificados.
- [x] Elessandro / EPMDEVTECH aprovou o G5 e autorizou o commit da entrega local em 2026-11-25.

Capturas e dados na [TASK-017](../tasks/TASK-017-acabamentos.md).
