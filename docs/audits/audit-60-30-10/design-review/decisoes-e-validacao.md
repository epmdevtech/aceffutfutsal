# Decisões técnicas e plano de validação

## Paleta e migração

Branco domina a composição. Bordô continua a primária de marca e de ação. O dourado cumpre função de ênfase em superfície bordô. Grafite e neutros preservam a leitura. O rodapé, botão de topo, menu, lightbox, logos e imagens continuam com a composição vigente. A atribuição de uso é digital e foi aprovada no G2 do DESIGN-039.

| Token atual | Uso atual | Token proposto | Arquivos afetados | Risco | Estratégia de migração |
|---|---|---|---|---|---|
| --brand-white, --background, --surface | Branco, papel e base clara. Papéis redefinidos em .theme-dark | Preservar as três funções. Usar --background para corpo branco em Formação | globals.css, methodology.css | Médio se o fundo inverso for trocado junto | Reutilizar aliases CSS-first e conferir .theme-dark |
| --brand-primary, --primary-hover, --primary-active | #700C12 em ação e foco claro, #59090E e #420609 em estados | Mesmos tokens. Semântica Action primary já existe na classe de ação | globals.css, consumers de action-primary | Alto em troca global | Preservar alias Tailwind primary e estados atuais |
| --hero-wine, --brand-deep | #790E20 em Hero, localização, Header CTA e botão de topo. #420609 em .theme-dark e painel | Reutilizar --hero-wine para abertura. --brand-deep continua no painel e rodapé | methodology.css, globals.css, formation.css | Baixo com reuso local | Conferir cores computadas e preservar as referências existentes |
| --hero-gold | #D0AE5F em Hero, polo ativo e destaque editorial | Um papel semântico de destaque, --brand-highlight, com nome legado durante migração se necessário | globals.css, hero.css, location.css, HomeAchievements.tsx, methodology.css | Médio se ações sobre branco herdarem destaque | Mapear todos os consumidores. Usar a referência diretamente no CTA local ou por alias --action-on-brand-bg caso haja reuso |
| --methodology-gold | #C6A04A no subtítulo, números, linha e foco do método escuro | Reutilizar o valor no estado pressionado do CTA dourado | methodology.css, hero.css, globals.css | Médio no foco e no estado pressionado | Migrar subtítulo para #D0AE5F, número e foco para bordô. Conferir as quatro referências no método antes de remover o nome antigo |
| --foreground e --site-ink | #252122 no texto geral e #17100F em Header, títulos locais, faixa, mapa e retorno ao topo | Text primary usa --foreground. Preservar --site-ink nos consumidores existentes | globals.css, hero.css, about.css, team.css, location.css, enrollment.css, methodology.css, back-to-top.css | Alto se uma troca reduzir contraste em overlays | Usar #252122 como texto sobre dourado. Manter #17100F nos contextos atuais e auditar dependências antes de qualquer consolidação |
| --about-body, --team-text, --location-muted | Mesmo #514744 com três nomes | --text-secondary-editorial compartilhado, também no método claro | globals.css, about.css, team.css, location.css, methodology.css | Baixo em superfícies claras, checar usos locais | Reapontar para um RGB comum, preservar --muted-foreground #71686A e confirmar valores computados |
| --accent / --accent-hover | Aliases de ação secundária, filtros, links e estados em tema claro e inverso | Preservar aliases; destaque dourado tem semântica distinta | globals.css, BlogListPage.tsx, Footer.tsx e demais usos text-accent/bg-accent | Alto se remapeado globalmente | Verificar CSS e utilitários com inventário da auditoria, medir filtros e Footer em hover/seleção |
| --brand-white, --border, --input, --ring | Texto inverso, divisor ornamental, borda de campo e foco | Text inverse e Border/Foco usam funções existentes. Foco inverso do Hero continua branco com afastamento | globals.css, hero.css, methodology.css, formation.css | Médio em adjacência entre anel, botão e bordô | Usar branco no anel externo do CTA, bordô sobre corpo claro e contorno funcional em elementos interativos |

