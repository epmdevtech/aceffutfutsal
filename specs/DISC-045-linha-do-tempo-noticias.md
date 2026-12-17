# DISC-045 — Linha do tempo editorial de Notícias

```yaml
id: DISC-045
status: approved
owner: EPMDEVTECH
approved_at: 2026-12-16
related: [DESIGN-046, SPEC-050]
```

## Referência e escopo

A captura indicada mostra o exemplo Aceternity com uma linha vertical, marcadores por período e conteúdo à direita. A `/noticias` atual usa a grade editorial 1/2/3 da [SPEC-049](SPEC-049-grade-editorial-noticias.md), com busca, categorias e catálogo pré-renderizado. A introdução de períodos e marcadores altera a organização aprovada. Por isso a linha do tempo segue como evolução de interface no Universal SDD.

## Proposta para aprovação

- Organizar os cards de Notícias publicados por ano de `publishedAt`, em ordem decrescente. Cada matéria continua com uma capa local, data, resumo e acesso ao slug original. A prévia mantém as notas em revisão em um grupo identificado, com a ordem editorial dentro do grupo.
- Reutilizar o `NewsCard` e a grade responsiva dentro dos grupos. Colocar a linha e os rótulos na margem da listagem. Em telas pequenas, posicionar cada período acima dos cards para preservar largura de leitura.
- Manter a identidade bordô e dourada, os filtros, os estados vazios, Aceffut na mídia e o conteúdo sem JavaScript. O avanço da linha é decorativo. Com movimento reduzido, os marcadores permanecem estáticos.
- Registrar a justificativa de `framer-motion` para o indicador solicitado. Avaliar o custo do pacote e a compatibilidade com a geração estática. A animação de entrada dos cards continua regida pelo controlador da [SPEC-046](SPEC-046-expansao-scroll-reveal.md).

O catálogo atual tem uma matéria pública datada de 2026. Na prévia há também duas notas em revisão, sem data de publicação. As capas do catálogo usam a fotografia autorizada e o escudo registrado nas notas de revisão. Para validar vários anos, usar dados de teste isolados.

## Compatibilidade do componente

O projeto já tem React, Vite, Tailwind CSS 4 e TypeScript em modo estrito. Os componentes globais ficam em `src/components/`, os recursos de Notícias em `src/features/blog/`, o CSS global em `src/styles/globals.css` e os estilos de Notícias em `src/features/blog/news.css`. O alias `@/*` aponta para `src/*`.

O caminho proposto para o componente reutilizável é `src/components/ui/timeline.tsx`. Essa pasta permite usar a importação `@/components/ui/timeline` e dá aos componentes compartilhados um destino previsível no alias `ui` do shadcn. A integração manual usa o alias existente. Se o projeto optar pelo CLI, rodar `pnpm dlx shadcn@latest init` em Vite, configurar o CSS como `src/styles/globals.css` e o alias `ui` como `@/components/ui` no `components.json`. Tailwind e TypeScript já estão configurados. [Instalação em Vite](https://ui.shadcn.com/docs/installation/vite) · [Configuração de aliases](https://ui.shadcn.com/docs/components-json)

O contrato recebido, `data: { title: string; content: React.ReactNode }[]`, representa os períodos e seus cards. Não depende de provider. `useScroll` e `useTransform` mapeiam o avanço em rolagem. A altura medida uma vez no demo pode ficar defasada ao filtrar ou alterar a viewport. O design técnico deve cobrir esse caso e garantir os mesmos grupos no HTML estático. O `next/image` do demo é específico de Next.js. A integração Vite usa as capas responsivas do `NewsCard`, com os arquivos locais do catálogo.

## Aprovação

Elessandro / EPMDEVTECH aprovou em 16/12/2026 o G1 da linha do tempo agrupada por período em `/noticias`. G2 e G3 formalizam o desenho, a dependência e o recorte de implementação.
