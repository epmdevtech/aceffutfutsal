# Auditoria de enquadramento fotográfico da ACEFF

Linha de base `93aaf1b` na `develop`, 2026-11-24. Diagnóstico anterior à implementação. [TASK-009](../../tasks/TASK-009-enquadramento-fotografico.md) · [DESIGN-006](../../specs/DESIGN-006-enquadramento-fotografico.md) · [SPEC-006](../../specs/SPEC-006-enquadramento-fotografico.md)

## Cobertura

Foram inventariadas 12 fotografias distintas do acervo local e seus derivados. A equipe com troféu usada no hero e na seção de Competições tem dois arquivos WebP idênticos por SHA-256. A derivada retrato do hero é um recorte da mesma composição. Os 12 originais têm orientação EXIF 1. Os originais permaneceram intactos.

A prévia editorial local rendeu 12 colocações de fotos na home, 12 na galeria completa, uma na lista de notícias e uma no artigo publicado, por viewport. A rota `/campeonatos` apresentou texto sem fotografia no corpo. A capa para compartilhamento dessa rota usa `volta-olimpica.webp` e foi registrada no inventário. As áreas de formação e categorias foram verificadas na home. A fotografia vinculada à metodologia aparece na seção “Como se aprende futsal”. Capas dos rascunhos foram mapeadas pelo frontmatter.

No Chromium, as cinco rotas responderam com sucesso nas nove resoluções. Foram registradas 234 colocações fotográficas, 210 capturas e 42 capturas do lightbox. A inspeção individual inclui as 12 miniaturas e as 12 versões ampliadas no mobile de 390 px, tablet de 768 px e desktop de 1366 px, além das superfícies fotográficas da home e do blog. O ensaio decodificou os ativos antes das capturas e não registrou falhas de imagem ou exceções de página.

## Causas confirmadas

- O hero combina `cover`, área alta e texto sobre a zona ocupada pela equipe. A cópia estreita usada em telas altas tem 650 px dos 1170 px da largura original. Em 390×844, o CSS mostra cerca de 61% da derivada, equivalente a 34% da largura original. Em 320×568, o navegador seleciona a foto horizontal e mostra cerca de 29% da largura original. Em 1920×1080, mostra 60% da altura. Esses valores descrevem a área de imagem antes das sobreposições.
- A imagem de Competições tem altura fixa com `cover`. Em 1366 px, 40% da altura da foto fica visível. Integrantes da fileira de trás e parte da premiação ficam fora do quadro. Em mobile, a relação se inverte e o recorte pode ser lateral.
- Sobre usa altura fixa com `cover` e uma legenda visual sobre o retrato. As duas fotos menores compartilham altura fixa apesar de orientações distintas. Metodologia usa uma janela de 400 px para a foto vertical. Na lista de notícias, a altura varia pela variante do card e a categoria também ocupa área da foto. O artigo e o SSG limitam a altura com `object-cover`; a mesma capa perde contexto em telas largas.
- A galeria editorial já possui pontos focais para seis fotos. O resultado varia com a célula. Os filtros e a galeria completa aplicam `cover` em 4:3 a todos os ativos. Essa janela é estreita demais na vertical para a ação com a bola e para parte dos retratos. O lightbox usa `contain` e preservou a foto integral nas capturas inspecionadas.

## Resultado da inspeção individual

Dimensões abaixo são dos originais. Desktop, tablet e mobile indicam a condição observada a 1366, 768 e 390 px. A coluna de correção registra a proposta para G2.