Primitivas são os valores da matriz. Aliases semânticos reutilizam o sistema CSS-first com @theme inline quando precisarem de classes Tailwind 4.3.5. O CTA do Hero é o único componente deste recorte com papéis próprios de cor. Cor de fundo da ação sobre marca e cor de texto sobre dourado são papéis complementares. O Tailwind só precisa expor utilitário novo se houver uso real em JSX.

## Contraste

| Combinação e estado | Razão | Uso permitido |
|---|---:|---|
| #FFFFFF sobre #700C12 | 12,00:1 | Texto em CTA primário |
| #FFFFFF sobre #59090E | 14,28:1 | Hover primário |
| #FFFFFF sobre #790E20 | 11,07:1 | Hero, abertura e foco inverso separado do botão pelo painel |
| #FFFFFF sobre #420609 | 16,64:1 | Ativo primário, rodapé e categoria |
| #252122 sobre #D0AE5F | 7,51:1 | CTA estratégico padrão |
| #252122 sobre #F2EFEC | 13,90:1 | Hover do CTA estratégico |
| #252122 sobre #C6A04A | 6,46:1 | Active do CTA estratégico |
| #700C12 sobre #FFFFFF | 12,00:1 | Link ou foco sobre claro |
| #514744 sobre #FFFFFF | 8,99:1 | Texto secundário |
| #514744 sobre #F7F5F5 | 8,28:1 | Texto secundário em papel |
| #D0AE5F sobre #790E20 | 5,22:1 | Subtítulo e limite do botão padrão em vinho |
| #C6A04A sobre #790E20 | 4,50:1 | Limite do botão pressionado com mínimo de 3:1 |
| #D0AE5F ou #C6A04A sobre #FFFFFF | 2,12:1 ou 2,46:1 | Restrito a elementos ornamentais |
| #987C79 sobre #F7F3EF | 3,46:1 | Marcador inativo na trilha |

Cálculo sRGB linearizado conforme WCAG, comparação antes de arredondar. O hover creme tem limite de 9,67:1 contra o painel. O anel de foco deve contrastar com o painel adjacente e permanecer visível ao redor do CTA. O CTA de navegação é um link com destino disponível e sem variante disabled. Controles nativos inativos existentes retêm o estado semântico e a aparência do baseline. Validar que controles indisponíveis estejam realmente inativos e não pareçam focados. Divisores neutros separam conteúdo. Borda de campo #71686A tem 5,40:1 sobre branco. Seleção também usa forma e semântica. [CSV de cálculos](measurements/contrastes.csv) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Backlog rastreado

Prioridades originais preservadas. P é pequeno e M é médio. Os itens adiados só entram em novo escopo aprovado. Esta tabela detalha a execução futura e não atribui TASKs.

