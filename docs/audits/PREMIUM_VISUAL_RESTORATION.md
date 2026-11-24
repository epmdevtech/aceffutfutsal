# Restauração da direção de arte da ACEFF

Auditoria de 2026-11-24. Linha de base `develop` em `93aaf1b` e diff local da TASK-009. G1, G2 e G3 aprovados por Elessandro / EPMDEVTECH. A restauração local segue para revisão G5. [SPEC-007](../../specs/SPEC-007-restauracao-visual-aceff.md) · [TASK-010](../../tasks/TASK-010-restauracao-visual-aceff.md) · [REV-009](../../reviews/REV-009-restauracao-visual-aceff.md)

## Referências recuperadas

| Elemento | Referência e evidência |
| --- | --- |
| Hero | O hero com foto de fundo e texto central chegou em `adabd59`, sob o G2 da TASK-005, e está no arquivo de `93aaf1b`. O G5 da TASK-005 segue pendente. As capturas anteriores da TASK-009 documentam essa composição em nove viewports. [DESIGN-002](../../specs/DESIGN-002-refinamento-identidade-aceff.md) · [REV-004](../../reviews/REV-004-identidade-visual-aceff.md) |
| Galeria | As referências fornecidas mostram o destaque vertical à esquerda, duas imagens menores no alto à direita, uma horizontal abaixo e duas horizontais na base. A prévia local da TASK-008, registrada no G5 e no commit `93aaf1b`, demonstra a distribuição com seis fotos reais da ACEFF. A geometria das referências fornecidas prevalece onde houver diferença. [DESIGN-005](../../specs/DESIGN-005-galeria-editorial.md) · [REV-007](../../reviews/REV-007-galeria-editorial.md) |
| Mural | O commit `2c2aee5` e o G5 da TASK-007 registram a composição clara, com moldura externa, escudo, CTA e três artes alinhadas sobre a superfície. [DESIGN-004](../../specs/DESIGN-004-vitrine-de-apoiadores.md) · [REV-006](../../reviews/REV-006-vitrine-de-apoiadores.md) |

As capturas fornecidas trazem exemplos de apresentação reprovada, incluindo a galeria em grade regular, a foto de treinos dentro de uma caixa e o hero em duas colunas. A imagem de galeria reprovada mostra oito miniaturas. A home local limita a seleção a seis. O endereço da captura fornecida não aparece no recorte. [Referências fornecidas](</tmp/aceff-task010-before/referencias.jpg>) · [Comparação visual](</tmp/aceff-task010-before/comparativo.jpg>)

## Diagnóstico

| Superfície | Causa confirmada | Mudança proposta |
| --- | --- | --- |
| Hero | O diff local substitui a imagem absoluta de fundo e o conteúdo centralizado por uma grade de duas colunas em desktop, com a foto em um bloco separado. O fundo anterior já tinha defeitos de enquadramento. Em 390×844, a derivada retrato e o `cover` mostravam cerca de 34% da largura original antes da sobreposição. | Recuperar a estrutura de `93aaf1b` e avaliar a geometria da foto por largura com a variante integral, preservando a hierarquia e os CTAs. [Auditoria de enquadramento](IMAGE_FRAMING_AUDIT.md) |
| Galeria da home | O diff local mantém as posições da grade de seis, porém adota `object-contain` em cinco posições com proporções fixas e `bg-surface` no acionador. As barras alteram o contorno visual das fotos, reduzem o destaque principal e interrompem os alinhamentos. | Preservar a disposição aprovada com recortes seguros e proporções por posição. |
| Galeria completa e filtros | Ambos usam células fixas de proporção 4:3. O diff aplica `object-contain` a fotos horizontais, quadradas e verticais nessas células. | Usar espaços compatíveis com a orientação e conservar a foto integral no lightbox. |
| Sobre, Treinos e notícias | `AboutSection`, `MethodologySection`, `BlogCard` e `PostCover` usam molduras, cantos ou fundo em volta das fotos. A imagem vertical de Treinos fica centralizada num quadro mais largo, e `PostCover` repete o texto alternativo como legenda. Formação e Categorias não têm foto própria no estado auditado. | Integrar as fotos ao layout e preservar legendas com informação editorial confirmada. |
| Apoiadores | Vite e SSG recebem um modo por build. `getSponsorWall` lê as três artes apenas em `sponsor-demo` e `getGallery` disponibiliza o acervo para revisão apenas em `gallery-demo`. A ausência das marcas na prévia da galeria decorre dessa seleção. Os três arquivos de entrada e os três arquivos da saída demonstrativa têm hashes correspondentes. | Habilitar uma prévia local combinada em `5219`, com a mesma verificação dos arquivos, identificação de demonstração e regras de publicação pública. |
| Arquitetura da home | `HomePage` monta `CompetitionsSection`, que reúne a foto do hero, o título “A ACEFF em quadra” e CTAs redundantes. O cabeçalho, o rodapé e a navegação estática da home já apontam para `/campeonatos`. `GallerySection` mostra o aviso interno quando a galeria está em modo de demonstração. | Retirar a seção e o aviso editorial. Conservar os acessos existentes a Campeonatos e a identificação comercial no mural. |

