# TASK-009 — Corrigir enquadramentos fotográficos da ACEFF

```yaml
id: TASK-009
status: done
owner: EPMDEVTECH
spec: SPEC-006
profile: default
created: 2026-11-24
```

1. Mapear os ativos, usos e regiões relevantes. Capturar as nove resoluções na aplicação e comparar com os arquivos integrais.
2. Submeter a direção de arte de cada contexto a G1, G2 e G3. Após a aprovação, corrigir as superfícies identificadas.
3. Reexecutar a matriz visual, inspecionar cada foto, executar as verificações e registrar as evidências para G5.

## Definition of Ready

- [x] Escopo e critérios verificáveis. [SPEC-006](../specs/SPEC-006-enquadramento-fotografico.md)
- [x] Discovery e design submetidos. [DISC-006](../specs/DISC-006-enquadramento-fotografico.md) · [DESIGN-006](../specs/DESIGN-006-enquadramento-fotografico.md)
- [x] G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH em 2026-11-24.

## Handoff — 2026-11-24 — TASK-009

- **Estado** · Implementação local na `develop`, sobre o commit `93aaf1b`. G1 a G3 aprovados. [REV-008](../reviews/REV-008-enquadramento-fotografico.md)
- **Feito** · Inventário, correções por contexto, derivada integral do hero, 210 capturas antes e 210 depois, comparação das 12 fotos e medição controlada de desempenho. [Relatório](../docs/audits/IMAGE_FRAMING_AUDIT.md)
- **Decisões abertas** · Aceite G5, revisão das margens que já existem nos originais e confirmação do desempenho fora do ensaio local.
- **Próximo passo** · Revisar a prévia e as capturas no G5. As autorizações do catálogo público continuam registradas na TASK-008.
- **Arquivos tocados** · Componentes fotográficos da home e do blog, inventário e variantes, capa no SSG, script de derivação, testes e artefatos SDD.

## Encerramento de 2026-12-03

Aceite dos enquadramentos da entrega local que permanecem no recorte apresentado. [Parecer G5](../reviews/REV-008-enquadramento-fotografico.md#aceite-de-2026-12-03).
