# DESIGN-047 — Sistema fotográfico e Masonry da Aceffut

```yaml
id: DESIGN-047
status: approved
owner: EPMDEVTECH
created: 2026-12-17
approved_at: 2026-12-17
discovery: DISC-046
spec: SPEC-051
accessibility: WCAG 2.2 AA
```

## Composição

O raio fotográfico proposto é de **8 px**, aplicado no elemento que recorta a imagem. A forma do card e o contorno de foco são independentes desse recorte. O token semântico `--photo-radius` reaproveita a medida de `--radius-panel`. Usar `--motion-ease` do sistema vigente para as transições. As fotos ficam no fundo claro da página, com o espaçamento entre miniaturas como separador. As marcas e os textos gravados nos arquivos originais permanecem como parte do acervo.

| Superfície | Proposta |
| --- | --- |
| Galeria completa | Proporção de cada arquivo; uma coluna abaixo de 640 px, duas de 640 a 1023 px e três a partir de 1024 px. A partir de 1440 px, usar quatro quando houver ao menos 1168 px de largura útil. Usar a mesma distância horizontal e vertical, 12 px no mobile e tablet e 16 px a partir de 1024 px. Com menos fotos que colunas, ocupar apenas as colunas necessárias e manter o limite de leitura da foto única. |
| Home · Galeria resumida | Manter o mosaico, a seleção e os pontos focais aprovados. Compartilhar o recorte e o feedback de abertura. |
| Home, Sobre, Formação e Equipe | Compartilhar o raio. Preservar as proporções editoriais, os pontos focais por foto e a composição responsiva. No painel de Formação, manter a superfície bordô e conferir a retirada da película aplicada à foto, pois os textos ficam em área sólida separada. Equipe mantém as proporções atuais e a elegibilidade público/prévia. |
| Notícias | Capas de cards ficam em 16:9. A foto na Home e o detalhe preservam a proporção natural atual. Cards relacionados preservam o enquadramento próprio. A linha do tempo e os estados de busca e filtro permanecem na mesma estrutura. |
| Lightbox | Mostrar a imagem integral dentro do recorte de 8 px, com legenda e navegação fora da foto. |
| Exceções | Hero mantém clip-path, contorno dourado e prioridade. Escudo, marcas, SVGs, mapas e capas que exibem o escudo mantêm seus tratamentos. Rotas sem fotografias elegíveis conservam a composição existente. |

## Estrutura e movimento

- Evoluir `GalleryMasonry`: usar os IDs, dimensões e derivados existentes. A colocação continua pelo menor topo disponível, com desempate à esquerda. O DOM, o Tab e o lightbox usam a mesma sequência editorial filtrada. O HTML pré-renderizado entrega posições e dimensões. O ajuste à largura real conserva a sequência e independe da decodificação das fotos.
- CSS Multi-column oferece empilhamento nativo, mas a ordem visual começa descendo pela primeira coluna. O Grid atual permite leitura por topo crescente nas colunas. A escolha preserva a sequência validada na SPEC-015 e permite reutilizar o componente. Os atributos `sizes` devem acompanhar as novas larguras de slot.
- Avaliar um `PhotoFrame` pequeno em React com regras compartilhadas em CSS. Variar proporção, posição e ajuste por contexto, com as dimensões e estratégias de carregamento que o catálogo já usa. Preservar a prioridade dos candidatos a LCP.
- Reutilizar o controlador Scroll Reveal. A camada externa entra por item elegível, fora da primeira dobra, com grupos pequenos. O ajuste de opacidade e deslocamento usa os tempos e limites do sistema atual. Foco, fragmento, movimento reduzido ou falha de API tornam a foto imediatamente disponível. A camada do efeito tridimensional, o recorte e o zoom permanecem separados.
- Aproximação interna de até 1,035 em cerca de 400 ms nas fotos com ação. Tilt de até 3° e perspectiva de aproximadamente 1000 px apenas na galeria completa, quando o ponteiro é preciso e o movimento é permitido. Atualizar o item ativo com um único agendamento via `requestAnimationFrame`. Limpar o estado em saída ou cancelamento do ponteiro, troca de seleção, resize, abertura do modal e desmontagem. Toque, teclado e movimento reduzido mantêm a mesma ação e um foco independente. O piloto validará fluidez e a possibilidade de desativar Tilt sem afetar a galeria.

## Fluxo e estados

