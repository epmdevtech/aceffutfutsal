# SPEC-037 — Notícias, galeria e apoiadores na Home

```yaml
id: SPEC-037
owner: EPMDEVTECH
created: 2026-12-04
status: verified
approved_at: 2026-12-04
approvers: [Elessandro / EPMDEVTECH]
discovery: DISC-034
design: DESIGN-034
adrs: [ADR-0002]
```

Aplicar o [DESIGN-034](DESIGN-034-noticias-galeria-apoiadores-home.md) ao build público e à prévia `prototype`. Complementar a composição editorial da [SPEC-031](SPEC-031-destinos-editoriais-da-home.md) e preservar o acervo, as autorizações e os destinos definidos nas [SPEC-004](SPEC-004-vitrine-de-apoiadores.md), [SPEC-005](SPEC-005-galeria-editorial.md), [SPEC-015](SPEC-015-galeria-completa.md), [SPEC-017](SPEC-017-publicacao-conteudo.md) e [SPEC-019](SPEC-019-navegacao-por-paginas.md).

| Critério | Resultado verificável |
| --- | --- |
| CA-01 | A Home mostra as três primeiras notícias elegíveis, no máximo, na ordem do catálogo. Com os dados atuais, mostra uma no público e três na prévia. Uma publicação recebe composição própria, sem espaços reservados. A Home omite o bloco com zero publicações. Cada título leva ao artigo e a seção oferece `/noticias`. |
| CA-02 | O atalho “Aceffut na mídia” leva a uma seção da listagem editorial existente. A seção mostra uma referência à reportagem da Gazeta de Toledo, com veículo, data e acesso à fonte. O HTML inicial e o React oferecem o mesmo destino. |
| CA-03 | “Aceffut em imagens” usa uma composição única com até seis fotos do acervo selecionado pelo build. As imagens carregam variantes existentes, preservam os rostos e abrem a foto inteira em ampliação quando o JavaScript estiver disponível. O acesso a `/galeria` depende de acervo completo elegível. |
| CA-04 | Os dois builds mostram na Home somente as marcas confirmadas, com arte existente e aprovada, sem deformação. Com o catálogo atual são Vertys, Primato e Omegasat. O link contextual abre `/apoiadores`. Com zero marcas elegíveis, o bloco é omitido. |
| CA-05 | Validar desktop e mobile entre 320 e 1920 px, imagens, foco, teclado, contraste, links e paridade entre React e SSG. Navegação temática, Hero, apresentação institucional e blocos da T05 mantêm comportamento. |

Elessandro / EPMDEVTECH aprovou o discovery, o design e a SPEC em 2026-12-04. A implementação está vinculada à [TASK-040](../tasks/TASK-040-noticias-galeria-apoiadores-home.md).

O G5 foi aprovado em 2026-12-04 para o commit `710cb6f`. [Evidências e parecer](../reviews/REV-038-noticias-galeria-apoiadores-home.md#parecer-g5)