## Acervo e marcas

Os 12 originais de fotografia em `/home/elessandro/Imagens/aceffutsal` foram inspecionados em folha de contato. A equipe campeã, a celebração com a taça, a condução de bola, a volta olímpica, a comemoração, a equipe perfilada e a comunidade são os registros associados ao hero e à seleção inicial. Idealizadores, treino, orientação e os dois retratos de atletas completam os 12 arquivos. A foto vertical do treinador já traz uma pessoa cortada no extremo esquerdo. Na celebração coletiva, parte dos rostos já está próxima da borda do original. [Folha do acervo](</tmp/aceff-task010-before/acervo.jpg>) · [Inventário por uso](IMAGE_FRAMING_AUDIT.md)

| Arte demonstrativa | Arquivo local | Dimensões |
| --- | --- | --- |
| Vertys | `build/sponsor-input/images/sponsors/vertys.png` | 169 × 40 px |
| Primato Cooperativa Agroindustrial | `build/sponsor-input/images/sponsors/primato.png` | 1374 × 804 px |
| Omegasat | `build/sponsor-input/images/sponsors/omegasat.png` | 311 × 46 px |

Os arquivos são os mesmos da demonstração registrada na REV-006. A arte Vertys usa a assinatura Energy Group, cuja correspondência com a referência do inventário ainda depende de confirmação. Os três vínculos, as artes para produção e as autorizações de publicação do catálogo da galeria seguem pendentes. Os usos compartilhados de mídia em outras seções seguem o contrato vigente. [Inventário dos apoiadores](SPONSORS_VISUAL_REFACTOR.md) · [Inventário da galeria](GALLERY_EDITORIAL_REFACTOR.md)

## Evidências de linha de base

- A auditoria da TASK-009 contém capturas das cinco rotas, imagens da home, lightbox e métricas em nove viewports. Os diretórios `aceff-task009-before` e `aceff-task009-after` sob `/tmp` representam `93aaf1b` e o diff local, respectivamente.
- A galeria aprovada está registrada em `/tmp/aceff-task008-after/galeria-{largura}.png`. Foram comparadas as capturas de 1366 px com a referência fornecida e a versão local.
- A auditoria anterior do mural contém nove capturas da seção no modo da galeria em `/tmp/aceff-task010-before/mural-atual-{largura}.png`. As capturas `mural-sponsor-demo-390.png` e `mural-sponsor-demo-1366.png` mostram as três artes na prévia de apoiadores.
- A nova captura de linha de base em `/tmp/aceff-task010-before/current` tem 117 imagens, 13 por viewport. O Playwright carregou cinco rotas da prévia da galeria e a home da prévia de apoiadores. Foram 54 respostas HTTP 200, sem exceções de página, falhas nas imagens ou overflow horizontal. Os três logotipos foram decodificados nas nove larguras com as dimensões do manifesto. As folhas de contato foram revisadas, junto aos recortes detalhados do comparativo. [Mobile](</tmp/aceff-task010-before/current/elementos-320-390.jpg>) · [Tablet](</tmp/aceff-task010-before/current/elementos-430-1024.jpg>) · [Desktop](</tmp/aceff-task010-before/current/elementos-1366-1920.jpg>)
- A matriz usa 320×568, 375×667, 390×844, 430×932, 768×1024, 1024×768, 1366×768, 1440×900 e 1920×1080.

