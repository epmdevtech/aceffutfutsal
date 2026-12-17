# TASK-060 — Manter fotos e marcas visíveis na entrada da Home

```yaml
id: TASK-060
spec: SPEC-055
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
```

Implementar o [DESIGN-051](../specs/DESIGN-051-visibilidade-imagens-home.md) nos papéis previstos na Home, usando o controlador e a folha de estilos de Scroll Reveal existentes.

1. Aplicar a entrada por escala às fotos secundárias e aos logotipos da Home.
2. Verificar CA-01 a CA-03 em build público e Playwright, incluindo os fallbacks e o isolamento de rotas.
3. Reexecutar o Impeccable só na Home em 5219 e registrar CA-04 para o G5.

Linha de base no [DISC-050](../specs/DISC-050-visibilidade-imagens-home.md).

## Handoff — TASK-060

- **Estado.** Concluída após o aceite G5 de Elessandro / EPMDEVTECH em 17/12/2026.
- **Feito.** As imagens mantêm opacidade integral durante a entrada. Build e regressões passaram. Impeccable confirmou zero ocorrências `buried-raster` na Home. [REV-056](../reviews/REV-056-visibilidade-imagens-home.md)
- **Decisão.** O efeito sem opacidade usa o controlador compartilhado e fica restrito aos papéis definidos para as fotos e marcas da Home.
- **Continuidade.** Entrega aprovada para commit local na `develop`. Os findings das outras rotas seguem como resultado da auditoria. [Aceite G5](../reviews/REV-056-visibilidade-imagens-home.md#aceite-g5)
- **Arquivos tocados.** Galeria e Apoiadores da Home, controlador e CSS de Scroll Reveal, regressão Playwright e registros SDD.
