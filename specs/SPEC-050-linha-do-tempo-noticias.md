# SPEC-050 — Linha do tempo editorial de Notícias

```yaml
id: SPEC-050
title: Linha do tempo editorial de Notícias
status: verified
approved_at: 2026-12-16
owner: EPMDEVTECH
approvers: [Elessandro / EPMDEVTECH]
created: 2026-12-16
updated: 2026-12-16
discovery: DISC-045
design: DESIGN-046
adrs: [ADR-0002, ADR-0004, ADR-0005]
tasks: [TASK-054]
```

## Contexto, objetivo e escopo

Adicionar os períodos da referência Timeline à listagem aprovada na SPEC-049. O recorte cobre `/noticias`, o componente reutilizável de linha do tempo e a verificação da listagem. As rotas individuais, os catálogos e a moldura global seguem suas especificações.

| ID | Requisito e verificação |
| --- | --- |
| RF-01 | Agrupar as matérias publicadas por ano de `publishedAt`, em ordem decrescente, preservando a ordem dentro de cada ano. Exibir as notas elegíveis da prévia no grupo “Em revisão editorial”, após os grupos publicados. Essa ordem por grupos é a evolução da listagem definida na SPEC-049. |
| RF-02 | Usar os cards e filtros da SPEC-049 dentro da linha do tempo. Confirmar capas locais, links, datas e estados vazios nos catálogos público e de prévia. |
| RF-03 | Usar `src/components/ui/timeline.tsx` com o contrato de entradas da referência. O contrato é `data: { title: string; content: ReactNode }[]`. O ano fica ao lado dos cards em desktop e acima em tablet e celular. |
| RF-04 | A linha de progresso decorativa usa `framer-motion` em um módulo separado, carregado ao montar a timeline com movimento habilitado. Marcadores e conteúdo já estão no HTML inicial. |
| RNF-01 | Preservar SEO, HTML inicial, foco, reduced motion e a navegação da rota. Validar em 320, 390, 768 e 1440 px e com zoom a 200%. |
| RNF-02 | Restringir o módulo animado a `/noticias` com `prefers-reduced-motion: no-preference`. Conferir bytes comprimidos, requisições e estabilidade de layout. Preservar o sistema vigente de Scroll Reveal. |

## Critérios de aceite

1. Geração estática e React entregam os mesmos períodos, cards elegíveis e destinos nos dois modos de build.
2. Playwright confirma filtros, um e vários períodos, navegação por teclado, estabilidade de layout, movimento reduzido, acesso sem JavaScript e atualização da linha após filtros e redimensionamento. Exercitar múltiplos anos em teste isolado.
3. Build, lint, tipos e testes passam. Comparar capturas, auditoria de design, requisições e tamanho do JavaScript com a [REV-050](../reviews/REV-050-grade-editorial-noticias.md).

## Dependências e riscos

O catálogo reduzido exige um teste representativo de vários períodos. A linha deve acompanhar a altura do grupo após filtros e mudança de viewport. A dependência solicitada é `framer-motion`, com uso localizado e comparação antes e depois previstos na [ADR-0005](../adr/0005-movimento-no-indicador-da-timeline.md).

## Submissão ao G3

SPEC submetida em 16/12/2026 após os aceites de [G1](DISC-045-linha-do-tempo-noticias.md#aprovação) e [G2](DESIGN-046-linha-do-tempo-noticias.md#aprovação-g2). O aceite da SPEC-050 libera a TASK-054 e a dependência descrita na ADR-0005.

G3 aprovado por Elessandro / EPMDEVTECH em 16/12/2026, incluindo a dependência e o recorte da ADR-0005.