## Implementação e comparação visual

- **Hero.** O fundo fotográfico, o título central, a tipografia, a ordem dos textos e os CTAs foram recuperados no desktop. O enquadramento usa a posição superior e a foto original da equipe. Para acomodar rostos e taça, a altura passou de 768 px na referência para 847 px a 1366 e 1131 px a 1920. Em mobile e tablet, a foto integral ocupa a largura após as ações. Em 390 px, o hero passou de 768 para 981 px. O texto fica livre dos rostos e o CTA principal fica na primeira dobra nas nove medidas. [Comparativo](</tmp/aceff-task010-after/final/comparativo.jpg>)
- **Galeria editorial.** Mantém as seis fotos da seleção aprovada. O destaque vertical ocupa duas linhas à esquerda, com duas imagens horizontais no alto à direita, uma terceira abaixo delas e duas na base. As miniaturas preenchem seus espaços. A imagem principal ocupa a primeira linha inteira no mobile. Filtros e catálogo usam as proporções dos ativos, e a foto ampliada mantém a imagem integral. [Home a 1366 px](</tmp/aceff-task010-after/final/1366/galeria.png>) · [Galeria completa](</tmp/aceff-task010-after/final/1366/galeriaCompleta.png>)
- **Fotografias institucionais.** Sobre mantém o retrato, a legenda abaixo e as fotos de comunidade e treino. Treinos e o blog usam retratos proporcionais sem moldura. A capa do artigo é compartilhada por React e SSG. A seção “A ACEFF em quadra”, seus dois CTAs e o aviso interno da galeria foram retirados. A rota de Campeonatos aparece na navegação do cabeçalho e rodapé. [Treinos](</tmp/aceff-task010-after/final/1366/treinos.png>) · [Notícia](</tmp/aceff-task010-after/final/1366/artigo.png>)
- **Mural.** O modo `prototype` reúne as seis fotos e os PNGs de Vertys, Primato e Omegasat. As três artes foram decodificadas nas nove larguras. O mural mantém as proporções e a composição clara com escudo, moldura e CTA. A prévia roda em loopback e tem `noindex` e bloqueio em `robots.txt`. O build público continua sujeito aos registros de autorização. [Mural em 390 px](</tmp/aceff-task010-after/final/390/mural.png>) · [Mural em 1366 px](</tmp/aceff-task010-after/final/1366/mural.png>)

| Foto da seleção | Enquadramento aplicado e inspecionado |
| --- | --- |
| Celebração com taça | Quadro vertical com taça e reação central em desktop. Faixa 3:2 no mobile. Os rostos periféricos já junto às bordas do original permanecem no arquivo integral. |
| Condução de bola | Quadro horizontal 7:6, com margem para a cabeça e a bola. |
| Volta olímpica | Quadro horizontal com foco no percurso e no troféu. O lightbox mostra o contexto integral. |
| Comemoração em quadra | Faixa prioriza os rostos e o gesto. A ação completa fica disponível no lightbox. |
| Equipe perfilada | Faixa horizontal atravessa a fileira de rostos do original vertical. |
| Comunidade da ACEFF | A célula mantém a proporção 3:2 e conserva as laterais do grupo. |

O Playwright gerou 117 capturas finais, 13 por viewport, e registrou 54 respostas HTTP 200, sem exceções de página, falhas de imagem ou overflow horizontal. Foram inspecionadas as folhas de contato, o comparativo e os recortes de referência. [Mobile](</tmp/aceff-task010-after/final/superficies-320-390.jpg>) · [Tablet](</tmp/aceff-task010-after/final/superficies-430-1024.jpg>) · [Desktop](</tmp/aceff-task010-after/final/superficies-1366-1920.jpg>)

### Arquivos afetados