| Foto e uso | Região relevante | Desktop | Tablet | Mobile | Correção proposta e status |
| --- | --- | --- | --- | --- | --- |
| Equipe campeã, 1170×780. Hero, Competições e galeria | Fileiras, extremidades, rostos e troféu | Texto cruza o grupo no hero; banner corta fileira e taça | Hero perde laterais; banner estreita a área vertical | Hero perde integrantes laterais; banner preserva o centro com recorte nas extremidades | Exibir equipe integral no hero e no banner. Separar a foto do texto onde houver oclusão. Defeito confirmado |
| Idealizadores, 1080×1363. Sobre e galeria | Duas cabeças, mãos, taça | Legenda cobre a parte inferior; miniatura corta as margens | Retrato comprimido na janela e legenda sobre as pessoas | Cabeças e taça visíveis na foto principal; legenda cobre parte inferior | Proporção vertical e legenda abaixo. Defeito confirmado |
| Comunidade, 1170×780. Sobre, galeria e capa de rascunho | Grupo, laterais e pessoas sentadas | Faixa editorial aperta a fileira dianteira | Grupo aparece, mas a foto menor perde parte das margens verticais | Foto menor corta laterais; seleção editorial mostra o centro | Preservar a composição integral nos usos de grupo. Defeito confirmado |
| Equipe em treino, 2560×2560. Sobre, galeria e capa de rascunho | Grupo, cabeças e treinador no lado direito | Foto menor corta parte superior e inferior da roda | Faixa corta cabeças e troncos | Foco no centro; treinador próximo à borda | Manter janela quadrada ou compor integralmente. Defeito confirmado |
| Treinador com atletas, 1080×1350. Metodologia, notícia e galeria | Cabeça do treinador, atletas em primeiro plano e contexto | Metodologia e artigo cortam altura; card preserva melhor a orientação | Card e Metodologia aproximam as cabeças do topo | Artigo mostra o quadro integral; card e miniatura cortam contexto vertical | Usar proporção vertical ou composição integral; rótulo de categoria fora da foto. Defeito confirmado |
| Atleta com bola, 2774×2774. Seleção e galeria | Cabeça, pés e bola | Seleção preserva ação; miniatura 4:3 corta topo e bola | Seleção preserva ação; miniatura corta a margem da cabeça | Seleção preserva ação; miniatura corta cabeça e bola | Conservar janela da seleção. Aplicar enquadramento integral nos filtros. Defeito confirmado na miniatura |
| Atleta com taça, 4096×4096. Galeria | Cabeça, medalha e troféu | Face e taça visíveis, com menos contexto e margem | Condição equivalente | Condição equivalente | Respeitar o quadro integral. Restrição de margem observada |
| Atleta diante de painel, 960×960. Galeria | Cabeça, pessoa em pé e entorno | Cabeça perto do limite superior | Margem superior curta | Limite superior encosta no assunto | Respeitar o quadro integral; registrar a margem disponível no original. Restrição observada |
| Celebração com taça, 1170×780. Destaque e galeria | Topo da taça e rostos | Destaque preserva a taça com pouca margem no topo | Célula 2:1 corta o topo da taça | Destaque recupera a taça e o centro do grupo | Ajustar proporção no tablet e preservar a região da taça em todos os usos. Defeito confirmado |
| Comemoração em quadra, 2688×2688. Seleção e galeria | Rostos, gestos e contexto da reação | Seleção mostra rostos e corta a parte inferior da ação | Rostos visíveis no recorte; parte da ação fica fora | Rostos visíveis, com parte do gesto junto à base | Ajustar faixa ou composição integral quando gesto e contexto não couberem. Restrição observada |
| Equipe perfilada, 1080×1350. Seleção e galeria | Rostos em linha e quadro coletivo | Faixa da base reduz a altura e aperta o grupo | Faces visíveis; parte inferior do grupo perdida no recorte | Célula curta reduz as margens do grupo | Aplicar regra de grupo e espaço compatível com o retrato. Defeito confirmado |
| Volta olímpica, 1170×780. Seleção, galeria e metadados de Campeonatos | Troféu, direção do movimento e jogadores laterais | Célula pequena comprime as laterais | Janela quadrada perde contexto lateral | Laterais cortadas em relação à foto integral | Usar faixa compatível ou apresentação integral quando a direção do movimento estiver apertada. Restrição observada |

## Evidências e pendências

As imagens estão em `/tmp/aceff-task009-before/<largura>/`. Cada pasta contém as capturas das cinco rotas, as seções fotográficas da home e `metrics.json` com URL do ativo escolhido, proporções, `object-fit` e `object-position`. As folhas de contato `home-contato-*.jpg`, `galeria-contato-*.jpg` e `lightbox-contato-*.jpg` são derivadas das evidências de renderização e ficam no mesmo diretório base.

Viewports registrados: 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 e 1920×1080.

As fotografias da galeria continuam sujeitas às autorizações institucionais por foto registradas na TASK-008. [Auditoria da galeria](GALLERY_EDITORIAL_REFACTOR.md)

## Correções aplicadas

- A equipe aparece em uma faixa no mobile e em uma coluna própria no desktop, com título e ações sobre fundo vinho. Hero e Competições compartilham as variantes integrais de 640 e 1170 px. A derivada antiga deixou de ser selecionada no hero.
- Sobre usa o retrato integral com legenda abaixo. As fotos de comunidade e treino usam as proporções de seus arquivos. A foto de Metodologia usa sua orientação vertical, com limite de altura e largura proporcional.
- A galeria editorial mantém a hierarquia de seis fotos. A condução de bola mantém recorte controlado apenas no espaço previsto. As outras cenas usam composição integral onde o recorte retirava elementos. A galeria completa e os filtros preservam toda a foto dentro de cada espaço, com área neutra nas sobras. O lightbox conserva o arquivo inteiro.
- O rótulo da categoria saiu da área da miniatura da notícia. Card e artigo apresentam a capa integral. A capa de artigo usa o mesmo componente no React e no HTML pré-renderizado.
- `src/data/photo-frames.ts` concentra caminhos e dimensões institucionais. O inventário editorial mantém a política de recorte por foto. O script de imagens deriva a variante de 640 px do original integral.

## Inspeção posterior

