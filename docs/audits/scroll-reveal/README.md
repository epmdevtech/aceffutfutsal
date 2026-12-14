# Auditoria de Scroll Reveal da Aceffut

O baseline representa o build público local com a Hero geométrica, em revisão para a SPEC-044, antes do Scroll Reveal. A auditoria partiu dos oito URLs do sitemap público. O checkout de referência está em `ddb4d65`. A coleta usou o contêiner público de revisão, sem registrar um hash do manifesto do contêiner. [Revisão da Hero](../../../reviews/REV-045-hero-geometria-tatica.md) · [DISC-041](../../../specs/DISC-041-scroll-reveal.md)

## Inventário e matriz preliminar de aplicação

A coluna de efeitos é uma proposta para G2. A primeira dobra, todo candidato a LCP e as ações essenciais têm prioridade sobre a revelação. O mobile usa movimentos curtos, sem deslocamento lateral ou máscaras em fotos. Em movimento reduzido, **Direto** significa estado final imediato, com a geometria final do traço, sem atraso, deslocamento ou máscara de entrada.

| Rota | Seção e componente | Efeito desktop e motivo | Mobile | Movimento reduzido | Risco e exclusões |
| --- | --- | --- | --- | --- | --- |
| `/` | Abertura e indicadores em `HeroSection` | Line Reveal pontual em um traço tático decorativo, para apresentar a geometria | Traço curto se o piloto confirmar fluidez | Direto | Repaint do SVG. O H1, a foto, o CTA, a faixa e o contorno final permanecem legíveis e intactos desde a abertura |
| `/` | Apresentação institucional em `HomePage` | Fade Up no texto para marcar a passagem da Hero. Image Mask na foto da comunidade, uma vez, abaixo da dobra | Fade Up curto no texto, Fade In na foto elegível | Direto | A máscara pode ampliar a área de pintura. Preservar reserva de espaço, recorte, carregamento e link para Sobre |
| `/` | Destaque e lista em `HomeNews` | Fade Up no texto secundário. Stagger somente quando houver vários resumos abaixo da dobra | Fade Up curto | Direto | O catálogo público atual tem uma notícia. Capa e links preservam carregamento e acesso |
| `/` | Prévia de fotos em `GallerySection` | Fade Up na apresentação. Scale discreto em poucas miniaturas abaixo da dobra | Fade In pontual | Direto | Limitar fotos simultâneas. Botões, foco, diálogo e link para Galeria ficam fora dos efeitos |
| `/` | Marcas em `HomeSponsors` | Fade In no agrupamento abaixo da dobra, preservando reconhecimento das marcas | Fade In curto | Direto | Sem alteração das artes, proporções ou lazy loading |
| `/` | Polos de treino em `HomeLocations` | Stagger entre os dois resumos dos polos para orientar a comparação | Intervalo curto | Direto | O título e os links de rota ficam acessíveis. Aplicar o efeito à informação complementar |
| `/sobre` | Abertura, idealizadores e cenas da Aceffut em `AboutSection` | Fade lateral curto em bloco editorial abaixo da dobra. Máscara apenas em cena secundária, após evidência do piloto | Fade Up no texto e Fade In na mídia elegível | Direto | Foto dos idealizadores candidata a LCP. Verificar bordas transformadas e preservar a abertura |
| `/sobre` | História e pilares em `AboutSection` | Fade Up nos títulos e Stagger nos itens de marcos e pilares, para distinguir grupos | Fade Up com intervalo curto | Direto | Preservar acesso direto a `#historia` e `#pilares`, inclusive antes da primeira interação |
| `/formacao` | Introdução, fundamentos e treino em `MethodologySection` | Stagger nos itens de aprendizagem abaixo da dobra, para evidenciar a sequência | Fade Up curto nos itens | Direto | Proteger o parágrafo e a foto de treino, candidatos a LCP. O CTA para `#formacao` fica imediato |
| `/formacao` | Etapas, categorias e painel em `FormationSection` | Fade Up no texto introdutório abaixo da dobra | Fade Up curto | Direto | Preservar seletor, âncora, CTA e transição existente ao trocar de categoria. Seleção e painel ficam fora do Scroll Reveal |
| `/galeria` | Apresentação e coleção em `GallerySection` e `GalleryMasonry` | Scale ou Fade In em poucas miniaturas secundárias à medida que entram na vista | Fade In curto | Direto | Proteger o H1 e as imagens da primeira dobra, o lazy loading e a ordem do DOM. Filtros, botões e lightbox permanecem imediatos. Filtrar ou fechar a foto não repete efeitos |
| `/apoiadores` | Abertura e marcas em `SponsorsSection` | Fade In em grupos secundários de logotipos; preservar a leitura da vitrine | Fade In curto | Direto | Abertura e primeiras marcas disponíveis desde o início. Preservar cor, proporção e legibilidade |
| `/apoiadores` | Impacto esportivo e social em `SponsorImpact`; contato em `SponsorContact` | Fade Up nos textos de apoio elegíveis, com pequenas sequências onde existirem grupos | Fade Up curto | Direto | Proteger parágrafo de impacto visível na primeira dobra desktop. Contato, mensagem, cópia e fontes ficam acessíveis |
| `/matriculas` | Consulta e mensagem em `EnrollmentSection` | Conteúdo imediato para facilitar a consulta | Direto | Direto | A abertura e o resumo são candidatos a LCP. Seleção, aviso, Instagram e cópia ficam fora do sistema |
| `/matriculas` | Polos, mapa e FAQ em `LocationSection`, `LocationMap` e `FAQSection` | Fade Up nos textos secundários elegíveis de localização e FAQ | Fade Up curto | Direto | Proteger o H2 de localização quando estiver na primeira dobra. Endereços essenciais, rotas, mapa e controles do FAQ permanecem imediatos |
| `/noticias` | Busca, filtros e listagem em `BlogListPage` e `BlogCard` | Stagger nos resumos de notícias secundárias já abaixo da dobra quando houver mais itens | Fade Up curto | Direto | O catálogo atual tem uma notícia. Sua capa é candidata a LCP. Busca, filtros, links e resultados de interação permanecem disponíveis |
| `/noticias#aceffut-na-midia` | Imprensa em `PressCoverage` | Fade Up nos textos complementares | Fade Up curto | Direto | É uma seção de Notícias. Acesso direto por fragmento mostra o alvo imediatamente |
| `/noticias/metodologia-iniciacao-ao-rendimento` | Capa, artigo e materiais complementares em `BlogPostPage` | Fade In apenas em complemento editorial elegível abaixo da dobra | Fade In curto | Direto | Proteger capa, título, todos os parágrafos, ações de compartilhamento e links. Se não houver complemento elegível, o artigo fica estático |
| Todas | `Header`, menu móvel, `Footer` e `BackToTop` | Conteúdo imediato | Direto | Direto | Preservar navegação, foco, estados do menu e retorno ao topo |
| 404 | `NotFoundPage` | Conteúdo imediato | Direto | Direto | Preservar status, diretiva de indexação e ação de retorno |

