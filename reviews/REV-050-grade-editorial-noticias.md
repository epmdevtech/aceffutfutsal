# REV-050 — Grade editorial da Aceffut

| Campo | Registro |
| --- | --- |
| Data | 2026-12-16 |
| Escopo | [TASK-053](../tasks/TASK-053-grade-editorial-noticias.md) · [SPEC-049](../specs/SPEC-049-grade-editorial-noticias.md) |
| Base | `0d178da` |
| Candidato público | `index-QvmoMZ50.js` e `index-DQMwQesG.css` |
| Ambiente | [localhost:5219/noticias](http://localhost:5219/noticias) |
| Aceite | G5 aprovado por Elessandro / EPMDEVTECH para o candidato integrado `1cb5dff` |

## Resultado

A listagem usa cabeçalho editorial, faixa de busca e categoria e cards de capa 16:9 em uma, duas ou três colunas. O fluxo Markdown continua com uma matéria publicada, duas notas adicionais em revisão no `prototype` e três rascunhos. As notas da prévia usam o escudo registrado como capa. A publicação usa a foto existente, com o ponto focal aprovado e variantes responsivas. [Auditoria e comparativos](../docs/audits/news-editorial/README.md)

O gerador estático e o React renderizam `BlogListPage` e `NewsCard`. O contrato usa `Post.frontmatter` para título, slug, resumo, categoria, datas, status, capa, alt e tags da pesquisa. Os detalhes preservam o markup anterior. A listagem mantém a âncora de Imprensa, o link condicional de Conquistas, o reveal dos resumos secundários elegíveis e a apresentação imediata das capas e controles.

As alterações de implementação concentram-se em [BlogListPage](../src/features/blog/BlogListPage.tsx), [NewsCard](../src/features/blog/NewsCard.tsx), [estilos](../src/features/blog/news.css), [geração estática](../scripts/generate-pages.ts), [loader editorial](../scripts/post-content.ts) e [catálogo de imagens](../src/data/photo-frames.ts). Os testes de grade, navegação, elegibilidade e movimento cobrem os caminhos alterados. A [comparação de desempenho](../docs/audits/news-editorial/README.md#medições-pareadas) registra LCP, CLS, posição e peso transferido da foto.

## Evidências do G4

| Critério | Verificação |
| --- | --- |
| CA-01 | Seis larguras e três configurações de coluna com caixa 16:9 e zero overflow. Capturas do público e da prévia. |
| CA-02 | Ordem, datas, estados editoriais, fallback durante o build e no navegador, e catálogo com 0, 1, 2 e 24 entradas em testes isolados. |
| CA-03 | Busca, categoria e limpeza operáveis com teclado. Card único com foco visível e toque. Zoom de navegador a 200% permaneceu sem overflow e Enter abriu a matéria. Contraste medido de aproximadamente 12:1 nos títulos e 6:1 no texto secundário. [Zoom](../docs/audits/news-editorial/after/accessibility-zoom.json) · [Orca](../docs/audits/news-editorial/after/orca.txt) |
| CA-04 | Canonical, Open Graph, sitemap, indexação, slugs e links verificados nos modos público e prévia, inclusive com JS desativado. |
| CA-05 | Capa prioritária com `srcset` local. Hover fica dentro do quadro e respeita reduced motion. Scroll Reveal e âncoras foram verificados no recorte afetado. |
| CA-06 | 68 testes unitários, 79 execuções Playwright nas duas matrizes e 10 retestes da grade após o ajuste tipográfico. Lint, formatação, TypeScript, auditoria de design e builds passaram. [Verificações](../docs/audits/news-editorial/after/testes.txt) |

O Impeccable 4.13.16 apontou quebras curtas no primeiro candidato. O refinamento tipográfico equilibrou o título e o resumo. A última execução retornou os quatro avisos preexistentes do Header e Footer por viewport, sem novos achados na listagem. [Mobile](../docs/audits/news-editorial/after/impeccable-mobile.json) · [Desktop](../docs/audits/news-editorial/after/impeccable-desktop.json)

**GO para revisão G5.** A classificação cobre o candidato local e o recorte validado. [Fluxo para futuras notícias](../docs/EDITORIAL_WORKFLOW.md#conferência-da-grade-de-notícias)

## Aceite G5

Elessandro / EPMDEVTECH respondeu “aprovo” ao pedido de aceite da grade de Notícias incluída em `1cb5dffe82f90bc25ae5bc3fd4b925dafca49d40`. O candidato integrado reúne a grade e a linha do tempo editorial e passou em CI e nas duas matrizes do Quality em `develop`. [CI](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898837) · [Quality](https://github.com/epmdevtech/aceffutfutsal/actions/runs/50167898921)
