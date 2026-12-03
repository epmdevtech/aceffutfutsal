# TASK-025 — Indicadores institucionais da Aceffut

```yaml
id: TASK-025
owner: EPMDEVTECH
created: 2026-12-02
status: done
spec: SPEC-022
profile: default
```

Compor `/sobre#indicadores` conforme o [DESIGN-021](../specs/DESIGN-021-indicadores-institucionais.md). Aplicar ao Vite e ao SSG a mesma seleção editorial. Conferir o build público e a prévia pelos critérios da [SPEC-022](../specs/SPEC-022-indicadores-institucionais.md).

## Handoff — 2026-12-02 — TASK-025

```yaml
task: TASK-025
spec: SPEC-022
from: implementação
to: revisão independente
state: parcial
```

- **Feito:** seção disponível na prévia local com valores, escopos, datas e links para as fontes. A evidência do isolamento editorial está na [REV-023](../reviews/REV-023-indicadores-institucionais.md).
- **Pendente:** revisão G5 e eventual liberação editorial para o build público.
- **Decisão:** interpretar o aceite como autorização da prévia local. Os dois registros permanecem em `review`.
- **Risco:** as duas medidas têm populações e períodos distintos. A unidade e o escopo acompanham cada valor.
- **Próximo passo:** conferir `http://localhost:5219/sobre#indicadores` e registrar o parecer na REV-023.
- **Arquivos tocados:** catálogo de indicadores, página Sobre, estilos, seleção Vite/SSG, Playwright e artefatos SDD.

## Encerramento de 2026-12-03

Aceite da implementação local nos dois modos. Os indicadores em revisão permanecem restritos à prévia. [Parecer G5](../reviews/REV-023-indicadores-institucionais.md#aceite-de-2026-12-03).
