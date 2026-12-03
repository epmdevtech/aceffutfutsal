# TASK-010 — Restaurar a direção de arte da ACEFF

```yaml
id: TASK-010
status: done
spec: SPEC-007
owner: EPMDEVTECH
profile: default
created: 2026-11-24
```

Recuperar o hero e o arranjo da galeria editorial, integrar fotografias ao layout, retirar a seção redundante e reunir a galeria e as três marcas na prévia local. A implementação abrange os componentes fotográficos da home e das notícias, o inventário, os scripts de prévia e os testes associados. [SPEC-007](../specs/SPEC-007-restauracao-visual-aceff.md)

## Definition of Ready

- [x] G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 2026-11-24. [DISC-007](../specs/DISC-007-restauracao-visual-aceff.md) · [DESIGN-007](../specs/DESIGN-007-restauracao-visual-aceff.md) · [SPEC-007](../specs/SPEC-007-restauracao-visual-aceff.md)
- [x] Linha de base, acervo e artes da prévia disponíveis. [Auditoria](../docs/audits/PREMIUM_VISUAL_RESTORATION.md)
- [x] Restauração delimitada aos critérios CA-01 a CA-08, verificáveis em Chromium, testes e nos builds estáticos.

## Verificação

1. Comparar hero, fotos e galeria com as referências e a linha de base nos nove viewports da SPEC.
2. Verificar os filtros, a ampliação, foco, links de Campeonatos, ausência da seção redundante, imagens e layout.
3. Carregar os três logotipos na prévia e confirmar a filtragem de publicação no HTML, no bundle e nos arquivos do build público.
4. Executar comandos de verificação, registrar evidências na auditoria e submeter ao G5.

## Evidências e handoff

A restauração foi implementada localmente. Comparações, resultados técnicos, limitações e handoff constam da [auditoria](../docs/audits/PREMIUM_VISUAL_RESTORATION.md#handoff--2026-11-24--task-010). A análise de design e código aguarda o parecer na [REV-009](../reviews/REV-009-restauracao-visual-aceff.md).

## Encerramento de 2026-12-03

Aceite da restauração visual no recorte local apresentado. A retirada posterior de Competições e a navegação por páginas seguem as SPECs 014 e 019. [Parecer G5](../reviews/REV-009-restauracao-visual-aceff.md#aceite-de-2026-12-03).