### Conteúdo condicional

- Categorias são parte de Formação. Localização, polos e contato de matrícula ficam em Matrículas, com resumo dos polos na Home. O contato de patrocínio integra Apoiadores.
- O build público local respondeu 404 para `/equipe`, `/conquistas`, `/atletas-revelados`, `/projetos-sociais`, `/transparencia`, `/noticias/resultados-sub-12-sub-13-estadual-nfp-2025` e `/noticias/sub-10-terceiro-lugar-copa-nfp-2026`. A prévia combinada respondeu 200 com `noindex, nofollow` nos sete casos. Para Equipe, a proposta prevê Fade In de retratos secundários e entrada curta das informações introdutórias quando o catálogo oficial estiver elegível. Os controles e o ciclo de vida do carrossel ficam fora da revelação.
- O build de prévia inclui também conteúdo condicional em páginas compartilhadas, como Conquistas e Projetos sociais na Home e indicadores em Sobre. A regressão deve confirmar esse isolamento editorial e inspecionar componentes compartilhados no modo de prévia. [Registro HTTP](baseline/controles.json) · [Catálogo e seleção de rotas](../../../src/app/site-pages.tsx)

## Arquitetura e controles atuais

| Área | Resultado da inspeção |
| --- | --- |
| Renderização | React 19, Vite 6, TypeScript e Tailwind 4. `scripts/generate-pages.ts` grava HTML pré-renderizado em cada rota. A entrada do browser usa `createRoot` em Strict Mode. `AppRoutes` monta o layout com cabeçalho, conteúdo e rodapé. O gerador usa o catálogo das páginas e monta o HTML estático do blog, que deve ser conferido junto com a árvore do browser |
| Navegação | Os links são âncoras HTML e a transição medida de Home para Sobre carregou um documento novo. A volta usou `back_forward`, com restauração configurada como `auto`. A sonda registrou o modo de restauração e a rota, sem medir a posição restaurada. Dentro do browser, o React Router lê a rota, atualiza metadados e gerencia fragmentos, inclusive o foco em `#main-content` e os redirecionamentos legados |
| Movimento presente | `globals.css` reúne tokens de cor, tipo, moldura e reflow, rolagem suave CSS e entrada do menu móvel. O modo reduzido abrevia animações e transições e desabilita a rolagem suave CSS. A formação já anima a troca da foto por CSS e o carrossel de Equipe respeita a preferência em sua própria interação. O manifesto de dependências não inclui biblioteca de animação |
| Observadores e interações | `BackToTop` observa um sentinela, gerencia seu estado e transfere o foco para a marca ao subir. `LocationMap` usa interseção para iniciar a medição do mapa e `ResizeObserver` para acompanhar seu tamanho. `GalleryMasonry` também mede largura com `ResizeObserver`. A galeria tem filtros e diálogo de fotos. O fluxo de Matrículas contém mensagem copiável, rotas externas e FAQ |
| Falha reproduzida | Tornar `window.IntersectionObserver` indisponível antes de carregar o build provocou exceção e removeu o `main` na Home e em Matrículas. O primeiro ponto afeta o layout compartilhado. O segundo é o observador de ativação do mapa. A proposta inclui proteção mínima desses controles no piloto |
| Imagens | A Hero usa WebP responsivos, dimensões no HTML e carregamento prioritário. A apresentação e a galeria usam variantes com `srcset` e `sizes`, reserva de espaço e carregamento tardio. A capa editorial é compartilhada entre browser e HTML estático. A geometria, a variante pedida e a descoberta da imagem precisam ser verificadas antes de aplicar efeitos abaixo da dobra |
| SDD e QA | Perfil `default`, autonomia A2. Gates em `AGENTS.md`, `standards/quality-gates.md` e `workflows/feature.md`. Nenhum hook Git local ativo identificado. GitHub Actions tem CI e Quality. A recuperação usou a habilidade de histórico. A QA usa os scripts do `package.json` e a infra Playwright da aplicação |

