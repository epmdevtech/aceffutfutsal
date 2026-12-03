# SPEC-027 — Projetos sociais

```yaml
id: SPEC-027
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-026
design: DESIGN-026
adrs: [ADR-0002]
tasks: [TASK-030]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-026](DESIGN-026-projetos-sociais.md) aos dois registros do [DISC-026](DISC-026-projetos-sociais.md). O aceite de 2026-12-03 cobre a prévia local `prototype`.

| ID | Critério de aceite |
| --- | --- |
| CA-SOC-01 | A prévia apresenta o link em Sobre e dois registros históricos em `/projetos-sociais`, com período e fonte. Gratuidade, público e quantidade de inscritos ficam associados ao período de cada fonte. |
| CA-SOC-02 | Vite e SSG usam a mesma seleção editorial. Enquanto o conteúdo estiver em revisão, o build público retorna 404 para a rota e mantém o link e os registros fora do HTML, JavaScript e sitemap públicos. |
| CA-SOC-03 | O percurso por Sobre e a leitura da página funcionam com JavaScript desativado e por teclado. O layout respeita ordem cronológica, contraste AA, foco visível, alvos de pelo menos 44 px e ajuste de 320 a 1920 px. |
| CA-SOC-04 | O Playwright cobre acesso direto, recarga, links e isolamento nos dois builds. Capturas desktop e móvel registram a composição para G5. |

## Verificação de 2026-12-03

Aceite de Projetos sociais na prévia e da exclusão dos registros em revisão no build público. [Parecer G5](../reviews/REV-028-projetos-sociais.md#aceite-de-2026-12-03).
