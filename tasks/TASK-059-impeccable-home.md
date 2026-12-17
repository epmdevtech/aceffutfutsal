# TASK-059 — Corrigir cinco findings do Impeccable na Home

```yaml
id: TASK-059
spec: SPEC-054
status: done
owner: EPMDEVTECH
profile: default
created: 2026-12-17
```

Aplicar o [DESIGN-050](../specs/DESIGN-050-impeccable-home.md) à Hero, ao rótulo geográfico do Header e aos três textos do Footer na Home. O layout compartilhado delimita o escopo no React e no HTML pré-renderizado.

1. Corrigir o markup e o espaçamento da Hero, o tamanho do rótulo geográfico e os usos do token do Footer previstos na SPEC.
2. Verificar CA-01 a CA-04 com build, checagens de código e Playwright nos viewports definidos.
3. Medir CA-05 com Impeccable na Home da porta 5219, comparar com a linha de base e registrar o resultado para G5.

A entrega é local. Evidência inicial no [DISC-049](../specs/DISC-049-impeccable-home.md).

## Handoff — TASK-059

- **Estado.** Concluída após o aceite G5 de Elessandro / EPMDEVTECH em 17/12/2026.
- **Feito.** Os cinco findings foram corrigidos e o candidato foi validado no build público em `localhost:5219`. [REV-055](../reviews/REV-055-impeccable-home.md)
- **Decisões.** A rota inicial tem o mesmo marcador no HTML estático e no React. A tipografia do Header e o token secundário do Footer usam esse escopo.
- **Continuidade.** Candidato aceito na prévia local. [Aceite G5](../reviews/REV-055-impeccable-home.md#aceite-g5)
- **Arquivos tocados.** Layout React e SSG, Hero e seus estilos, estilos do Header e Footer, regressões da Home e registros SDD.
