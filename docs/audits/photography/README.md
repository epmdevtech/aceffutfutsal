# Auditoria fotográfica da Aceffut

## Baseline de 17/12/2026

O Chromium inspecionou a implementação de `bbbc923` nas oito rotas públicas, nas quinze rotas da prévia e na 404 de ambos os builds. Os inventários têm uma linha por rota e viewport de 390 ou 1440 px, com os elementos de imagem, proporções, arquivos selecionados, dimensões, carregamento, estilos computados, ancestrais de recorte e alvos de reveal. Na abertura inicial em desktop, foram 28 ocorrências fotográficas públicas e 38 na prévia, incluindo a Hero e as miniaturas repetidas em mais de uma superfície. Os arquivos locais observados decodificaram e as rotas medidas não apresentaram overflow horizontal. [Público](baseline/public-inventory.json) · [Prévia](baseline/prototype-inventory.json)

A inspeção percorreu também os componentes com conteúdo variável. A escolha de categoria em Formação consulta `src/data/categories.ts`; a galeria consulta `src/data/gallery.ts` e seus derivados; o lightbox abre o original sob demanda. Notícias usa Markdown e o catálogo de enquadramentos em `src/data/photo-frames.ts`. A publicação atual não exibe galeria interna. A prévia inclui notas editoriais com escudo como capa e dez retratos demonstrativos em Equipe, sujeitos às regras de elegibilidade existentes. O diretório público contém derivados e fotos que alimentam esses catálogos. Nenhum componente Astro, elemento `picture`, carrossel fotográfico além de Equipe ou fotografia de fundo foi encontrado nas superfícies auditadas.

## Matriz de inconsistências

Raio da superfície que recorta a foto no estado inicial. As colunas finais serão preenchidas com valores computados após a implementação.

