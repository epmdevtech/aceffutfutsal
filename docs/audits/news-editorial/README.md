# Notícias da Aceffut — Auditoria inicial

Baseline de 16/12/2026 sobre `0d178da`. O build público foi verificado na prévia local em `http://127.0.0.1:5219/noticias`. O build `prototype` foi verificado no mesmo endereço em rede isolada. A referência visual é a captura `Captura de tela de 2026-12-16 18-24-33.png` indicada pelo responsável.

## Diagnóstico de layout e conteúdo

| Área | Comportamento observado | Proposta |
| --- | --- | --- |
| Abertura | H1 centralizado em fonte de sistema, seguido de descrição e painel de busca. Em 390 × 844, a primeira foto começa perto do fim da primeira dobra. | H1 bordô em Barlow Condensed, descrição curta, separador fino e filtros compactos. |
| Listagem | A primeira matéria ocupa um destaque separado. As restantes usam outro formato. Em desktop, a capa da matéria pública mede 320 × 400 px. | A mesma grade para todas as matérias. Reservar uma caixa 16:9 e validar o recorte da foto original de 1080 × 1350 px. |
| Metadados | A listagem com React mostra categoria, data numérica, leitura e assinatura. O HTML inicial da matéria pública tem data sem `datetime` e card sem capa. | Usar data editorial e categoria, e manter a capa e os metadados semanticamente equivalentes nos dois caminhos de renderização. |
| Filtros e estados | O cliente oferece busca em título, descrição e tags, sete categorias, opção Todas, contagem e limpeza. A matéria e a âncora de imprensa são navegáveis sem JavaScript. | Preservar as funções com uma faixa mais baixa. O catálogo inicial continua navegável sem interação React. |
| Movimento e moldura | Header e Footer compartilhados. Imprensa e resumos secundários elegíveis integram o controlador de reveal. | Aproveitar as regras vigentes e manter capas, links, controles e resultados de filtros imediatos. |

### Inventário editorial

| Slug | Estado | Data editorial | Capa registrada |
| --- | --- | --- | --- |
| `metodologia-iniciacao-ao-rendimento` | Publicada | 15/11/2026 | `treinador-orientacao.webp` |
| `resultados-sub-12-sub-13-estadual-nfp-2025` | Prévia em revisão | Atualização em 03/12/2026 | Escudo Aceffut |
| `sub-10-terceiro-lugar-copa-nfp-2026` | Prévia em revisão | Atualização em 03/12/2026 | Escudo Aceffut |
| `conquista-titulo-regional-futsal` | Rascunho | Data registrada 20/11/2026 | `campeao-equipe.webp` |
| `preparacao-copa-regional-categorias-base` | Rascunho | Data registrada 08/11/2026 | `treino-quadra.webp` |
| `rascunho-planejamento-temporada` | Rascunho | Data registrada 23/11/2026 | `familia-aceffut.webp` |

O catálogo público tem uma matéria. A prévia inclui as duas notas em revisão, com três cards no total. O loader ordena por `publishedAt` ou, na ausência desse campo, por `updatedAt`. A data de atualização das notas em revisão serve à ordenação.

## Arquitetura verificada

| Camada | Código e evidência |
| --- | --- |
| Stack instalada | React 19.3.1, Vite 6.4.6, Tailwind 4.3.5 e Playwright 1.65.1. A arquitetura estática vigente é a do [ADR-0002](../../../adr/0002-stack-frontend-ssg.md). |
| Conteúdo | [Markdown](../../../src/content/posts), [schema Zod](../../../src/content/schemas/post.ts), [elegibilidade e ordenação](../../../scripts/post-content.ts) e [catálogo cliente gerado](../../../src/data/posts.ts). |
| Listagem | [BlogListPage](../../../src/features/blog/BlogListPage.tsx) e [BlogCard](../../../src/features/blog/BlogCard.tsx) no cliente. [Gerador SSG](../../../scripts/generate-pages.ts) usa outro markup para a listagem pública. |
| Imagem | [Dimensões e variantes institucionais](../../../src/data/photo-frames.ts). O card atual usa o WebP local sem `srcset`, com `loading=lazy` inclusive no destaque. |
| SEO e links | `/noticias` respondeu HTTP 200 nos dois modos, com title “Notícias e Atualizações \| Aceffut”, description, canonical do próprio `/noticias`, Open Graph e JSON-LD `SportsClub`. A prévia tem `noindex, nofollow`. As páginas dos artigos usam o slug original. |
| Controles de qualidade | Universal SDD com perfil `default`, lint, auditoria estática e Playwright. O teste de Notícias cobre busca, categorias, limpeza, artigo e navegação de retorno. [Suite](../../../tests/e2e/blog.spec.ts) |

## Capturas e medições da base

| Viewport | Público | Prévia |
| --- | --- | --- |
| 320 × 568 | [Captura](baseline/public/320x568.png) | — |
| 390 × 844 | [Primeira dobra](baseline/public/390x844.png) · [Página](baseline/public/390x844-pagina.png) | [Página](baseline/prototype/390x844-pagina.png) |
| 768 × 1024 | [Captura](baseline/public/768x1024.png) | — |
| 1024 × 768 | [Captura](baseline/public/1024x768.png) | — |
| 1440 × 900 | [Primeira dobra](baseline/public/1440x900.png) · [Página](baseline/public/1440x900-pagina.png) | [Página](baseline/prototype/1440x900-pagina.png) |
| 1920 × 1080 | [Captura](baseline/public/1920x1080.png) | — |

