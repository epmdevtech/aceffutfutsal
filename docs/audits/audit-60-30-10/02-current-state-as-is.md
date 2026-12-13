# Estado atual e jornadas de uso

O build público isolado da revisão 439dfc9 gerou oito destinos no sitemap, incluindo um artigo publicado entre seis entradas validadas. O shell comum monta Header, conteúdo de rota e Footer em src/app/routes.tsx. O catálogo em src/app/site-pages.tsx decide o que pode aparecer conforme dados de publicação. Rotas opcionais de equipe, conquistas, trajetórias, projetos sociais e transparência dependem desses dados. O endereço legado com fragmento passa por src/app/site-navigation.ts. Não há calendário público de turmas, checkout de matrícula ou confirmação de agendamento. O contato é externo.

React 19.3.1, Vite 6.4.6, TypeScript 5.9.3 strict e Tailwind CSS 4.3.5 instalados. ADR-0002 documenta a escolha de React. Markdown, Zod, scripts/generate-pages.ts e React Router sustentam as páginas estáticas. O plugin Tailwind fica em vite.config.ts. CSS global e módulos por seção convivem com utilitários em JSX. O CSS aplica Barlow Condensed local em peças institucionais, sans de sistema em leitura e serifa na jornada de categorias. Convenções de publicação distinguem conteúdo autorizado de demonstração.

## Avaliação por destino

| Destino e evidência a 390 px | Leitura da página e ação da família | Ponto a preservar ou investigar |
|---|---|---|
| [Home](evidence/screenshots/home-390-pagina.png) | A foto do elenco precede o painel vinho no celular. Título em três linhas, idade e categorias explicam a oferta. A faixa clara abre espaço para notícias, galeria, parceiros e polos. | Header branco mantém Matrículas acessível. A 768 px o segundo CTA começa em y=959, termina em 1015, junto à dobra de 1024. Validar se pais o encontram sem orientar a busca. |
| [Sobre](evidence/screenshots/sobre-390-pagina.png) | Abertura clara, fotografia dos idealizadores e painel vinho; marcos e pilares organizam uma leitura institucional mais longa. | Distinguir direção e professores. A família que procura uma equipe pedagógica depende de conteúdo autorizado. |
| [Formação](evidence/screenshots/formacao-390-pagina.png) | Formação e método abrem uma extensa seção escura, com números dourados, foto de treino e link para etapas. Seis abas combinam nome Sub e idade. O painel da categoria volta ao vinho. | No mobile a leitura do método precede a escolha por idade. A repetição de fundos escuros reduz a distinção entre apresentação e consulta. Comparar uma variante clara para o método. |
| [Galeria](evidence/screenshots/galeria-390-pagina.png) | Fundo branco, filtros e fotos reais. A grade muda de uma para duas colunas em 390 px. O lightbox separa a imagem e a legenda da página. | Preservar enquadramento e a recuperação de foco. A cor de uniformes e quadras pertence à mídia. |
| [Apoiadores](evidence/screenshots/apoiadores-390-pagina.png) | Marcas com cores próprias, moldura discreta e escudo central. Impacto social e mensagem de patrocínio seguem abaixo. | O mural dá crédito sem exigir um clique. Manter a ação de contato e o fundo claro ao testar o destaque institucional. |
| [Matrículas](evidence/screenshots/matriculas-390-pagina.png) | Painel vinho introduz a consulta. Mensagem pronta, cópia e link para Instagram têm papéis distintos. Dois polos, mapa, endereços e FAQ completam a jornada. | Consulta de horários e aula experimental exige conversa. O teste da cópia apresentou a alternativa manual. Blocos empilham no celular e ficam lado a lado no desktop. |
| [Notícias](evidence/screenshots/noticias-390-pagina.png) | Busca, contagem e oito opções de categoria incluindo Todas precedem um único artigo. O filtro ocupa boa parte da primeira dobra estreita. | Hipótese de pesquisa: famílias podem procurar resultados antes de perceber o artigo. “Limpar filtros” recupera a busca vazia. |
| [Artigo publicado](evidence/screenshots/noticias_metodologia-iniciacao-ao-rendimento-390-pagina.png) | Trilha editorial, categoria, título, foto, subtítulos e ações de compartilhamento. Coluna de leitura contida com margens externas maiores no desktop. | Preservar corpo em grafite e nome dos destinos de compartilhamento. Evitar aplicar dourado a metadados pequenos sobre branco. |
| [404 geral](evidence/screenshots/pagina-inexistente-390-inicio.png) e [slug ausente](evidence/screenshots/noticias_artigo-inexistente-390-inicio.png) | Ambos exibem “Página não encontrada”, explicação curta, “Voltar ao início” e “Ver notícias”. A extensão do rodapé pesa mais nessas páginas curtas. | Os dois caminhos de recuperação são perceptíveis; não usar a proporção de vinho da 404 para justificar mudar o rodapé de todo o site. |

