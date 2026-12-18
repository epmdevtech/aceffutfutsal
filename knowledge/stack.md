# Stack

> Definida na [ADR-0002](../adr/0002-stack-frontend-ssg.md) e na [SPEC-001](../specs/SPEC-001-site-institucional.md).

## Linguagem e runtime

| Item | Valor | Origem |
| --- | --- | --- |
| Linguagem principal | TypeScript 5.7+ | ADR-0002 |
| Runtime de desenvolvimento | Node.js 22 LTS | ADR-0002 |
| Gerenciador de pacotes | pnpm 10.33.0 em CI e Docker | Dockerfile / workflows |

## Frameworks e bibliotecas

| Camada | Escolha | Origem |
| --- | --- | --- |
| Aplicação | React 19 + Vite 6 | ADR-0002 |
| Estilização | Tailwind CSS 4 + Lucide React, com transições CSS | ADR-0002 / TASK-005 |
| Blog & Conteúdo | Markdown estático com Frontmatter e Zod | ADR-0002 |
| Formulários | React Hook Form + Zod | ADR-0002 |
| Testes unitários | Vitest + React Testing Library | ADR-0002 |
| Testes E2E | Playwright | ADR-0002 |
| SSG / Prerendering | HTML gerado no build por rota | ADR-0002 |

## Comandos

```bash
# instalação de dependências
pnpm install

# executar em desenvolvimento (porta 5219)
pnpm dev

# testes unitários
pnpm test

# testes E2E
pnpm test:e2e

# auditoria estática e lint
pnpm audit:design
pnpm lint
pnpm format:check

# typecheck
pnpm typecheck

# build de produção + SSG
pnpm build

# preview do build
pnpm preview
```

## Ambientes

Para medir LCP, sirva o resultado de `pnpm build` com `pnpm preview` e execute o Lighthouse sobre esse ambiente. Use os perfis móvel e desktop separadamente e registre o tempo de bloqueio quando o LCP variar entre execuções. [Linha de base da REV-001](../reviews/REV-001-site-institucional.md)

Em `#sobre`, `srcSet` usa as miniaturas auditadas e os WebP originais. `sizes` acompanha as colunas. O `PhotoFrame` faz o recorte com `object-fit: cover`; a moldura deslocada fica na camada externa para evitar que seja recortada. O teste fotográfico projeta no quadro as regiões dos rostos, do grupo e do troféu. [TASK-057](../tasks/TASK-057-redesign-sobre.md)

Quando o envio substitui o formulário por uma confirmação, o foco vai para o título de confirmação. O reinício retorna ao primeiro campo. O título visível da foto no lightbox funciona como região de anúncio nas mudanças por teclado. [Verificação com Orca na REV-001](../reviews/REV-001-site-institucional.md)

O Wrangler 3.114.17 rejeita `assets.binding` em uma configuração que entrega apenas assets. A configuração corrigida passou no dry-run com o diretório `dist` e as regras de roteamento existentes. [TASK-003](../tasks/TASK-003-wrangler-assets-estaticos.md)

O formulário usa o mesmo `EnrollmentSchema` que os testes unitários. A galeria usa `GalleryInventorySchema` em `pnpm validate:content`, antes de gerar os posts, e no Vitest. A categoria `Todos` pertence ao filtro da interface. Os itens do inventário usam as categorias de foto. [TASK-004](../tasks/TASK-004-cobertura-schemas-zod.md)

A TASK-005 centralizou a paleta em `src/styles/globals.css` e passou a verificar estilos renderizados, CTAs, imagem, console e overflow nas rotas públicas. O build gera a página 404 para a prévia e para o roteamento estático do Wrangler. [Design system](../docs/DESIGN_SYSTEM.md) · [TASK-005](../tasks/TASK-005-auditoria-identidade-aceff.md)

