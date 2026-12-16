# DESIGN-044 — Sports Editorial Footer · Tactical Geometry

```yaml
id: DESIGN-044
title: Rodapé editorial com geometria tática
status: approved
owner: EPMDEVTECH
approved_at: 2026-12-16
discovery: DISC-043
level: AA
```

## Composição para G2

1. O vinho profundo ocupa a largura da página. Acabamento dourado deriva dos tokens da Hero.
2. O divisor angular e três traços de quadra em SVG decorativo ficam nas extremidades, abaixo do conteúdo.
3. O grid editorial dá espaço à identidade com escudo de 64 px, descrição e Instagram, às duas listas de navegação e ao contato com CTA de matrículas. Barlow Condensed dá destaque ao nome e aos títulos. O texto corrido usa a fonte de leitura existente.
4. Uma linha fina separa direitos autorais, crédito e o espaço para o botão de 48 px. O mesmo botão flutuante continua disponível sem cobrir informações.

Desktop com três colunas a partir de 1024 px, tablet com duas e contato na linha seguinte, mobile em pilha. No menor viewport, a navegação usa uma coluna. O alinhamento proposto usa o container compartilhado do site.

## Componentes e estados

| Elemento | Composição e comportamento |
| --- | --- |
| Identidade e contato | Escudo existente, descrição institucional, Instagram oficial, endereço do catálogo, âncora de polos e “Informações sobre matrículas”. |
| Navegação | Destinos elegíveis do catálogo. “Pilares da Aceffut” permanece acessível e “Transparência” aparece quando a rota estiver disponível. A rota ativa combina indicação visual e `aria-current`. |
| Acabamento | `--brand-deep` para o fundo, `--hero-cream` para o texto, `--hero-gold` para os acentos e `--font-display` para marca e títulos. Os SVGs decorativos ficam ocultos de tecnologias assistivas. |
| Retorno ao topo | Controle compartilhado. A faixa inferior reserva espaço para o botão de 48 px. Verificar a sobreposição enquanto a página rola. |
| Movimento | O protótipo revela os grupos na rolagem. A apresentação imediata continua sendo a regra vigente até a [decisão de escopo no G3](SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3). |

## Critérios de acessibilidade

- WCAG 2.2 AA. Texto normal com contraste de pelo menos 4,5:1 e texto grande com pelo menos 3:1. Verificar cores em repouso, ponteiro e foco.
- Ordem de Tab acompanha a leitura dos grupos. Foco visível em todos os links e no botão. Links preservam nomes e destinos no HTML sem JavaScript.
- Verificar zoom a 200%, reflow em 320 px e ausência de sobreposição com o botão. Com movimento reduzido, o conteúdo deve estar disponível imediatamente.

As capturas do [protótipo](../docs/audits/footer-editorial/README.md) mostram a direção em sete tamanhos. A captura isolada de 390 px precisa ser refeita, pois inclui o Header durante a rolagem da captura.

## Aprovação (G2)

Elessandro / EPMDEVTECH aprovou a composição visual e responsiva em 2026-12-16, após o [aceite G1](DISC-043-rodape-editorial.md#aprovação-g1). O pedido de aprovação reservou a decisão sobre Scroll Reveal ao [G3](SPEC-048-rodape-editorial.md#decisão-de-escopo-para-g3).

Na revisão da prévia, Elessandro pediu que o escudo do rodapé use o mesmo arquivo circular com transparência da navbar, `aceff-crest-v2.webp`, mantendo a escala responsiva do rodapé. O aceite visual foi condicionado a esse ajuste.