[Entrada do browser](../../../src/main.tsx) · [Rotas](../../../src/app/routes.tsx) · [Gerador estático](../../../scripts/generate-pages.ts) · [CSS global](../../../src/styles/globals.css) · [Testes E2E](../../../tests/e2e) · [Configuração Playwright](../../../playwright.config.ts)

## Linha de base e reprodução

Foram observadas 8 rotas × 6 combinações de viewport, de 320 × 568 a 1920 × 1080, com HTTP 200, sem overflow horizontal nem exceções de página nos cenários normais. Há 16 capturas da primeira dobra em 390 × 844 e 1440 × 900. As oito rotas também entregaram o H1 no HTML com JavaScript desligado. Essa sonda verifica a renderização inicial. [Matriz e caminhos das capturas](baseline/rotas.json) · [Home mobile](baseline/screenshots/home-390x844.png) · [Home desktop](baseline/screenshots/home-1440x900.png) · [HTML sem JavaScript](baseline/sem-js.json)

Medianas de três navegações por rota e perfil, Chromium 159.0.8154.6, cache desabilitado e origens externas bloqueadas. Mobile com viewport de 412 × 823, DPR 1,75, CPU em 4× de desaceleração, latência de 150 ms e download de 200.000 B/s. Desktop com 1440 × 900 e sem limitação artificial de rede ou CPU.