Ao medir o Hero com o Lighthouse móvel, confira a largura e o DPR do perfil, além do arquivo efetivamente pedido. A derivada de 800 px cobre o perfil de 412 px com DPR 1,75. Na SPEC-044, a indicação de `100vw` no mobile conserva a mesma seleção no preload e na renderização. Subtrair a margem visual do slot fez o Chromium buscar as duas variantes de 640 e 800 px nesse perfil. No desktop, `sizes` acompanha a transição ao Grid em 1024 px, com teto de 1120 px no ultrawide. [REV-004](../reviews/REV-004-identidade-visual-aceff.md#experimento-com-a-fotografia-do-hero) · [Medições da SPEC-044](../docs/audits/hero-tactical-geometry/implementation-review/desempenho.md)

A verificação direta da TASK-005 usou cinco pares de navegações com limitação de CPU e rede aplicada pelo Chromium, cache frio e o mesmo perfil nos dois builds. Registre a medição direta e o resultado simulado do Lighthouse quando houver divergência. [Condições e dados do CA-07](../reviews/REV-004-identidade-visual-aceff.md#verificação-direta-do-ca-07-em-2026-12-03)

O Vite e o SSG usam o mesmo filtro para incluir uma marca com vínculo, publicação e arquivo aprovados. A demonstração opt-in lê artes e manifest em `build/sponsor-input` e escreve em `build/sponsor-demo`. Verifique `dist` para confirmar a separação das artes. [Operação](../docs/DEPLOYMENT.md) · [TASK-007](../tasks/TASK-007-vitrine-de-apoiadores.md)

O inventário editorial da galeria é mantido em `src/data/gallery.ts`. O script de imagem gera as derivadas, e `pnpm validate:content` verifica a estrutura e os caminhos. Vite e SSG compartilham o filtro de autorização. Os arquivos exclusivos pendentes ficam fora de `dist`; a prévia de curadoria usa `pnpm build:gallery-demo` e `pnpm preview:gallery-demo`. [TASK-008](../tasks/TASK-008-galeria-editorial.md)

Use `pnpm build:prototype` e `pnpm preview:prototype` para conferir o catálogo de revisão e as artes de `build/sponsor-input` na mesma prévia em loopback. `gallery-demo` e `sponsor-demo` também permitem conferir cada superfície isoladamente. O Wrangler publica `dist`. [Auditoria de restauração visual](../docs/audits/PREMIUM_VISUAL_RESTORATION.md)

A seção `#formacao` usa as seis fotos da jornada autorizadas em `src/data/categories.ts`. O build inclui as variantes WebP aprovadas para Formação e aplica a elegibilidade própria da galeria. O mesmo arquivo fornece os rótulos da jornada e do formulário. O CTA usa `#matricula` com a categoria selecionada. [TASK-011](../tasks/TASK-011-jornada-formacao.md)

As dimensões e variantes das fotos institucionais ficam em `src/data/photo-frames.ts`. O hero usa variantes responsivas da equipe premiada, e a capa integral da notícia é renderizada pelo mesmo componente em React e SSG. [TASK-010](../tasks/TASK-010-restauracao-visual-aceff.md)

O cabeçalho reúne os destinos da navegação principal no painel móvel. A faixa do Hero mostra a faixa etária de 5 a 17 anos e seis categorias por idade. A fotografia de destaque usa variantes WebP locais, e Barlow Condensed é servida localmente sob licença OFL. A apresentação institucional da Home usa a foto da comunidade do catálogo existente, em carregamento tardio, e oferece o link contextual para Sobre. [TASK-038](../tasks/TASK-038-apresentacao-institucional-home.md)

| Ambiente | Como sobe | URL | Observações |
| --- | --- | --- | --- |
| Local | `pnpm dev` | `http://localhost:5219` ou `http://aceffutfutsal.localhost` | Porta registrada em `PORTS.md` e Caddy |
| Docker | `docker compose up --build` | `http://localhost:5219` | Conteinerizado |
| Produção | Cloudflare Workers & Static Assets | Cloudflare | Deploy via GitHub Actions e Wrangler |

## Variáveis de ambiente

| Variável | Finalidade | Obrigatória |
| --- | --- | --- |
| `VITE_WHATSAPP_NUMBER` | Número internacional com apenas dígitos para o WhatsApp da coordenação | Configuração legada. A seção de matrícula encaminha ao Instagram conforme a SPEC-012 |
| `VITE_SITE_URL` | URL canônica para SEO e Open Graph | Opcional. Padrão `https://aceffut.epmdevtech.com.br` |
| `CLOUDFLARE_API_TOKEN` | Token de deploy Cloudflare no CI/CD | Sim (no GitHub Secrets) |
| `CLOUDFLARE_ACCOUNT_ID` | ID da conta Cloudflare no CI/CD | Sim (no GitHub Secrets) |

A Metodologia reutiliza o ativo responsivo `groupTraining` com recorte local de 22:27. O CTA usa a âncora `#formacao` e o comportamento de rolagem global. A autorização da fotografia se aplica à composição registrada na [REV-013](../reviews/REV-013-metodologia.md).

Em `#matricula`, a mensagem pronta é copiada pela Clipboard API. Quando o navegador recusa a cópia, o texto é selecionado para cópia manual e a região de status anuncia a orientação. [REV-014](../reviews/REV-014-matricula.md)

Em `#localizacao`, as coordenadas e os identificadores do Google Maps acompanham cada polo em `src/data/location.ts`. A base OpenStreetMap é pedida diretamente pelo navegador quando o mapa se aproxima da viewport. A seleção dos polos altera os marcadores e as ações da seção. [ADR-0003](../adr/0003-mapa-dos-polos.md) · [REV-015](../reviews/REV-015-localizacao.md)

O brasão da navegação e os favicons são gerados com `python3 scripts/generate-brand-icons.py`, a partir do JPEG preservado em `public/images/brand/`. Quando um ícone muda, use um novo nome de arquivo no HTML para evitar a reutilização do cache. [REV-016](../reviews/REV-016-acabamentos.md)

Em `/galeria`, o Masonry usa a proporção registrada no catálogo para reservar espaço e mede a largura da lista para distribuir as fotos. A sequência do DOM permanece a mesma do lightbox e da tabulação. [REV-017](../reviews/REV-017-galeria-completa.md)

A seção Equipe lê `src/data/team.ts`. A SPEC-018 limita o catálogo fictício à prévia combinada `prototype`, com aviso demonstrativo. Sem perfis oficiais, o build padrão omite a seção, os atalhos e os retratos fictícios. Vite e SSG usam o mesmo seletor. Identificadores técnicos e a URL do Instagram permanecem como cadastrados. [Operação e procedência](../docs/EQUIPE-ACEFFUT.md)

Para cobrir a equipe nos dois modos, execute `pnpm test:e2e tests/e2e/team-identity.spec.ts --grep-invert @prototype` após o build padrão e `ACEFF_PROTOTYPE=1 pnpm test:e2e tests/e2e/team-identity.spec.ts --grep @prototype` após o build da prévia. Rode os comandos em sequência para liberar a porta 5219 entre as execuções. [Evidências da TASK-021](../reviews/REV-019-publicacao-equipe.md)

O menu e os destinos elegíveis vêm de `src/app/site-navigation.ts` e `src/app/site-pages.tsx`. Conquistas entra na mesma lista que registra sua rota. Notícias tem `aria-current="location"` dentro das matérias. Header e footer renderizam a seleção no React e no HTML inicial. No footer, Transparência depende da rota e o aviso de demonstração depende do modo de build. Os fragmentos antigos da Home continuam encaminhados no navegador. [SPEC-019](../specs/SPEC-019-navegacao-por-paginas.md) · [SPEC-040](../specs/SPEC-040-navegacao-consistencia-editorial.md)

Quando um CTA tem o mesmo nome acessível no conteúdo principal e no rodapé, restrinja o locator do Playwright ao landmark correspondente e verifique cada destino. A busca global por “Informações sobre matrículas” duplicou o resultado na prova do rodapé editorial. [Evidência](../docs/audits/footer-editorial/README.md#evidências-e-limites-do-protótipo-anterior)

O botão fixo de retorno ao topo pode cruzar texto do rodapé durante a rolagem, mesmo com espaço livre na posição final. A grade do rodapé usa `--page-gutter` e a área segura do dispositivo para reservar a faixa lateral ocupada pelo botão. A revisão verificou essa reserva durante a rolagem e no zoom de 200%. [SPEC-048](../specs/SPEC-048-rodape-editorial.md) · [Medições em Chromium](../docs/audits/footer-editorial/g4/interaction.json)

Para verificar o fallback do rodapé, simule uma falha de `IntersectionObserver.observe` ao registrar um alvo dentro de `#site-footer`. Isso exercita a limpeza após o registro parcial dos alvos da página. Em `/#site-footer`, o fragmento precisa resolver também os descendentes do rodapé, inclusive o divisor. [REV-049](../reviews/REV-049-rodape-editorial.md#parecer-de-código-em-17122026)

Na galeria completa, o derivado opcional de 432 px atende a coluna única em viewports móveis intermediários. Para medir deslocamento, confira a caixa do item `li` do Masonry. A caixa visual da imagem inclui a transformação durante o hover e o Tilt. [Auditoria e manutenção](../docs/audits/photography/README.md#manutenção)

Em `/sobre#historia`, Vite e SSG usam o seletor de `src/data/history.ts`. A seção aparece com pelo menos dois registros elegíveis. Os três marcos estão em `published`, visíveis no build público e na prévia. O trilho muda de vertical para horizontal a 1024 px e usa o Scroll Reveal compartilhado. A prévia indica revisão quando inclui um registro em `review`. [SPEC-052](../specs/SPEC-052-redesign-sobre.md)

Em `/sobre#pilares`, o título da seção é H2 e os três controles do accordion ficam em H3. O HTML sem JavaScript expõe os três textos e figuras em sequência. Com JavaScript, a foto acompanha a seleção dentro do painel em telas estreitas e à direita a partir de 1024 px. A caixa fotográfica mantém 5:3 ao trocar os itens. [SPEC-052](../specs/SPEC-052-redesign-sobre.md)

Em `/sobre#indicadores`, Vite e SSG usam o seletor de `src/data/indicators.ts`. A prévia `prototype` mostra os dois registros em `review` com aviso editorial. O build público só incorpora registros `published` e omite a seção sem registros elegíveis. Cada item apresenta valor, período, escopo e fonte. [SPEC-022](../specs/SPEC-022-indicadores-institucionais.md)

Em `/matriculas`, `src/app/site-pages.tsx` usa o catálogo quando recebe exatamente um parâmetro `categoria` válido. A confirmação da categoria e a mensagem mudam juntas. O HTML estático entrega o modelo genérico e os links para Formação e para o Instagram. `src/data/location.ts` fornece os endereços ao resumo da Home, ao FAQ e à página de Matrículas. As rotas dos dois polos estão disponíveis no HTML inicial. A cópia do endereço usa o polo ativo e o mapa permanece na página de Matrículas. [SPEC-038](../specs/SPEC-038-refinamento-matriculas.md)

Em `/conquistas`, Vite e SSG usam o seletor de `src/data/achievements.ts` para apresentar os resultados por temporada. Cada registro em `review` só entra no modo `prototype` e aciona o aviso editorial. A aprovação para o build público é aplicada por registro em `publication`. A lista de temporadas elegíveis determina a rota, o link em Notícias e a inclusão no sitemap público. [SPEC-024](../specs/SPEC-024-acervo-esportivo.md)

A integração entre Notícias e Conquistas usa os `achievementIds` opcionais do frontmatter. O seletor em `scripts/post-content.ts` monta o catálogo elegível e valida as referências. React e SSG compartilham os vínculos calculados em `src/app/editorial-links.ts`. Para verificar uma nota em `review`, gere a prévia com `pnpm build:prototype`. [Fluxo editorial](../docs/EDITORIAL_WORKFLOW.md) · [SPEC-025](../specs/SPEC-025-integracao-editorial.md)

`src/data/trajectory-demo.ts` fornece a página de Trajetórias esportivas e o link em Formação somente ao modo `prototype`. Vite e SSG usam o mesmo seletor e `getSitePages` determina se a rota existe. O build público retorna 404 para `/atletas-revelados`. [SPEC-026](../specs/SPEC-026-trajetorias-esportivas.md)

`src/data/social-program.ts` seleciona o registro histórico de Projetos sociais para Vite e SSG. `getSitePages` usa a seleção para a rota `/projetos-sociais` e o link em Sobre. Um registro em `review` entra na prévia `prototype` com aviso editorial. A publicação no build padrão é controlada pelo campo `publication`. [SPEC-027](../specs/SPEC-027-projetos-sociais.md)

Em `/apoiadores`, `SponsorImpact` usa a fotografia do acervo via `PhotoFrame` e mantém os dois resumos históricos com fontes de `src/data/press.ts`. O painel `#patrocinio` usa o mesmo texto de `sponsorInquiry.message` para exibição e cópia e oferece o Instagram em nova aba. A chamada de Apoiadores configura `useCopyableText` para restaurar o rótulo inicial 2,5 s após o sucesso. Matrículas mantém o feedback sem temporizador. O divisor da faixa usa `data-reveal-on-scroll` para entrar pela rolagem no controlador comum. [SPEC-053](../specs/SPEC-053-redesign-apoiadores.md)

`src/data/transparency.ts` seleciona por publicação os registros de `/transparencia` no Vite e no SSG. O catálogo agrupa as referências por tipo e as ordena por ano. O comunicado mantém o ano do ciclo e a data da publicação em campos distintos. `getSitePages` ativa a rota e o acesso em Sobre quando há referências elegíveis. [SPEC-029](../specs/SPEC-029-transparencia.md)

`src/app/site-metadata.ts` centraliza a origem canônica padrão (`https://aceffut.epmdevtech.com.br`), a normalização de `VITE_SITE_URL` e a resolução de metadados compartilhada entre `scripts/generate-pages.ts`, `ShareButtons.tsx` e a sincronização client-side em `src/app/routes.tsx`. As prévias preservam `noindex, nofollow`, `sitemap.xml` vazio e `robots.txt` com `Disallow: /`. [SPEC-030](../specs/SPEC-030-host-canonico-metadados.md)

Valide a contagem e o conteúdo de `meta[name="description"]` com JavaScript desativado. A sincronização client-side deduplica as tags e pode esconder problemas do gerador. O SSG retira a description genérica do template, insere a description específica nas rotas válidas e deixa a 404 sem description. [REV-043](../reviews/REV-043-regressao-tecnica-refinamento.md)

A Home usa as três primeiras notícias do catálogo elegível já ordenado por data. O destaque exibe o resumo e a capa fotográfica quando disponível. A prévia mantém os avisos dos artigos em revisão. `PressCoverage` entrega a mesma referência e a âncora `/noticias#aceffut-na-midia` no React e no SSG. [SPEC-031](../specs/SPEC-031-destinos-editoriais-da-home.md) · [SPEC-037](../specs/SPEC-037-noticias-galeria-apoiadores-home.md)

No destaque com capa fotográfica, a Home empilha foto e texto abaixo de 360 px, posiciona o resumo abaixo do par foto e título de 360 a 639 px e reúne o texto à direita da foto a partir de 640 px. A capa usa as variantes do acervo e mantém a proporção natural. Em Notícias, o padrão `min-h-11` aplica 44 px à busca, aos filtros e à ação de limpar. Na prévia de Conquistas, `Sub-12` forma uma unidade no título e a escala intermediária a 768 px mantém o destaque em uma linha. [SPEC-041](../specs/SPEC-041-refinamento-visual-responsivo.md)

A composição fotográfica da Home dá preferência ao catálogo `gallery.home` e usa `gallery.full` para substituir imagens já exibidas acima. Os pontos focais se aplicam à seleção da Home e o lightbox carrega o original. O acesso à galeria completa depende de `gallery.full`. O bloco de apoiadores da Home usa `sponsors.published`. Para validar os dois modos, rode `pnpm test:e2e tests/e2e/home-editorial.spec.ts` após o build público e repita com `ACEFF_PROTOTYPE=1` após gerar a prévia. [SPEC-037](../specs/SPEC-037-noticias-galeria-apoiadores-home.md)

Na T05, `getSitePages` passou a repassar à Home as seleções já usadas em Conquistas e Projetos sociais. O destaque prefere o primeiro título na ordem do catálogo e mantém os demais resultados em ordem de temporada. A foto de comemoração vem da galeria do modo em execução, com legenda de acervo e o ponto focal cadastrado. O resumo social usa o período e o registro mais recente do catálogo histórico. Os dados em revisão entram na prévia e o conteúdo principal da Home omite Trajetórias nos dois modos. [SPEC-036](../specs/SPEC-036-autoridade-esportiva-home.md)

Na matriz integrada, gere `dist` com `pnpm build` e `build/prototype` com `pnpm build:prototype`. Execute `pnpm test:e2e` e repita com `ACEFF_PROTOTYPE=1`, preservando relatórios por modo e a porta 5219 dentro dos contêineres de QA. O teste de 404 espera `noindex, follow` no público e `noindex, nofollow` nas prévias. Se o teste responsivo de compactação da galeria exceder 30 s na matriz, execute-o isoladamente no mesmo build e conserve os dois resultados. [REV-033](../reviews/REV-033-regressao-integrada.md)

O checklist do candidato diferencia o SHA do Git do resumo SHA-256 dos arquivos em `dist`. O resumo igual ao da regressão vincula as evidências ao mesmo artefato local. O deploy exige o SHA da `main` com CI e Quality correspondentes. [Checklist do candidato público](../docs/RELEASE-1.0.0-CANDIDATO.md)

A SPEC-043 compartilha o RGB #514744 em `--text-secondary-editorial`. O ouro do Hero usa os papéis locais do CTA e preserva o alias compartilhado `--accent`. A medição cromática usa a máscara de mídia da auditoria e mantém os neutros nas medições brutas. [REV-044](../reviews/REV-044-evolucao-cromatica-aceffut.md)

No ensaio da SPEC-043, a sessão Wayland virtual não entregou ao Orca os eventos de foco do Chromium. A sessão isolada com Xvfb, Chromium em X11 e barramento D-Bus próprio registrou eventos AT-SPI e anúncios durante a navegação por teclado. Aponte `PLAYWRIGHT_BROWSERS_PATH` para o cache dos navegadores instalados quando a sessão usar outro `XDG_CACHE_HOME`. [Registro com Orca](../docs/audits/audit-60-30-10/implementation-review/measurements/orca.txt)

Para preparar a publicação da SPEC-043, gere `dist` em uma cópia isolada e compare o manifesto de hashes com o artefato público de QA. O container público de revisão acrescenta `__revisao/` para os comparativos locais. O dry-run do Wrangler deve usar o `dist` recém-gerado. [Checklist da release](../docs/RELEASE-SPEC-043-CANDIDATO.md)

O baseline para a proposta de redesign da Hero registra a primeira dobra e o componente completo de 320 a 2560 px. Em 320 × 568 e 1024 × 768, a versão de `cc59c03` posiciona o CTA após a dobra. O Playwright atual projeta rostos e taça a partir de `object-fit: cover`. Ao revisar máscaras CSS ou SVG, verificar os limites do recorte e a sobreposição além da projeção da imagem. [Baseline da Hero](../docs/audits/hero-tactical-geometry/README.md)

No estudo geométrico da Hero, o tamanho intrínseco da foto expandia a linha automática do Grid e desalinava a moldura SVG. O isolamento de tamanho da célula da foto preservou as dimensões calculadas pelo Grid. As variantes empilhadas mantiveram a razão da foto pelo próprio quadro. [Evidências de G2](../docs/audits/hero-tactical-geometry/design-review/README.md)

No baseline de Scroll Reveal, um link do cabeçalho carregou um documento completo de Sobre. A volta usou o histórico nativo com `scrollRestoration: auto`. Com `IntersectionObserver` indisponível, os observadores de `BackToTop` e `LocationMap` lançaram exceções e o React removeu o `main` na Home e em Matrículas. Para reproduzir, desabilite o construtor em um script de inicialização do Playwright, carregue essas rotas e verifique erros de página e a presença do `main`. [Auditoria](../docs/audits/scroll-reveal/README.md) · [Controles do baseline](../docs/audits/scroll-reveal/baseline/controles.json)

Para comparar o repouso de uma animação de entrada com o build-base, capture o alvo depois de retirar os estilos temporários. No estudo do DESIGN-041, manter transformações e máscaras ativas após o fim mudou pixels na rasterização. Os recortes em repouso após a limpeza e os recortes com movimento reduzido coincidiram com a base nos dois viewports. [Estudo visual](../docs/audits/scroll-reveal/design-review/README.md)

Para comparar LCP com mídia carregada de forma tardia, confira qual elemento foi a última entrada de LCP antes de comparar medianas. No piloto da SPEC-045, o primeiro ensaio de Notícias terminou antes de a capa do candidato entrar na amostra. O reteste pareado com janela estendida registrou a mesma capa nos dois builds. [Medições da TASK-049](../docs/audits/scroll-reveal/implementation-review/README.md#desempenho-de-laboratório)

O reteste da REV-046 mostrou que uma API exposta ainda pode falhar no construtor ou na inscrição. O mapa protege os caminhos de medição direto e tardio e mantém os endereços e links. Para fragmentos nativos, o controlador conclui o ancestral durante `hashchange` e usa o efeito de rota para fragmentos do React Router. [Reteste G5](../docs/audits/scroll-reveal/implementation-review/README.md#reteste-das-correções-do-g5)

Na expansão, Galeria e Notícias concluem e liberam os alvos da coleção antes de atualizar seus filtros. O foco no botão conclui a entrada de sua imagem no mesmo evento. As tags de artigo vêm de `PostTags` no React e no gerador de HTML, o que preserva o conteúdo sem JavaScript. Para conferir movimento por rota, use `tests/e2e/scroll-reveal-expansion.spec.ts` ou a auditoria de navegação e capturas da SPEC-046. [Mapa de alvos](../specs/DESIGN-042-expansao-scroll-reveal.md) · [Auditoria da expansão](../docs/audits/scroll-reveal/expansion-review/)

A capa destacada de Notícias precisa reservar largura e proporção antes de a imagem tardia decodificar. Durante a auditoria, a caixa inicial zerada posicionou o título de Imprensa dentro da dobra na primeira leitura. Com as dimensões em `photoDimensions`, o resultado final conserva o tamanho e o controlador mede a posição prevista desde a inicialização. [Regressão da expansão](../tests/e2e/scroll-reveal-expansion.spec.ts)

Ao validar `/noticias`, confira o catálogo público e a prévia separadamente, com e sem JavaScript. `scripts/generate-pages.ts` usa `BlogListPage` e `NewsCard` no HTML inicial. A mesma lista fornece a capa, a data, o resumo e o link depois que o React carrega. A disponibilidade da imagem local acompanha o conteúdo validado pelo build. As notas em revisão podem usar o escudo e `updatedAt` para ordenação. [Auditoria da grade editorial](../docs/audits/news-editorial/README.md)

O [Timeline](../src/components/ui/timeline.tsx) agrupa a listagem de Notícias por ano no React e no HTML inicial. O módulo do indicador decorativo é importado na rota com movimento habilitado. Valide que busca e categoria conservam o mapa de períodos e que movimento reduzido ou a ausência do módulo deixam a linha estática. [SPEC-050](../specs/SPEC-050-linha-do-tempo-noticias.md) · [ADR-0005](../adr/0005-movimento-no-indicador-da-timeline.md)

Na REV-047, reter o WOFF2 de Matrículas trouxe o rótulo do primeiro polo da posição de 967 px para dentro da dobra de 900 px. O controlador agora conclui as interseções que chegam enquanto a página permanece na posição inicial de rolagem. Ele também conclui as marcações que rotulam a região quando o foco chega a um controle. Galeria e Equipe medem ao montar e acompanham o redimensionamento pela janela se o observador falhar. O menu, o retorno ao topo e o carrossel preservam os controles quando a consulta de mídia está indisponível. [Parecer G5](../reviews/REV-047-expansao-scroll-reveal.md) · [Regressões](../tests/e2e/scroll-reveal-expansion.spec.ts)

O cabeçalho global adaptativo mantém `position: fixed` e a reserva `--header-height` (72/88 px) para não deslocar conteúdo. A superfície passa a `data-state="compact"` após 80 px e volta a `default` abaixo de 24 px; no compacto, a altura corrente cai para 60/64 px, o escudo para ~80%, o fundo recebe `backdrop-filter` de 10/14 px e a linha dourada de 1 px fica com opacidade 0,5. Sentinelas absolutas em 80/24 px alimentam um único `IntersectionObserver`, suspenso enquanto o menu móvel está aberto. No CSS, mantenha apenas `backdrop-filter` na fonte: o build gera a variante `-webkit-` e a declaração manual depois da não prefixada pode fazer o Lightning CSS descartar a forma aplicada pelo Chromium. [SPEC-047](../specs/SPEC-047-cabecalho-adaptativo.md) · [REV-048](../reviews/REV-048-cabecalho-adaptativo.md) · [Regressões](../tests/e2e/header-adaptive.spec.ts)

Após mudar um título de rota, confira também as asserções de destinos contextuais em `tests/e2e/header-navigation.spec.ts`. No accordion de Sobre, a foto pode estar visível antes de chegar à posição final da expansão. O teste repete a medição até a foto ficar abaixo do botão. No teste de hover do Hero, aguarde as fontes e retorne ao topo com rolagem instantânea depois das asserções de foco, antes de posicionar o ponteiro. [Reteste integrado](../reviews/REV-053-redesign-sobre.md#regressão-integrada-em-develop)

O atributo `data-home` limita ajustes dos componentes compartilhados à rota inicial. Os layouts React e SSG emitem o mesmo atributo. Para a Hero, confira o texto do H1 e o nome acessível além das quebras visuais. Um `<br>` sozinho não adiciona um espaço ao `textContent`. [REV-055](../reviews/REV-055-impeccable-home.md)

Nas fotos secundárias e nos logotipos da Home, `data-reveal="scale-down"` usa o controlador existente e mantém a mídia com opacidade integral mesmo no estado `prepared`. Ao medir itens com Scroll Reveal isoladamente no Playwright, use uma nova página por amostra para evitar que a restauração da posição de rolagem afete o estado inicial. [REV-056](../reviews/REV-056-visibilidade-imagens-home.md)

A abertura institucional da Home usa a chave `aceffut:brand-intro:v1` em `sessionStorage`, a chave de decisão em módulo `brand-intro.ts` e o atributo `data-brand-intro="running"` enquanto cobre a página; o Scroll Reveal aguarda o evento `aceffut:brand-intro-complete` antes de iniciar. A camada é apenas visual (`aria-hidden` e `pointer-events: none`), interrompe em qualquer tecla, ponteiro, foco, roda, toque ou rolagem e tem timeout de 3600 ms. Evite `AbortController` obrigatório no caminho crítico: o projeto mantém fallback quando a API está ausente. [SPEC-056](../specs/SPEC-056-abertura-institucional-home.md) · [REV-057](../reviews/REV-057-brand-preloader.md)

Antes do bundle carregar, `index.html` adiciona `brand-intro-pending` e cobre a viewport com um `body::before` vinho fixo (`z-index: 101`) apenas quando a intro vai rodar; o `BrandPreloader` remove a classe ao montar e um timeout de 3600 ms evita bloqueio se o bundle falhar. Sem JavaScript a classe não é aplicada. [REV-057](../reviews/REV-057-brand-preloader.md)

A tipografia global usa Barlow Condensed 700/800 em títulos, navegação, números e indicadores e Source Sans 3 Variable 400–700 em leitura, controles, metadados e rodapé. As fontes WOFF2 são locais, com preloads em `index.html` propagados pelo SSG e licenças OFL no build. Os tokens de família, escala, peso, line-height e tracking ficam em `@theme` de `src/styles/globals.css`; `--text-base` acompanha `--text-body` e `--font-sans` delega a `--font-body`. O artigo mantém medida de 68 ch e o Limelight do cabeçalho recalcula após `document.fonts.ready`. O Barlow Condensed 600 legado permanece sem declaração de uso. [SPEC-058](../specs/SPEC-058-sistema-tipografico-global.md) · [REV-059](../reviews/REV-059-tipografia-global.md)

A SPEC-057 usa o mesmo catálogo de navegação nos dois formatos. O Limelight desktop mede o link corrente no `nav`, atualiza as propriedades CSS com foco, ponteiro e ResizeObserver, e recalcula após transições do Header. O painel mobile usa `dialog.showModal()` como irmão do Header fixo para ocupar a viewport independentemente do blur; enquanto aberto, bloqueia a rolagem e suspende a compactação. O seletor do botão voltar ao topo usa `body:has(dialog[open])`. A navegação sem JavaScript permanece no HTML estático e no rodapé. [SPEC-057](../specs/SPEC-057-navegacao-unificada.md) · [REV-058](../reviews/REV-058-navegacao-unificada.md)
