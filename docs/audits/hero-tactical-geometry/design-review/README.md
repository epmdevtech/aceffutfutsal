# Prévia G2 da Hero com geometria tática

O estudo foi montado em uma cópia estática do build público de `cc59c03`, servida localmente em `127.0.0.5:5219`. A página de estudo preserva o cabeçalho, a faixa e a seção seguinte para comparação. Os comportamentos que dependem da hidratação do aplicativo serão verificados no G4. [DESIGN-040](../../../../specs/DESIGN-040-hero-geometria-tatica.md) · [Comparador com a referência](http://127.0.0.5:5219/__g2/)

| Largura | Primeira dobra do estudo | Base do CTA |
| --- | --- | ---: |
| 320 × 568 | [Captura](320x568-dobra.png) | 430,89 px |
| 390 × 844 | [Captura](390x844-dobra.png) | 405,31 px |
| 430 × 932 | [Captura](430x932-dobra.png) | 417,64 px |
| 768 × 1024 | [Captura](768x1024-dobra.png) | 470,30 px |
| 1024 × 768 | [Captura](1024x768-dobra.png) | 535,81 px |
| 1366 × 768 | [Captura](1366x768-dobra.png) | 623,31 px |
| 1440 × 900 | [Captura](1440x900-dobra.png) | 646,80 px |
| 1860 × 960 | [Captura](1860x960-dobra.png) · [Palco para comparação com a referência](1860-palco.png) | 800,59 px |
| 1920 × 1080 | [Captura](1920x1080-dobra.png) | 823,39 px |
| 2560 × 1080 | [Captura](2560x1080-dobra.png) | 823,39 px |

As coordenadas da tabela incluem o cabeçalho. As dez capturas mantiveram o CTA inteiro, os rostos e a área da taça dentro do recorte, a ordem do texto antes da foto e zero overflow horizontal. O teste por pontos projetou as caixas do original sobre o recorte e a sobreposição. As três variantes de fotografia vieram do build público. [Geometria medida](geometria.json) · [Baseline](../README.md)

O CTA abriu `/matriculas` por Enter e por toque. O anel branco mediu 3 px de espessura e 3 px de afastamento. Em zoom nativo de 200%, o viewport efetivo foi de 640 px, com zero overflow horizontal e foco visível. O teste de ponteiro preservou o alvo durante o redimensionamento em 18 larguras, incluindo as transições de composição. [Zoom](zoom.json) · [Interações](interacoes.json)

O axe avaliou a Hero a 390 e 1860 px e encontrou zero violações. O contraste foi inconclusivo para a análise automática com o fundo desenhado em camada separada. A inspeção confirmou fundo bordô sólido sob o texto. Branco sobre bordô mediu 11,07:1, creme 9,67:1 e dourado 5,22:1. O rótulo do CTA mediu 7,51:1 em repouso, 13,90:1 em hover e 6,46:1 pressionado.

O estudo verifica decisões de design. O candidato de implementação passará pelo build e pelo QA da SPEC-044, incluindo nova comparação de desempenho, verificação da hidratação e regressão das demais rotas.
