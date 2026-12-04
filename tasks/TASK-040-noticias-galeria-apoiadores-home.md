# TASK-040 — Notícias, galeria e apoiadores na Home

```yaml
id: TASK-040
title: Notícias, galeria e apoiadores na Home
status: in-progress
owner: EPMDEVTECH
spec: SPEC-037
profile: default
created: 2026-12-04
updated: 2026-12-04
```

Restaurar a composição editorial, fotográfica e institucional da Home de acordo com a [SPEC-037](../specs/SPEC-037-noticias-galeria-apoiadores-home.md). A reportagem externa integra a listagem de Notícias.

## Definition of Ready

- [x] G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 2026-12-04.
- [x] Escopo com critérios verificáveis, design AA e catálogos existentes.
- [x] Build público e prévia disponíveis para testar conteúdo, layout, links e teclado na porta registrada.

## Plano de verificação

| Critério | Verificação |
| --- | --- |
| CA-01 | Conferir quantidade, ordem, datas, avisos e links das notícias em cada build. Exercitar catálogo vazio e limite de três. |
| CA-02 | Conferir a âncora e a mesma referência de imprensa no React e no HTML estático. |
| CA-03 | Conferir as derivadas, os enquadramentos, a ampliação por teclado e o link para o acervo completo. |
| CA-04 | Conferir as marcas confirmadas, a omissão com catálogo vazio, a proporção das artes e o destino institucional. |
| CA-05 | Verificar responsividade de 320 a 1920 px, foco, contraste e navegação sem JavaScript. Exercitar as regressões direcionadas da Home e das páginas temáticas. |

## Handoff — 2026-12-04 — TASK-040

```yaml
task: TASK-040
spec: SPEC-037
from: engenharia e design
to: Elessandro / EPMDEVTECH
state: parcial
```

| Item | Registro |
| --- | --- |
| Feito | Notícias, galeria e apoiadores implementados na Home. A referência de imprensa integra `/noticias`. QA registrado na [REV-038](../reviews/REV-038-noticias-galeria-apoiadores-home.md). |
| Decisões | Com uma notícia, o destaque usa a largura disponível. Na galeria, fotos elegíveis do acervo completo substituem as que já aparecem na Home. A ampliação usa o arquivo original. |
| Pendente | Parecer G5 de design e código. |
| Risco e decisões abertas | As duas notícias em revisão seguem o fluxo editorial de publicação. |
| Próximo passo | Registrar o parecer G5 da T06. |
| Arquivos tocados | Home, News, Galeria e Apoiadores, listagem editorial e SSG, inventário e fonte de imprensa, testes direcionados e documentação da entrega. |
