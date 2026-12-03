# SPEC-024 — Acervo esportivo por temporada

```yaml
id: SPEC-024
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-023
design: DESIGN-023
adrs: [ADR-0002]
tasks: [TASK-027]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-023](DESIGN-023-acervo-esportivo.md) aos três resultados do [DISC-023](DISC-023-acervo-esportivo.md). O aceite de 2026-12-03 cobre a prévia local `prototype`. Cada resultado depende de liberação editorial para entrar no build público. O roteamento e o HTML prerenderizado seguem a [SPEC-019](SPEC-019-navegacao-por-paginas.md) e a [ADR-0002](../adr/0002-stack-frontend-ssg.md).

| ID | Critério de aceite |
| --- | --- |
| CA-ACE-01 | A prévia combinada apresenta os três resultados conferidos, agrupados em 2026 e 2025, com categoria, colocação e fonte em cada registro. A navegação funciona com JavaScript desativado. |
| CA-ACE-02 | Vite e SSG usam a mesma seleção editorial. O build público inclui os registros com aceite para publicação. Com zero registros elegíveis, a rota retorna 404 e fica fora de Notícias, do sitemap e dos artefatos publicáveis. Com registros elegíveis, os destinos levam à página prerenderizada. |
| CA-ACE-03 | Em telas de 320 a 1920 px, a página conserva a ordem de leitura, a hierarquia H1–H3, o contraste AA e o foco visível, sem rolagem horizontal. Cada link à fonte identifica o documento ou a entidade. |
| CA-ACE-04 | O Playwright verifica a ordem das temporadas, as colocações, os links em Notícias e a visita direta nos dois builds. A inspeção do HTML, do JavaScript e do sitemap confirma as condições de publicação. Capturas móvel e desktop registram o layout para a revisão G5. |

## Verificação de 2026-12-03

Aceite do acervo esportivo por temporada na prévia e de sua exclusão do build público enquanto os registros estiverem em revisão. [Parecer G5](../reviews/REV-025-acervo-esportivo.md#aceite-de-2026-12-03).