| Rota | LCP móvel / desktop em ms | CLS móvel / desktop | Candidato a LCP móvel / desktop | Requisições móvel / desktop¹ |
| --- | ---: | ---: | --- | ---: |
| `/` | 1.680 / 352 | 0,00233 / 0,01155 | Foto da Hero / foto da Hero | 8 / 18 |
| `/sobre` | 2.464 / 312 | 0,00643 / 0,00409 | Retrato dos idealizadores / mesmo retrato | 6 / 9 |
| `/formacao` | 780 / 284 | 0,00048 / 0,00086 | Parágrafo de abertura / foto do treino | 7 / 7 |
| `/galeria` | 1.564 / 304 | 0 / 0,00001 | Foto inicial / mesma foto | 18 / 18 |
| `/apoiadores` | 732 / 240 | 0,00022 / 0,00012 | Parágrafo de abertura / parágrafo de impacto | 9 / 9 |
| `/matriculas` | 784 / 324 | 0 / 0,00599 | Parágrafo de abertura / título de localização | 5 / 6 |
| `/noticias` | 2.548 / 296 | 0,06809 / 0,04341 | Capa da notícia / mesma capa | 7 / 7 |
| `/noticias/metodologia-iniciacao-ao-rendimento` | 1.868 / 244 | 0 / 0,00001 | Capa do artigo / mesma capa | 7 / 7 |

¹ Contagem da amostra com LCP mediano, incluindo a navegação e os recursos da própria origem. A transferência de JavaScript nessa amostra foi de 127.212 bytes em todas as rotas e nos dois perfis. As long tasks de carga estão nos dados brutos. A amostra inicial não cobre fluidez durante scroll, memória de sessões sucessivas ou INP de campo. [Amostras brutas](baseline/desempenho.json)

Com o build público servido na porta estrita 5219 e Chromium instalado pelo Playwright, use a origem que serve esse build. Grave uma nova coleta fora da linha de base:

```bash
ACEFF_MOTION_URL=http://127.0.0.6:5219 node docs/audits/scroll-reveal/capture-baseline.cjs /tmp/aceffut-scroll-reveal
```

## Verificação proposta para o piloto

- Validar estado inicial, foco, fragmentos diretos, rolagem em ambos os sentidos, voltar ao topo, restauração da posição pelo histórico e preferência de movimento reduzido em uso. Simular JavaScript indisponível, inicialização interrompida e ausência do observador. Verificar conteúdo visível antes da inicialização e recuperação se a preparação falhar.
- Medir LCP, CLS, JS, requisições e long tasks com o mesmo perfil. Em separado, gravar a rolagem móvel e verificar observadores, elementos desconectados e memória após ciclos de navegação. Comparar as capturas inicial e final da Hero com a composição aprovada.
- Rodar os testes Playwright existentes de navegação, rolagem, Home editorial, enquadramento, Formação, Galeria, Notícias, Apoiadores e HTML estático. Completar a cobertura específica de Scroll Reveal para filtros, troca de categoria, fechamento de diálogo, interação por teclado, zoom de 200%, ultrawide e orientação horizontal.

O [DISC-041](../../../specs/DISC-041-scroll-reveal.md#7-aprovação-g1) registra o recorte aprovado. O [QA do piloto](implementation-review/README.md) reúne a comparação técnica e visual do build local encaminhado ao G5.

A SPEC-046 estende o comportamento ao catálogo público e às rotas condicionais da prévia. As capturas, as medições e os registros de interação ficam na auditoria da expansão. [QA da expansão](expansion-review/README.md)