## Componentes transversais e heurísticas

| Heurística | Evidência observável | Hipótese ou limite |
|---|---|---|
| Consistência e reconhecimento | Header fixo, escudo à esquerda, mesma ordem de destinos e acesso destacado a Matrículas. Sublinhado e aria-current na navegação. Menu abaixo de 1280 px. | Validar com responsáveis se “Formação” comunica a busca por idade. |
| Controle e liberdade | Escape fechou menu e lightbox e devolveu foco. Voltar ao topo retornou a y=0. | Testar com leitor de tela o retorno da leitura após fechar o diálogo. |
| Correspondência com o mundo real | Categoria acompanha idade. Um polo pode ser identificado pelo nome e endereço. O link de Instagram informa a abertura em nova aba. | Confirmar com famílias como consultam horários e como substituem o marcador de idade na mensagem. |
| Visibilidade de estado e recuperação | Resultado zero é textual, abas respondem à seta, a cópia oferece orientação quando a área de transferência falha. Sob falha de tiles, os endereços continuam no DOM. | Cópia bem-sucedida, rede móvel e conclusão da conversa externa não foram medidas nesta sessão. |
| Design minimalista | Fotos e marca se destacam sobre papel claro em galeria e mural. Em Notícias, filtros numerosos concorrem com uma única publicação. | Testar descoberta do primeiro artigo e dos campeonatos com acervo pequeno e grande antes de compactar filtros. |
| Prevenção de erros | Consulta de interesse sem coleta local de dados pessoais. Nenhuma promessa de vaga ou aula confirmada. | Professores, competições e horários dependem de disponibilidade editorial. Validar a necessidade com responsáveis antes de criar destinos. |

O fluxo de aula experimental consiste em consultar vagas, copiar a mensagem e falar no Instagram. A auditoria verifica orientação e encaminhamento local. Conversão, abandono e satisfação exigem pesquisa de campo. [Heurísticas de Nielsen](https://www.nngroup.com/articles/ten-usability-heuristics/)

## Responsividade, estados e cobertura existente

Footer vinho com navegação, contato, links institucionais e créditos. BackToTop é um controle fixo de 48 px, oculto no topo e com menu ou diálogo aberto. Campos de busca, filtros, FAQ nativo, badges editoriais e cards aparecem no contexto das rotas acima. Dados são pré-renderizados; carregamento perceptível concentra-se nas fotos lazy e nos tiles. O baseline força decodificação local das imagens, portanto não mede esse intervalo. O recorte público não oferece formulário interno para inscrição de atleta.

A largura e o gutter fluidos coexistem com media queries e utilitários sm/md/lg/xl. Header e Hero mudam em 768 e 1280 px, a galeria em 390, 1024 e 1280 px, Formação em 36 e 60 rem, e Matrículas empilha em 47,99 rem. A lista completa de media queries consta do inventário. A amostra de cinco tamanhos teve scrollWidth igual à largura do viewport em todos os 50 cenários.

Vitest e Testing Library cobrem dados, metadados e peças editoriais. tests/e2e contém testes Playwright de design, navegação, filtros, enquadramento, categorias, galeria, patrocínio e prerender. A configuração padrão salva screenshots em falhas e usa 375 e 1366 px entre as larguras. A matriz documental desta auditoria inclui 360 e 1440 px. Evidência atual de interação em [interactions.json](evidence/measurements/interactions.json).