| Rota e seção | Componente e origem | Raio anterior → final | Proporção / encaixe / posição | Carregamento e comportamento | Hover / Tilt |
| --- | --- | --- | --- | --- | --- |
| Home · Hero | `HeroSection.tsx`, equipe campeã e variantes locais de 640/800 px | 0 px, recorte angular → exceção proposta | Natural em mobile (`contain`); painel angular em desktop (`cover`, 50%/55% a 56%/41%) | `srcset`, preload e prioridade alta; geometria independente | Sem zoom / sem Tilt |
| Home · Comunidade | `HomePage.tsx`, `familia-aceffut.webp` | 0 px → a medir | Natural e central; caixa acompanha a largura da coluna | `srcset`, lazy, máscara de entrada | Sem zoom / sem Tilt |
| Home · Conquistas | `HomeAchievements.tsx`, foto de comemoração do catálogo | 0 px → a medir | 4:3, `cover`, 55%/12% | Quando a seção é elegível; variantes responsivas e lazy | Sem zoom / sem Tilt |
| Home · Notícia em destaque | `HomeNews.tsx`, capa autorizada do catálogo editorial | 0 px → a medir | Natural, `contain`, altura máxima de 256 px | Lazy, variantes quando disponíveis. O título abre a matéria | Sem zoom fotográfico / sem Tilt |
| Home · Galeria resumida | `GallerySection.tsx`, seis fotos da seleção editorial | 0 px → a medir | Mosaico, `cover`, posições distintas por foto | Lazy, variantes e entrada `scale` após a primeira foto | Abre lightbox / sem Tilt |
| Sobre · Idealizadores | `AboutSection.tsx`, `idealizadores.webp` | 0 px → a medir | Renderizado em ≈1,07:1, `cover`, centro/36% | Derivados e lazy; layout muda de empilhado para duas áreas | Sem zoom / sem Tilt |
| Sobre · Indicadores | `AboutSection.tsx`, `familia-aceffut.webp` e `treino-quadra.webp` | 0 px → a medir | 5:3, `cover`, centro ou topo | Derivados, lazy e `fade-in` | Sem zoom / sem Tilt |
| Formação · Metodologia | `MethodologySection.tsx`, `treino-quadra.webp` | 0 px → a medir | Retrato, `cover`, 49%/50% | Derivados e lazy; dimensão muda com a coluna editorial | Sem zoom / sem Tilt |
| Formação · Categoria | `FormationSection.tsx`, seis mídias autorizadas do catálogo | 12 px no painel → a medir | `cover`; ponto focal por categoria e dimensão dependente do painel | Derivados, lazy, animação de troca de 140 ms; camada decorativa própria | Sem zoom / sem Tilt |
| Equipe · Carrossel | `TeamSection.tsx`, retratos demonstrativos da prévia | 0 px → a medir | 3:4, renderizado em 342×456 a 390 px | Lazy, carrossel responsivo, 10 imagens na prévia | Controles do carrossel / sem Tilt |
| Galeria · Miniaturas | `GalleryMasonry.tsx` e `GallerySection.tsx`, 12 fotos autorizadas | 0 px → a medir | Natural, `contain` e dimensões do catálogo | Derivados de 320 px e maiores, lazy, reveal após a primeira foto | Abre lightbox / sem Tilt |
| Galeria e Home · Ampliação | `LightboxModal.tsx`, original da foto ativa | 0 px → a medir | Natural, `contain`, altura limitada a 68svh | Sob demanda; setas, Escape, foco devolvido e scroll bloqueado no modal | Controles de ampliação / sem Tilt |
| Notícias · Linha do tempo | `NewsCard.tsx`, capa de treino publicada; capas com escudo são exceção | 0 px → a medir | 16:9, `cover`, 50%/46% na capa de treino | Primeira capa eager, demais lazy; usa dimensões e derivados conhecidos | Zoom 1,04 em 450 ms / sem Tilt |
| Notícias · Publicação | `PostCover.tsx`, capa de treino publicada; `BlogCard.tsx` para relacionadas elegíveis | 0 px → a medir | Capa natural limitada à viewport; relacionadas usam proporção da capa e layout do card | Capa carregada por padrão; relacionadas lazy e dependentes do catálogo | Sem zoom na capa / sem Tilt |
| Matrículas e polos | `LocationMap.tsx`, mapa e elementos funcionais | Fora do token | Sem fotografia editorial renderizada no build atual | Mapa tem ciclo próprio de carregamento | Exceção |
| Apoiadores, Conquistas, Projetos sociais, Atletas revelados, Transparência e 404 | Catálogos e rotas compartilhadas | Fora do token | Sem superfície fotográfica acessível nesses builds; logotipos e escudos preservados | Elegibilidade verificada na rota correspondente | Exceção |

## Galeria em nove resoluções

| Viewport | Colunas medidas | Gap | Captura |
| --- | ---: | ---: | --- |
| 320×568 | 1 | 10 px | [320 px](baseline/galeria-320x568.jpeg) |
| 390×844 | 2 | 10 px | [390 px](baseline/galeria-390x844.jpeg) |
| 430×932 | 2 | 10 px | [430 px](baseline/galeria-430x932.jpeg) |
| 768×1024 | 2 | 10 px | [768 px](baseline/galeria-768x1024.jpeg) |
| 1024×768 | 3 | 10 px | [1024 px](baseline/galeria-1024x768.jpeg) |
| 1366×768 | 4 | 10 px | [1366 px](baseline/galeria-1366x768.jpeg) |
| 1440×900 | 4 | 10 px | [1440 px](baseline/galeria-1440x900.jpeg) |
| 1920×1080 | 4 | 10 px | [1920 px](baseline/galeria-1920x1080.jpeg) |
| 2560×1080 | 4 | 10 px | [2560 px](baseline/galeria-2560x1080.jpeg) |

As capturas mostram a seção completa de Galeria, com as miniaturas já decodificadas. A diferença máxima entre as razões da caixa renderizada e da derivada selecionada foi 0,0131 no conjunto medido. A ordem do DOM vem do catálogo e o menor topo escolhe a coluna atual. Trocar para Multicolumn exige verificar a sequência visual vertical, o Tab e a sequência do lightbox com filtros ativos.

## Medição inicial

