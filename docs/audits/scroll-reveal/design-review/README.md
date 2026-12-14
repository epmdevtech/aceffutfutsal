# Prévia G2 do Scroll Reveal

O estudo mostra a primeira dobra, a apresentação institucional e o resumo dos polos. Usa o HTML, o CSS e as imagens do build público de `ddb4d65`, carregados em uma sessão isolada do Chromium. Os quadros reproduzem o tempo e o acabamento propostos no [DESIGN-041](../../../../specs/DESIGN-041-scroll-reveal.md).

| Prévia | O que observar |
| --- | --- |
| [Desktop · 1440 × 900](piloto-desktop.webm) | O movimento inicial afeta um arco secundário. A máscara abre a foto institucional da esquerda para a direita. Os resumos dos polos entram com 80 ms de intervalo e o CTA fica visível |
| [Celular · 390 × 844](piloto-mobile.webm) | A moldura da Hero fica estática. A foto aparece por opacidade, o texto sobe 10 px e os polos empilhados usam um intervalo menor |
| [Quadros desktop em início, progresso e repouso](estados-desktop.webp) | Comparação da composição, da geometria e da posição dos CTAs ao longo dos efeitos |

O Chromium capturou as três cenas nos dois viewports. Os seis quadros em repouso e os seis com movimento reduzido coincidiram pixel a pixel com os recortes do build de referência. A largura do documento correspondeu à do viewport, e os links da Hero, de Sobre e dos polos conservaram os destinos de referência. [Dados do estudo](verificacao.json)

Os vídeos foram montados com os quadros capturados a cada 50 ms. Cada cena inclui uma breve pausa inicial para leitura e repouso no fim. O estudo demonstra a aparência dos efeitos. Gatilhos de rolagem, ciclo de vida, interação, leitores de tela e medições de performance serão conferidos no piloto em G4.
