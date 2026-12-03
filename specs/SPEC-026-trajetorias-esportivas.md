# SPEC-026 — Trajetórias esportivas

```yaml
id: SPEC-026
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-025
design: DESIGN-025
adrs: [ADR-0002]
tasks: [TASK-029]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Implementar o [DESIGN-025](DESIGN-025-trajetorias-esportivas.md) na prévia `prototype`, conforme o aceite de 2026-12-03. A demonstração usa o exemplo textual do [DISC-025](DISC-025-trajetorias-esportivas.md).

| ID | Critério de aceite |
| --- | --- |
| CA-TRA-01 | A prévia combinada mostra o link em Formação e entrega a página com aviso de exemplo fictício e as duas etapas anônimas. Visita direta, recarga e navegação por teclado funcionam com JavaScript desativado. |
| CA-TRA-02 | React e SSG aplicam a mesma elegibilidade. O build público retorna 404 para a rota e deixa a demonstração fora de Formação, do HTML, do JavaScript e do sitemap públicos. |
| CA-TRA-03 | O layout mantém a hierarquia H1–H3, a ordem das etapas, o alvo de pelo menos 44 px e o contraste AA. As etapas ficam legíveis de 320 a 1920 px, sem rolagem horizontal. |
| CA-TRA-04 | O Playwright cobre a navegação por Formação, a visita sem JavaScript e o isolamento nos dois builds. Capturas móvel e desktop registram a página para G5. |

## Verificação de 2026-12-03

Aceite da demonstração de trajetórias na prévia e de sua exclusão no build público. [Parecer G5](../reviews/REV-027-trajetorias-esportivas.md#aceite-de-2026-12-03).