Três navegações por combinação de rota e viewport, contexto novo a cada navegação, Chromium local, DPR 1, movimento reduzido e sem simulação de rede. A coleta termina após `load`, primeiro LCP observado, fontes prontas e dois frames, antes de rolar. CLS representa o acumulado nessa janela. Os dados brutos incluem requisições com iniciador `img`; recursos iniciados por preload podem aparecer fora desse recorte. [18 amostras](baseline/performance.json)

| Rota | LCP mediano a 390 / 1440 px | CLS máximo a 390 / 1440 px |
| --- | ---: | ---: |
| Home | 528 / 636 ms | 0,002 / 0,012 |
| Galeria | 408 / 448 ms | 0 / 0 |
| Notícias | 396 / 464 ms | 0,001 / 0,001 |

## Impeccable

A skill `$impeccable` não estava instalada. O CLI 4.13.16 rodou de um cache temporário e foi conectado ao Chromium local por CDP. O scan de código no recorte de Home, Notícias, layout e estilos retornou zero achados. O scan renderizado nas três rotas encontrou quatro avisos recorrentes no cabeçalho e rodapé, mais um aviso na abertura da Hero na Home. Em 390 px, apareceram quatro avisos consultivos de quebra de linha na Home e um no rodapé das demais rotas. O detector não apontou a inconsistência de raio entre as fotos, confirmada pela matriz de estilos computados. [Código](baseline/impeccable-source.json) · [390 px](baseline/impeccable-390x844.json) · [1440 px](baseline/impeccable-1440x900.json)

## Comparativo para G2