| Estado | Resposta proposta |
| --- | --- |
| Inicial / sucesso | Exibir o acervo autorizado em ordem editorial. Ativar miniatura com clique, toque ou Enter abre a foto correspondente. Com o diálogo aberto, setas percorrem somente as fotos da seleção; Escape e Fechar devolvem foco e leitura à peça de origem. |
| Filtro vazio | Manter a mensagem existente e o retorno por “Todos”. Respeitar os nomes e estados pressionados dos filtros. |
| Carregando | Reservar a caixa por dimensões de catálogo. Usar a miniatura compatível com o tamanho, com original sob demanda na ampliação. |
| Erro / parcial | Se uma miniatura falhar, preservar seu espaço, nome acessível e o acesso ao arquivo quando disponível. As demais ficam operáveis. Se o diálogo falhar, permitir abrir o original pela mesma ação. |
| Sem JavaScript | O Masonry permanece organizado no HTML estático. Miniaturas são links aos originais publicados. O enriquecimento do clique abre o diálogo quando disponível, preservando os atalhos nativos de abertura do link. |
| Sem permissão ou item inelegível | Reutilizar a filtragem de publicação existente. Manter as rotas e o tratamento de conteúdo indisponível, sem produzir links para fotos inelegíveis. |

Validar zoom de 200%, reflow a 320 px, navegação e foco visível durante toda a abertura e retorno do modal. Usar o contorno de foco já estabelecido no projeto e verificar contraste de pelo menos 3:1 para o indicador contra a superfície adjacente. Preservar alt, legenda aprovada e um nome de ação por miniatura. A interação completa terá teste de teclado, toque, leitores de tela e preferência de movimento reduzido.

## Estudo visual para G2

As capturas aplicam o recorte e a distribuição ao HTML estático existente no Chromium. Nas nove resoluções, as 12 miniaturas tiveram raio computado de 8 px, mantiveram a progressão visual de cima para baixo na ordem do catálogo e ficaram dentro da largura da viewport. O desvio vertical medido em relação ao gap previsto foi de até 0,016 px. O piloto de implementação validará movimento, foco, filtros, recuperação de falhas e desempenho. [Medições do estudo](../docs/audits/photography/design-review/layout.json)

| Vista | Baseline | Proposta |
| --- | --- | --- |
| Mobile 320×568 | [Antes](../docs/audits/photography/baseline/galeria-320x568.jpeg) | [1 coluna](../docs/audits/photography/design-review/galeria-320x568.jpeg) |
| Mobile 390×844 | [Antes](../docs/audits/photography/baseline/galeria-390x844.jpeg) | [1 coluna](../docs/audits/photography/design-review/galeria-390x844.jpeg) |
| Mobile 430×932 | [Antes](../docs/audits/photography/baseline/galeria-430x932.jpeg) | [1 coluna](../docs/audits/photography/design-review/galeria-430x932.jpeg) |
| Tablet 768×1024 | [Antes](../docs/audits/photography/baseline/galeria-768x1024.jpeg) | [2 colunas](../docs/audits/photography/design-review/galeria-768x1024.jpeg) |
| Desktop 1024×768 | [Antes](../docs/audits/photography/baseline/galeria-1024x768.jpeg) | [3 colunas](../docs/audits/photography/design-review/galeria-1024x768.jpeg) |
| Notebook 1366×768 | [Antes](../docs/audits/photography/baseline/galeria-1366x768.jpeg) | [3 colunas](../docs/audits/photography/design-review/galeria-1366x768.jpeg) |
| Desktop 1440×900 | [Antes](../docs/audits/photography/baseline/galeria-1440x900.jpeg) | [4 colunas](../docs/audits/photography/design-review/galeria-1440x900.jpeg) |
| Full HD 1920×1080 | [Antes](../docs/audits/photography/baseline/galeria-1920x1080.jpeg) | [4 colunas](../docs/audits/photography/design-review/galeria-1920x1080.jpeg) |
| Ultrawide 2560×1080 | [Antes](../docs/audits/photography/baseline/galeria-2560x1080.jpeg) | [4 colunas](../docs/audits/photography/design-review/galeria-2560x1080.jpeg) |

[Mosaico da Home](../docs/audits/photography/design-review/home-mosaico-1440x900.jpeg) · [Capa de Notícias](../docs/audits/photography/design-review/noticias-card-1440x900.jpeg)

## Aprovação G2

Elessandro / EPMDEVTECH respondeu “aprovo” em 17/12/2026 ao pedido de aceite do comparativo e da composição do sistema fotográfico. Os requisitos funcionais e o plano de verificação seguem para o [G3 da SPEC-051](SPEC-051-sistema-fotografico.md#submissão-ao-g3).
