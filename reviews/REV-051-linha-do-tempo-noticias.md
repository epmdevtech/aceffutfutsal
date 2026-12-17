# REV-051 — Linha do tempo editorial de Notícias

| Campo | Registro |
| --- | --- |
| Data | 2026-12-16 |
| Escopo | [TASK-054](../tasks/TASK-054-linha-do-tempo-noticias.md) · [SPEC-050](../specs/SPEC-050-linha-do-tempo-noticias.md) |
| Base | Candidato de grade editorial da [REV-050](REV-050-grade-editorial-noticias.md) |
| Candidato público | `index--rxjSi7h.js`, `index-D_kO2W0Q.css`, `timeline-progress-DHVvHtZH.js` |
| Ambiente | [localhost:5219/noticias](http://localhost:5219/noticias) |
| Classificação | **GO para o candidato local**. Aceite G5 registrado por Elessandro / EPMDEVTECH em 2026-12-16. |

## Implementação

A referência React foi integrada à arquitetura efetiva do projeto, React, Vite, Tailwind CSS 4 e TypeScript, com geração de HTML estático e hidratação da página interativa. O `Timeline` compartilhado recebe `data: { title: string; content: ReactNode }[]`. A listagem deriva seus períodos de `Post.frontmatter.publishedAt` e de `status`, com os campos e capas reais usados em `NewsCard`. [Discovery e caminhos de integração](../specs/DISC-045-linha-do-tempo-noticias.md) · [Componente](../src/components/ui/timeline.tsx) · [Listagem](../src/features/blog/BlogListPage.tsx)

Os períodos aparecem ao lado dos cards em desktop e acima em tablet e celular. O marcador bordô, o filete dourado e os títulos em Barlow Condensed usam a identidade existente. A fotografia mantém o quadro 16:9. O avanço do filete é decorativo e tem um módulo carregado sob demanda. A linha estática e os marcadores acompanham o conteúdo inicial. [Design aprovado](../specs/DESIGN-046-linha-do-tempo-noticias.md) · [ADR-0005](../adr/0005-movimento-no-indicador-da-timeline.md)

## Evidências do G4

- Capturas pareadas em seis tamanhos, validação de zoom a 200% e foco por teclado. [Capturas e auditoria](../docs/audits/news-timeline/README.md)
- Builds público e de prévia, lint, TypeScript, 69 testes unitários e 71 execuções Playwright passaram. O Impeccable repetiu os quatro avisos anteriores no Header e no Footer por viewport. [Resultados](../docs/audits/news-timeline/README.md#qa-e-impeccable)
- Canonical, Open Graph, sitemap público, disponibilidade dos links sem JavaScript, catálogo e integração com Scroll Reveal foram conferidos. O teste com vários anos usa dados isolados, pois o catálogo público tem uma matéria.
- A medição de rede registrou 6.525 bytes gzip para o indicador opcional e 971 bytes de crescimento no bundle comum. [Antes e depois](../docs/audits/news-timeline/README.md#medição-de-rede)

Para publicar, preencha os campos editoriais no Markdown do catálogo, marque a publicação como elegível e rode o build correspondente. O ano entra na linha do tempo a partir da data editorial. A [documentação do fluxo](../docs/EDITORIAL_WORKFLOW.md#conferência-da-grade-de-notícias) lista as verificações de data, capa e link.