O estudo usa os mesmos ativos públicos do baseline e simula apenas a composição. As nove comparações e as amostras de Home e Notícias estão no [DESIGN-047](../../../specs/DESIGN-047-sistema-fotografico.md#estudo-visual-para-g2). A [medição de layout](design-review/layout.json) registra os estilos computados do estudo.

## Candidato funcional

O `PhotoFrame` reúne o recorte e o overflow. Contêineres que já tinham função editorial adotam a mesma classe fotográfica. `GalleryMasonry` mantém o catálogo em ordem e usa as dimensões declaradas para posicionar as fotos. `startPhotoTilt` acompanha um único alvo dentro da galeria quando o ponteiro é compatível. O Scroll Reveal compartilhado prepara os itens elegíveis e limita a concorrência a quatro. A miniatura entrega um link para o original e o React preserva a abertura do lightbox quando o diálogo está disponível.

| Rota e componente | Raio antes → depois | Proporção | Hover e Tilt | Status renderizado |
| --- | --- | --- | --- | --- |
| Home · Hero tática | 0 px → 0 px | Geometria existente | Sem efeito fotográfico | Exceção preservada |
| Home · Comunidade e Conquistas | 0 → 8 px | Natural e 4:3 | Estáticas | Verificado nos modos elegíveis |
| Home · Notícia em destaque | 0 → 8 px | Natural | Estática, título é o link | Verificado no público |
| Home · Mosaico | 0 → 8 px | Composição editorial existente | Zoom na miniatura, sem Tilt | Verificado |
| Sobre · Idealizadores e cenas | 0 → 8 px | Recorte vigente e 5:3 | Estáticas | Verificado |
| Formação · Metodologia e painel | 0 / 12 px → 8 px | Retrato e painel adaptativo | Estáticas | Verificado; película removida da região fotográfica |
| Equipe · Retratos | 0 → 8 px | 3:4 | Estáticas no carrossel | Verificado na prévia |
| Galeria · Miniaturas | 0 → 8 px | Natural | Zoom e Tilt com ponteiro compatível | Verificado |
| Galeria e Home · Ampliação | 0 → 8 px | Natural, com limite de altura | Controles de diálogo | Verificado |
| Notícias · Capa da linha do tempo | 0 → 8 px | 16:9 | Zoom, sem Tilt | Verificado |
| Notícias · Capa da publicação | 0 → 8 px | Natural | Estática | Verificado |
| Notícias · Cards relacionados | 0 → 8 px se fotográfico | Natural | Estática | O catálogo vigente apresenta capas relacionadas com o escudo na prévia |
| Escudos, patrocinadores e mapa | Estilo anterior preservado | Conforme o componente | Controles existentes | Exceções verificadas |

Os inventários incluem oito rotas públicas e quinze de prévia, mais a 404 em cada modo, a 390 e 1440 px. As imagens locais observadas decodificaram e as rotas permaneceram dentro da largura da viewport. O ensaio bloqueou conexões externas, incluindo tiles do mapa. [Estilos público](candidate/public-inventory.json) · [Estilos da prévia](candidate/prototype-inventory.json)

| Viewport | Galeria antes | Galeria depois |
| --- | --- | --- |
| 320×568 | [1 coluna](baseline/galeria-320x568.jpeg) | [1 coluna](candidate/galeria-320x568.jpeg) |
| 390×844 | [2 colunas](baseline/galeria-390x844.jpeg) | [1 coluna](candidate/galeria-390x844.jpeg) |
| 430×932 | [2 colunas](baseline/galeria-430x932.jpeg) | [1 coluna](candidate/galeria-430x932.jpeg) |
| 768×1024 | [2 colunas](baseline/galeria-768x1024.jpeg) | [2 colunas](candidate/galeria-768x1024.jpeg) |
| 1024×768 | [3 colunas](baseline/galeria-1024x768.jpeg) | [3 colunas](candidate/galeria-1024x768.jpeg) |
| 1366×768 | [4 colunas](baseline/galeria-1366x768.jpeg) | [3 colunas](candidate/galeria-1366x768.jpeg) |
| 1440×900 | [4 colunas](baseline/galeria-1440x900.jpeg) | [4 colunas](candidate/galeria-1440x900.jpeg) |
| 1920×1080 | [4 colunas](baseline/galeria-1920x1080.jpeg) | [4 colunas](candidate/galeria-1920x1080.jpeg) |
| 2560×1080 | [4 colunas](baseline/galeria-2560x1080.jpeg) | [4 colunas](candidate/galeria-2560x1080.jpeg) |

| Superfície | Mobile antes / depois | Tablet antes / depois | Desktop antes / depois |
| --- | --- | --- | --- |
| Home · Comunidade | [Antes](baseline/home-390x844.jpeg) · [Depois](candidate/home-390x844.jpeg) | [Antes](baseline/home-768x1024.jpeg) · [Depois](candidate/home-768x1024.jpeg) | [Antes](baseline/home-1440x900.jpeg) · [Depois](candidate/home-1440x900.jpeg) |
| Sobre · Idealizadores | [Antes](baseline/sobre-390x844.jpeg) · [Depois](candidate/sobre-390x844.jpeg) | [Antes](baseline/sobre-768x1024.jpeg) · [Depois](candidate/sobre-768x1024.jpeg) | [Antes](baseline/sobre-1440x900.jpeg) · [Depois](candidate/sobre-1440x900.jpeg) |
| Formação · Categoria | [Antes](baseline/formacao-390x844.jpeg) · [Depois](candidate/formacao-390x844.jpeg) | [Antes](baseline/formacao-768x1024.jpeg) · [Depois](candidate/formacao-768x1024.jpeg) | [Antes](baseline/formacao-1440x900.jpeg) · [Depois](candidate/formacao-1440x900.jpeg) |
| Notícias · Capa | [Antes](baseline/noticias-390x844.jpeg) · [Depois](candidate/noticias-390x844.jpeg) | [Antes](baseline/noticias-768x1024.jpeg) · [Depois](candidate/noticias-768x1024.jpeg) | [Antes](baseline/noticias-1440x900.jpeg) · [Depois](candidate/noticias-1440x900.jpeg) |

No Chromium com zoom real de 200%, a largura de 640 px correspondeu a 320 px CSS. O foco na miniatura exibiu contorno de 2 px, Enter abriu o diálogo e Escape devolveu o foco. A árvore de acessibilidade expôs o nome do diálogo e os controles. O Orca identificou a miniatura, o diálogo, os controles e o retorno de foco em uma sessão X11 isolada. Na captura com mouse, a rotação chegou a 1,5° e 1,2° nos eixos e o zoom observado foi aproximadamente 1,035. [Foco a 200%](candidate/galeria-zoom-200.png) · [Diálogo a 200%](candidate/lightbox-zoom-200.png) · [Tilt](candidate/galeria-tilt-1440.png) · [Dados](candidate/interaction.json) · [Log do Orca](candidate/orca.txt)

O Impeccable repetiu os mesmos avisos e observações, por regra, nas três rotas e nos dois viewports. O scan de código do candidato retornou zero achados. [Mobile](candidate/impeccable-390x844.json) · [Desktop](candidate/impeccable-1440x900.json) · [Código](candidate/impeccable-source.json)

Os dados sintéticos de 1, 6, 12, 30 e 50 itens exercitaram o componente e o controlador reais com arquivos temporários, a 1440 px. O Chromium registrou somente um alvo ativo por interação e zero após a limpeza, sem overflow. A sonda registra a latência até o próximo frame e a memória do renderer após limpeza e coleta de lixo. As medições são pontuais e em desktop local. [Sonda do piloto](pilot-volumes.json)

### Desempenho do candidato final

Cinco contextos frios por rota, resolução e build, alternados no mesmo Chromium e na mesma porta, em loopback isolado. Os valores de LCP, bytes e requisições são medianas da janela inicial. CLS é o máximo observado. A transferência conta os caminhos `/images/`, inclusive preloads, e usa KiB. [30 navegações da base](baseline/performance-paired.json) · [30 navegações do candidato](candidate/performance.json)

| Rota | Largura | LCP base → candidato | CLS máx. base → candidato | Imagens base → candidato | Transferência base → candidato |
| --- | ---: | ---: | ---: | ---: | ---: |
| Home | 390 px | 416 → 436 ms | 0,002 → 0,002 | 13 → 13 | 337,3 → 303,2 KiB |
| Galeria | 390 px | 376 → 340 ms | 0 → 0 | 13 → 11 | 255,9 → 259,5 KiB |
| Notícias | 390 px | 352 → 356 ms | 0,001 → 0,001 | 2 → 2 | 39,7 → 39,7 KiB |
| Home | 1440 px | 480 → 500 ms | 0,012 → 0,012 | 13 → 13 | 602,5 → 602,5 KiB |
| Galeria | 1440 px | 400 → 400 ms | 0,000006 → 0,000006 | 13 → 13 | 255,9 → 255,9 KiB |
| Notícias | 1440 px | 384 → 380 ms | 0,001 → 0,001 | 2 → 2 | 53,8 → 53,8 KiB |

A galeria mobile escolhia principalmente as variantes de 600 px na rodada anterior à otimização, com 509 KiB de transferência inicial. A nova derivada de 432 px reduziu esse valor para 259,5 KiB no cenário final. Uma navegação desktop preliminar registrou CLS de 0,240. Oito repetições instrumentadas em 1440 px no candidato final registraram aproximadamente 0,000006 cada, e o salto não apareceu nas cinco medições finais. Os números são de laboratório, com DPR 1. [Sonda de deslocamentos](candidate/gallery-layout-shifts.json)

## Manutenção

- Inserir fotos autorizadas em `src/data/gallery.ts` com ID estável, dimensões reais, descrições, categorias, derivados existentes e autorização correspondente. Manter os pontos focais dos usos editoriais. Os arquivos de ampliação continuam nos destinos do catálogo.
- Quando a miniatura de 432 px ajudar no tamanho intermediário, gerá-la a partir da foto aprovada, mantendo a proporção. Usar o mesmo nome de `thumbnailSmall`, com sufixo `-432.webp` no lugar de `-320.webp`. O build detecta a variante quando ela existe e retira derivados intermediários de fotos inelegíveis da saída pública. As alternativas de 320 px e a miniatura maior continuam disponíveis.
- Em nova superfície editorial, aplicar `PhotoFrame` ou `.photo-frame` em um container de recorte já existente. Definir proporção e posição no contexto do componente. A classe `.photo-action` fica nos controles com ação e mantém o efeito dentro do recorte.
- Usar `srcset` e `sizes` coerentes com a largura do slot, reservar as dimensões e preservar prioridade perto da primeira dobra. Conferir os dois modos de build e o cenário sem JavaScript.
- Manter elementos de marca e Hero geométrica nas suas classes. Reutilizar o controlador existente de reveal, com Tilt limitado à galeria completa.
