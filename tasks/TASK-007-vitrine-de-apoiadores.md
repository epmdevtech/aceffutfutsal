# TASK-007 — Refatoração da vitrine de apoiadores

```yaml
id: TASK-007
status: done
owner: EPMDEVTECH
spec: SPEC-004
profile: default
created: 2026-11-24
```

1. Auditar o estado atual e identificar ativos e fontes das 14 referências.
2. Após aprovação de G1 a G3, aplicar a composição aprovada e ajustar o contrato de publicação, com testes de regressão.
3. Executar a matriz de QA e submeter ao G5 com os limites de disponibilidade de mídia documentados.

## Definition of Ready

- [x] Escopo e critérios verificáveis. [SPEC-004](../specs/SPEC-004-vitrine-de-apoiadores.md)
- [x] Diagnóstico, composição e referência de acessibilidade. [DISC-004](../specs/DISC-004-vitrine-de-apoiadores.md) · [DESIGN-004](../specs/DESIGN-004-vitrine-de-apoiadores.md)
- [x] Superfície clara e G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 2026-11-24.

## Handoff — 2026-11-24 — TASK-007

- **Estado** · Implementação validada na `develop`, sobre `3335a08`, com G5 aprovado para a composição demonstrada. A validação visual do inventário completo segue pendente. [REV-006](../reviews/REV-006-vitrine-de-apoiadores.md)
- **Feito** · Superfície clara, moldura, escudo, lista fluida, captação, filtro e validação de mídia, build demonstrativo com três artes originais e capturas comparativas. [Relatório](../docs/audits/SPONSORS_VISUAL_REFACTOR.md)
- **Decisões abertas** · Aprovação institucional de vínculos e artes e confirmação de grafias.
- **Próximo passo** · Acompanhar o CI e o Quality da `develop`. Receber os arquivos faltantes e validar a composição com o inventário aprovado.
- **Arquivos tocados** · Componente da home, schema de apoiadores, pipeline SSG e preparação do mural, testes Vitest e Playwright, documentação de operação e artefatos SDD.

## Encerramento de 2026-12-03

Aceite adicional da composição pública da vitrine com as três artes autorizadas pela SPEC-017. O inventário elegível da entrega é o apresentado no build público local. [Parecer G5](../reviews/REV-006-vitrine-de-apoiadores.md#aceite-de-2026-12-03).
