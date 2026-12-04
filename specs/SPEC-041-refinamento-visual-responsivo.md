# SPEC-041 — Refinamento visual e responsividade

```yaml
id: SPEC-041
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-038
design: DESIGN-038
adrs: [ADR-0002]
tasks: [TASK-044]
```

Aplicar o [DESIGN-038](DESIGN-038-refinamento-visual-responsivo.md) a partir da linha de base `6a1d22d`. As correções derivam dos três achados documentados no [DISC-038](DISC-038-refinamento-visual-responsivo.md). A T10 usa o design system atual, o acervo autorizado e as condições vigentes de publicação.

| ID | Resultado verificável |
| --- | --- |
| CA-01 | O destaque de Conquistas mantém o identificador de categoria em uma linha a 768 px. A foto, os dados, os avisos e a ordem editorial permanecem disponíveis no build elegível. |
| CA-02 | A 390 px, a capa e o título aparecem lado a lado na notícia principal da Home, com proporção natural e resumo abaixo. A 320 px, permanecem legíveis em coluna. A 768 e 1440 px, a capa e o conjunto editorial continuam lado a lado. |
| CA-03 | Busca, filtros e ação de limpar têm pelo menos 44 px de altura, com espaçamento, foco e contraste adequados. A seleção de publicações permanece a vigente. |
| CA-04 | Capturas locais antes e depois documentam os três ajustes em ambos os builds quando aplicáveis. A inspeção de regressão cobre 390, 768 e 1440 px e usa 320 px para o empilhamento da notícia. |

As verificações se concentram nos elementos ajustados. A linha de base e as evidências anteriores registram as avaliações de header, footer, fotografias, marcas e retorno ao topo.

O G5 foi aprovado em 2026-12-04 para o commit `1578e2a`. [Evidências e parecer](../reviews/REV-042-refinamento-visual-responsivo.md#parecer-g5)