Foram recapturadas as cinco rotas nos nove viewports, com 234 colocações, 210 capturas, 42 delas de lightbox. Houve zero falhas de imagem e zero exceções de página no ensaio. As folhas de contato e os recortes individuais foram comparados a 390, 768 e 1366 px. Arquivos em `/tmp/aceff-task009-after/<largura>/`.

| Foto | Correção | Desktop | Tablet | Mobile | Status visual |
| --- | --- | --- | --- | --- | --- |
| Equipe campeã | Enquadramento integral e texto separado no hero | Time e taça completos nas duas colocações | Membros das duas fileiras visíveis | Laterais e taça dentro da faixa | Comparado |
| Idealizadores | Retrato integral e legenda abaixo | Cabeças, mãos e taça livres | Legenda fora do retrato | Quadro vertical inteiro | Comparado |
| Comunidade | Proporção nativa em Sobre e composição integral na galeria | Grupo e fileira dianteira visíveis | Laterais incluídas | Grupo completo na área disponível | Comparado |
| Equipe em treino | Proporção quadrada | Margens da roda e treinador visíveis | Cabeças recuperadas | Quadro do treino integral | Comparado |
| Treinador com atletas | Retrato integral em Metodologia, lista e artigo | Cabeça do treinador e contexto vertical | Categoria fora da foto | Capa com quadro inteiro | Comparado. A pessoa no extremo esquerdo já aparece parcialmente no original |
| Atleta com bola | Recorte controlado na seleção; miniatura integral nos filtros | Cabeça e bola visíveis | Movimento e bola visíveis | Cabeça, bola e margens recuperadas na galeria completa | Comparado |
| Atleta com taça | Quadro integral na galeria | Medalha, rosto e taça visíveis | Margens do original preservadas | Margens do original preservadas | Comparado |
| Atleta diante de painel | Quadro integral na galeria | Altura completa do registro | Margem superior do original visível | Margem superior do original visível | Comparado |
| Celebração com taça | Destaque integral e proporção móvel 3:2 | Taça e rostos disponíveis visíveis | Quadro superior recuperado | Taça e grupo central visíveis | Comparado. Alguns rostos laterais já encontram a borda no original |
| Comemoração em quadra | Composição quadrada integral na faixa editorial | Rostos, braços e pés visíveis | Gestos e movimento completos | As duas pessoas ficam na área original | Comparado |
| Equipe perfilada | Retrato integral na base e na galeria | Fileira e quadro vertical recuperados | Rostos e margens originais | Retrato sem recorte adicional | Comparado |
| Volta olímpica | Foto integral na célula complementar | Trajeto e troféu visíveis | Margens laterais recuperadas | Quadro esportivo integral | Comparado |

O acervo oferece o treino coletivo como alternativa à foto do treinador, e a volta olímpica como alternativa à celebração com a taça. Foram mantidos os registros atuais porque mostram cenas diferentes e a exibição integral já recupera os elementos disponíveis.

A variante integral estreita tem 68.694 bytes. A derivada retrato anterior de 650 px tem 99.132 bytes. O Chromium selecionou a variante de 640 px nos nove viewports testados, em densidade 1. A versão de 1170 px segue disponível no mesmo `srcset`.

O hero passou de 768 a 952 px de altura a 390 px de largura, com a foto no fluxo. A 1366 px, manteve 768 px e acomodou a foto em coluna própria.

## Desempenho

Cinco repetições por versão e viewport no Chromium, em páginas novas. Os builds estáticos foram reproduzidos a partir do disco com requisições interceptadas, CPU reduzida a um quarto no perfil mobile e mapa externo neutralizado. A mediana local de LCP foi de 844 ms antes e 972 ms depois em 390×844, e de 324 ms antes e 340 ms depois em 1366×768. O deslocamento acumulado observado foi zero nas 20 amostras.

O ensaio mede o ambiente local e a reconstrução do build no Chromium. Rede pública, cache de produção e dados de usuários dependem de aferição própria. A mediana local de LCP aumentou, apesar da variante mais leve. Resultados brutos em `/tmp/aceff-task009-after/performance.jsonl`.

## Validação automatizada

- Lint, Prettier, TypeScript, auditoria estática de identidade, validação de conteúdo e os builds padrão e demonstrativo passaram.
- Vitest passou em 50 casos, incluindo dois testes de caminhos, variantes e dimensões de apresentação.
- Playwright passou em 92 casos por cenário público, Instagram e WhatsApp sintético. A matriz de enquadramentos usa os nove viewports e compara proporção das fotos e interseção da imagem com título e ações do hero.
- A prévia passou nos três testes focados de Playwright, incluindo enquadramento editorial, rotas, proporção no lightbox e retorno de foco por teclado. Os testes foram integrados aos comandos existentes.
- G5 aguarda a revisão humana. [REV-008](../../reviews/REV-008-enquadramento-fotografico.md)
