# DESIGN-050 — Ajustes de legibilidade na Home

| Campo | Registro |
| --- | --- |
| Estado | G2 aprovado |
| Discovery | [DISC-049](DISC-049-impeccable-home.md) |
| Acessibilidade | WCAG 2.2 AA |

| Área | Design proposto |
| --- | --- |
| Hero | Remover o eyebrow e fazer do H1 o primeiro texto do painel. Usar o espaçamento interno do painel como respiro superior, retirando a margem que separava o título do eyebrow. Manter as três linhas “Do primeiro” / “drible à alta” / “competição.”, com espaços reais no texto semântico. Preservar o enquadramento, a descrição, o CTA e a geometria dourada. |
| Header | Usar a escala de 12 px e 14 px da tipografia atual. Adotar 14 px no desktop normal a partir do breakpoint de navegação de 1280 px e 12 px no desktop compacto, no tablet e no celular. Reduzir o espaçamento entre letras o suficiente para acomodar a marca nos menores tamanhos, preservando a leitura, o escudo e os controles. |
| Footer | Reutilizar o creme institucional `#F2EFEC` em um token semântico para os três textos, sobre o bordô existente `#420609`. A hierarquia secundária continua no tamanho e no peso de cada texto. O link EPM DevTech mantém seu tratamento dourado. As regras atuam sobre a orientação e os parágrafos do bloco inferior. |

O layout compartilhado deve identificar a rota inicial no HTML pré-renderizado e no React. Os ajustes de tipografia do Header e de cor do Footer usam esse escopo, preservando as demais rotas e os outros usos do token de texto atenuado.

## Verificação para o G2

Conferir a composição e a navegação em 390 × 844 e 1440 × 900. Medir a identificação geográfica no Header normal e compacto, também a 768 px. Conferir o texto do H1 no DOM e seu nome acessível, ausência de overflow, zoom, foco e botões preservados. Verificar contraste mínimo de 4,5:1 para textos comuns. Comparar o detector Impeccable na Home antes e depois.

**Aceite G2.** Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aprovação do DESIGN-050. A [SPEC-054](SPEC-054-impeccable-home.md) segue para o G3.