- Home e fotos em `src/features/home/`, `src/data/gallery.ts` e `src/data/photo-frames.ts`. Vitrine e capa de notícias em `src/features/blog/BlogCard.tsx` e `src/features/blog/PostCover.tsx`.
- Prévia em `package.json`, `vite.config.ts` e `scripts/{preview-modes,gallery,sponsor-wall,generate-pages}.ts`.
- Cobertura em `playwright.config.ts`, `tests/e2e/{gallery-editorial,home,photo-framing,sponsors}.spec.ts` e `tests/unit/gallery.test.ts`.
- Documentação em `PROJECT.md`, `docs/{DEPLOYMENT,DESIGN_SYSTEM,IMAGE_AUDIT}.md`, `knowledge/stack.md` e artefatos SDD da TASK-010.

## Validação técnica

- Lint, Prettier, TypeScript, auditoria estática de design, validação de conteúdo e Vitest passaram. Vitest executou 51 testes em sete arquivos, incluindo a recuperação de um filtro sem fotos. Os builds público, combinado e das duas prévias isoladas passaram.
- Playwright aprovou 92 casos no build público com Instagram, 92 no cenário de WhatsApp sintético e cinco casos específicos da prévia combinada. O build público foi verificado em HTML, JavaScript e disco para excluir as marcas pendentes e o acervo exclusivo da prévia. Os três PNGs gerados na demonstração têm o mesmo SHA-256 dos arquivos de entrada.
- A prévia em `127.0.0.1:5219` respondeu HTTP 200 nas cinco rotas. A verificação do servidor em execução confirmou as seis fotos, as três artes e o acesso a Campeonatos pelo rodapé em 390 e 1366 px.
- A prova geométrica do hero projetou a região dos rostos e a taça do original 1170 × 780 sobre os nove viewports. A matriz verificou a visibilidade de ambas as regiões e a ausência de interseção entre os rostos e os textos. A verificação da capa confirmou proporções e dimensões no HTML estático.
- Com a sobreposição de 68% do vinho escuro sobre a região mais clara possível da foto, o contraste calculado permanece em pelo menos 6,79:1 para texto branco e 5,63:1 para texto secundário. Playwright também verificou foco e navegação por teclado nos controles afetados.
- O G5 e as autorizações institucionais permanecem pendentes. Docker, Wrangler e GitHub Actions preservam as configurações existentes.

### Desempenho

Cinco repetições por versão e tamanho no Chromium, em páginas novas, compararam o build de `93aaf1b` com o build restaurado. O cenário móvel usou CPU a um quarto da velocidade, com ambos os builds servidos a partir do disco por interceptação de requisições. A mediana de LCP ficou em 892 → 884 ms a 390×844 e em 308 → 304 ms a 1366×768. O CLS observado foi zero nas 20 amostras. A variante escolhida a 390 px passou de 99.132 para 68.694 bytes. As diferenças de tempo ficaram próximas da variabilidade das amostras. [Medições brutas](</tmp/aceff-task010-after/performance.jsonl>)

## Handoff — 2026-11-24 — TASK-010

```yaml
task: TASK-010
spec: SPEC-007
from: Codex
to: EPMDEVTECH
state: parcial
```

**Feito.** G1 a G3 aprovados. Restauração aplicada e capturada nos nove viewports. Prévia combinada construída com a seleção e as três artes. Verificações e limitações registradas neste relatório.

**Pendente.** Parecer independente G5. Autorizações de imagens e artes na produção seguem com os registros próprios da ACEFF.

**Decisões registradas.** `93aaf1b` serve como referência de estrutura para o hero. As referências fornecidas e o G5 da TASK-008 orientam a galeria. A prova combinada usa o contexto local autorizado. [DESIGN-007](../../specs/DESIGN-007-restauracao-visual-aceff.md)

**Riscos.** O enquadramento da equipe aumenta a altura do hero. A confirmação das autorizações e da assinatura Vertys permanece aberta.

**Próximo passo.** Conferir a prévia combinada em `http://127.0.0.1:5219` e registrar o parecer na REV-009.

**Arquivos tocados.** Componentes, scripts, testes e documentos listados na seção de arquivos. As evidências de navegador estão em `/tmp/aceff-task010-after`.
