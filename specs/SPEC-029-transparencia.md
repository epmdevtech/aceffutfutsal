# SPEC-029 — Transparência

```yaml
id: SPEC-029
owner: EPMDEVTECH
created: 2026-12-03
status: verified
discovery: DISC-028
design: DESIGN-028
adrs: [ADR-0002]
tasks: [TASK-032]
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-03
```

Aplicar o [DESIGN-028](DESIGN-028-transparencia.md) aos registros do [DISC-028](DISC-028-transparencia.md). O aceite de 2026-12-03 cobre a prévia local `prototype`.

| ID | Critério de aceite |
| --- | --- |
| CA-TRP-01 | A prévia entrega `/transparencia` com os três registros, tipo, ano e links para os emissores. A página identifica as duas leis e o comunicado com seus papéis próprios. |
| CA-TRP-02 | Vite e SSG usam a mesma seleção editorial e ativam a rota e o atalho em Sobre quando houver conteúdo elegível. Enquanto os três registros estiverem em revisão, o build público retorna 404 e omite o atalho, as referências da página e a entrada no sitemap. |
| CA-TRP-03 | A navegação de Sobre aos links oficiais funciona por teclado e com JavaScript desativado. A interface tem contraste AA, foco visível, alvos de pelo menos 44 px e leitura sem rolagem horizontal de 320 a 1920 px. |
| CA-TRP-04 | O Playwright cobre os dois builds, o acesso direto, a recarga e os links oficiais. A QA verifica a resposta dos destinos, o contraste e as capturas móvel e desktop para G5. |

## Verificação de 2026-12-03

Aceite das referências de Transparência na prévia e de sua exclusão no build público enquanto estiverem em revisão. [Parecer G5](../reviews/REV-030-transparencia.md#aceite-de-2026-12-03).
