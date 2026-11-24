# TASK-006 — Mural de apoiadores e patrocinadores

```yaml
id: TASK-006
status: done
owner: EPMDEVTECH
spec: SPEC-003
profile: default
created: 2026-11-24
updated: 2026-11-24
```

## Trabalho

1. Revisar o inventário legado e os ativos aprovados. Conservar dados internos sem expor vínculos pendentes.
2. Implementar o mural e o CTA na seção existente, com estados real, vazio, demonstração local e fallback.
3. Verificar produção e demonstração em Vitest, Playwright e build. Comparar seis capturas, registrar QA e submeter ao G5.

## Definition of Ready

- [x] Escopo e critérios verificáveis na [SPEC-003](../specs/SPEC-003-mural-apoiadores.md).
- [x] [Discovery](../specs/DISC-003-mural-apoiadores.md), [design](../specs/DESIGN-003-mural-apoiadores.md) e [inventário](../docs/audits/SPONSOR_LOGO_WALL.md) preparados.
- [x] A ausência de marcas aprovadas tem caminho implementável com captação em produção e demonstração local tipográfica.
- [x] Elessandro / EPMDEVTECH aprovou G1, G2 e G3 em 2026-11-24.

## Handoff — 2026-11-24 — TASK-006

- **Estado** · Concluída, com implementação e QA local na `develop` e G5 aprovado. [REV-005](../reviews/REV-005-mural-apoiadores.md)
- **Feito** · Inventário de 14 referências preservado, publicação filtrada no build, mural e CTA implementados, testes e capturas registrados. [Relatório](../docs/audits/SPONSOR_LOGO_WALL.md)
- **Decisões tomadas** · Usar uma grade de peso visual equivalente, fallback tipográfico e demonstração local isolada. [SPEC-003](../specs/SPEC-003-mural-apoiadores.md)
- **Riscos e pendências** · Arquivos e destinos reais dependem da validação da ACEFF.
- **Próximo passo** · Acompanhar o CI e o Quality da `develop` para o commit da tarefa. Usar o fluxo documentado quando houver marcas autorizadas. [Operação](../docs/DEPLOYMENT.md)
- **Arquivos tocados** · Seção da home, inventário e schema, scripts de publicação e SSG, Vite, testes, workflow Quality e documentação SDD e de operação.
