# DESIGN-045 — Aceffut Sports Editorial News Grid

```yaml
id: DESIGN-045
title: Aceffut Sports Editorial News Grid
status: approved
owner: EPMDEVTECH
discovery: DISC-044
accessibility: WCAG 2.2 AA
approved_at: 2026-12-16
```

## Composição proposta

1. Usar a largura institucional de até `77.5rem` e as mesmas margens do Header e do Footer.
2. Alinhar à esquerda o H1 “Notícias” em Barlow Condensed bordô e a frase “Acompanhe as competições, conquistas e acontecimentos da Aceffut.”. Usar um divisor fino dourado com um recorte angular discreto, decorativo para leitores de tela.
3. Reunir busca e categoria em uma faixa compacta. A proposta usa o campo de busca e um seletor nativo rotulado com as categorias existentes. Manter a contagem anunciada e a ação de limpar quando houver filtro. O link de Conquistas aparece somente quando elegível.
4. Usar cards abertos com capa 16:9, data e categoria, título em Barlow Condensed e descrição real. Um link por card, com o título completo como nome acessível. Evitar replicar assinatura e tempo de leitura na listagem, mantendo os registros da página individual.
5. Preservar Aceffut na mídia abaixo do catálogo e o Footer global.

## Grid, capas e interação

| Largura | Comportamento proposto |
| --- | --- |
| Abaixo de 768 px | Uma coluna. Busca e seletor empilham onde faltar espaço. H1 de 34–42 px. |
| 768–1023 px | Duas colunas. H1 de 42–52 px. |
| A partir de 1024 px | Três colunas e H1 de 52–64 px. Uma ou duas matérias ocupam apenas suas células. |

A fotografia ocupa uma área reservada em 16:9. Para a capa pública vertical, o estudo propõe um ponto focal de `50% 46%`, com o treinador e os atletas em quadro. Essa posição é específica da foto. As notas em revisão que usam o escudo exibem a marca com `contain` em superfície neutra. O estado de capa indisponível mantém a área reservada e usa o fallback institucional local quando resolvido pelo build.

Em dispositivos com mouse e hover, a foto amplia dentro da moldura em cerca de `1.04`, com transição de aproximadamente 450 ms. O foco visível destaca o link inteiro. O zoom da imagem deixa de ocorrer com movimento reduzido. O cabeçalho editorial, os títulos, as capas e os links ficam disponíveis desde a primeira pintura. A entrada por rolagem segue a SPEC-046 para Imprensa e resumos secundários elegíveis.

## Estados e acessibilidade

- O catálogo vazio usa a mensagem “As próximas notícias da Aceffut serão publicadas aqui.”. Uma busca sem resultados mantém contexto e ação de limpar.
- Cada matéria publicada usa `<time datetime>` com a data em português e o dia original do frontmatter. Notas em revisão mantêm o aviso editorial e só exibem uma data de publicação quando aplicável ao contrato editorial.
- Um H1, títulos de nível coerente, `article`, alt real e controles rotulados. Texto normal com contraste mínimo de 4,5:1. Teclado, foco visível, alvos mínimos de 44 px nos controles, zoom a 200% e reflow a 320 px.
- Sem JavaScript, o leitor recebe as capas, datas elegíveis, resumos e links estáticos. Busca e seletor usam a interação React existente.

## Estudo visual para G2

As capturas usam os dois catálogos reais em uma sessão temporária do Chromium. O estudo apresenta a hierarquia, as colunas, o recorte e os controles propostos. A implementação funcional da listagem depende do G3.

| Situação | Captura |
| --- | --- |
| Público, uma matéria em 320 × 568 | [Mobile pequeno](../docs/audits/news-editorial/design-review/public-320x568.png) |
| Público, uma matéria em 390 × 844 | [Mobile](../docs/audits/news-editorial/design-review/public-390x844.png) |
| Prévia, três matérias em duas colunas a 768 × 1024 | [Tablet](../docs/audits/news-editorial/design-review/prototype-768x1024.png) |
| Prévia, três matérias em três colunas a 1440 × 900 | [Desktop](../docs/audits/news-editorial/design-review/prototype-1440x900.png) |
| Público, uma matéria em uma célula da grade a 1440 × 900 | [Desktop público](../docs/audits/news-editorial/design-review/public-1440x900.png) |

**G2 submetido em 16/12/2026**, após o aceite do [discovery](DISC-044-grade-editorial-noticias.md#aprovação-g1).

O [estudo público no localhost](http://localhost:5219/noticias) usa a matéria publicada e os controles ilustrativos. A prévia local está marcada com `noindex, nofollow`. A verificação no Chromium confirmou a abertura pelo menu Notícias e pela URL direta, com a capa carregada. A amostra do estudo apresentou uma coluna em 390 px, duas em 768 px e três em 1440 px, sem overflow horizontal.

## Aprovação (G2)

Elessandro / EPMDEVTECH aprovou a composição do estudo local em 16/12/2026 e solicitou o avanço ao próximo gate.