Uma amostra por viewport, em contexto novo do Chromium, após `load`, fontes prontas e 1,5 s de observação. O LCP observado variou de 368 a 632 ms no público e de 336 a 404 ms na prévia. O CLS máximo observado foi 0,0031. O H1 foi o candidato a LCP em 320 px no público e 390 px na prévia. A imagem da matéria foi o candidato público nas demais larguras, e o título de uma nota foi o candidato desktop da prévia. Registraram-se 7 requisições locais no público e 8 na prévia, sem overflow horizontal nem erros de console ou de página. Usar amostras repetidas e pareadas no G4. [Métricas públicas](baseline/public/metrics.json) · [Métricas da prévia](baseline/prototype/metrics.json)

## Impeccable e verificações iniciais

O detector oficial Impeccable 4.13.16 foi executado de cache temporário em `/noticias` a 390 × 844 e 1440 × 900, e nos dois arquivos fonte da listagem. A skill `$impeccable` não estava instalada. A crítica visual desta etapa usa o detector e a inspeção das capturas. O refinamento de código depende dos gates de design e SPEC. [Documentação do Impeccable](https://impeccable.style/docs)

- Os dois scans de navegador reportaram quatro avisos cada. Um indica o texto pequeno de localização do Header. Os outros três incidem na cor secundária do Footer. São avisos de componentes globais que já existiam. A análise da listagem também registrou o excesso de altura dos filtros no celular, o rótulo “Em destaque”, a repetição de metadados e a diferença entre HTML inicial e cliente. [Mobile](baseline/impeccable-mobile.json) · [Desktop](baseline/impeccable-desktop.json)
- O scan estático de `BlogListPage.tsx` e `BlogCard.tsx` retornou zero achados. A auditoria estática do repositório, `pnpm audit:design`, passou. [Resultado do código](baseline/impeccable-source.json)
- `playwright test tests/e2e/blog.spec.ts` passou nos oito testes distribuídos pelos projetos Mobile Modern (390 px) e Desktop Standard (1366 px), usando a configuração existente e rede isolada na porta 5219.

## Retomada

Discovery, design e SPEC foram aprovados em 16/12/2026. A versão funcional substituiu o estudo na rota [localhost:5219/noticias](http://localhost:5219/noticias). [SPEC-049](../../../specs/SPEC-049-grade-editorial-noticias.md) · [TASK-053](../../../tasks/TASK-053-grade-editorial-noticias.md) · [REV-050](../../../reviews/REV-050-grade-editorial-noticias.md)

## Comparativo final

| Viewport | Público antes | Público depois | Prévia depois |
| --- | --- | --- | --- |
| 320 × 568 | [Antes](baseline/public/320x568.png) | [Depois](after/public/320x568.png) | — |
| 390 × 844 | [Antes](baseline/public/390x844.png) | [Depois](after/public/390x844.png) | [Prévia](after/prototype/390x844.png) |
| 768 × 1024 | [Antes](baseline/public/768x1024.png) | [Depois](after/public/768x1024.png) | [Prévia em duas colunas](after/prototype/768x1024.png) |
| 1024 × 768 | [Antes](baseline/public/1024x768.png) | [Depois](after/public/1024x768.png) | — |
| 1440 × 900 | [Antes](baseline/public/1440x900.png) | [Depois](after/public/1440x900.png) | [Prévia com três matérias](after/prototype/1440x900.png) |
| 1920 × 1080 | [Antes](baseline/public/1920x1080.png) | [Depois](after/public/1920x1080.png) | — |

A grade pública ocupa somente uma célula porque o catálogo público contém uma matéria. A prévia exibe a foto existente e duas capas com o escudo. A inspeção mostrou as seis larguras sem overflow. [Valores do público](after/public/metrics.json) · [Valores da prévia](after/prototype/metrics.json)

### Medições pareadas

Três amostras novas por viewport em cada build público. Os dois artefatos usaram o mesmo Vite Preview isolado, Chromium e janela de 1,5 s após a carga e as fontes. A foto da publicação foi o elemento de LCP em todas as amostras. Os valores são de laboratório. [Base](after/performance-baseline.json) · [Candidato](after/performance-candidate.json)

| Largura | LCP mediano antes → depois | CLS máximo antes → depois | Início da capa antes → depois |
| --- | ---: | ---: | ---: |
| 390 px | 592 → 460 ms | 0,00026 → 0,00040 | 679 → 415 px |
| 1440 px | 540 → 488 ms | 0,00013 → 0,00082 | 489 → 372 px |

A miniatura existente de 480 px substituiu a transferência da foto integral nesses perfis. O corpo da resposta da imagem passou de 112.074 para 34.386 bytes, redução de cerca de 69%. Os dois builds fizeram sete requisições por amostra.

### Verificações e manutenção

Os testes, o zoom a 200% e o Orca estão registrados com a revisão. O Impeccable 4.13.16 repetiu os quatro avisos preexistentes no Header e no Footer por viewport. O balanceamento tipográfico resolveu as quebras curtas do título e do resumo da listagem identificadas no primeiro candidato. [Comandos e resultados](after/testes.txt) · [Zoom e contraste](after/accessibility-zoom.json) · [Orca](after/orca.txt) · [Detector mobile](after/impeccable-mobile.json) · [Detector desktop](after/impeccable-desktop.json)

Para cadastrar uma matéria, siga o [fluxo editorial](../../EDITORIAL_WORKFLOW.md#conferência-da-grade-de-notícias). O catálogo existente fornece a ordem, os destinos e os estados em cada build. O conteúdo inicial usa os mesmos cards do React.
