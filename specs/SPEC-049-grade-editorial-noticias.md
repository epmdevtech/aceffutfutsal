# SPEC-049 — Grade editorial de Notícias da Aceffut

```yaml
id: SPEC-049
title: Grade editorial de Notícias da Aceffut
status: verified
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
approved_at: 2026-12-16
created: 2026-12-16
updated: 2026-12-16
discovery: DISC-044
design: DESIGN-045
adrs: [ADR-0002, ADR-0004]
tasks: [TASK-053]
```

## Contexto, objetivo e escopo

A listagem hoje reserva a primeira publicação para um destaque independente e usa uma composição mais simples no HTML inicial. A proposta unifica o cabeçalho e os cards da rota `/noticias`, preservando busca, categorias e a descoberta do catálogo. A aplicação continua no React estático existente. Rotas de artigos, publicações, suas autorizações, configuração de deploy, Header, Footer e as demais páginas ficam fora do recorte.

## Requisitos funcionais

| ID | Requisito |
| --- | --- |
| RF-01 | Cabeçalho esquerdo com um H1 “Notícias”, descrição institucional e divisor decorativo dourado. A grade segue os estados e breakpoints do DESIGN-045. |
| RF-02 | Renderizar um único card por notícia elegível, em ordem do catálogo existente. Usar `Post.frontmatter` como fonte de `title`, `slug`, `description`, `category`, `publishedAt`, `status`, `cover` e `coverAlt`. A busca conserva título, descrição e tags como campos consultáveis. |
| RF-03 | Cada card oferece um único link para `/noticias/:slug`, com capa local em 16:9, título, resumo e metadados reais. Publicações exibem data em português com `<time datetime>`. Notas em revisão preservam o aviso editorial. |
| RF-04 | Preservar busca, contagem de resultados, limpeza e vazios. Exibir as categorias existentes no seletor nativo rotulado do DESIGN-045. Deixar o catálogo completo de cada modo disponível no HTML inicial, com as mesmas capas e destinos que a listagem após o React. |
| RF-05 | Preservar `#aceffut-na-midia`, o acesso condicional a Conquistas e os estados de movimento vigentes da SPEC-046. Aplicar hover apenas dentro da foto e quando o dispositivo admitir hover. |
| RF-06 | Manter título de documento, description, canonical, Open Graph, metadados estruturados existentes, sitemap e a política de indexação de cada modo. |

## Requisitos não funcionais

| ID | Requisito |
| --- | --- |
| RNF-01 | WCAG 2.2 AA conforme o DESIGN-045, com teclado, foco visível, alt real, nomes de links, zoom de 200%, reflow de 320 px e reduced motion. |
| RNF-02 | Reservar dimensões para capas, usar variantes locais quando disponíveis, priorizar a capa candidata a LCP e deixar o carregamento tardio para imagens secundárias elegíveis. Hover e resposta ao viewport usam CSS. |
| RNF-03 | Manter a seleção editorial e o schema atuais. Compartilhar o cabeçalho editorial, a lista e os cards entre SSG e cliente. Preservar o fluxo de geração de uma URL estática por matéria e a entrada semanal via Markdown. |
| RNF-04 | Medir antes e depois nos mesmos modos, larguras e condições. Registrar candidato final de LCP, CLS, requisições e o escopo dos alertas do Impeccable. |

## Critérios de aceite

| ID | Critério e evidência |
| --- | --- |
| CA-01 | Testar 320, 390, 768, 1024, 1440 e 1920 px. Confirmar grades 1/2/3, caixas 16:9, respiro e ausência de overflow. Conferir enquadramento em capturas antes/depois. |
| CA-02 | Confirmar uma matéria pública e três matérias no catálogo atual da prévia, ou os totais efetivos se o conteúdo autorizado mudar antes da implementação. Conferir ordem, datas, avisos, fallback e ausência de rascunhos. Exercitar zero, uma, duas e muitas matérias por testes isolados. |
| CA-03 | Exercitar busca, categorias, limpeza, estados vazios, navegação por teclado e touch, foco, reduced motion e zoom de 200%. Verificar título completo e links reais operáveis com e sem JavaScript. |
| CA-04 | Confirmar HTTP, metas, canonical, sitemap, indexação, âncora de imprensa, navegação global e destinos de cada card, nos modos público e de prévia. |
| CA-05 | Verificar prioridade/carregamento das capas, ausência de requisições de demonstração, estabilidade da grade, ausência de erros de página e integração com Scroll Reveal, inclusive ao filtrar. |
| CA-06 | Registrar lint, tipos, build, Playwright, resultados do Impeccable antes/depois e medições pareadas. Usar relatórios e screenshots para distinguir alertas preexistentes dos introduzidos pela mudança. |

## Riscos, dependências e rastreabilidade

- A capa pública é 4:5. O estudo aprovado usa uma janela 16:9 com ponto focal de `50% 46%`. Revalidar rostos e contexto no build em cada largura representativa.
- Duas notas em revisão usam o brasão como capa e têm somente data de atualização. Mantêm o tratamento institucional e a visibilidade de prévia.
- O HTML estático e o cliente atualmente têm caminhos diferentes para a lista. Conferir paridade de conteúdo, imagem, data, links e estados editoriais nos dois modos.
- A maturidade de um volume maior será avaliada no fluxo editorial. Considerar paginação quando a listagem começar a dificultar descoberta ou o custo da página subir de forma medida.
- O detector de URL e a captura comparativa usam a porta registrada 5219. O [discovery](DISC-044-grade-editorial-noticias.md), o [design](DESIGN-045-grade-editorial-noticias.md), o [ADR-0002](../adr/0002-stack-frontend-ssg.md) e o [ADR-0004](../adr/0004-sistema-de-movimento.md) são referências do recorte.

## Submissão ao G3

Elessandro / EPMDEVTECH aprovou a SPEC em 16/12/2026 após o [aceite do discovery](DISC-044-grade-editorial-noticias.md#aprovação-g1) e o [aceite do design](DESIGN-045-grade-editorial-noticias.md#aprovação-g2). A aprovação libera a implementação e a QA previstas na TASK-053.

O G5 do candidato integrado `1cb5dff` foi aprovado por Elessandro / EPMDEVTECH. [REV-050](../reviews/REV-050-grade-editorial-noticias.md#aceite-g5)