| Lacuna / prioridade | Decisão, escopo e arquivos | Dependências, risco e esforço | Aceite, testes e evidência |
|---|---|---|---|
| G01 / P1 | Registrar paleta digital, alcance do dourado e exclusões. DESIGN-039, globals.css, DESIGN_SYSTEM.md | G1/G2 e confirmação do papel do ouro. Médio · P | Revisão humana da paleta ao lado do escudo. Contrastes reproduzidos, nomes e usos documentados. Evidência de G2 com data e paleta aprovada. |
| G03 / P2 | Unificar #514744, preservar --accent e mapear estados e temas. globals.css, about.css, team.css, location.css e methodology.css | G01. Médio · P | Cores computadas de consumidores antigos iguais em build público e Equipe elegível. Inventário e diff visual dos estados claro/inverso. |
| G02 / P1 | Separar abertura bordô e método claro, manter foto, tópicos e painel ativo. MethodologySection.tsx, methodology.css e formation.css se necessário | G01/G03 e aprovação do protótipo. Médio · M | CA-02. Medir a redução do vermelho por viewport, validar leitura, navegação a etapas e ativa/inativa nas seis categorias. Capturas e CSV. |
| G05 / P2 | Remover o número visual redundante e preservar nome e idade em texto. FormationSection.tsx e formation.css | G02 e revisão com teclado e leitor de tela. Baixo · P | Em seis abas, número da categoria e idade legíveis no título/descrição sólidos. Fotos preservam enquadramento, fallback preserva mensagem. Evidência por categoria e axe. |
| G04 / P2 | Aplicar a variante dourada e limitar a altura da mídia entre 768 e 1023 px. hero.css e tokens de Hero. | G01/G03 e G3. Médio · P | CA-03. Manter /matriculas e textos. Medir estados, caixa na dobra e enquadramento. Capturas a 767, 768, 1023, 1024 e nos cinco tamanhos. |
| G06 / P2 | Adiado. Observar descoberta da notícia e filtros do BlogListPage.tsx | Pesquisa com famílias e catálogos de tamanhos diferentes. Médio · M futuro | Nesta SPEC, regressão verifica busca, seleção, contagem, zero resultado e limpar filtros. Evidência Playwright. |
| G07 / P3 | Adiado. Manter títulos do BlogListPage.tsx e GallerySection.tsx | Revisão editorial futura e aprovação de escopo. Baixo · P futuro | Nesta SPEC, preservar fonte e hierarquia do H1 e reflow em 360/390 e zoom. Screenshots de regressão. |

## Sequência e gates de qualidade

1. Fundação. G01 registra usos e CA. Após G3, G03 migra a duplicata e preserva o papel dos aliases existentes.
2. Componentes compartilhados. Validar Header, menu, botões, rodapé, diálogo e retorno ao topo como pontos de regressão dos tokens. O recorte só exige mudanças onde a migração tiver consumidor direto.
3. Formação. G02 e G05 ficam juntos, pois o painel ativo e sua informação precisam ser testados com a nova hierarquia.
4. CTA e ajustes responsivos. G04 entrega ação e estados. O ajuste de altura do tablet vem no mesmo diff de Hero para certificar recorte e dobra juntos.
5. Validação. Comparar as duas rotas alteradas, e executar a regressão nas oito rotas mais os dois fallbacks. G5 humano após evidências da futura TASK.

| Verificação futura | Execução e evidência |
|---|---|
| Baseline visual e distribuição | Reusar os PNGs de auditoria para 360×800, 390×844, 768×1024, 1440×900 e 1920×1080. Fotografar TO-BE, comparar dobra/página e estados. Calcular composição com a mesma máscara e fórmula. Adicionar 320 px e extremos dos breakpoints aos componentes afetados. |
| Contratos e teclado | Rodar suites Playwright de navegação, design, formation, gallery, blog e prerender. Conferir oito URLs, CTA e parâmetro de categorias, menu e diálogo com Escape e foco devolvido, filtros e voltar ao topo. Conferir links e erros com e sem JS quando aplicável. |
| Acessibilidade | Axe em rotas alteradas e estados interativos, sem novas violações, inconclusivos inspecionados. Medir contraste de texto, limites essenciais e foco, testar zoom e reflow, operar por teclado e leitor de tela e verificar modo de movimento reduzido. |
| Build e regressão | Executar pnpm validate:content, build, typecheck, lint, test, audit:design e test:e2e. Usar o modo público e prévia autorizada quando o consumidor existir só nesse catálogo. Comparar assets, HTML e gzip/LCP/CLS conforme baseline do projeto. Registrar em review. |

## Limites de evidência

A prévia valida a renderização local, sem consultar o Worker de produção. Tiles e serviços de terceiros foram bloqueados durante capturas e testes. Mapa online e cópia permitida exigem um ensaio próprio. O teste atual de teclado não substitui leitor de tela, zoom real e avaliação de foco completa. Conversão e compreensão de famílias permanecem hipóteses sem coleta de campo.
