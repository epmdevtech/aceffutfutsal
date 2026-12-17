# DESIGN-046 — Linha do tempo editorial de Notícias

```yaml
id: DESIGN-046
status: approved
approved_at: 2026-12-16
discovery: DISC-045
owner: EPMDEVTECH
```

O cabeçalho editorial e os filtros da página dão acesso a uma sequência por período. Em desktop, uma linha discreta com marcadores separa o ano dos cards. Em tablet e mobile, o ano antecede seu grupo para preservar a largura da capa 16:9. Os marcadores usam bordô e dourado. A página mantém o fundo claro, Barlow Condensed e a hierarquia atual de títulos.

O ano é um heading de seção. Cada card tem seu título em nível subordinado, um único link e seus metadados reais. Na prévia, “Em revisão editorial” reúne as duas notas depois dos grupos publicados, com a ordem relativa do catálogo preservada. O catálogo com apenas uma matéria ocupa uma célula. A pesquisa sem resultados mantém a ação de limpar filtros.

A linha avança com a rolagem como decoração. Os períodos, fotografias e links já estão disponíveis no HTML inicial. Validar WCAG 2.2 AA, foco visível, ordem de leitura, reduced motion, reflow a 320 px e zoom de 200%.

## Estudo visual para G2

| Modo | Evidência |
| --- | --- |
| Público, celular a 390 px | [Ano acima do card](../docs/audits/news-timeline/design-review/public-390x844.png) |
| Público, desktop a 1440 px | [Ano ao lado do card](../docs/audits/news-timeline/design-review/public-1440x900.png) |
| Prévia, tablet a 768 px | [Ano e grupo de revisão](../docs/audits/news-timeline/design-review/prototype-768x1024.png) |
| Prévia, desktop a 1440 px | [Ano e grupo de revisão](../docs/audits/news-timeline/design-review/prototype-1440x900.png) |

O [estudo no localhost](http://localhost:5219/__revisao/noticias-timeline/) mostra o catálogo público. A composição foi conferida em 320, 390, 768 e 1440 px sem overflow. Os filtros são ilustrativos. O avanço da linha será validado na implementação.

**G2 submetido em 16/12/2026** após a aprovação do [DISC-045](DISC-045-linha-do-tempo-noticias.md#aprovação).

## Aprovação (G2)

Elessandro / EPMDEVTECH aprovou em 16/12/2026 o estudo de composição por períodos, com grupo separado para as notas em revisão. A integração da linha animada segue para o [G3](SPEC-050-linha-do-tempo-noticias.md#submissão-ao-g3).
